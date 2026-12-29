export const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const DASHBOARD_PATHS = {
  admin: "/dashboard/admin",
  seller: "/dashboard/seller",
  user: "/dashboard/user",
};

export function getDashboardPath(role) {
  return DASHBOARD_PATHS[role] ?? DASHBOARD_PATHS.user;
}

// Menu entries for a signed-in user; every role gets only pages it can open.
export function getAccountLinks(role) {
  const links = [{ href: getDashboardPath(role), label: "Dashboard" }];

  if (role === "admin") return links;
  if (role === "seller") {
    return [
      ...links,
      { href: "/dashboard/seller/listings", label: "My Listings" },
      { href: "/dashboard/seller/purchases", label: "My Orders" },
      { href: "/dashboard/seller/profile", label: "Profile Settings" },
    ];
  }
  return [
    ...links,
    { href: "/dashboard/user/orders", label: "My Orders" },
    { href: "/dashboard/user/profile", label: "Profile Settings" },
  ];
}
