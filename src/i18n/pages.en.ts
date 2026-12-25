import { demosEn } from "./demos.en";
import type { PageKey } from "./routes";

type Item = { name: string; desc: string };

/** The copy every page below the home page has. */
export type PageCopy = {
  meta: { title: string; description: string };
  kicker: string;
  title: string[];
  body: string;
  cta: string;
  signals: { title: string[]; items: string[] };
  offer: { title: string[]; items: Item[] };
};

const pages: Record<PageKey, PageCopy> = {
  automation: {
    meta: {
      title: "Business process automation — Alessandro Palazzesi",
      description:
        "Automations that connect the software your company already uses: documents, invoices, CRM, ERP, quotes and reports. Designed and built by one senior engineer.",
    },
    kicker: "Business automation",
    title: ["Less manual", "work"],
    body: "I study how your company works and build automations that connect the software you already use, cutting manual steps, errors and handling time.",
    cta: "Find out what you can automate",
    signals: {
      title: ["It's for you if"],
      items: [
        "Someone copies data from one program to another every day.",
        "Quotes, reports or reminders go out late because they are made by hand.",
        "Your CRM, ERP and e-commerce each tell a different story.",
      ],
    },
    offer: {
      title: ["What I can", "automate"],
      items: [
        { name: "Documents and invoices", desc: "They are read, checked and filed in the right place. Anything unusual goes to a person." },
        { name: "CRM, ERP and e-commerce", desc: "Your systems exchange data on their own, without exports and re-imports." },
        { name: "Emails, quotes and reports", desc: "Prepared from your data and your templates, ready to send or to approve." },
        { name: "Data in sync", desc: "One change updates every application that needs it, and every step is logged." },
      ],
    },
  },
  agents: {
    meta: {
      title: "AI agents for business — Alessandro Palazzesi",
      description:
        "AI agents that know your company's documents, use your tools and work by the rules we set together. Customer care, sales, documents and internal knowledge.",
    },
    kicker: "AI agents",
    title: ["Your digital", "team"],
    body: "AI agents that know your company's documents, use your tools and carry out operational work by the rules we set together. They support your people; the decisions stay with you.",
    cta: "Let's talk about your agent",
    signals: {
      title: ["It's for you if"],
      items: [
        "Your team answers the same questions over and over.",
        "Enquiries arrive outside office hours and wait until the next day.",
        "The answer is in a document, but nobody remembers which one.",
      ],
    },
    offer: {
      title: ["How I build", "an agent"],
      items: [
        { name: "It knows your documents", desc: "It answers from your own sources and shows where the answer comes from." },
        { name: "It uses your tools", desc: "CRM, calendar, email, ERP: it works where your team already works." },
        { name: "It follows your rules", desc: "We decide together what it does alone and what needs a person's approval." },
        { name: "It is measured", desc: "Answers and actions are logged, so quality can be checked and improved over time." },
      ],
    },
  },
  platforms: {
    meta: {
      title: "Custom web platforms — Alessandro Palazzesi",
      description:
        "Management software, SaaS platforms, customer portals and dashboards built around your processes, from the first idea to production and beyond.",
    },
    kicker: "Custom web platforms",
    title: ["Software that", "fits the way", "you work"],
    body: "I design and build digital platforms around your processes, from the first idea to the release in production and everything that comes after.",
    cta: "Tell me about your platform",
    signals: {
      title: ["It's for you if"],
      items: [
        "The business runs on spreadsheets that only one person understands.",
        "Your software forces you to work its way, not yours.",
        "You have a product idea and need someone who can take it to production.",
      ],
    },
    offer: {
      title: ["What I", "can build"],
      items: [
        { name: "Management software", desc: "Orders, jobs, people, stock: one place, with the steps your company really follows." },
        { name: "SaaS platforms", desc: "Your product online, with accounts, roles and an architecture that can grow." },
        { name: "Customer portals", desc: "Private areas where customers find documents, requests and progress by themselves." },
        { name: "Dashboards and BI", desc: "The numbers you need to decide, up to date and readable at a glance." },
      ],
    },
  },
  immersive: {
    meta: {
      title: "Immersive websites — Alessandro Palazzesi",
      description:
        "High-end websites with 3D, motion and interaction for brands and companies that want to stand out. Design and advanced development by one person.",
    },
    kicker: "Immersive web experiences",
    title: ["A website", "people", "remember"],
    body: "I create high-impact web experiences for brands and companies that want to stand out, combining design, motion, interaction and advanced development. This site is an example: the particles behind the text are drawn live by your browser.",
    cta: "Let's imagine your site",
    signals: {
      title: ["It's for you if"],
      items: [
        "Your site looks like your competitors' sites.",
        "Your product is hard to explain with photos and text.",
        "You are launching something and want people to talk about it.",
      ],
    },
    offer: {
      title: ["What I", "can create"],
      items: [
        { name: "High-end corporate sites", desc: "The quality of your company, visible from the first second." },
        { name: "Interactive and 3D experiences", desc: "Products to turn, explore and configure, straight in the browser." },
        { name: "Product landing pages", desc: "One product, one story, one clear action to take." },
        { name: "Motion and storytelling", desc: "Animation that guides the reading, and stays light on phones and accessible to everyone." },
      ],
    },
  },
  consulting: {
    meta: {
      title: "Technology consulting — Alessandro Palazzesi",
      description:
        "Independent senior consultant for teams and companies: technical leadership, software architecture, AI strategy and team support.",
    },
    kicker: "Technology consulting",
    title: ["Senior skills", "when you", "need them"],
    body: "You have a team or a project that needs senior skills. I work alongside CTOs, companies and consulting firms on technology decisions and on the code, as an independent consultant or technical lead.",
    cta: "Request a consultation",
    signals: {
      title: ["It's for you if"],
      items: [
        "You have to make a technology choice you will live with for years.",
        "The team is good, but it needs a technical lead.",
        "You want to use AI and need to know where it is worth it.",
      ],
    },
    offer: {
      title: ["How I can", "help"],
      items: [
        { name: "Technical leadership", desc: "Estimates, priorities, code reviews and direct work with the client, up to the release." },
        { name: "Software architecture", desc: "Design of new systems and reviews of existing ones, with the trade-offs written down." },
        { name: "AI strategy", desc: "Where AI creates measurable value in your company, and where it doesn't." },
        { name: "Team support", desc: "I work with your developers on the real project, so the skills stay in the company." },
      ],
    },
  },
};

