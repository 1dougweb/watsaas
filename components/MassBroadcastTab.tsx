'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Send,
  Plus,
  Play,
  Pause,
  AlertCircle,
  Tag,
  Clock,
  Sparkles,
  Terminal,
  RefreshCw,
  GitBranch,
} from 'lucide-react';

const translations = {
  pt: {
    title: 'Disparos em Massa',
    subtitle: 'Envie campanhas automatizadas e personalizadas para sua base com controle de delay anti-banimento.',
    createBtn: 'Criar Campanha',
    registeredCamps: 'Campanhas Registradas',
    noCamps: 'Nenhuma campanha criada.',
    tagLabel: 'Tag',
    statusLabels: {
      running: 'Executando',
      completed: 'Sucesso',
      paused: 'Pausada',
      draft: 'Rascunho',
    },
    broadcasts: 'disparos',
    selectTelemetry: 'Selecione uma campanha registrada na barra esquerda para ver a telemetria.',
    audience: 'Público',
    antiban: 'Delay anti-ban',
    antibanYes: 'Sim (Média 2.5s)',
    pauseBtn: 'Pausar Disparos',
    resumeBtn: 'Retomar Disparos',
    shootNowBtn: 'Disparar Agora',
    broadcastsCompleted: 'Disparos Concluídos',
    attachedToBot: 'Acoplado ao Bot',
    attachedFlow: 'Fluxo Acoplado',
    onlyMessage: 'Apenas Mensagem',
    textTemplate: 'Template de Texto',
    liveTerminal: 'Terminal de Processamento Live (Evolution Webhook Stream)',
    waitingResponse: 'Aguardando resposta do servidor da API...',
    modalTitle: 'Criar Nova Campanha de Disparos',
    campaignName: 'Nome da Campanha',
    namePlaceholder: 'Ex: Disparo Lançamento Maio',
    filterTag: 'Filtrar Leads por Tag',
    leadsCount: 'leads',
    attachFlow: 'Acoplar Fluxo Bot (Pós-envio)',
    noneMessageOnly: 'Nenhum - Enviar apenas mensagem',
    sendMsgLabel: 'Mensagem de Envio',
    msgPlaceholder: 'Olá {name}! Como vai?',
    helpTip: 'O WhatsAss substituirá automaticamente {name} pelo nome correspondente de cada lead durante o envio, gerando extrema personalização.',
    cancelBtn: 'Cancelar',
    saveBtn: 'Salvar Campanha',
  },
  en: {
    title: 'Mass Broadcasts',
    subtitle: 'Send automated and personalized campaigns to your list with anti-ban delay control.',
    createBtn: 'Create Campaign',
    registeredCamps: 'Registered Campaigns',
    noCamps: 'No campaigns created.',
    tagLabel: 'Tag',
    statusLabels: {
      running: 'Running',
      completed: 'Completed',
      paused: 'Paused',
      draft: 'Draft',
    },
    broadcasts: 'broadcasts',
    selectTelemetry: 'Select a registered campaign on the left bar to view telemetry.',
    audience: 'Audience',
    antiban: 'Anti-ban delay',
    antibanYes: 'Yes (Avg 2.5s)',
    pauseBtn: 'Pause Broadcast',
    resumeBtn: 'Resume Broadcast',
    shootNowBtn: 'Shoot Now',
    broadcastsCompleted: 'Broadcasts Completed',
    attachedToBot: 'Attached to Bot',
    attachedFlow: 'Attached Flow',
    onlyMessage: 'Only Message',
    textTemplate: 'Text Template',
    liveTerminal: 'Live Processing Terminal (Evolution Webhook Stream)',
    waitingResponse: 'Waiting for API server response...',
    modalTitle: 'Create New Broadcast Campaign',
    campaignName: 'Campaign Name',
    namePlaceholder: 'E.g., May Launch Campaign',
    filterTag: 'Filter Leads by Tag',
    leadsCount: 'leads',
    attachFlow: 'Attach Bot Flow (Post-send)',
    noneMessageOnly: 'None - Send message only',
    sendMsgLabel: 'Outgoing Message',
    msgPlaceholder: 'Hello {name}! How are you?',
    helpTip: 'WhatsAss will automatically replace {name} with the corresponding name of each lead during sending, creating extreme personalization.',
    cancelBtn: 'Cancel',
    saveBtn: 'Save Campaign',
  },
  es: {
    title: 'Envíos Masivos',
    subtitle: 'Envíe campañas automatizadas y personalizadas a su base con control de retraso anti-bloqueo.',
    createBtn: 'Crear Campaña',
    registeredCamps: 'Campañas Registradas',
    noCamps: 'Ninguna campaña creada.',
    tagLabel: 'Etiqueta',
    statusLabels: {
      running: 'Ejecutando',
      completed: 'Éxito',
      paused: 'Pausada',
      draft: 'Borrador',
    },
    broadcasts: 'envíos',
    selectTelemetry: 'Seleccione una campaña registrada en la barra izquierda para ver la telemetría.',
    audience: 'Público',
    antiban: 'Retraso anti-bloqueo',
    antibanYes: 'Sí (Promedio 2.5s)',
    pauseBtn: 'Pausar Envíos',
    resumeBtn: 'Reanudar Envíos',
    shootNowBtn: 'Enviar Ahora',
    broadcastsCompleted: 'Envíos Completados',
    attachedToBot: 'Vinculado al Bot',
    attachedFlow: 'Flujo Vinculado',
    onlyMessage: 'Solo Mensaje',
    textTemplate: 'Plantilla de Texto',
    liveTerminal: 'Terminal de Procesamiento en Vivo (Evolution Webhook Stream)',
    waitingResponse: 'Esperando respuesta del servidor API...',
    modalTitle: 'Crear Nueva Campaña de Envíos',
    campaignName: 'Nombre de la Campaña',
    namePlaceholder: 'Ej: Envío Lanzamiento Mayo',
    filterTag: 'Filtrar Leads por Etiqueta',
    leadsCount: 'leads',
    attachFlow: 'Vincular Flujo Bot (Post-envío)',
    noneMessageOnly: 'Ninguno - Enviar solo mensaje',
    sendMsgLabel: 'Mensaje de Envío',
    msgPlaceholder: '¡Hola {name}! ¿Cómo estás?',
    helpTip: 'WhatsAss reemplazará automáticamente {name} con el nombre correspondiente de cada cliente potencial durante el envío, lo que genera una personalización extrema.',
    cancelBtn: 'Cancelar',
    saveBtn: 'Guardar Campaña',
  }
};

