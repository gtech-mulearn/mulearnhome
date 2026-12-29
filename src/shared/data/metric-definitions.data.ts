export const metricDefinitions = {
  members: { label: "Members", meaning: "People with a µLearn account." },
  learningCircles: {
    label: "Learning circles",
    meaning: "Small peer study groups created on µLearn.",
  },
  colleges: { label: "Colleges", meaning: "Colleges listed on µLearn." },
  communities: { label: "Communities", meaning: "Partner communities listed on µLearn." },
  companies: { label: "Companies", meaning: "Companies listed on µLearn." },
  interestGroups: { label: "Interest groups", meaning: "Skill groups that are active now." },
  karma: { label: "Total karma mined", meaning: "Points members have earned for their work." },
  proofsOfWork: {
    label: "Proofs of work",
    meaning: "Times a member has been awarded karma.",
  },
  enablers: { label: "Enablers", meaning: "People with the Enabler role on µLearn." },
  mentors: { label: "Mentors", meaning: "People with the Mentor role on µLearn." },
  hiringCalls: { label: "Hiring calls", meaning: "Career Labs openings, both open and closed." },
} as const;

export type MetricKey = keyof typeof metricDefinitions;
