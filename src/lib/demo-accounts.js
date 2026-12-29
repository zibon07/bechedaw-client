// Public test accounts, also listed in the README. They hold sample data only.
export const DEMO_PASSWORD = "Bechedaw1545";

export const DEMO_ACCOUNTS = [
  { label: "Buyer", email: "buyer@bechedaw.test" },
  { label: "Seller", email: "seller@bechedaw.test" },
  { label: "Admin", email: "admin@bechedaw.test" },
];

export function isDemoAccount(email) {
  return DEMO_ACCOUNTS.some((account) => account.email === email);
}
