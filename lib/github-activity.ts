/** GitHub numbers for the home page. Returns null rather than ever inventing a figure. */
const ENDPOINT = "https://api.github.com/graphql";
const REVALIDATE_SECONDS = 60 * 60 * 24;
const TIMEOUT_MS = 8000;
const LOGIN = "TitoAgudelo";
const TOP_LANGUAGES = 3;

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  /** `YYYY-MM-DD` */
  readonly date: string;
  readonly count: number;
  readonly level: ContributionLevel;
}

export interface LanguageSize {
  readonly name: string;
  readonly size: number;
}

export interface GithubActivity {
  readonly year: number;
  readonly weeks: readonly (readonly ContributionDay[])[];
  readonly contributions: number;
  readonly activeDays: number;
  readonly longestStreak: number;
  readonly publicRepos: number;
  readonly languages: readonly string[];
}

export interface ContributionStats {
  readonly contributions: number;
  readonly activeDays: number;
  readonly longestStreak: number;
}

/** Days must be in date order and consecutive, as GitHub returns them. */
export function contributionStats(days: readonly ContributionDay[]): ContributionStats {
  let contributions = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let streak = 0;
  for (const { count } of days) {
    contributions += count;
    streak = count > 0 ? streak + 1 : 0;
    if (count > 0) activeDays += 1;
    longestStreak = Math.max(longestStreak, streak);
  }
  return { contributions, activeDays, longestStreak };
}

export function topLanguages(repositories: readonly (readonly LanguageSize[])[], limit = TOP_LANGUAGES): readonly string[] {
  const totals = new Map<string, number>();
  for (const languages of repositories) {
    for (const { name, size } of languages) totals.set(name, (totals.get(name) ?? 0) + size);
  }
  return [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([name]) => name);
}

const LEVELS: Readonly<Record<string, ContributionLevel>> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { weeks { contributionDays { date contributionCount contributionLevel } } }
    }
    repositories(ownerAffiliations: OWNER, privacy: PUBLIC, first: 100, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      nodes { isFork languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name } } } }
    }
  }
}`;

interface GraphqlResponse {
  readonly errors?: unknown;
  readonly data?: {
    readonly user?: {
      readonly contributionsCollection: {
        readonly contributionCalendar: {
          readonly weeks: readonly { readonly contributionDays: readonly { date: string; contributionCount: number; contributionLevel: string }[] }[];
        };
      };
      readonly repositories: {
        readonly totalCount: number;
        readonly nodes: readonly { readonly isFork: boolean; readonly languages: { readonly edges: readonly { size: number; node: { name: string } }[] } }[];
      };
    } | null;
  };
}

export function parseActivity(body: unknown, year: number, today: string): GithubActivity | null {
  const response = body as GraphqlResponse | null;
  const user = response?.data?.user;
  if (!user || response?.errors) return null;

  const weeks = user.contributionsCollection.contributionCalendar.weeks.map((week) =>
    week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount, level: LEVELS[day.contributionLevel] ?? 0 })),
  );
  const elapsed = weeks.flat().filter((day) => day.date <= today);
  const own = user.repositories.nodes.filter((repository) => !repository.isFork);

  return {
    year,
    weeks,
    ...contributionStats(elapsed),
    publicRepos: user.repositories.totalCount,
    languages: topLanguages(own.map((repository) => repository.languages.edges.map(({ size, node }) => ({ name: node.name, size })))),
  };
}

export async function getGithubActivity(
  token: string | undefined = process.env.GITHUB_TOKEN,
  now: Date = new Date(),
  request: typeof fetch = fetch,
): Promise<GithubActivity | null> {
  if (!token) return null;
  const year = now.getUTCFullYear();
  try {
    const response = await request(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login: LOGIN, from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` } }),
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`GitHub activity: request failed with ${response.status}`);
      return null;
    }
    const activity = parseActivity(await response.json(), year, now.toISOString().slice(0, 10));
    if (!activity) console.error("GitHub activity: the response had errors or no user");
    return activity;
  } catch (error: unknown) {
    console.error("GitHub activity:", error instanceof Error ? error.message : "unknown error");
    return null;
  }
}
