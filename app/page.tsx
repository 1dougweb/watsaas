'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { DashboardTab } from '@/components/DashboardTab';
import { InboxTab } from '@/components/InboxTab';
import { FlowBuilderTab } from '@/components/FlowBuilderTab';
import { CrmTab } from '@/components/CrmTab';
import { AiAgentsTab } from '@/components/AiAgentsTab';
import { MassBroadcastTab } from '@/components/MassBroadcastTab';
import { ConnectionsTab } from '@/components/ConnectionsTab';
import { TeamTab } from '@/components/TeamTab';
import { TemplatesTab } from '@/components/TemplatesTab';
import { PricingTab } from '@/components/PricingTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { theme } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'inbox':
        return <InboxTab />;
      case 'builder':
        return <FlowBuilderTab />;
      case 'crm':
        return <CrmTab />;
      case 'agents':
        return <AiAgentsTab />;
      case 'broadcast':
        return <MassBroadcastTab />;
      case 'templates':
        return <TemplatesTab />;
      case 'pricing':
        return <PricingTab />;
      case 'connections':
        return <ConnectionsTab />;
      case 'team':
        return <TeamTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground font-sans antialiased">
      {/* Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace content */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">
        {renderActiveTab()}
      </main>
    </div>
  );
}
