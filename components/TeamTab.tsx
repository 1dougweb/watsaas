'use client';

import React, { useState } from 'react';
import { useApp, TeamMember } from '../context/AppContext';
import {
  Users,
  Plus,
  Mail,
  UserCheck,
  CheckCircle2,
  GitPullRequest,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

const translations = {
  pt: {
    title: 'Equipe & Distribuição',
    subtitle: 'Gerencie os membros da equipe e configure as regras automáticas de distribuição de novas conversas.',
    teamMembers: 'Membros da Equipe',
    operators: 'Operadores',
    inviteTitle: 'Convidar Atendente',
    successMsg: 'Convite enviado com sucesso para {name}!',
    fullName: 'Nome Completo',
    fullNamePlaceholder: 'Ex: Bernardo Silva',
    corporateEmail: 'Email Corporativo',
    teamRole: 'Papel na Equipe',
    roleAgent: 'Atendente (Vendedor/Suporte)',
    roleManager: 'Gerente (Supervisão)',
    roleAdmin: 'Admin (Acesso Total)',
    sendInvite: 'Enviar Convite',
    autoDistTitle: 'Distribuição Automática',
    autoDistDesc: 'Configure como as novas conversas recebidas via WhatsApp Web ou Evolution API serão distribuídas aos atendentes online.',
    roundRobinTitle: 'Distribuição Circular (Round Robin)',
    roundRobinDesc: 'Rotaciona leads de forma igual entre todos os atendentes online na sequência.',
    leastBusyTitle: 'Menos Ocupado (Least Busy)',
    leastBusyDesc: 'Direciona o novo lead para o atendente que tem o menor número de conversas abertas e ativas.',
    statusOnline: 'Online',
    statusBusy: 'Em Atendimento',
    statusOffline: 'Offline',
  },
  en: {
    title: 'Team & Distribution',
    subtitle: 'Manage team members and configure automatic distribution rules for new conversations.',
    teamMembers: 'Team Members',
    operators: 'Operators',
    inviteTitle: 'Invite Agent',
    successMsg: 'Invitation successfully sent to {name}!',
    fullName: 'Full Name',
    fullNamePlaceholder: 'E.g., John Doe',
    corporateEmail: 'Corporate Email',
    teamRole: 'Team Role',
    roleAgent: 'Agent (Sales/Support)',
    roleManager: 'Manager (Supervision)',
    roleAdmin: 'Admin (Full Access)',
    sendInvite: 'Send Invite',
    autoDistTitle: 'Automatic Distribution',
    autoDistDesc: 'Configure how new conversations received via WhatsApp Web or Evolution API will be distributed to online agents.',
    roundRobinTitle: 'Circular Distribution (Round Robin)',
    roundRobinDesc: 'Rotates leads equally among all online agents in sequence.',
    leastBusyTitle: 'Least Busy',
    leastBusyDesc: 'Directs the new lead to the agent who has the lowest number of open and active conversations.',
    statusOnline: 'Online',
    statusBusy: 'Busy',
    statusOffline: 'Offline',
  },
  es: {
    title: 'Equipo y Distribución',
    subtitle: 'Gestione los miembros del equipo y configure las reglas automáticas de distribución para nuevas conversaciones.',
    teamMembers: 'Miembros del Equipo',
    operators: 'Operadores',
    inviteTitle: 'Invitar Agente',
    successMsg: '¡Invitación enviada con éxito a {name}!',
    fullName: 'Nombre Completo',
    fullNamePlaceholder: 'Ej: Bernardo Silva',
    corporateEmail: 'Correo Corporativo',
    teamRole: 'Rol en el Equipo',
    roleAgent: 'Agente (Ventas/Soporte)',
    roleManager: 'Gerente (Supervisión)',
    roleAdmin: 'Admin (Acceso Total)',
    sendInvite: 'Enviar Invitación',
    autoDistTitle: 'Distribución Automática',
    autoDistDesc: 'Configure cómo se distribuirán las nuevas conversaciones recibidas a través de WhatsApp Web o Evolution API a los agentes en línea.',
    roundRobinTitle: 'Distribución Circular (Round Robin)',
    roundRobinDesc: 'Rota los leads por igual entre todos los agentes en línea en la secuencia.',
    leastBusyTitle: 'Menos Ocupado (Least Busy)',
    leastBusyDesc: 'Dirige el nuevo lead al agente que tiene el menor número de conversaciones abiertas y activas.',
    statusOnline: 'En Línea',
    statusBusy: 'En Atención',
    statusOffline: 'Desconectado',
  }
};

export const TeamTab: React.FC = () => {
  const { teamMembers, setTeamMembers, distributionRule, setDistributionRule, language } = useApp();

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Admin' | 'Gerente' | 'Atendente'>('Atendente');
  const [inviteName, setInviteName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const t = translations[language] || translations.pt;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !inviteName) return;

    const initial = inviteName[0].toUpperCase();
    const newMember: TeamMember = {
      id: 'team-' + Math.random(),
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      status: 'offline',
      avatar: initial,
    };

    setTeamMembers((prev) => [...prev, newMember]);
    setInviteEmail('');
    setInviteName('');
    
    setSuccessMsg(t.successMsg.replace('{name}', inviteName));
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const getStatusDotColor = (status: 'online' | 'ocupado' | 'offline') => {
    if (status === 'online') return 'bg-emerald-500';
    if (status === 'ocupado') return 'bg-amber-500 animate-pulse';
    return 'bg-zinc-400 dark:bg-zinc-650';
  };

  const getStatusText = (status: 'online' | 'ocupado' | 'offline') => {
    if (status === 'online') return t.statusOnline;
    if (status === 'ocupado') return t.statusBusy;
    return t.statusOffline;
  };

  return (
    <div className="flex-grow overflow-y-auto p-8 space-y-8 bg-background text-foreground">
      {/* Top section */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          {t.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Team Directory list */}
        <div className="glass-panel p-6 rounded-xl space-y-6 lg:col-span-2 border border-border shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{t.teamMembers}</h3>
            </div>
            <span className="text-xs bg-muted border border-border text-foreground px-2.5 py-1 rounded-full font-bold">
              {teamMembers.length} {t.operators}
            </span>
          </div>

          <div className="space-y-4">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-lg bg-card border border-border/80 flex items-center justify-between group hover:border-primary/30 transition shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-muted border border-border flex items-center justify-center font-bold text-primary shadow-sm shrink-0 text-sm">
                    {member.avatar}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-foreground">{member.name}</h4>
                    <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{member.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0">
                  <span className="text-[10px] bg-muted border border-border px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider text-muted-foreground">
                    {member.role === 'Atendente' ? t.roleAgent.split(' ')[0] : member.role === 'Gerente' ? t.roleManager.split(' ')[0] : t.roleAdmin.split(' ')[0]}
                  </span>

                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusDotColor(member.status)}`}></div>
                    <span className="text-[10px] text-muted-foreground font-medium w-24">
                      {getStatusText(member.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Invite Form + Distribution Rules */}
        <div className="space-y-8 lg:col-span-1">
          {/* Form: Invite Member */}
          <div className="glass-panel p-6 rounded-xl space-y-6 border border-border shadow-sm">
            <div className="flex items-center gap-2.5 pb-4 border-b border-border">
              <Mail className="w-4.5 h-4.5 text-primary" />
              <h3 className="text-base font-bold text-foreground">{t.inviteTitle}</h3>
            </div>

            {successMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {successMsg}
              </div>
            )}

            <form onSubmit={handleInvite} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.fullName}</label>
                <input
                  type="text"
                  required
                  placeholder={t.fullNamePlaceholder}
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.corporateEmail}</label>
                <input
                  type="email"
                  required
                  placeholder="bernardo@empresa.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.teamRole}</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="Atendente">{t.roleAgent}</option>
                  <option value="Gerente">{t.roleManager}</option>
                  <option value="Admin">{t.roleAdmin}</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-bold transition hover:bg-primary/95 flex items-center justify-center gap-2 active:scale-95 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>{t.sendInvite}</span>
              </button>
            </form>
          </div>

          {/* Distribution Rules Config */}
          <div className="glass-panel p-6 rounded-xl space-y-6 border border-border shadow-sm">
            <div className="flex items-center gap-2.5 pb-4 border-b border-border">
              <GitPullRequest className="w-4.5 h-4.5 text-primary" />
              <h3 className="text-base font-bold text-foreground">{t.autoDistTitle}</h3>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.autoDistDesc}
              </p>

              <div className="space-y-3">
                {/* Rule Option 1 */}
                <div
                  onClick={() => setDistributionRule('round_robin')}
                  className={`p-4 rounded-lg border cursor-pointer transition select-none flex gap-3 ${
                    distributionRule === 'round_robin'
                      ? 'bg-primary/10 border-primary text-foreground'
                      : 'bg-card border-border/80 text-muted-foreground hover:border-primary/30'
                  }`}
                >
                  <input
                    type="radio"
                    checked={distributionRule === 'round_robin'}
                    onChange={() => {}} // handled by click
                    className="accent-primary mt-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold block text-foreground">{t.roundRobinTitle}</span>
                    <span className="text-[10px] text-muted-foreground leading-relaxed block mt-0.5">
                      {t.roundRobinDesc}
                    </span>
                  </div>
                </div>

                {/* Rule Option 2 */}
                <div
                  onClick={() => setDistributionRule('least_busy')}
                  className={`p-4 rounded-lg border cursor-pointer transition select-none flex gap-3 ${
                    distributionRule === 'least_busy'
                      ? 'bg-primary/10 border-primary text-foreground'
                      : 'bg-card border-border/80 text-muted-foreground hover:border-primary/30'
                  }`}
                >
                  <input
                    type="radio"
                    checked={distributionRule === 'least_busy'}
                    onChange={() => {}} // handled by click
                    className="accent-primary mt-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold block text-foreground">{t.leastBusyTitle}</span>
                    <span className="text-[10px] text-muted-foreground leading-relaxed block mt-0.5">
                      {t.leastBusyDesc}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
