import assert from "node:assert/strict";
import test from "node:test";

import { contributionStats, getGithubActivity, parseActivity, topLanguages, type ContributionDay } from "../lib/github-activity";

const days = (...counts: number[]): ContributionDay[] =>
  counts.map((count, index) => ({ date: `2026-01-${String(index + 1).padStart(2, "0")}`, count, level: count ? 1 : 0 }));

test("stats count contributions, active days and the longest run", () => {
  assert.deepEqual(contributionStats(days(2, 1, 0, 3, 3, 3, 0, 1)), { contributions: 13, activeDays: 6, longestStreak: 3 });
  assert.deepEqual(contributionStats([]), { contributions: 0, activeDays: 0, longestStreak: 0 });
});

test("languages are summed across repositories and limited to the largest", () => {
  const repositories = [[{ name: "TypeScript", size: 10 }, { name: "CSS", size: 1 }], [{ name: "Python", size: 6 }, { name: "TypeScript", size: 5 }], [{ name: "Go", size: 3 }]];
  assert.deepEqual(topLanguages(repositories), ["TypeScript", "Python", "Go"]);
});

const body = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          weeks: [{ contributionDays: [
            { date: "2026-01-01", contributionCount: 4, contributionLevel: "FOURTH_QUARTILE" },
            { date: "2026-12-31", contributionCount: 0, contributionLevel: "NONE" },
          ] }],
        },
      },
      repositories: {
        totalCount: 2,
        nodes: [
          { isFork: false, languages: { edges: [{ size: 5, node: { name: "TypeScript" } }] } },
          { isFork: true, languages: { edges: [{ size: 50, node: { name: "Java" } }] } },
        ],
      },
    },
  },
};

test("a response becomes totals, ignoring future days and forked languages", () => {
  const activity = parseActivity(body, 2026, "2026-06-01");
  assert.equal(activity?.contributions, 4);
  assert.equal(activity?.activeDays, 1);
  assert.equal(activity?.publicRepos, 2);
  assert.deepEqual(activity?.languages, ["TypeScript"]);
  assert.equal(activity?.weeks[0][0].level, 4);
});

test("no token, an error response or a failed request hide the section", async () => {
  assert.equal(await getGithubActivity(""), null);
  assert.equal(parseActivity({ errors: [{}] }, 2026, "2026-06-01"), null);
  const original = console.error;
  console.error = () => {};
  try {
    const failing: typeof fetch = async () => new Response("nope", { status: 401 });
    assert.equal(await getGithubActivity("token", new Date("2026-06-01"), failing), null);
    const throwing: typeof fetch = async () => { throw new Error("offline"); };
    assert.equal(await getGithubActivity("token", new Date("2026-06-01"), throwing), null);
  } finally {
    console.error = original;
  }
});
