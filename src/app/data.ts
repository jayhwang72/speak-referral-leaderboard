export interface User {
  id: string;
  name: string;
  profileImage: string;
  thisMonth: number;
  allTime: number;
}

export interface ActivityItem {
  id: string;
  userName: string;
  profileImage: string;
  type: "referral" | "milestone";
  description: string;
  timeAgo: string;
}

export interface MonthlyData {
  month: string;
  label: string;
  count: number;
}

export const leaderboardData: User[] = [
  { id: "1", name: "Elena Vance", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Elena", thisMonth: 6, allTime: 24 },
  { id: "2", name: "Jordan S.", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Jordan", thisMonth: 4, allTime: 18 },
  { id: "3", name: "Marcus L.", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Marcus", thisMonth: 3, allTime: 15 },
  { id: "4", name: "Alex Rivers", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Alex", thisMonth: 3, allTime: 12 },
  { id: "5", name: "Sarah T.", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Sarah", thisMonth: 2, allTime: 9 },
  { id: "6", name: "David Kim", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=David", thisMonth: 2, allTime: 8 },
  { id: "7", name: "Jay Hwang", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Jay", thisMonth: 1, allTime: 5 },
  { id: "8", name: "Mina Park", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Mina", thisMonth: 1, allTime: 3 },
];

export const monthlyTrend: MonthlyData[] = [
  { month: "2025-11", label: "Nov", count: 8 },
  { month: "2025-12", label: "Dec", count: 12 },
  { month: "2026-01", label: "Jan", count: 10 },
  { month: "2026-02", label: "Feb", count: 15 },
  { month: "2026-03", label: "Mar", count: 18 },
  { month: "2026-04", label: "Apr", count: 22 },
];

export const activityFeed: ActivityItem[] = [
  { id: "a1", userName: "Jay Hwang", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Jay", type: "referral", description: "just submitted a referral!", timeAgo: "2h ago" },
  { id: "a2", userName: "Elena Vance", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Elena", type: "milestone", description: "reached 20+ Referrals milestone!", timeAgo: "5h ago" },
  { id: "a3", userName: "Sarah T.", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Sarah", type: "referral", description: "just submitted a referral!", timeAgo: "1d ago" },
  { id: "a4", userName: "Marcus L.", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Marcus", type: "milestone", description: "reached 15+ Referrals milestone!", timeAgo: "1d ago" },
  { id: "a5", userName: "David Kim", profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=David", type: "referral", description: "just submitted a referral!", timeAgo: "2d ago" },
];

export function getBadge(allTime: number): string | null {
  if (allTime >= 20) return "Legend";
  if (allTime >= 10) return "10x Club";
  if (allTime >= 5) return "Rising Star";
  return null;
}

export function getBadgeColor(badge: string): string {
  switch (badge) {
    case "Legend": return "bg-primary-container text-on-primary-container";
    case "10x Club": return "bg-tertiary-fixed text-on-tertiary-fixed";
    case "Rising Star": return "bg-secondary-container text-on-secondary-container";
    default: return "bg-surface-container-highest text-on-surface-variant";
  }
}
