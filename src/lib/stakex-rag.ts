export interface KnowledgeChunk {
  id: string;
  topic: string;
  keywords: string[];
  content: string;
}

export const STAKEX_KNOWLEDGE: KnowledgeChunk[] = [
  {
    id: "overview",
    topic: "Platform Overview & Minimum Investment",
    keywords: ["minimum", "10", "start", "invest", "deposit", "stakex", "what is", "about"],
    content:
      "StakeX is an institutional-grade managed algorithmic trading platform headquartered in Zurich (Bahnhofstrasse 42, 8001 Zürich, Switzerland) with offices in London. Investors can start with a minimum deposit of $10.",
  },
  {
    id: "returns",
    topic: "4x 24-Month Growth Target",
    keywords: ["4x", "return", "profit", "year", "years", "24", "month", "compound", "growth"],
    content:
      "StakeX targets 4x capital growth over a 24-month (2-year) compounding cycle. Profits are systematically reinvested by our algorithmic trading desk across global FX, digital assets, and index futures.",
  },
  {
    id: "tiers",
    topic: "Investment Tiers",
    keywords: ["tier", "tiers", "plan", "plans", "starter", "growth", "private", "25000", "1000"],
    content:
      "StakeX offers three investment tiers: Starter ($10 – $999) with full access to the managed trading pool and 4x 24-month target; Growth ($1,000 – $24,999) with priority profit distribution and boosted referral tiers; Private ($25,000+) with a dedicated Zurich account manager, custom reporting, and OTC settlement.",
  },
  {
    id: "referrals",
    topic: "Referral Program",
    keywords: ["referral", "refer", "invite", "bonus", "10%", "partner", "network", "payout"],
    content:
      "StakeX features a multi-tier referral program. Share your personal invite link to earn up to 10% referral rewards on qualified deposits, with instant tracking and weekly payouts.",
  },
  {
    id: "strategy",
    topic: "Managed Trading Strategy",
    keywords: ["trade", "trading", "strategy", "algorithm", "algorithmic", "how", "experience", "bot"],
    content:
      "No prior trading experience is required. Our quantitative desk executes high-probability algorithmic trades 24/7 with strict drawdown limits, diversified asset allocation, and real-time transparent reporting.",
  },
  {
    id: "security",
    topic: "Security, Custody & Address",
    keywords: ["safe", "safety", "security", "custody", "address", "zurich", "london", "ssl", "2fa"],
    content:
      "Client funds are held in segregated custody accounts protected by 256-bit TLS encryption, enforced 2FA, and 24/7 risk monitoring. Registered office: StakeX Financial AG, Bahnhofstrasse 42, 8001 Zürich, Switzerland.",
  },
  {
    id: "onboarding",
    topic: "Onboarding & Deposits",
    keywords: ["open", "account", "kyc", "verify", "deposit", "withdraw", "fee", "fees", "card", "wire"],
    content:
      "Onboarding takes under two minutes: 1) Create your account with streamlined verification, 2) Deposit from $10 via card, bank wire, or supported digital rails with zero deposit fees, 3) Track your 2-year 4x compounding path.",
  },
];

export function retrieveContext(query: string, topK = 3): KnowledgeChunk[] {
  const q = query.toLowerCase();
  const scored = STAKEX_KNOWLEDGE.map((chunk) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) score += 2;
    }
    if (q.includes(chunk.topic.toLowerCase())) score += 2;
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.chunk);
  return top.length > 0 ? top : STAKEX_KNOWLEDGE.slice(0, topK);
}