export const pagesEn = {
  items: pages,
  demos: demosEn,
  related: "Other solutions",
  /** Automation page: the example drawn as a route in the hero. */
  flow: {
    start: "Start",
    end: "Arrival",
    steps: [
      { name: "An invoice arrives", desc: "By email, as a PDF, like every day." },
      { name: "The data is read", desc: "Supplier, amounts and due dates are extracted." },
      { name: "The checks run", desc: "If something doesn't add up, a person is asked." },
      { name: "It's in the ERP", desc: "Recorded and filed, with nothing retyped." },
    ],
  },
  calculator: {
    kicker: "Calculator",
    title: ["What does manual", "work cost you?"],
    body: "Move the values to match your company. The estimate updates as you go.",
    people: "People involved",
    hours: "Hours a week per person",
    cost: "Company cost per hour",
    weeks: "Working weeks a year",
    share: "Share that could be automated",
    yearly: "Yearly cost of the work",
    saved: "Hours you could recover in a year",
    value: "Yearly value of the recovered time",
    note: "A rough estimate, before the costs of building and running the automation. Recovered time is not necessarily a cash saving.",
    cta: "Let's check if it's feasible",
  },
  catalog: {
    kicker: "The catalogue",
    title: ["Six roles", "to start from"],
    body: "Examples of agents I can set up on your processes. Each one starts from here and is shaped around your company.",
    tools: "Works with",
    approval: "Asks a person for",
    items: [
      { name: "AI Receptionist", desc: "Answers enquiries and manages appointments.", tools: "Phone, email, calendar", approval: "Exceptions to the schedule" },
      { name: "AI Sales Assistant", desc: "Qualifies leads and updates the CRM.", tools: "CRM, email, calendar", approval: "Prices and discounts" },
      { name: "AI Customer Care", desc: "Answers customers using your company's documentation.", tools: "Chat, tickets, knowledge base", approval: "Refunds and complaints" },
      { name: "AI Document Specialist", desc: "Reads, sorts and extracts information from documents.", tools: "Email, archive, ERP", approval: "Data that doesn't add up" },
      { name: "AI Knowledge Assistant", desc: "Helps employees find internal information.", tools: "Intranet, manuals, procedures", approval: "Access to restricted documents" },
      { name: "AI Operations Assistant", desc: "Coordinates tasks and updates across your software.", tools: "ERP, project tools, reports", approval: "Actions that can't be undone" },
    ],
  },
  expertise: {
    kicker: "Skills",
    title: ["What I bring", "to the team"],
    items: [
      {
        name: "AI systems and agents",
        desc: "Interoperable AI systems: RAG pipelines for secure, efficient information retrieval and chatbots over document bases.",
        tech: "RAG · retrieval pipelines · AI chatbots",
      },
      {
        name: "Frontend architecture",
        desc: "High-traffic platforms in React 18+, Next.js and TypeScript: state management, data visualization, CMS-driven pages.",
        tech: "React · Next.js · TypeScript · Redux · Tailwind CSS",
      },
      {
        name: "Backend and APIs",
        desc: "APIs, microservices and scheduled jobs in .NET 8 and Node.js. SOLID, dependency injection, repository pattern, complex data processing.",
        tech: ".NET 8 · C# · NestJS · EF Core · SQL Server · MongoDB",
      },
      {
        name: "Technical leadership",
        desc: "Teams of up to 6 engineers: Agile estimates and tickets, direct work with the client, CI/CD and deadline-critical releases.",
        tech: "Agile · Jira · GitHub Actions · Azure DevOps",
      },
    ],
  },
  tech: {
    label: "Stack",
    groups: [
      { label: "AI", items: ["RAG", "Retrieval pipelines", "AI chatbots", "Python"] },
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Angular", "React Native"] },
      { label: "Backend", items: [".NET 8", "C#", "Node.js", "NestJS", "SQL Server", "MongoDB"] },
      { label: "Delivery", items: ["GitHub Actions", "Azure DevOps", "Git", "Agile"] },
    ],
  },
  principles: {
    kicker: "Principles",
    title: ["Engineering is", "no longer just", "about building"],
    items: [
      { name: "Production is the real benchmark.", desc: "A prototype proves possibility. Production proves engineering." },
      {
        name: "Complexity is a cost, not an achievement.",
        desc: "The best architecture is the one that solves the problem without creating unnecessary new ones.",
      },
      {
        name: "AI is a capability, not an architecture.",
        desc: "Start with the problem. Introduce intelligence where it creates measurable value.",
      },
      {
        name: "Technical leadership is about leverage.",
        desc: "A great technical lead makes the entire team better, not just the codebase.",
      },
    ],
  },
};
