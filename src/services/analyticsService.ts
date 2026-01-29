import type { User } from "@/data/usersRepo";

export type Analytics = {
  totalUsers: number;
  mostCommonEmailDomain: { domain: string | null; count: number };
  usersByDomain: Array<{ domain: string; count: number }>;
};

function getDomain(email: string): string | null {
  const at = email.lastIndexOf("@");
  if (at <= 0 || at === email.length - 1) return null;
  return email.slice(at + 1).toLowerCase();
}

export function buildUserAnalytics(users: User[]): Analytics {
  const domainCounts = new Map<string, number>();

  for (const user of users) {
    const domain = getDomain(user.email);
    if (!domain) continue;
    domainCounts.set(domain, (domainCounts.get(domain) ?? 0) + 1);
  }

  const usersByDomain = Array.from(domainCounts.entries())
    .map(([domain, count]) => ({ domain, count }))
    .sort((a, b) => b.count - a.count || a.domain.localeCompare(b.domain));

  const mostCommon = usersByDomain[0] ?? { domain: null, count: 0 };

  return {
    totalUsers: users.length,
    mostCommonEmailDomain: { domain: mostCommon.domain, count: mostCommon.count },
    usersByDomain
  };
}
