interface NavItem {
  label: string
  active?: boolean
}

interface NavSection {
  title: string
  items: NavItem[]
}

const sections: NavSection[] = [
  {
    title: 'DEBIT PRODUCTS',
    items: [
      { label: 'Savings Account' },
      { label: 'Certificate of Deposit', active: true },
      { label: 'Checking Account' },
      { label: 'MMA' },
    ],
  },
  {
    title: 'CREDIT PRODUCTS',
    items: [
      { label: 'Mortgages & Refinancing' },
      { label: 'Student Loans' },
      { label: 'Auto Loans' },
      { label: 'Personal Loans' },
    ],
  },
]

// Icons
function DebitIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  )
}

function CreditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export default function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 bg-[#111111] flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-4 py-5 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>
        <span className="text-white font-semibold text-base tracking-tight">LendSight</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto space-y-5">
        {sections.map((section) => (
          <div key={section.title}>
            <div className="flex items-center gap-2 px-2 mb-2">
              <span className="text-gray-500">
                {section.title === 'DEBIT PRODUCTS' ? <DebitIcon /> : <CreditIcon />}
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
                {section.title}
              </span>
            </div>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.label}>
                  <button
                    className={`nav-item w-full text-left justify-between ${item.active ? 'active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {item.active && (
                      <span className="text-gray-500">
                        <ChevronRightIcon />
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Location */}
      <div className="px-5 py-4 border-t border-white/10">
        <button className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
          <LocationIcon />
          <span>30318, 30308, 30310</span>
        </button>
      </div>
    </aside>
  )
}
