'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  MessageSquare,
  GitBranch,
  KanbanSquare,
  Cpu,
  Send,
  Link2,
  Users,
  Wifi,
  WifiOff,
  RefreshCw,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Globe,
  LayoutTemplate,
  CreditCard,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const translations = {
  pt: {
    dashboard: 'Painel',
    inbox: 'Chat Central',
    builder: 'Visual Builder',
    crm: 'CRM Pipeline',
    agents: 'Agentes de IA',
    broadcast: 'Disparos em Massa',
    templates: 'Modelos WABA',
    pricing: 'Planos & Faturas',
    connections: 'Conexões',
    team: 'Equipe & Regras',
    statusOnline: 'Evolution Online',
    statusGenerating: 'Gerando QR Code',
    statusDisconnected: 'Desconectado',
    admin: 'Administrador',
    logout: 'Sair',
  },
  en: {
    dashboard: 'Dashboard',
    inbox: 'Central Chat',
    builder: 'Visual Builder',
    crm: 'CRM Pipeline',
    agents: 'AI Agents',
    broadcast: 'Mass Broadcasts',
    templates: 'WABA Templates',
    pricing: 'Plans & Billing',
    connections: 'Connections',
    team: 'Team & Rules',
    statusOnline: 'Evolution Online',
    statusGenerating: 'Generating QR',
    statusDisconnected: 'Disconnected',
    admin: 'Administrator',
    logout: 'Log Out',
  },
  es: {
    dashboard: 'Panel',
    inbox: 'Chat Central',
    builder: 'Constructor Visual',
    crm: 'Tubería CRM',
    agents: 'Agentes de IA',
    broadcast: 'Envíos Masivos',
    templates: 'Plantillas WABA',
    pricing: 'Planes y Facturas',
    connections: 'Conexiones',
    team: 'Equipo y Reglas',
    statusOnline: 'Evolution Online',
    statusGenerating: 'Generando QR',
    statusDisconnected: 'Desconectado',
    admin: 'Administrador',
    logout: 'Salir',
  }
};

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { 
    evolutionStatus, 
    theme, 
    setTheme, 
    language, 
    setLanguage, 
    sidebarCollapsed, 
    setSidebarCollapsed 
  } = useApp();

  const t = translations[language] || translations.pt;

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'inbox', label: t.inbox, icon: MessageSquare },
    { id: 'builder', label: t.builder, icon: GitBranch },
    { id: 'crm', label: t.crm, icon: KanbanSquare },
    { id: 'agents', label: t.agents, icon: Cpu },
    { id: 'broadcast', label: t.broadcast, icon: Send },
    { id: 'templates', label: t.templates, icon: LayoutTemplate },
    { id: 'pricing', label: t.pricing, icon: CreditCard },
    { id: 'connections', label: t.connections, icon: Link2 },
    { id: 'team', label: t.team, icon: Users },
  ];

  // Helper for evolution connection badge
  const getStatusBadge = () => {
    if (sidebarCollapsed) {
      const colorClass = 
        evolutionStatus === 'CONECTADO' 
          ? 'bg-emerald-500' 
          : evolutionStatus === 'GERANDO_QR' 
          ? 'bg-amber-500 animate-pulse' 
          : 'bg-zinc-500';
      return (
        <div 
          onClick={() => setActiveTab('connections')}
          className={`w-3.5 h-3.5 rounded-full ${colorClass} cursor-pointer border border-border shadow-sm`}
          title={
            evolutionStatus === 'CONECTADO' 
              ? t.statusOnline 
              : evolutionStatus === 'GERANDO_QR' 
              ? t.statusGenerating 
              : t.statusDisconnected
          }
        />
      );
    }

    switch (evolutionStatus) {
      case 'CONECTADO':
        return (
          <div 
            onClick={() => setActiveTab('connections')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 cursor-pointer transition hover:bg-emerald-500/20"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 pulse-emerald"></div>
            <span>{t.statusOnline}</span>
          </div>
        );
      case 'GERANDO_QR':
        return (
          <div 
            onClick={() => setActiveTab('connections')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 cursor-pointer transition hover:bg-amber-500/20"
          >
            <RefreshCw className="w-3 h-3 animate-spin text-amber-500" />
            <span>{t.statusGenerating}</span>
          </div>
        );
      default:
        return (
          <div 
            onClick={() => setActiveTab('connections')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-muted border border-border text-muted-foreground cursor-pointer transition hover:bg-muted/80"
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span>{t.statusDisconnected}</span>
          </div>
        );
    }
  };

  return (
    <aside className={`border-r border-border bg-card text-card-foreground flex flex-col h-full shrink-0 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Brand Logo */}
      <div className={`h-16 flex items-center border-b border-border bg-card/10 select-none group transition-all ${sidebarCollapsed ? 'justify-center px-4' : 'px-6'}`}>
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary shadow-sm border border-primary/20 transition-all group-hover:scale-105 group-hover:bg-primary/20">
            <MessageSquare className="h-5 w-5 animate-pulse text-primary" />
          </div>
          {!sidebarCollapsed && (
            <div>
              <span className="font-bold text-base tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent group-hover:text-primary transition-colors">
                WhatsAss
              </span>
              <p className="text-[8px] text-muted-foreground font-semibold tracking-wider uppercase -mt-0.5">CRM & Automação</p>
            </div>
          )}
        </div>
      </div>

      {/* Connection Indicator */}
      <div className={`py-4 border-b border-border flex justify-center ${sidebarCollapsed ? 'px-2' : 'px-5'}`}>
        {getStatusBadge()}
      </div>

      {/* Nav Menu Items */}
      <nav className={`flex-1 py-5 space-y-1 overflow-y-auto ${sidebarCollapsed ? 'px-2' : 'px-3'}`}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={sidebarCollapsed ? item.label : undefined}
              className={`w-full flex items-center py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                sidebarCollapsed ? 'justify-center px-0' : 'px-4 gap-2.5'
              } ${
                isActive
                  ? 'bg-primary/15 text-primary font-semibold'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile Section */}
      <div className={`border-t border-border bg-muted/30 ${sidebarCollapsed ? 'p-2.5' : 'p-4'}`}>
        {/* User Card */}
        <div className={`flex items-center rounded-lg bg-card border border-border ${sidebarCollapsed ? 'justify-center p-1.5' : 'p-2 gap-3'}`}>
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-white shadow-sm shrink-0">
            T
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">Thiago</p>
              <p className="text-[9px] text-primary font-medium">{t.admin}</p>
            </div>
          )}
          {!sidebarCollapsed && (
            <button 
              className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-red-500 transition"
              title={t.logout}
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Theme and Language Selection Controls */}
        {!sidebarCollapsed ? (
          <div className="mt-3.5 space-y-2 border-t border-border/60 pt-3">
            {/* Language Selector */}
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="flex-1 text-[11px] font-medium bg-card border border-border rounded-md px-2 py-1 focus:outline-none focus:border-primary text-foreground cursor-pointer"
              >
                <option value="pt">Português (PT)</option>
                <option value="en">English (EN)</option>
                <option value="es">Español (ES)</option>
              </select>
            </div>

            {/* Theme Selector */}
            <div className="flex items-center justify-between border-t border-border/40 pt-2 text-[11px] font-medium text-muted-foreground">
              <span>Tema</span>
              <div className="flex items-center gap-1 bg-muted p-0.5 rounded-md border border-border">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-1 rounded-sm ${theme === 'light' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
                  title="Modo Claro"
                >
                  <Sun className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-1 rounded-sm ${theme === 'dark' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
                  title="Modo Escuro"
                >
                  <Moon className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex flex-col items-center gap-2 pt-2 border-t border-border/60">
            {/* Collapsed Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-1.5 rounded-md bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              title={theme === 'light' ? 'Modo Escuro' : 'Modo Claro'}
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>

            {/* Collapsed Language Toggle Cycle */}
            <button
              onClick={() => {
                const nextLang = language === 'pt' ? 'en' : language === 'en' ? 'es' : 'pt';
                setLanguage(nextLang);
              }}
              className="p-1.5 rounded-md bg-card border border-border text-[10px] font-bold text-muted-foreground hover:text-foreground hover:bg-muted uppercase"
              title="Mudar Idioma"
            >
              {language}
            </button>
          </div>
        )}

        {/* Sidebar Collapse Toggle Button */}
        <div className="mt-3 flex justify-center">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="flex items-center justify-center p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted border border-border w-full bg-card"
            title={sidebarCollapsed ? "Expandir" : "Recolher"}
          >
            {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </aside>
  );
};
