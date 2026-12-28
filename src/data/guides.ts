export interface FinGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface FinGuideFaq {
  question: string;
  answer: string;
}

export interface FinGuide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  targetLinks: Array<{ label: string; href: string }>;
  sections: FinGuideSection[];
  faqs: FinGuideFaq[];
}

export const FINMODEL_GUIDES: FinGuide[] = [
  {
    slug: 'sba-7a-loan-financial-projections-dscr-checklist',
    title: 'SBA 7(a) Financial Projections Guide: DSCR Math & 3-Year Pro Forma Checklist',
    h1: 'SBA 7(a) Financial Projections: Exact DSCR Math, Required Tabs & Underwriter Red Flags',
    description:
      'Learn how commercial lenders underwrite SBA 7(a) startup and acquisition models, calculate 1.25x DSCR cleanly, and avoid the five spreadsheet errors that stall loan approval.',
    category: 'SBA Underwriting',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Most SBA 7(a) loan applications do not stall because the business concept is bad. They stall because the founder hands a credit analyst a three-line revenue guess with hardcoded numbers, missing debt-service schedules, and a Year-1 operating margin that contradicts industry benchmarks. Commercial underwriters read dozens of spreadsheets every week and spot broken assumptions in under two minutes.',
    targetLinks: [
      { label: 'Coffee Shop Financial Model', href: '/coffee-shop-financial-model-template' },
      { label: 'Fast Casual Restaurant Model', href: '/fast-casual-restaurant-financial-model-template' },
      { label: 'Browse All 48 Industry Models', href: '/#sectors' },
    ],
    sections: [
      {
        heading: 'The Core Underwriting Ratio: Debt Service Coverage Ratio (DSCR)',
        paragraphs: [
          'Under SBA SOP 50 10 guidelines, the minimum historical or projected Debt Service Coverage Ratio for SBA 7(a) loans is 1.15x, while most Preferred Lenders (PLP banks) enforce a practical credit floor of 1.25x to 1.35x across Years 1 through 3. DSCR measures how much operating cash flow remains available to cover principal and interest payments every year.',
          'The formula is straightforward: DSCR = Annual Adjusted EBITDA (or Net Operating Income before debt service, minus required owner draw if the founder is not already paid a market salary on the P&L) divided by Total Annual Debt Service (12 months of principal plus interest across the SBA note and any equipment loans).',
        ],
        table: {
          headers: ['Example SBA 7(a) Loan Line Item', 'Year 1 Ramp', 'Year 2 Stabilized', 'Year 3 Mature'],
          rows: [
            ['Annual Gross Revenue', '$680,000', '$860,000', '$960,000'],
            ['Gross Profit (70% margin)', '$476,000', '$602,000', '$672,000'],
            ['Operating Expenses (Incl. Owner Salary)', '$374,000', '$435,000', '$472,000'],
            ['EBITDA Available for Debt Service', '$102,000', '$167,000', '$200,000'],
            ['Annual Debt Service ($450k @ 10.5%, 10 yrs)', '$72,864', '$72,864', '$72,864'],
            ['Calculated DSCR', '1.40x (Pass)', '2.29x (Strong)', '2.74x (Strong)'],
          ],
        },
      },
      {
        heading: 'The Five Tabs Every SBA Credit Committee Expects',
        paragraphs: [
          'Handing over an isolated annual Income Statement triggers an immediate kickback from underwriting. Banks need bottom-up operational proof linking physical capacity and unit prices to monthly cash balances:',
        ],
        bullets: [
          'Sources & Uses Table: shows exact project cost (buildout, equipment, initial inventory, working capital reserve, SBA guarantee fee) balanced to the dollar against borrower equity injection (typically 10% to 20%) and the SBA loan amount.',
          'Assumptions & Unit Drivers: explicit daily customer volume, average ticket, staff headcount by shift, wage rates, payroll taxes (typically 10% to 13% burden), and rent escalation.',
          'Monthly 24-Month + Year-3 Pro Forma P&L: banks want month-by-month seasonality and ramp-up for at least Years 1 and 2, never flat 1/12th straight-line revenue.',
          'Monthly Cash Flow Statement & Minimum Cash Trough: proves working capital covers negative cash burn during pre-opening buildout and months 1 to 6.',
          'Debt Amortization & CapEx Schedule: dynamic PMT principal/interest splits and depreciation schedules flowing cleanly into the 3-year Balance Sheet.',
        ],
      },
      {
        heading: 'Five Spreadsheet Mistakes That Kill Underwriter Confidence',
        paragraphs: [
          'Even strong operators raise avoidable credit questions when their workbook exhibits basic modeling flaws: omitting an owner living-expense salary (causing DSCR to look artificially inflated until global cash flow is run), skipping employer payroll tax and workers-comp burden on wages, modeling 100% revenue capacity in Month 1 on day one of opening, forgetting credit-card merchant processing fees (2.6% to 3.2% of revenue), or leaving hardcoded numbers where formulas should flow.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many years of financial projections does an SBA 7(a) lender require?',
        answer:
          'Standard SBA 7(a) underwriting requires a 2-year minimum (month-by-month for Year 1 and Year 2), and most commercial lenders prefer a full 3-year projection with Year 3 summarized quarterly or annually alongside written assumption notes.',
      },
      {
        question: 'Should my own owner salary be included inside Operating Expenses on the P&L?',
        answer:
          'Yes. If you work full-time in the business and depend on it for personal living expenses, budget a realistic owner salary on the P&L. Otherwise the credit analyst will deduct your personal living expenses manually during Global Cash Flow analysis anyway.',
      },
      {
        question: 'How much working capital should a startup SBA loan include?',
        answer:
          'A practical benchmark is at least 3 to 6 months of fixed operating overhead (rent, base payroll, utilities, insurance, and initial debt service) so your cash balance stays comfortably positive during the opening ramp.',
      },
    ],
  },
  {
    slug: 'coffee-shop-and-restaurant-prime-cost-unit-economics',
    title: 'Coffee Shop & Restaurant Unit Economics: Prime Cost (COGS + Labor) Guide',
    h1: 'Coffee Shop and Restaurant Unit Economics: Keeping Prime Cost Under 60%',
    description:
      'Exact P&L benchmarks for espresso bars, bakeries, and fast-casual restaurants: COGS targets, labor scheduling ratios, occupancy caps, and daily ticket breakeven math.',
    category: 'Food & Hospitality',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'High foot traffic does not guarantee a profitable cafe or fast-casual restaurant. Plenty of busy shops gross $75,000 a month and still lose money because food waste, dairy shrinkage, and bloated afternoon shift staffing quietly push Prime Cost past 68%. Before signing a five-year commercial lease, every hospitality operator needs hard bottom-up math.',
    targetLinks: [
      { label: 'Coffee Shop Financial Model', href: '/coffee-shop-financial-model-template' },
      { label: 'Bakery & Pastry Financial Model', href: '/bakery-pastry-shop-financial-model-template' },
      { label: 'Fast Casual Restaurant Model', href: '/fast-casual-restaurant-financial-model-template' },
    ],
    sections: [
      {
        heading: 'Prime Cost Benchmarks Across Four Hospitality Formats',
        paragraphs: [
          'Prime Cost equals Total Cost of Goods Sold (ingredients, paper cups, lids, napkins, packaging) plus Total Gross Labor (hourly wages, manager salaries, payroll taxes, benefits, and workers comp). Because rent and utilities are fixed once you sign a lease, Prime Cost is the single lever you control every week.',
        ],
        table: {
          headers: ['Concept Type', 'Target COGS %', 'Target Labor %', 'Target Prime Cost', 'Occupancy Ceiling'],
          rows: [
            ['Specialty Coffee Shop / Espresso Bar', '22% to 27%', '26% to 31%', '50% to 56%', '8% to 11%'],
            ['Artisan Bakery / Pastry Shop', '24% to 29%', '28% to 33%', '54% to 60%', '7% to 10%'],
            ['Fast-Casual Restaurant (Counter Service)', '27% to 32%', '25% to 30%', '55% to 60%', '7% to 10%'],
            ['Full-Service Dining + Bar', '28% to 34%', '30% to 35%', '60% to 65%', '6% to 9%'],
          ],
        },
      },
      {
        heading: 'Worked Daily Ticket Breakeven Math for a 1,400 Sq Ft Cafe',
        paragraphs: [
          'Suppose a neighborhood coffee shop carries $16,500 per month in fixed overhead ($6,500 gross rent/NNN, $5,800 manager/base coverage, $1,400 utilities and software, $2,800 debt service, insurance, and marketing). With an average ticket of $9.25 (latte plus pastry attach rate) and variable costs of 31% (25% ingredients/cups, 3% card fees, 3% variable waste/extra peak labor), each transaction leaves a contribution margin of $6.38.',
          'Dividing $16,500 fixed monthly costs by $6.38 contribution per ticket yields 2,586 transactions per month, or roughly 86 paying customers per day across a 30-day operating month just to hit zero cash burn. At 165 customers per day ($45,800/mo revenue), the same shop generates roughly $15,000/mo in store-level operating cash flow before taxes.',
        ],
        bullets: [
          'Raising average check by just $1.10 through pastry bundles, alternative milk upcharges, and grab-and-go retail bags improves annual EBITDA by $40,000+ at 150 tickets/day without adding a single square foot of rent.',
          'Packaging (cups, sleeves, lids, sleeves, straws, bags) typically eats 4% to 6% of total cafe revenue and is frequently omitted from amateur COGS formulas.',
          'Never model third-party delivery apps (DoorDash/Uber Eats) at standard dine-in margin: 22% to 30% marketplace commissions crush profit unless delivery menu prices are marked up accordingly.',
        ],
      },
      {
        heading: 'Modeling Day-Part Seasonality and Pre-Opening Cash Burn',
        paragraphs: [
          'Real food businesses do not hit Month-12 sales on Opening Day, nor do cold-brew sales in July match hot-drink volume in January. A reliable workbook models a 6-to-9 month customer ramp, tracks buildout CapEx (espresso machine, grinder, grease trap, HVAC, signage) on Month 0, and verifies your working capital line survives the quietest winter week.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a healthy net profit margin for an independent coffee shop?',
        answer:
          'Well-managed single-unit coffee shops typically deliver 12% to 18% store-level EBITDA (owner-operated or manager-run) once stabilized past Month 9, provided Prime Cost stays under 56% and occupancy remains under 10% of gross sales.',
      },
      {
        question: 'Should credit card processing fees be placed in COGS or Operating Expenses?',
        answer:
          'Most restaurant accounting standards (USAR) place merchant processing fees (2.6% to 3.3% of sales) as a variable Operating Expense line right below Gross Profit so COGS stays strictly limited to food, beverage, and direct paper packaging.',
      },
      {
        question: 'How much buildout budget per square foot should I model for a coffee shop?',
        answer:
          'Converting a second-generation retail space with existing plumbing generally runs $110 to $200 per square foot including equipment, while raw shell buildouts with new grease traps, electrical upgrades, and HVAC can run $250 to $400+ per square foot depending on city permitting.',
      },
    ],
  },
  {
    slug: 'medspa-gym-dental-clinic-revenue-per-room-modeling',
    title: 'Capacity-Based Financial Modeling for MedSpas, Gyms & Dental Clinics',
    h1: 'Capacity-Based Financial Modeling for MedSpas, Boutique Gyms, and Dental Practices',
    description:
      'Build bottom-up service clinic financial models anchored to treatment rooms, provider hours, utilization ramps, consumable COGS, and equipment financing.',
    category: 'Service & Clinics',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Top-down spreadsheets that assume "we will capture 1% of the local wellness market" fail immediately with lenders and investors. Brick-and-mortar clinics and studios have hard physical ceilings: treatment rooms, dental operatories, or class bikes multiplied by billable hours per week. Modeling from physical capacity upward makes your revenue forecast concrete, defensible, and immediately actionable.',
    targetLinks: [
      { label: 'MedSpa Clinic Financial Model', href: '/medspa-aesthetic-clinic-financial-model-template' },
      { label: 'Gym & Fitness Studio Model', href: '/gym-fitness-studio-financial-model-template' },
      { label: 'Dental Practice Financial Model', href: '/dental-practice-financial-model-template' },
    ],
    sections: [
      {
        heading: 'The Bottom-Up Clinic Capacity Formula',
        paragraphs: [
          'Every appointment-driven clinic follows one core equation: Monthly Gross Revenue = (Active Rooms or Chairs) x (Operating Hours per Month) x (Booked Utilization %) x (Average Revenue per Room-Hour). Separating service tiers matters because injectable appointments have dramatically higher revenue per hour AND higher consumable COGS than laser or facial rooms.',
        ],
        table: {
          headers: ['Service Vertical', 'Core Capacity Unit', 'Stabilized Utilization Target', 'Direct Variable COGS / Lab %'],
          rows: [
            ['Medical Spa (Injectables)', 'Injector room-hours', '60% to 75% (Month 12+)', '28% to 36% (neurotoxin/filler vials) + injector commission'],
            ['Medical Spa (Lasers / RF)', 'Device room-hours', '45% to 65%', '5% to 12% consumables (tips/gel), high fixed lease/CapEx'],
            ['General Dental Practice', 'Operatories (Doctor + Hygiene)', '75% to 85% active chairs', '6% to 9% dental supplies + 7% to 10% lab fees'],
            ['Boutique Fitness / Gym', 'Class spots or recurring members', '55% to 72% avg class fill', 'Low COGS (<5%); instructor payroll + rent drive breakeven'],
          ],
        },
      },
      {
        heading: 'Separating Equipment Debt Service From Operating EBITDA',
        paragraphs: [
          'A frequent modeling error in aesthetic clinics and dental practices is burying $3,500/month laser leases or CBCT scanner payments inside general supplies or omitting principal repayments from cash flow. Keep capital equipment on a dedicated CapEx & Financing schedule so both GAAP EBITDA (before interest and depreciation) and Free Cash Flow (after principal + interest) reconcile cleanly.',
        ],
        bullets: [
          'Model realistic utilization ramp: Month 1 at 20% to 30% booked capacity, climbing smoothly to 65% to 75% by Month 12 as repeat memberships and referrals compound.',
          'Track provider compensation accurately: nurse injectors and associate dentists frequently earn either base plus production percentage (e.g., 25% to 32% of net collections) or tiered commission.',
          'In dental and clinical practices accepting insurance, account for net collection ratio (typically 94% to 97% of adjusted production) and a 30-to-45 day Accounts Receivable lag in Cash Flow.',
        ],
      },
      {
        heading: 'Recurring Memberships as the Cash-Flow Stabilizer',
        paragraphs: [
          'Clinics and boutique gyms that layer monthly membership plans ($129 to $249/month banked credit or unlimited classes) create predictable recurring cash collected on the 1st of every month. Modeling monthly member churn (typically 4% to 7%/month in fitness; 2% to 4% in medspa clubs) prevents overly rosy compounding in Years 2 and 3.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many treatment rooms should a startup medspa budget for?',
        answer:
          'Most profitable independent medspa startups launch with 3 to 4 plumbed treatment rooms (1,400 to 2,200 sq ft): enough room to separate injectables, laser/device work, and facials as utilization grows without carrying oversized Year-1 rent.',
      },
      {
        question: 'How do I model deferred revenue when clients buy multi-session laser packages?',
        answer:
          'Cash hits your bank account in full on sale day (improving Cash Flow), while accrual revenue recognizes as sessions are delivered. For small-business SBA projections, track cash collected transparently and budget clinician commission when sessions are actually performed.',
      },
      {
        question: 'What is a healthy staff payroll percentage for a dental or aesthetic clinic?',
        answer:
          'In general dentistry, non-doctor staff payroll typically targets 24% to 28% of net collections. In medical spas, total clinical plus front-desk payroll (including medical director stipend) generally targets 26% to 33% of net revenue.',
      },
    ],
  },
  {
    slug: 'b2b-saas-ecommerce-cac-ltv-cash-runway-model',
    title: 'SaaS & E-Commerce Cash Flow Modeling: CAC Payback, Inventory & Runway',
    h1: 'SaaS and E-Commerce Financial Modeling: Why Profitable P&Ls Still Run Out of Cash',
    description:
      'Connect CAC payback months, monthly churn, Net Revenue Retention, and Shopify inventory lead times cleanly across P&L, Balance Sheet, and Cash Flow Statements.',
    category: 'SaaS & E-Commerce',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Fast-growing software companies and Shopify DTC brands routinely hit a baffling wall: the Income Statement shows strong positive net profit, yet the checking account drops toward zero right as sales accelerate. The culprit is always working-capital timing. Modeling P&L without a linked Cash Flow Statement blinds founders to the cash trough right before a major growth sprint.',
    targetLinks: [
      { label: 'B2B SaaS Financial Model', href: '/b2b-saas-financial-model-template' },
      { label: 'E-Commerce / Shopify Model', href: '/ecommerce-shopify-brand-financial-model-template' },
      { label: 'Digital Marketing Agency Model', href: '/digital-marketing-agency-financial-model-template' },
    ],
    sections: [
      {
        heading: 'The Two Cash Traps: Paid Acquisition Lag vs. Inventory Prepayment',
        paragraphs: [
          'In B2B SaaS, you pay $1,800 in ad spend and SDR commissions in Month 1 to acquire a $250/month customer. Even with an 82% gross margin ($205/month gross profit), you do not recover that upfront cash until Month 9 (CAC Payback = 8.8 months). Doubling new customer acquisition in Q2 temporarily drains cash balance even while enterprise value soars.',
          'In Shopify e-commerce, the squeeze comes from landed inventory. Ordering 10,000 units from a manufacturer requires a 30% deposit 90 days before delivery and the 70% balance upon freight departure, meaning cash leaves your bank months before COGS ever hits your P&L when units sell.',
        ],
        table: {
          headers: ['Core Metric', 'Healthy B2B SaaS Benchmark', 'Healthy Shopify / DTC Benchmark'],
          rows: [
            ['Gross Margin', '75% to 85% (after hosting, API, support)', '58% to 72% (after landed COGS, 3PL pick/pack, shipping, payment fees)'],
            ['CAC Payback Window', 'Under 12 months (SMB) / Under 18 months (Mid-Market)', 'First-order contribution breakeven or <= 60 days repeat recovery'],
            ['Monthly Logo Churn / Repeat Rate', '< 2.5% monthly logo churn (SMB); < 1% mid-market', '25% to 40%+ 12-month repeat customer rate'],
            ['Primary Working Capital Lever', 'Annual upfront billing discounts (15% to 20% off)', 'Supplier net-30/60 terms & disciplined 60-day inventory turns'],
          ],
        },
      },
      {
        heading: 'Getting Cohort Retention and Contribution Margin Right',
        paragraphs: [
          'Never project SaaS MRR by simply multiplying last month revenue by "+15%". Build a cohort waterfall: Beginning MRR + New MRR + Expansion MRR - Churned MRR = Ending MRR. That structure shows investors instantly how sensitive your Year-3 ARR is to a 1% shift in monthly churn.',
          'For Shopify brands, calculate true Contribution Margin 3 (CM3): Net Revenue minus Landed Product Cost, Fulfillment & Shipping, Payment Processing (2.9% + $0.30), Returns/Refunds allowance, AND Paid Media Spend (MER / blended ROAS). Only what remains after CM3 pays your team salaries, software, and agency retainers.',
        ],
        bullets: [
          'Model blended Marketing Efficiency Ratio (Total Revenue / Total Ad Spend) alongside channel-specific ROAS so organic repeat orders do not mask unprofitable paid cold acquisition.',
          'In SaaS, track AI/LLM inference and cloud-compute costs explicitly inside COGS: heavy token usage can pull an 85% SaaS gross margin down to 68% if unmonitored.',
          'Always run three toggleable scenarios (Base, Conservative, Upside) so you know your exact zero-cash runway date if ad CPA rises 30%.',
        ],
      },
      {
        heading: 'Linking All Three Statements Without Circular Formula Errors',
        paragraphs: [
          'A clean Excel or Google Sheets financial model flows in one direction: Operating Drivers feed Monthly P&L and Working Capital schedules (Inventory, AR, AP, Deferred Revenue); Net Income plus Non-Cash Depreciation plus Working Capital Changes plus Financing/CapEx equals Ending Cash; and Ending Cash balances the Balance Sheet automatically every single month.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What LTV:CAC ratio do seed and Series A SaaS investors expect?',
        answer:
          'Most institutional investors look for an LTV:CAC ratio of at least 3:1 calculated on Gross Margin LTV (not raw revenue LTV), paired with a CAC payback period under 12 to 15 months.',
      },
      {
        question: 'How should Shopify returns and chargebacks be modeled?',
        answer:
          'Deduct a realistic return allowance directly from Gross Sales to calculate Net Revenue (typically 2% to 4% for consumables/beauty, 8% to 18% for apparel/footwear) and budget return-shipping plus restocking loss.',
      },
      {
        question: 'Why does annual upfront SaaS billing transform cash runway?',
        answer:
          'Collecting 12 months of subscription fees upfront immediately covers an 8-to-10 month CAC payback in Month 1, turning customer growth into a self-funding cash engine rather than a working-capital drain.',
      },
    ],
  },
];

export function getFinGuideBySlug(slug: string): FinGuide | undefined {
  return FINMODEL_GUIDES.find((g) => g.slug === slug);
}
