// All site copy lives here, so updating the portfolio is an edit to this file only.

export const profile = {
  name: "Omar Thompson",
  role: "Lead Software Engineer",
  company: "CallQ",
  location: "Scottsdale, AZ",
  email: "omar.a.thompson@gmail.com",
  linkedin: "https://www.linkedin.com/in/thoomar/",
  github: "https://github.com/thoomar",
  resume: "/Omar_Thompson_Resume.pdf",
  qortex: "https://qortexcx.ai",
};

export const hero = {
  eyebrow: "Lead Software Engineer · Qortex CX at CallQ",
  lead:
    "Full stack engineer in Scottsdale, AZ. I'm the lead (and only) engineer on Qortex CX, browser calling and CRM for phone-heavy sales teams, and I build the internal tools that Solar Exit Partners and Timeshare Help Center run on.",
  tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Twilio", "ElevenLabs", "AWS"],
  stats: [
    { value: "1", label: "Engineer behind Qortex CX, end to end" },
    { value: "5", label: "Production systems shipped" },
    { value: "<5 min", label: "Commission runs, down from 4–6 hrs" },
    { value: "7 yrs", label: "Amazon operations before engineering" },
  ],
};

export const about = {
  heading: ["Not a demo.", "A deployed system."],
  paragraphs: [
    "I build the software that real teams run on every day: the dialer an agent opens at 8 a.m., the dashboard a manager checks before the morning huddle, the portal that turns a time-off request into a calendar event without anyone touching it.",
    "My path into engineering is unconventional. Seven years at Amazon across supply chain, transportation analytics and HR operations taught me how large operations actually work, and where they break. I don't just write code; I build tools for problems I've lived through.",
    "Today I lead engineering on Qortex CX at CallQ and build internal platforms across Republic Financial Services. I like the hard parts: telephony and compliance, cross-app authentication, real-time queues, and turning messy business rules into systems people trust.",
  ],
  traits: [
    { title: "Systems thinker", body: "Multi-app architectures with one identity and one source of truth" },
    { title: "Integrator", body: "Twilio, ElevenLabs, Zoho, Microsoft 365, n8n and Zapier" },
    { title: "Ops background", body: "Seven years at Amazon. I know what the business needs" },
    { title: "Owner", body: "Design, build, deploy and support, all the way to production" },
  ],
};

export type CaseStudy = {
  id: string;
  name: string;
  subtitle: string;
  kind: string;
  status: string;
  summary: string;
  problem?: string;
  built?: string[];
  outcomes?: string[];
  stack: string[];
  link?: { href: string; label: string };
  flagship?: boolean;
  personal?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "qortex",
    flagship: true,
    name: "Qortex CX",
    subtitle: "Browser calling + CRM for phone-heavy sales teams",
    kind: "SaaS product · CallQ",
    status: "In production",
    summary:
      "Click a name and the record is already open. Qortex CX puts the call, the customer's history and the next step on one screen, in the browser, with nothing to install. I designed and built it, and I run it.",
    problem:
      "Sales agents were splitting their day between a dialer, a CRM and spreadsheets. Every call started with a search, follow-ups slipped, and managers had no live view of the floor.",
    built: [
      "Browser calling on Twilio Voice, with power and multi-line dialing and local-presence caller ID",
      "A Do-Not-Call check before every dial. If the check can't clear a number, the call doesn't go out",
      "ElevenLabs AI voice agents that work a call list and hand interested callers to a person",
      "Multi-tenant CRM: one record per person, merge with undo, callbacks, lead routing and a sales pipeline",
      "One session across every app via a gateway-verified JWT cookie, with Microsoft Entra ID sign-in",
      "A Redis-backed live monitor, a public API with signed webhooks, and an n8n community node",
    ],
    outcomes: [
      "One screen in place of three tools for agents and managers",
      "Offered to small sales teams as a staffed deployment; early access is open",
      "Designed, built, deployed and supported by one engineer",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "Twilio", "ElevenLabs", "Entra ID", "AWS"],
    link: { href: "https://qortexcx.ai", label: "qortexcx.ai" },
  },
  {
    id: "incentive",
    name: "IncentiveTrack",
    subtitle: "Tiered commission engine",
    kind: "Business intelligence",
    status: "Production",
    summary:
      "A commission engine for multi-tiered, date-sensitive payouts across several sales roles. It replaced a spreadsheet reconciliation that took 4–6 hours every pay period with a run that takes under five minutes, with a full audit trail.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL"],
  },
  {
    id: "timeoff",
    name: "Attendance & Time-Off",
    subtitle: "Entra SSO + Microsoft Graph automation",
    kind: "Internal platform",
    status: "Production",
    summary:
      "Replaced email-and-spreadsheet time-off tracking. Employees sign in with their company Microsoft account, submit a request, and on approval the system puts the event on the right Outlook calendar through Microsoft Graph.",
    stack: ["TypeScript", "Microsoft Entra ID", "Microsoft Graph", "PostgreSQL"],
  },
  {
    id: "portal",
    name: "Employee Portal",
    subtitle: "Sales team hub: dashboards, leaderboards & SSO",
    kind: "Internal platform",
    status: "Production",
    summary:
      "One home for a sales team's daily tools: a live sales tracker, a 'Call of Fame' leaderboard of standout calls, a commission calculator and a knowledge base, behind Microsoft 365 and Zoho sign-in.",
    stack: ["React", "Node.js", "Zoho CRM", "Microsoft 365"],
  },
  {
    id: "leadgen",
    name: "Lead-gen platform",
    subtitle: "Multi-brand sites, quizzes and lead pipeline",
    kind: "Lead generation",
    status: "Production",
    summary:
      "Fast marketing sites for several brands with multi-step qualification quizzes, content that adapts to the traffic source, and a Postgres-backed lead pipeline that syncs to Zoho CRM.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Zoho CRM"],
  },
  {
    id: "myfit",
    personal: true,
    name: "MyFit",
    subtitle: "iOS fitness tracker with Apple Watch app",
    kind: "iOS app",
    status: "Personal project",
    summary:
      "A native SwiftUI fitness app with an Apple Watch companion: workout tracking, milestones, spoken motivation and supplement reminders.",
    stack: ["Swift", "SwiftUI", "watchOS"],
  },
];

