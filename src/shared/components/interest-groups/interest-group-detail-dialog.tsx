import { BadgeCheck, ExternalLink, GraduationCap, Users, X } from "lucide-react";
import type { ReactNode } from "react";
import { MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ApiMember, InterestGroupDisplayItem } from "../../types";
import { CATEGORY_META, GroupMark } from "./group-icon";
import { ImpactProjectCard } from "./impact-project-card";
import { MemberCard } from "./member-card";

const TEAM_SECTION_ID = "ig-dialog-team";

const plural = (count: number, word: string) =>
  `${count.toLocaleString("en-US")} ${count === 1 ? word : `${word}s`}`;

function MetaItem({ icon: Icon, children }: { icon: typeof Users; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-4 text-brand-blue" aria-hidden="true" />
      {children}
    </span>
  );
}

function TeamGroup({
  title,
  members,
  isLead = false,
}: {
  title: string;
  members: ApiMember[];
  isLead?: boolean;
}) {
  if (members.length === 0) return null;
  return (
    <div>
      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {title}
      </h4>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <MemberCard key={member.muid || member.full_name} member={member} isLead={isLead} />
        ))}
      </div>
    </div>
  );
}

export function InterestGroupDetailDialog({
  group,
  onOpenChange,
}: {
  group: InterestGroupDisplayItem | null;
  onOpenChange: (open: boolean) => void;
}) {
  const category = group?.category ? CATEGORY_META[group.category] : undefined;
  const teamCount =
    (group?.leads.length ?? 0) + (group?.mentors.length ?? 0) + (group?.thinktank.length ?? 0);

  return (
    <Dialog open={!!group} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="block max-h-[90vh] gap-0 overflow-y-auto rounded-3xl border-brand-blue/10 bg-background p-0 text-foreground shadow-2xl sm:max-w-5xl"
      >
        <DialogClose className="absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-brand-blue/10 transition-colors hover:bg-brand-blue hover:text-primary-foreground">
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </DialogClose>
        {group && (
          <>
            {/* Header: same two-column language as the page hero — copy left, art right. */}
            {/* Extra right padding at md+ keeps the cover clear of the close button. */}
            <div className="grid items-center gap-8 p-6 pt-14 md:grid-cols-[minmax(0,1fr)_17rem] md:p-10 md:pr-16 lg:grid-cols-[minmax(0,1fr)_20rem]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {category ? `${category.label} interest group` : "Interest group"}
                </p>
                <DialogTitle className="mt-2 text-4xl md:text-5xl font-black leading-tight text-balance text-foreground">
                  {group.name}
                </DialogTitle>
                <DialogDescription
                  className={
                    group.hasCuratedTagline ? "mt-3 text-lg text-muted-foreground" : "sr-only"
                  }
                >
                  {group.hasCuratedTagline
                    ? group.tagline
                    : `Details about the ${group.name} interest group.`}
                </DialogDescription>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-foreground">
                  {group.members !== undefined && (
                    <MetaItem icon={Users}>{plural(group.members, "member")}</MetaItem>
                  )}
                  {group.leads.length > 0 && (
                    <MetaItem icon={BadgeCheck}>{plural(group.leads.length, "lead")}</MetaItem>
                  )}
                  {group.mentors.length > 0 && (
                    <MetaItem icon={GraduationCap}>
                      {plural(group.mentors.length, "mentor")}
                    </MetaItem>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild className="font-semibold">
                    <MuLink href={group.link} newTab>
                      Join &amp; explore group <ExternalLink className="size-4" />
                    </MuLink>
                  </Button>
                </div>
              </div>

              <GroupMark
                name={group.name}
                category={group.category}
                className="hidden aspect-8/5 md:block"
              />
            </div>

            {teamCount > 0 && (
              <div
                id={TEAM_SECTION_ID}
                className="scroll-mt-4 space-y-6 border-t border-brand-blue/10 p-6 md:p-10"
              >
                <h3 className="text-2xl md:text-3xl font-black">
                  Meet the <span className="text-brand-blue">team</span>
                </h3>
                <TeamGroup title="Leads" members={group.leads} isLead />
                <TeamGroup title="Mentors" members={group.mentors} />
                <TeamGroup title="Thinktank" members={group.thinktank} />
              </div>
            )}

            {group.impactProjects.length > 0 && (
              <div className="space-y-6 border-t border-brand-blue/10 p-6 md:p-10">
                <h3 className="inline-flex items-center gap-2 text-2xl md:text-3xl font-black">
                  Impact <span className="text-brand-blue">projects</span>
                </h3>
                <div className="space-y-3">
                  {group.impactProjects.map((project, index) => (
                    <ImpactProjectCard
                      key={project.id}
                      project={project}
                      defaultExpanded={index === 0}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
