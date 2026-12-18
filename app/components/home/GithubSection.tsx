import { HOME_COPY } from "../../../content/home";
import type { GithubActivity } from "../../../lib/github-activity";

const LEVELS = [0, 1, 2, 3, 4] as const;

/** Rendered on the server so the numbers are crawlable; absent entirely without real data. */
export default function GithubSection({ activity }: { readonly activity: GithubActivity | null }) {
  if (!activity) return null;
  const { github } = HOME_COPY;
  const stats = [
    { value: activity.contributions, label: github.totals.contributions },
    { value: activity.activeDays, label: github.totals.activeDays },
    { value: activity.longestStreak, label: github.totals.longestStreak },
    { value: activity.publicRepos, label: github.totals.publicRepos },
  ];

  return (
    <section className="home-section home-section--dark" data-nav-theme="dark" aria-labelledby="home-github-title">
      <div className="home-wrap">
        <p className="log">{github.log} · {activity.year}</p>
        <h2 id="home-github-title">{github.heading}</h2>
        <div className="home-github" data-reveal>
          <div className="home-github__calendar">
            <div className="home-cal" role="img" aria-label={github.calendarLabel(activity.contributions, activity.year)}>
              {activity.weeks.map((week, index) => (
                <div key={week[0]?.date ?? index} className={index === 0 ? "home-cal__week home-cal__week--first" : "home-cal__week"}>
                  {week.map((day) => <i key={day.date} data-level={day.level} />)}
                </div>
              ))}
            </div>
            <p className="home-cal__legend" aria-hidden="true">
              {github.less} {LEVELS.map((level) => <i key={level} data-level={level} />)} {github.more}
            </p>
          </div>
          <div>
            <ul className="home-stats">
              {stats.map((stat) => <li key={stat.label}><b>{stat.value.toLocaleString("en-US")}</b><span>{stat.label}</span></li>)}
            </ul>
            <ul className="home-tags" aria-label={github.languages}>
              {activity.languages.map((language) => <li key={language}>{language}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