export const patterns = [
  {
    title: "Shared authentication",
    body: "One JWT cookie, verified once at the gateway and trusted by every app behind it, so the CRM, the dialer and the portal share one session without implementing auth three times.",
    file: "gateway/withSession.ts",
    code: `// Gateway: verify one session cookie for every app behind it
export function withSession(req, res, next) {
  const token = req.cookies.session;
  if (!token) return res.status(401).json({ error: "unauthenticated" });

  try {
    const { userId, tenantId, role } = verifyJwt(token);
    req.session = { userId, tenantId, role };
    next();
  } catch {
    res.clearCookie("session");
    res.status(401).json({ error: "session expired" });
  }
}`,
  },
  {
    title: "Fail-closed dialing",
    body: "A power dialer has to be fast and compliant at once: keep a fixed number of calls in flight, refill as each one ends, and never place a call the Do-Not-Call check didn't clear, even when the check itself errors.",
    file: "dialer/pumpQueue.ts",
    code: `// Keep N calls in flight; never dial a number the DNC check didn't clear
async function pumpQueue(queue: Lead[], maxConcurrent: number) {
  const active = new Set<Promise<void>>();

  while (queue.length || active.size) {
    while (queue.length && active.size < maxConcurrent) {
      const lead = queue.shift()!;
      const clear = await isClearToDial(lead.phone).catch(() => false);
      if (!clear) continue; // fail closed

      const call: Promise<void> = placeCall(lead)
        .catch(logCallError)
        .finally(() => active.delete(call));
      active.add(call);
    }
    if (active.size) await Promise.race(active); // wait for a free slot
  }
}`,
  },
  {
    title: "Microsoft Graph automation",
    body: "App-only Graph access (client credentials, no user in the loop): an approved time-off request becomes an all-day event on the right Outlook calendar automatically.",
    file: "calendar/graph.ts",
    code: `// App-only Microsoft Graph client (client-credentials flow)
const credential = new ClientSecretCredential(TENANT_ID, CLIENT_ID, SECRET);
const graph = Client.initWithMiddleware({
  authProvider: new TokenCredentialAuthenticationProvider(credential, {
    scopes: ["https://graph.microsoft.com/.default"],
  }),
});

// On approval, drop an all-day event; nobody schedules anything by hand
export async function addTimeOffEvent(req: TimeOffRequest) {
  await graph.api(\`/users/\${CALENDAR_USER}/calendar/events\`).post({
    subject: \`Time off: \${req.employeeName}\`,
    start: { dateTime: req.startDate, timeZone: "America/Phoenix" },
    end: { dateTime: req.endDatePlusOne, timeZone: "America/Phoenix" },
    isAllDay: true,
    showAs: "free",
  });
}`,
  },
  {
    title: "Tiered calculation",
    body: "Banded payout tiers collapsed into one pure, testable function, the core idea behind turning a 4–6 hour reconciliation into a run that takes minutes.",
    file: "commission/resolve.ts",
    code: `// Pay each band of the amount at its own tier's rate
// (tiers sorted by floor, contiguous from 0)
export function resolveCommission(amount: number, tiers: Tier[]) {
  let payout = 0;

  for (const { floor, ceiling, rate } of tiers) {
    if (amount <= floor) break;
    const band = Math.min(amount, ceiling) - floor;
    payout += band * rate;
  }
  return Math.round(payout * 100) / 100;
}`,
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Swift"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "SwiftUI"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "Flask", "REST & webhooks", "WebSockets"] },
  { group: "Data & cloud", items: ["PostgreSQL", "Redis", "AWS (EC2, S3, Organizations)", "Docker", "Nginx", "PM2"] },
  { group: "Voice & AI", items: ["Twilio Voice & SMS", "ElevenLabs agents", "Speech-to-text", "AI coding agents"] },
  { group: "Identity & integrations", items: ["Microsoft Entra ID", "Microsoft Graph", "OAuth2 / OIDC", "Zoho CRM", "n8n", "Zapier"] },
];

export const education = [{ title: "Full Stack Web Development (React.js)", org: "Sabio School of Software Engineering" }];

export type Job = {
  title: string;
  org: string;
  place: string;
  dates: string;
  track: "Engineering" | "Operations" | "Analytics" | "HR operations" | "Sales";
  points: string[];
  tags?: string[];
};

export const jobs: Job[] = [
  {
    title: "Lead Software Engineer",
    org: "CallQ",
    place: "Scottsdale, AZ",
    dates: "May 2026 – Present",
    track: "Engineering",
    points: [
      "Lead (and only) engineer on Qortex CX, a calling and CRM platform for small, phone-heavy sales teams",
      "Built browser calling on Twilio with power and multi-line dialing, and a Do-Not-Call check that blocks any dial it can't clear",
      "Integrated ElevenLabs AI voice agents that work call lists and hand interested callers to a person",
      "Built a multi-tenant CRM with Microsoft Entra ID sign-in, a public API, signed webhooks and an n8n node",
    ],
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Redis", "Twilio", "ElevenLabs"],
  },
  {
    title: "Full Stack Engineer",
    org: "Republic Financial Services (Solar Exit Partners & Timeshare Help Center)",
    place: "Scottsdale, AZ",
    dates: "Jul 2025 – Present",
    track: "Engineering",
    points: [
      "Built a tiered commission engine (Python/FastAPI + React) that cut pay-period reconciliation from 4–6 hours to under 5 minutes, with a full audit trail",
      "Led a lead management platform integrating the PropertyRadar API, increasing lead data accuracy by 40%",
      "Led a customer portal revamp that reduced support ticket volume by 25%",
      "Built internal platforms for time off, onboarding and sales dashboards on Microsoft Entra ID and Microsoft Graph",
      "Run production on AWS (EC2, Nginx, PM2) and administer the company's Entra app registrations and AWS Organization",
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Zoho CRM", "AWS"],
  },
  {
    title: "Supply Chain Manager",
    org: "Amazon",
    place: "Phoenix, AZ",
    dates: "Feb 2025 – Aug 2025",
    track: "Operations",
    points: [
      "Oversaw end-to-end inventory flow and fulfillment for a high-volume distribution network",
      "Used data-driven decisions to reduce stockout incidents by 18% and improve on-time delivery",
    ],
  },
  {
    title: "Transportation Analyst",
    org: "Amazon",
    place: "Phoenix, AZ",
    dates: "Jan 2024 – Jul 2025",
    track: "Analytics",
    points: [
      "Analyzed carrier performance across 200+ routes with SQL and Python, lowering cost per package by 8%",
      "Built automated KPI dashboards that replaced 3 hours of weekly manual reporting",
    ],
  },
  {
    title: "PXT Operations Center Lead (HR Assistant III)",
    org: "Amazon",
    place: "Tempe, AZ",
    dates: "Feb 2022 – Jan 2024",
    track: "HR operations",
    points: [
      "Primary escalation point for sensitive HR matters for a 1,000+ associate fulfillment center",
      "Cut time to resolve HR cases by 30% through process standardization and mentoring 4 coordinators",
    ],
  },
  {
    title: "PXT Coordinator · Account Health · Seller Support",
    org: "Amazon",
    place: "Tempe, AZ",
    dates: "Jul 2018 – Feb 2022",
    track: "Operations",
    points: ["Progressed through three roles spanning HR operations, marketplace integrity and seller support"],
  },
  {
    title: "Customer Development Consultant",
    org: "GoDaddy",
    place: "Tempe, AZ",
    dates: "2016 – 2018",
    track: "Sales",
    points: ["Managed 200+ small-business clients; ranked in the top 15% of the team for revenue"],
  },
];

export const contact = {
  heading: ["Not job hunting.", "Open to side work."],
  body:
    "I'm heads-down building Qortex CX at CallQ. I take on a small amount of side work for teams that need integrations (Twilio, Zoho, Microsoft 365), internal tools, or automation built properly.",
  facts: [
    { label: "Location", value: "Scottsdale, AZ · remote is fine" },
    { label: "Taking on", value: "Small side projects & consulting" },
    { label: "Good fit", value: "Telephony, CRM integrations, internal tools, automation" },
  ],
  qortexNote: "Want Qortex CX for your sales team? Request early access at qortexcx.ai.",
};
