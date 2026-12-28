import { SectionHeading } from "@/components/sections";
import type { TeamMember, Teams } from "../types";
import { TeamCard } from "./team-card";

export function groupId(type: string) {
  return type.toLowerCase().replace(/\s+/g, "-");
}

export function MemberGrid({ group, members }: { group: string; members: TeamMember[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
      {members.map((member) => (
        <TeamCard
          key={[group, member.name, member.muid, member.team, member.lead, member.image].join("|")}
          name={member.name}
          muid={member.muid}
          image={member.image}
          team={member.team}
          lead={member.lead}
          linkedin={member.linkedin}
          github={member.github}
          x={member.x}
        />
      ))}
    </div>
  );
}

export function TeamGrid({ teams }: { teams: Teams[] }) {
  return teams.map((team) => (
    <div key={team.type} id={groupId(team.type)} className="mb-24 w-full">
      <SectionHeading
        title={<span className="text-brand-blue">{team.type}</span>}
        description={team.description}
      />

      {team.subteams
        ? team.subteams.map((subTeam) => (
            <div key={subTeam.type} className="mt-12 mb-24">
              <SectionHeading
                as="h3"
                size="sm"
                title={subTeam.type}
                description={subTeam.description}
              />
              <MemberGrid group={subTeam.type} members={subTeam.members} />
            </div>
          ))
        : team.members && <MemberGrid group={team.type} members={team.members} />}
    </div>
  ));
}
