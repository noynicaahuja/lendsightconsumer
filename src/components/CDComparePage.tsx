interface BankRow {
  name: string
  logoColor: string
  logoInitials: string
  apy: string
  interest: string
  relationshipRate: string
  withdrawalPenalty: string
}

const banks: BankRow[] = [
  {
    name: 'Bank of America',
    logoColor: '#CC0000',
    logoInitials: 'BA',
    apy: '2.3% - 4.1%',
    interest: '2.6% - 4.1%',
    relationshipRate: '2.4% - 4.2%',
    withdrawalPenalty: '7 days of interest',
  },
  {
    name: 'JP Morgan Chase',
    logoColor: '#1A3A6E',
    logoInitials: 'JP',
    apy: '2.6% - 3.5%',
    interest: '2.6% - 3.6%',
    relationshipRate: '2.7% - 3.6%',
    withdrawalPenalty: '60 - 90 days of interest',
  },
  {
    name: 'Wells Fargo',
    logoColor: '#CC0000',
    logoInitials: 'WF',
    apy: '2.3% - 3.1%',
    interest: '2.3% - 4.1%',
    relationshipRate: '2.4% - 3.2%',
    withdrawalPenalty: '90 days of interest',
  },
  {
    name: 'Ameris Bank',
    logoColor: '#1B4D8E',
    logoInitials: 'AB',
    apy: '2.3% - 3.1%',
    interest: '2.4% - 3.2%',
    relationshipRate: '2.5% - 3.3%',
    withdrawalPenalty: '22 days of interest',
  },
  {
    name: 'Truist Bank',
    logoColor: '#4E2B8C',
    logoInitials: 'TB',
    apy: '2.4% - 3.6%',
    interest: '2.4% - 3.7%',
    relationshipRate: '2.5% - 3.7%',
    withdrawalPenalty: '90 days of interest',
  },
  {
    name: 'Citibank',
    logoColor: '#003B8E',
    logoInitials: 'CB',
    apy: '1.5% - 2.1%',
    interest: '1.3% - 2.2%',
    relationshipRate: '1.6% - 2.3%',
    withdrawalPenalty: '90 days of interest',
  },
  {
    name: "Georgia's Own",
    logoColor: '#2A7A2A',
    logoInitials: 'GO',
    apy: '4.1% - 4.2%',
    interest: '4.1% - 4.2%',
    relationshipRate: '4.2% - 4.3%',
    withdrawalPenalty: '90 days of interest',
  },
  {
    name: 'Delta Community',
    logoColor: '#006B8E',
    logoInitials: 'DC',
    apy: '3.8% - 4.0%',
    interest: '3.8% - 4.0%',
    relationshipRate: '4.0% - 4.1%',
    withdrawalPenalty: '90 days of interest',
  },
]

const suggestions = [
  'Who has lowest APR?',
  'Who has lowest APR?',
  'Who has lowest APR?',
]

// ---------- Sub-components ----------

function ChevronDownIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function SortIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="6" y1="12" x2="18" y2="12" />
      <line x1="9" y1="18" x2="15" y2="18" />
    </svg>
  )
}

function AISparkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function TrendUpIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function FilterBar() {
  const pills = [
    { label: 'Fixed CD', bg: 'bg-[#C98B1A]' },
    { label: 'Fixed CD', bg: 'bg-[#B54030]' },
    { label: 'Fixed CD', bg: 'bg-[#4E6820]' },
  ]

  return (
    <div className="flex items-center gap-2.5 px-6 py-3 border-b border-gray-100">
      <div className="flex items-center gap-2 flex-1">
        {pills.map((pill, i) => (
          <button key={i} className={`filter-pill ${pill.bg} text-xs`}>
            <span>{pill.label}</span>
            <ChevronDownIcon />
          </button>
        ))}
      </div>
      <button className="flex items-center gap-1.5 text-sm text-gray-600 font-medium border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
        <SortIcon />
        <span>Sort By</span>
        <ChevronDownIcon />
      </button>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  bank: string
  delta: string
}

function StatCard({ label, value, bank, delta }: StatCardProps) {
  return (
    <div className="stat-card border border-gray-200 rounded-xl px-4 py-3 min-w-[148px]">
      <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-[10px] font-semibold px-1.5 py-0.5 rounded-full mb-2">
        <TrendUpIcon />
        {delta}
      </span>
      <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
      <p className="text-2xl font-bold text-gray-900 leading-tight">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{bank}</p>
    </div>
  )
}

function AISearchBar() {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <AISparkIcon />
      </div>
      <input
        type="text"
        placeholder="Ask AI a question..."
        className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:bg-white transition-colors"
      />
    </div>
  )
}

function BankLogo({ color, initials }: { color: string; initials: string }) {
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  )
}

function ComparisonTable() {
  const headers = ['BANK NAME', 'APY', 'INTEREST', 'RELATIONSHIP RATE', 'WITHDRAWAL PENALTY']

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            {headers.map((h) => (
              <th
                key={h}
                className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 tracking-wider bg-gray-50"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {banks.map((bank, i) => (
            <tr
              key={bank.name}
              className={`table-row-hover border-b border-gray-100 last:border-0 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-white'}`}
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <BankLogo color={bank.logoColor} initials={bank.logoInitials} />
                  <span className="font-medium text-gray-900 text-sm">{bank.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-gray-700">{bank.apy}</td>
              <td className="px-4 py-3 text-gray-700">{bank.interest}</td>
              <td className="px-4 py-3 text-gray-700">{bank.relationshipRate}</td>
              <td className="px-4 py-3 text-gray-700">{bank.withdrawalPenalty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---------- Main page ----------

export default function CDComparePage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <FilterBar />

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {/* Header row: title+summary on left, stat cards on right */}
        <div className="flex items-start justify-between gap-6 mb-5">
          {/* Left: title + AI summary */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Compare CD Rates</h1>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl">
              Bank of America and JP Morgan Chase offer the highest competitive rates in Fulton
              county, which are upto 1% more than other banks in the region.
            </p>
          </div>

          {/* Right: stat cards */}
          <div className="flex gap-3 flex-shrink-0">
            <StatCard label="Best APY" value="4.2%" bank="Georgia's Own" delta="+0.2%" />
            <StatCard label="Lowest Penalty" value="7 days" bank="Wells Fargo" delta="+0.2%" />
          </div>
        </div>

        {/* AI search */}
        <div className="mb-3">
          <AISearchBar />
        </div>

        {/* Suggestion chips */}
        <div className="flex items-center gap-2 mb-5">
          {suggestions.map((s, i) => (
            <button
              key={i}
              className="text-xs text-gray-600 border border-gray-200 rounded-full px-3 py-1 hover:bg-gray-50 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Table */}
        <ComparisonTable />
      </div>
    </div>
  )
}
