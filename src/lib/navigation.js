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

const DASHBOARD_LINKS = {
  user: [
    { href: "/dashboard/user", label: "Overview" },
    { href: "/dashboard/user/orders", label: "My Orders" },
    { href: "/dashboard/user/payments", label: "Payments" },
    { href: "/dashboard/user/messages", label: "Messages" },
    { href: "/dashboard/user/wishlist", label: "Wishlist" },
    { href: "/dashboard/user/reviews", label: "My Reviews" },
    { href: "/dashboard/user/become-seller", label: "Become a Seller" },
    { href: "/dashboard/user/profile", label: "Profile" },
  ],
  seller: [
    { href: "/dashboard/seller", label: "Overview" },
    { href: "/dashboard/seller/listings", label: "My Listings" },
    { href: "/dashboard/seller/sales", label: "Sales" },
    { href: "/dashboard/seller/payments", label: "Payments" },
    { href: "/dashboard/seller/purchases", label: "Purchases" },
    { href: "/dashboard/seller/messages", label: "Messages" },
    { href: "/dashboard/seller/wishlist", label: "Wishlist" },
    { href: "/dashboard/seller/reviews", label: "My Reviews" },
    { href: "/dashboard/seller/profile", label: "Profile" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "Users" },
    { href: "/dashboard/admin/sellers", label: "Sellers" },
    { href: "/dashboard/admin/listings", label: "Listings" },
    { href: "/dashboard/admin/categories", label: "Categories" },
    { href: "/dashboard/admin/orders", label: "Orders" },
    { href: "/dashboard/admin/transactions", label: "Transactions" },
    { href: "/dashboard/admin/reviews", label: "Reviews" },
  ],
};

export function getDashboardLinks(role) {
  return DASHBOARD_LINKS[role] ?? DASHBOARD_LINKS.user;
}
