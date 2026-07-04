import type { AdminUser, NavItem } from "@/types/domain";

export const navItems: NavItem[] = [
  { label: "Overview", href: "/overview" },
  { label: "Repositories", href: "/repositories" },
  { label: "Team", href: "/team" },
  { label: "Deployments", href: "/deployments" },
];

export const adminUser: AdminUser = {
  avatar: "https://i.pravatar.cc/40?u=admin",
  alt: "Admin",
  status: "online",
};

export const secondaryNavItems: NavItem[] = [
  { label: "Settings", href: "#settings" },
  { label: "Support", href: "#support" },
];

export const notificationBadge = 3;
