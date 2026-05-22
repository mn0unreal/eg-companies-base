// Mock data for the companies database

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  shortDescription: string;
  founded: number;
  employees: string;
  totalFunding: string;
  lastFundingType: string;
  lastFundingDate: string;
  lastFundingAmount: string;
  headquarters: string;
  website: string;
  industries: string[];
  stage: string;
  status: "Operating" | "Acquired" | "Closed";
  founders: Founder[];
  fundingRounds: FundingRound[];
  investors: string[];
  news: NewsItem[];
}

export interface Founder {
  name: string;
  title: string;
  avatar: string;
  linkedin?: string;
}

export interface FundingRound {
  date: string;
  type: string;
  amount: string;
  leadInvestors: string[];
  valuation?: string;
}

export interface NewsItem {
  title: string;
  source: string;
  date: string;
  url: string;
}

export interface Investor {
  id: string;
  name: string;
  logo: string;
  type: string;
  investments: number;
  portfolio: string[];
}

export const companies: Company[] = [
  {
    id: "openai",
    name: "OpenAI",
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop",
    description: "OpenAI is an AI research and deployment company dedicated to ensuring that artificial general intelligence benefits all of humanity. The company develops and deploys advanced AI systems, including GPT-4, ChatGPT, and DALL-E.",
    shortDescription: "AI research and deployment company",
    founded: 2015,
    employees: "1,001-5,000",
    totalFunding: "$11.3B",
    lastFundingType: "Corporate Round",
    lastFundingDate: "Oct 2023",
    lastFundingAmount: "$10B",
    headquarters: "San Francisco, California",
    website: "openai.com",
    industries: ["Artificial Intelligence", "Machine Learning", "Software"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Sam Altman", title: "CEO", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
      { name: "Greg Brockman", title: "President", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Oct 2023", type: "Corporate Round", amount: "$10B", leadInvestors: ["Microsoft"], valuation: "$86B" },
      { date: "Jan 2023", type: "Corporate Round", amount: "$1B", leadInvestors: ["Microsoft"] },
      { date: "Jul 2019", type: "Corporate Round", amount: "$1B", leadInvestors: ["Microsoft"] },
    ],
    investors: ["Microsoft", "Khosla Ventures", "Reid Hoffman", "Tiger Global"],
    news: [
      { title: "OpenAI launches GPT-5 with enhanced reasoning", source: "TechCrunch", date: "Jan 2024", url: "#" },
      { title: "OpenAI valued at $86 billion after latest funding", source: "Bloomberg", date: "Oct 2023", url: "#" },
    ],
  },
  {
    id: "stripe",
    name: "Stripe",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop",
    description: "Stripe is a technology company that builds economic infrastructure for the internet. Businesses of every size use Stripe's software to accept payments and manage their businesses online.",
    shortDescription: "Financial infrastructure for the internet",
    founded: 2010,
    employees: "5,001-10,000",
    totalFunding: "$8.7B",
    lastFundingType: "Series I",
    lastFundingDate: "Mar 2023",
    lastFundingAmount: "$6.5B",
    headquarters: "San Francisco, California",
    website: "stripe.com",
    industries: ["Fintech", "Payments", "Software"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Patrick Collison", title: "CEO", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" },
      { name: "John Collison", title: "President", avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Mar 2023", type: "Series I", amount: "$6.5B", leadInvestors: ["Andreessen Horowitz"], valuation: "$50B" },
      { date: "Mar 2021", type: "Series H", amount: "$600M", leadInvestors: ["Sequoia Capital"], valuation: "$95B" },
    ],
    investors: ["Sequoia Capital", "Andreessen Horowitz", "General Catalyst", "Founders Fund"],
    news: [
      { title: "Stripe expands into crypto payments", source: "Forbes", date: "Dec 2023", url: "#" },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    logo: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&h=100&fit=crop",
    description: "Anthropic is an AI safety company working to build reliable, interpretable, and steerable AI systems. The company is the creator of Claude, an AI assistant.",
    shortDescription: "AI safety and research company",
    founded: 2021,
    employees: "501-1,000",
    totalFunding: "$7.3B",
    lastFundingType: "Series D",
    lastFundingDate: "Dec 2023",
    lastFundingAmount: "$2B",
    headquarters: "San Francisco, California",
    website: "anthropic.com",
    industries: ["Artificial Intelligence", "Machine Learning"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Dario Amodei", title: "CEO", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" },
      { name: "Daniela Amodei", title: "President", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Dec 2023", type: "Series D", amount: "$2B", leadInvestors: ["Google"] },
      { date: "Sep 2023", type: "Series C", amount: "$4B", leadInvestors: ["Amazon"] },
    ],
    investors: ["Google", "Amazon", "Spark Capital", "Salesforce Ventures"],
    news: [
      { title: "Anthropic launches Claude 3 Opus", source: "Wired", date: "Mar 2024", url: "#" },
    ],
  },
  {
    id: "databricks",
    name: "Databricks",
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    description: "Databricks is a unified analytics platform for data engineering and collaborative data science. The company pioneered the data lakehouse architecture.",
    shortDescription: "Unified analytics platform",
    founded: 2013,
    employees: "5,001-10,000",
    totalFunding: "$3.9B",
    lastFundingType: "Series I",
    lastFundingDate: "Sep 2023",
    lastFundingAmount: "$500M",
    headquarters: "San Francisco, California",
    website: "databricks.com",
    industries: ["Data Analytics", "Machine Learning", "Cloud Computing"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Ali Ghodsi", title: "CEO", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Sep 2023", type: "Series I", amount: "$500M", leadInvestors: ["T. Rowe Price"], valuation: "$43B" },
    ],
    investors: ["Andreessen Horowitz", "T. Rowe Price", "Coatue Management"],
    news: [],
  },
  {
    id: "figma",
    name: "Figma",
    logo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop",
    description: "Figma is a collaborative web application for interface design with additional offline features enabled by desktop applications.",
    shortDescription: "Collaborative design platform",
    founded: 2012,
    employees: "1,001-5,000",
    totalFunding: "$332.9M",
    lastFundingType: "Series E",
    lastFundingDate: "Jun 2021",
    lastFundingAmount: "$200M",
    headquarters: "San Francisco, California",
    website: "figma.com",
    industries: ["Design", "Software", "Collaboration"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Dylan Field", title: "CEO", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop" },
      { name: "Evan Wallace", title: "Co-founder", avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Jun 2021", type: "Series E", amount: "$200M", leadInvestors: ["Durable Capital Partners"], valuation: "$10B" },
    ],
    investors: ["Andreessen Horowitz", "Sequoia Capital", "Index Ventures"],
    news: [],
  },
  {
    id: "canva",
    name: "Canva",
    logo: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=100&h=100&fit=crop",
    description: "Canva is an online design and publishing tool with a mission to empower everyone in the world to design anything and publish anywhere.",
    shortDescription: "Online design and publishing platform",
    founded: 2012,
    employees: "1,001-5,000",
    totalFunding: "$572.6M",
    lastFundingType: "Series A",
    lastFundingDate: "Sep 2021",
    lastFundingAmount: "$200M",
    headquarters: "Sydney, Australia",
    website: "canva.com",
    industries: ["Design", "Software", "SaaS"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Melanie Perkins", title: "CEO", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Sep 2021", type: "Series A", amount: "$200M", leadInvestors: ["T. Rowe Price"], valuation: "$40B" },
    ],
    investors: ["Sequoia Capital China", "Blackbird Ventures", "Felicis Ventures"],
    news: [],
  },
  {
    id: "notion",
    name: "Notion",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    description: "Notion is an all-in-one workspace for notes, tasks, wikis, and databases. It's a new tool that blends your everyday work apps into one.",
    shortDescription: "All-in-one workspace",
    founded: 2013,
    employees: "501-1,000",
    totalFunding: "$343.2M",
    lastFundingType: "Series C",
    lastFundingDate: "Oct 2021",
    lastFundingAmount: "$275M",
    headquarters: "San Francisco, California",
    website: "notion.so",
    industries: ["Productivity", "Software", "Collaboration"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Ivan Zhao", title: "CEO", avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "Oct 2021", type: "Series C", amount: "$275M", leadInvestors: ["Sequoia Capital"], valuation: "$10B" },
    ],
    investors: ["Sequoia Capital", "Index Ventures", "Coatue Management"],
    news: [],
  },
  {
    id: "vercel",
    name: "Vercel",
    logo: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=100&h=100&fit=crop",
    description: "Vercel is a cloud platform for static sites and serverless functions that fits perfectly with your workflow. It enables developers to host websites and web services.",
    shortDescription: "Frontend cloud platform",
    founded: 2015,
    employees: "501-1,000",
    totalFunding: "$563M",
    lastFundingType: "Series D",
    lastFundingDate: "May 2022",
    lastFundingAmount: "$150M",
    headquarters: "San Francisco, California",
    website: "vercel.com",
    industries: ["Developer Tools", "Cloud Computing", "Software"],
    stage: "Late Stage Venture",
    status: "Operating",
    founders: [
      { name: "Guillermo Rauch", title: "CEO", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
    ],
    fundingRounds: [
      { date: "May 2022", type: "Series D", amount: "$150M", leadInvestors: ["GV"], valuation: "$2.5B" },
    ],
    investors: ["Accel", "GV", "CRV", "Bedrock Capital"],
    news: [],
  },
];

export const trendingCompanies = companies.slice(0, 5);

export const recentFundingRounds = [
  { company: "OpenAI", amount: "$10B", type: "Corporate Round", date: "Oct 2023", logo: companies[0].logo },
  { company: "Anthropic", amount: "$2B", type: "Series D", date: "Dec 2023", logo: companies[2].logo },
  { company: "Stripe", amount: "$6.5B", type: "Series I", date: "Mar 2023", logo: companies[1].logo },
  { company: "Databricks", amount: "$500M", type: "Series I", date: "Sep 2023", logo: companies[3].logo },
];

export const stats = {
  companies: "5.2M+",
  fundingRounds: "1.2M+",
  investors: "850K+",
  acquisitions: "125K+",
};

export const industries = [
  "Artificial Intelligence",
  "Fintech",
  "SaaS",
  "E-Commerce",
  "Healthcare",
  "EdTech",
  "CleanTech",
  "Cybersecurity",
  "Blockchain",
  "Biotech",
];

export const fundingStages = [
  "Seed",
  "Series A",
  "Series B",
  "Series C",
  "Series D+",
  "IPO",
];

export const locations = [
  "San Francisco",
  "New York",
  "Boston",
  "London",
  "Berlin",
  "Singapore",
  "Tel Aviv",
];

export function getCompanyById(id: string): Company | undefined {
  return companies.find(c => c.id === id);
}

export function searchCompanies(query: string): Company[] {
  const lowerQuery = query.toLowerCase();
  return companies.filter(c => 
    c.name.toLowerCase().includes(lowerQuery) ||
    c.description.toLowerCase().includes(lowerQuery) ||
    c.industries.some(i => i.toLowerCase().includes(lowerQuery))
  );
}

export function filterCompanies(filters: {
  industry?: string;
  stage?: string;
  location?: string;
}): Company[] {
  return companies.filter(c => {
    if (filters.industry && !c.industries.includes(filters.industry)) return false;
    if (filters.stage && c.stage !== filters.stage) return false;
    if (filters.location && !c.headquarters.includes(filters.location)) return false;
    return true;
  });
}
