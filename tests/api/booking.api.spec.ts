import { test, expect, type APIRequestContext } from "@playwright/test";

/**
 * REST API tests against Restful Booker, a public practice API.
 * They cover auth, create, read, update and delete, plus negative cases.
 */
const credentials = {
  username: process.env.BOOKER_USER ?? "admin",
  password: process.env.BOOKER_PASSWORD ?? "password123",
};

const newBooking = {
  firstname: "Ada",
  lastname: "Lovelace",
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: "2027-01-10", checkout: "2027-01-12" },
  additionalneeds: "Breakfast",
};

async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post("/auth", { data: credentials });
  expect(response.ok()).toBeTruthy();
  const { token } = await response.json();
  expect(token, "auth token").toBeTruthy();
  return token;
}

test("health check answers", async ({ request }) => {
  const response = await request.get("/ping");
  expect(response.status()).toBe(201);
});

test("booking lifecycle: create, read, update, delete", async ({ request }) => {
  const token = await getToken(request);
  const auth = { Cookie: `token=${token}` };

  const created = await request.post("/booking", { data: newBooking });
  expect(created.ok()).toBeTruthy();
  const { bookingid, booking } = await created.json();
  expect(booking).toMatchObject(newBooking);

  const fetched = await request.get(`/booking/${bookingid}`);
  expect(fetched.ok()).toBeTruthy();
  expect(await fetched.json()).toMatchObject(newBooking);

  const updated = await request.patch(`/booking/${bookingid}`, {
    headers: auth,
    data: { totalprice: 200 },
  });
  expect(updated.ok()).toBeTruthy();
  expect((await updated.json()).totalprice).toBe(200);

  const deleted = await request.delete(`/booking/${bookingid}`, { headers: auth });
  expect(deleted.status()).toBe(201);

  const gone = await request.get(`/booking/${bookingid}`);
  expect(gone.status()).toBe(404);
});

test("update without a token is refused", async ({ request }) => {
  const created = await request.post("/booking", { data: newBooking });
  const { bookingid } = await created.json();

  const response = await request.patch(`/booking/${bookingid}`, {
    data: { totalprice: 1 },
  });
  expect(response.status()).toBe(403);
});

test("wrong credentials return no token", async ({ request }) => {
  const response = await request.post("/auth", {
    data: { username: "admin", password: "not-the-password" },
  });
  const body = await response.json();
  expect(body.token).toBeUndefined();
  expect(body.reason).toBe("Bad credentials");
});
