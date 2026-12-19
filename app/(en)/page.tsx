import type { Metadata, Viewport } from "next";

import "../home.css";
import { getGithubActivity } from "../../lib/github-activity";
import { homeMetadata } from "../../lib/metadata";
import { buildHomeStructuredData } from "../../lib/structured-data";
import JsonLd from "../components/content/JsonLd";
import HeroExperience from "../components/experience/HeroExperience";
import AboutSection from "../components/home/AboutSection";
import GithubSection from "../components/home/GithubSection";
import HomeCta from "../components/home/HomeCta";
import PlacesSection from "../components/home/PlacesSection";
import Reveal from "../components/home/Reveal";
import SelectedWork from "../components/home/SelectedWork";

export const metadata: Metadata = homeMetadata;

export const viewport: Viewport = { themeColor: "#090a20" };

/** Rebuilt daily so the GitHub numbers stay current. */
export const revalidate = 86400;

export default async function Home() {
  const activity = await getGithubActivity();

  return (
    <>
      <JsonLd data={buildHomeStructuredData()} />
      {/* The hero's type and link styles are scoped to .experience-root. */}
      <div className="experience-root home-root">
        <HeroExperience />
        <AboutSection />
        <GithubSection activity={activity} />
        <SelectedWork />
        <PlacesSection />
        <HomeCta />
      </div>
      <Reveal />
    </>
  );
}
