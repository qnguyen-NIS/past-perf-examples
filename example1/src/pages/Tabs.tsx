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
      <div style={{display:'flex', gap: 20}}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            style={{width: '175px', padding: '8px', 
              border: '1px solid #ddd', borderRadius: '6px 6px 0 0', 
              background: activeTab === index ? '#ddd' : '#fff', cursor: 'pointer'
            }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Show content if tab is active */}
      <div style={{padding: 24, border: '1px solid #c7c7c7'}}>
        {children[activeTab]}
      </div>
    </div>
  )
}
