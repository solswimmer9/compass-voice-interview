// DRAFT. Written by Claude for Solomon's review, in our own words, from the shape of a public mock
// politics interview on YouTube (link in sources). The survey figures are illustrative, not quoted
// statistics. Still a draft: students never hear it until it is approved.
import type { TopicCard } from "../../../types.ts";

const card: TopicCard = {
  id: "trust-people-vs-government",
  tutor: "ppe",
  strand: "politics",
  tags: ["trust", "data", "measurement", "legitimacy", "democracy"],
  status: "draft",
  opening:
    "Suppose a survey finds people trust strangers more than their government. What do you make of that?",
  live: "Hook: imagine a national survey scoring trust from 0 to 10. Trust in most people averages about 6, most often 7. Trust in the government averages under 4, most often 5. The tension: a government is made of people, yet it is trusted far less than strangers. Push on: start with the data. Why might the average sit below the most common answer? Then ask how they would define trust in their own words, and whether trusting a person differs from trusting an institution. Could we measure trust without asking, from what people do? Why the gap? Is some distrust healthy in a democracy? Change a condition: when might people trust the state more than each other? Close: should a government act on this, and what would success look like?",
  deep: "A data-to-ideas card. It starts low, with reading the numbers, and climbs to the student's own view: does a trust gap matter, and whose job is it to close it?\n\nData: when the mean sits below the mode, a group of low answers is pulling the average down. The mode of 5 for government suggests many people place themselves in the middle, while a sceptical minority drags the mean lower. A strong student reads this without prompting. A weak one only repeats that government is trusted less.\n\nDefinition: good answers distinguish interpersonal trust (honesty, goodwill, a person on the other side) from trust in institutions (reliability, competence, does the system deliver). A useful working idea: expecting a future outcome to be predictable when it is in someone else's hands.\n\nMeasurement: people may overstate trust in others to seem generous, and understate trust in government because distrust is fashionable. Behavioural measures avoid this: voting, contact with officials, joining civic groups, paying tax willingly. Also ask what else you need to know: sample size, random sampling, region, age, timing in the economic cycle.\n\nThe gap: strangers bring to mind people we meet. Government is distant and abstract. Distrust can follow performance as people perceive it, feeling unrepresented, or local experience of services.\n\nPush-backs to hold: is low trust the citizen's fault for being poorly informed? Strong students say perception is shaped by circumstance and treat it as a system problem, without denying individual responsibility. Is distrust good? Scepticism checks policy that goes wrong. When could trust in the state exceed trust in each other? A security crisis, or a world where only a strong authority keeps you safe, as in Hobbes. In some authoritarian states people at least say they trust the state more.\n\nWeak moves: reciting current political scandals instead of reasoning; treating the figures as precise; no definition of success. Good closes: legitimacy needs participation, so a government has reason to care; success is a narrower gap, not perfect trust, and it is ongoing.\n\nThe figures are illustrative. Do not present them as official statistics.",
  related: ["distrust-the-messenger", "experts-or-voters", "power-and-authority"],
  sources: [
    {
      title: "Oxford politics mock interview on trust (public YouTube video)",
      url: "https://www.youtube.com/watch?v=urAHmKOMjGQ",
      kind: "video",
      authors: ["Matt Williams"],
    },
    {
      title: "Thomas Hobbes, Leviathan",
      kind: "book",
      authors: ["Thomas Hobbes"],
    },
  ],
  reviewedBy: "",
  reviewedAt: "",
};

export default card;
