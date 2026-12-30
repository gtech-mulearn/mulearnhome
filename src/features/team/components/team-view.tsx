import { PageHero } from "@/components/sections";
import { cdnUrl } from "@/shared/api/cdn";
import { team } from "../data/team.data";
import type { YearData } from "../types";
import { TeamYearSwitcher } from "./team-year-switcher";

export function TeamView() {
  const years = [...(team as YearData[])].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <div>
      <PageHero
        title={
          <>
            The <span className="text-brand-blue">Gears</span> Behind The Machine.
          </>
        }
        description="The 'µLearn' community's growth to this moment would not have been possible without the team's soul and heart..."
        image={{
          src: cdnUrl("public/assets/team/illustration.webp"),
          alt: "Team Illustration",
          width: 1280,
          height: 853,
        }}
      />

      <TeamYearSwitcher years={years} />
    </div>
  );
}
