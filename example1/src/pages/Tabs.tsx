import { useState, ReactNode } from 'react'

type TabsProps = {
  tabs: string[];
  children: ReactNode[];
}

export default function Tabs ({ tabs, children }: TabsProps) {

  // First tab is active by default
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}>
            {tab}
          </button>
        ))}
      </div>

      {/* If tab is active */}
      <div>
        {children[activeTab]}
      </div>
    </div>
  )
}
