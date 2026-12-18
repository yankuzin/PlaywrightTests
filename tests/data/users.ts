/** Public demo accounts listed on the Sauce Demo login page. */
export const users = {
  standard: "standard_user",
  lockedOut: "locked_out_user",
} as const;

export const PASSWORD = process.env.SAUCE_PASSWORD ?? "secret_sauce";