export const MassBroadcastTab: React.FC = () => {
  const { contacts, campaigns, setCampaigns, flows, runCampaign, language } = useApp();

  const [activeCampId, setActiveCampId] = useState(campaigns[0]?.id || '');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Campaign Form States
  const [newName, setNewName] = useState('');
  const [newMessage, setNewMessage] = useState('Olá {name}! Tudo bem? Veja nossas condições especiais de hoje!');
  const [newTargetTag, setNewTargetTag] = useState('Lead Quente');
  const [newFlowId, setNewFlowId] = useState('');

  const t = translations[language] || translations.pt;

  // Extract unique tags for dropdown
  const allTags = Array.from(new Set(contacts.flatMap((c) => c.tags)));

  // Retrieve active campaign
  const activeCampaign = campaigns.find((c) => c.id === activeCampId) || null;

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    // Count target list
    const targets = contacts.filter((c) => c.tags.includes(newTargetTag));

    const newCamp = {
      id: 'camp-' + Math.random().toString(36).substr(2, 9),
      name: newName,
      message: newMessage,
      status: 'draft' as const,
      progress: 0,
      targetTag: newTargetTag,
      sentCount: 0,
      totalCount: targets.length,
      failedCount: 0,
      flowId: newFlowId || null,
      logs: ['Campanha de disparos criada em modo Rascunho.'],
      createdAt: new Date().toISOString(),
    };

    setCampaigns((prev) => [newCamp, ...prev]);
    setActiveCampId(newCamp.id);
    setShowAddModal(false);
    
    // reset form
    setNewName('');
    setNewFlowId('');
  };

  const handleStartCampaign = async (id: string) => {
    runCampaign(id);
  };

  const handlePauseCampaign = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: 'paused',
              logs: [...c.logs, 'Campanha pausada pelo operador.'],
            }
          : c
      )
    );
  };

  return (
    <div className="flex-grow overflow-y-auto p-8 space-y-8 bg-background text-foreground">
      {/* Top Section */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t.subtitle}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-white py-2.5 px-4 rounded-lg text-sm font-bold transition hover:bg-primary/95 flex items-center gap-2 active:scale-95 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>{t.createBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Campaigns List Directory */}
        <div className="glass-panel p-6 rounded-xl space-y-4 lg:col-span-1 border border-border">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground pb-2 border-b border-border">
            {t.registeredCamps}
          </h3>
          <div className="space-y-3">
            {campaigns.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-6">{t.noCamps}</p>
            ) : (
              campaigns.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setActiveCampId(c.id)}
                  className={`p-4 rounded-xl cursor-pointer border transition-all duration-200 ${
                    c.id === activeCampId
                      ? 'bg-primary/10 border-primary/50 text-foreground shadow-sm'
                      : 'bg-card border-border/80 text-muted-foreground hover:border-primary/30 hover:bg-muted/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="min-w-0 flex-1 mr-2">
                      <h4 className="text-xs font-bold truncate text-foreground">{c.name}</h4>
                      <p className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Tag className="w-2.5 h-2.5 shrink-0" />
                        {c.targetTag}
                      </p>
                    </div>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded-md font-extrabold uppercase tracking-wider shrink-0 ${
                      c.status === 'running'
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                        : c.status === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        : c.status === 'paused'
                        ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        : 'bg-muted text-muted-foreground border border-border'
                    }`}>
                      {t.statusLabels[c.status]}
                    </span>
                  </div>

                  {/* Date created */}
                  {c.createdAt && (
                    <p className="text-[9px] text-muted-foreground/70 flex items-center gap-1 mb-2">
                      <Clock className="w-2.5 h-2.5 shrink-0" />
                      {new Date(c.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  )}

                  {/* Sent / Failed stats badges */}
                  {c.status !== 'draft' && (
                    <div className="flex gap-2 mb-2">
                      <span className="text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                        ✓ {c.sentCount}
                      </span>
                      {c.failedCount > 0 && (
                        <span className="text-[9px] font-bold text-red-500 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-md">
                          ✗ {c.failedCount}
                        </span>
                      )}
                      <span className="text-[9px] text-muted-foreground bg-muted border border-border px-2 py-0.5 rounded-md">
                        / {c.totalCount}
                      </span>
                    </div>
                  )}

                  {/* Minimized Progress bar */}
                  {c.status !== 'draft' && (
                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-muted border border-border rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${c.status === 'completed' ? 'bg-emerald-500' : 'bg-primary'}`}
                          style={{ width: `${c.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[8px] text-muted-foreground font-mono">
                        <span>{c.progress}%</span>
                        <span>{c.sentCount}/{c.totalCount} {t.broadcasts}</span>
                      </div>
                    </div>
                  )}
                 </div>
               ))
            )}
          </div>
        </div>

        {/* Right Column: Campaign Active Details & Progress Terminal */}
        <div className="glass-panel p-6 rounded-xl lg:col-span-2 flex flex-col justify-between min-h-[500px] border border-border">
          {activeCampaign ? (
            <div className="flex-grow flex flex-col justify-between space-y-6">
              {/* Header and Controls */}
              <div className="flex justify-between items-start pb-4 border-b border-border">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{activeCampaign.name}</h3>
                  <div className="flex gap-2.5 mt-1">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Tag className="w-3 h-3 text-primary" />
                      {t.audience}: <strong className="text-foreground">{activeCampaign.targetTag}</strong>
                    </span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3 text-primary" />
                      {t.antiban}: <strong className="text-foreground">{t.antibanYes}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {activeCampaign.status === 'running' ? (
                    <button
                      onClick={() => handlePauseCampaign(activeCampaign.id)}
                      className="bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/20 px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>{t.pauseBtn}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartCampaign(activeCampaign.id)}
                      disabled={activeCampaign.status === 'completed'}
                      className="bg-primary disabled:opacity-40 disabled:pointer-events-none text-white px-4 py-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition hover:bg-primary/95 active:scale-95 shadow-sm cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{activeCampaign.status === 'paused' ? t.resumeBtn : t.shootNowBtn}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Panel details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg bg-muted border border-border/80 space-y-1">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{t.broadcastsCompleted}</span>
                  <p className="text-2xl font-bold text-foreground font-mono">
                    {activeCampaign.sentCount} <span className="text-muted-foreground text-xs">/ {activeCampaign.totalCount || contacts.filter(c=>c.tags.includes(activeCampaign.targetTag)).length}</span>
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted border border-border/80 space-y-1">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{t.attachedToBot}</span>
                  <p className="text-xs font-semibold text-primary truncate mt-1 flex items-center gap-1">
                    <GitBranch className="w-3.5 h-3.5 text-primary" />
                    {activeCampaign.flowId ? flows.find(f=>f.id === activeCampaign.flowId)?.name || t.attachedFlow : t.onlyMessage}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted border border-border/80 space-y-1">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{t.textTemplate}</span>
                  <p className="text-[10px] text-foreground italic truncate mt-1">"{activeCampaign.message}"</p>
                </div>
              </div>

              {/* Live Terminal Logs for WOW factor */}
              <div className="flex-1 flex flex-col space-y-2">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-primary" />
                  {t.liveTerminal}
                </span>
                
                <div className="flex-1 h-48 bg-card border border-border rounded-lg p-4 font-mono text-[10px] overflow-y-auto text-foreground space-y-1.5 shadow-inner">
                  {activeCampaign.logs.map((log, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-primary shrink-0 font-bold">$</span>
                      <p className={log.includes('Erro') || log.includes('Error') ? 'text-red-600 dark:text-red-400' : log.includes('sucesso') || log.includes('success') || log.includes('finalizada') || log.includes('completed') ? 'text-primary font-semibold' : 'text-muted-foreground'}>
                        {log}
                      </p>
                    </div>
                  ))}
                  {activeCampaign.status === 'running' && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-primary font-bold shrink-0">$</span>
                      <RefreshCw className="w-3 h-3 animate-spin text-muted-foreground" />
                      <span>{t.waitingResponse}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center space-y-2 py-12">
              <AlertCircle className="w-8 h-8 text-muted-foreground/40" />
              <p className="text-xs text-muted-foreground">{t.selectTelemetry}</p>
            </div>
          )}
        </div>
      </div>

      {/* Campaign Creation Dialog Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 dark:bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg bg-card p-6 rounded-lg border border-border space-y-6 shadow-lg">
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{t.modalTitle}</h3>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.campaignName}</label>
                <input
                  type="text"
                  required
                  placeholder={t.namePlaceholder}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.filterTag}</label>
                  <select
                    value={newTargetTag}
                    onChange={(e) => setNewTargetTag(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {allTags.map((tag) => (
                      <option key={tag} value={tag}>
                        {tag} ({contacts.filter((c) => c.tags.includes(tag)).length} {t.leadsCount})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.attachFlow}</label>
                  <select
                    value={newFlowId}
                    onChange={(e) => setNewFlowId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:border-primary cursor-pointer font-medium"
                  >
                    <option value="">{t.noneMessageOnly}</option>
                    {flows.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} (Keyword: {f.triggerKeyword})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.sendMsgLabel}</label>
                <textarea
                  required
                  rows={4}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={t.msgPlaceholder}
                  className="w-full p-4 border border-border rounded-lg text-xs bg-background text-foreground focus:outline-none focus:border-primary resize-none leading-relaxed shadow-sm"
                />
                <p className="text-[9px] text-muted-foreground leading-relaxed">
                  💡 *{t.helpTip}*
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 border border-border bg-muted text-muted-foreground py-2.5 rounded-lg text-sm font-semibold hover:bg-muted/80 transition cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition shadow-sm cursor-pointer"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
