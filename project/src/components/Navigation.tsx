interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const tabs = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'SERVICES' },
    { id: 'affiliations', label: 'AFFILIATIONS' },
    { id: 'faq', label: 'FREQUENTLY ASKED QUESTIONS' },
    { id: 'contact', label: 'CONTACT US' },
    { id: 'people', label: 'OUR PEOPLE' },
  ];

  return (
    <nav className="bg-red-700 shadow-lg sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white tracking-wide">
              SABER LOGISTICS
            </h1>
          </div>

          <div className="hidden lg:flex items-center space-x-1 ml-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-red-700 bg-white rounded-md'
                    : 'text-white hover:text-blue-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => {
                const menu = document.getElementById('mobile-menu');
                menu?.classList.toggle('hidden');
              }}
              className="text-white hover:text-blue-200 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className="hidden lg:hidden bg-red-800">
        <div className="px-2 pt-2 pb-3 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className={`block w-full text-left px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-red-700 bg-white rounded-md'
                  : 'text-white hover:text-blue-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
