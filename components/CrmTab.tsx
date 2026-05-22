'use client';

import React, { useState } from 'react';
import { useApp, Contact } from '../context/AppContext';
import {
  Plus,
  Phone,
  Tag,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Clock,
  MoreHorizontal,
  Trash2,
  Calendar,
  User,
  MessageCircle,
  Eye,
  EyeOff,
  UserCheck,
} from 'lucide-react';

const translations = {
  pt: {
    title: 'CRM Pipeline',
    subtitle: 'Acompanhe a evolução de seus contatos e leads WhatsApp no funil Kanban.',
    newLead: 'Novo Lead',
    noLeads: 'Nenhum lead nesta etapa',
    backward: 'Recuar etapa',
    forward: 'Avançar etapa',
    addTitle: 'Adicionar Novo Lead ao CRM',
    fullName: 'Nome Completo',
    fullNamePlaceholder: 'Ex: Carlos Magno',
    phone: 'WhatsApp / Celular',
    phonePlaceholder: 'Ex: 5511999998888',
    emailOptional: 'Email (Opcional)',
    tagOrigin: 'Tag de Origem',
    cancel: 'Cancelar',
    createLead: 'Criar Lead',
    openChat: 'Abrir no Chat Central',
    toggleTime: 'Alternar Tempo na Etapa',
    deleteLead: 'Excluir Lead',
    daysInStage: 'dias na etapa',
    todayInStage: 'adicionado hoje',
    stages: {
      'Novos Leads': 'Novos Leads',
      'Contato Inicial': 'Contato Inicial',
      'Qualificados': 'Qualificados',
      'Proposta': 'Proposta',
      'Ganhos': 'Ganhos',
    }
  },
  en: {
    title: 'CRM Pipeline',
    subtitle: 'Track the evolution of your WhatsApp contacts and leads in the Kanban funnel.',
    newLead: 'New Lead',
    noLeads: 'No leads in this stage',
    backward: 'Move backward',
    forward: 'Move forward',
    addTitle: 'Add New Lead to CRM',
    fullName: 'Full Name',
    fullNamePlaceholder: 'E.g., John Doe',
    phone: 'WhatsApp / Mobile',
    phonePlaceholder: 'E.g., 5511999998888',
    emailOptional: 'Email (Optional)',
    tagOrigin: 'Origin Tag',
    cancel: 'Cancel',
    createLead: 'Create Lead',
    openChat: 'Open in Central Chat',
    toggleTime: 'Toggle Time in Stage',
    deleteLead: 'Delete Lead',
    daysInStage: 'days in stage',
    todayInStage: 'added today',
    stages: {
      'Novos Leads': 'New Leads',
      'Contato Inicial': 'Initial Contact',
      'Qualificados': 'Qualified',
      'Proposta': 'Proposal',
      'Ganhos': 'Won',
    }
  },
  es: {
    title: 'Tubería CRM',
    subtitle: 'Siga la evolución de sus contactos y leads de WhatsApp en el embudo Kanban.',
    newLead: 'Nuevo Lead',
    noLeads: 'Ningún lead en esta etapa',
    backward: 'Retroceder etapa',
    forward: 'Avanzar etapa',
    addTitle: 'Agregar Nuevo Lead al CRM',
    fullName: 'Nombre Completo',
    fullNamePlaceholder: 'Ej: Carlos Magno',
    phone: 'WhatsApp / Celular',
    phonePlaceholder: 'Ej: 5511999998888',
    emailOptional: 'Correo (Opcional)',
    tagOrigin: 'Etiqueta de Origen',
    cancel: 'Cancelar',
    createLead: 'Crear Lead',
    openChat: 'Abrir en Chat Central',
    toggleTime: 'Alternar Tiempo en Etapa',
    deleteLead: 'Eliminar Lead',
    daysInStage: 'días en etapa',
    todayInStage: 'añadido hoy',
    stages: {
      'Novos Leads': 'Nuevos Leads',
      'Contato Inicial': 'Contacto Inicial',
      'Qualificados': 'Calificados',
      'Proposta': 'Propuesta',
      'Ganhos': 'Ganados',
    }
  }
};

export const CrmTab: React.FC<{ setActiveTab?: (tab: string) => void }> = ({ setActiveTab }) => {
  const { contacts, setContacts, language } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTag, setNewTag] = useState('Lead Quente');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const t = translations[language] || translations.pt;

  const stages: Array<'Novos Leads' | 'Contato Inicial' | 'Qualificados' | 'Proposta' | 'Ganhos'> = [
    'Novos Leads',
    'Contato Inicial',
    'Qualificados',
    'Proposta',
    'Ganhos',
  ];

  const stageEmojis = {
    'Novos Leads': '📌',
    'Contato Inicial': '💬',
    'Qualificados': '🔥',
    'Proposta': '📝',
    'Ganhos': '🏆',
  };

  const getDaysInStage = (updatedAtStr?: string) => {
    if (!updatedAtStr) return 0;
    const updated = new Date(updatedAtStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - updated.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getSimulatedUpdatedAt = (contactId: string) => {
    // Return simulated past date for mock contacts so they look visually rich
    const now = new Date();
    if (contactId === 'c1') now.setDate(now.getDate() - 3);
    else if (contactId === 'c2') now.setDate(now.getDate() - 1);
    else if (contactId === 'c3') now.setDate(now.getDate() - 5);
    else if (contactId === 'c4') now.setDate(now.getDate() - 7);
    else if (contactId === 'c5') now.setDate(now.getDate() - 12);
    return now.toISOString();
  };

  const handleMoveStage = (contactId: string, direction: 'forward' | 'backward') => {
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          const currentIndex = stages.indexOf(c.stage);
          let newIndex = currentIndex;
          if (direction === 'forward' && currentIndex < stages.length - 1) {
            newIndex++;
          } else if (direction === 'backward' && currentIndex > 0) {
            newIndex--;
          }
          
          const newStage = stages[newIndex];
          let newStatus: 'lead' | 'contacted' | 'qualified' | 'won' | 'lost' = c.status;
          if (newStage === 'Ganhos') newStatus = 'won';
          else if (newStage === 'Qualificados') newStatus = 'qualified';
          else if (newStage === 'Contato Inicial') newStatus = 'contacted';

          // Set updatedAt to current time when stage changes
          return {
            ...c,
            stage: newStage,
            status: newStatus,
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      })
    );
  };

  const handleToggleTimeInStage = (contactId: string) => {
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          return {
            ...c,
            showTimeInStage: c.showTimeInStage === undefined ? false : !c.showTimeInStage,
          };
        }
        return c;
      })
    );
    setActiveMenuId(null);
  };

  const handleDeleteContact = (contactId: string) => {
    if (confirm('Deseja realmente remover este lead do CRM?')) {
      setContacts((prev) => prev.filter((c) => c.id !== contactId));
    }
    setActiveMenuId(null);
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    const colors = ['bg-emerald-500', 'bg-violet-500', 'bg-indigo-500', 'bg-pink-500', 'bg-amber-500', 'bg-teal-500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newContact: Contact & { updatedAt?: string; showTimeInStage?: boolean } = {
      id: 'c-' + Math.random().toString(36).substr(2, 9),
      name: newName,
      phone: newPhone,
      email: newEmail || 'lead@email.com',
      avatar: newName.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0, 2),
      avatarColor: randomColor,
      tags: [newTag],
      stage: 'Novos Leads',
      status: 'lead',
      notes: 'Lead criado manualmente via CRM.',
      assignedAgent: 'Thiago (Você)',
      customFields: {},
      chatHistory: [
        {
          id: 'init-' + Math.random(),
          sender: 'bot',
          text: 'Contato adicionado com sucesso no CRM do WhatsAss! 🚀',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ],
      updatedAt: new Date().toISOString(),
      showTimeInStage: true,
    };

    setContacts((prev) => [newContact, ...prev]);
    setShowAddModal(false);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
  };

  return (
    <div className="flex-1 overflow-x-auto p-8 flex flex-col space-y-8 bg-background text-foreground min-w-full relative">
      {/* Header section */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            {t.title}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t.subtitle}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-white py-2.5 px-5 rounded-xl text-sm font-bold transition hover:bg-primary/90 flex items-center gap-2 active:scale-95 shadow-lg shadow-primary/20 cursor-pointer"
        >
          <Plus className="w-5 h-5 stroke-[3]" />
          <span>{t.newLead}</span>
        </button>
      </div>

      {/* Kanban Board Container */}
      <div className="flex-1 flex gap-6 overflow-y-hidden pb-4 items-start select-none">
        {stages.map((stage) => {
          const stageContacts = contacts.filter((c) => c.stage === stage);
          return (
            <div
              key={stage}
              className="w-80 shrink-0 bg-muted/30 dark:bg-muted/10 rounded-2xl flex flex-col max-h-[75vh] border border-border/80 shadow-md backdrop-blur-sm"
            >
              {/* Stage Header */}
              <div className="p-4 rounded-t-2xl border-b border-border/80 flex items-center justify-between bg-card/60">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{stageEmojis[stage]}</span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-foreground/90">
                    {t.stages[stage]}
                  </span>
                </div>
                <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary px-2.5 py-0.5 rounded-full font-bold">
                  {stageContacts.length}
                </span>
              </div>

              {/* Stage Body - Scrollable cards list */}
              <div className="flex-1 p-3 overflow-y-auto space-y-3 min-h-[350px]">
                {stageContacts.length === 0 ? (
                  <div className="text-center py-20 text-muted-foreground text-xs font-medium border border-dashed border-border/60 rounded-xl m-2 bg-muted/10">
                    {t.noLeads}
                  </div>
                ) : (
                  stageContacts.map((contact) => {
                    const updatedAtStr = contact.updatedAt || getSimulatedUpdatedAt(contact.id);
                    const days = getDaysInStage(updatedAtStr);
                    const showTime = contact.showTimeInStage !== false; // defaults to true
                    
                    // Fetch last message from chat history
                    const lastMsg = contact.chatHistory && contact.chatHistory.length > 0 
                      ? contact.chatHistory[contact.chatHistory.length - 1].text 
                      : contact.notes || 'Sem notas.';

                    return (
                      <div
                        key={contact.id}
                        className="p-4 rounded-xl bg-card border border-border/80 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col gap-3 group relative"
                      >
                        {/* Card Header */}
                        <div className="flex items-start justify-between gap-1">
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <div className={`w-8 h-8 rounded-full ${contact.avatarColor || 'bg-primary'} flex items-center justify-center text-xs font-bold text-white shadow-sm shrink-0`}>
                              {contact.avatar || contact.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-xs font-bold text-foreground truncate">{contact.name}</h4>
                              <p className="text-[9px] text-muted-foreground font-mono mt-0.5 truncate flex items-center gap-1">
                                <Phone className="w-2.5 h-2.5 text-primary" />
                                {contact.phone}
                              </p>
                            </div>
                          </div>

                          {/* Options Menu Trigger */}
                          <div className="relative">
                            <button
                              onClick={() => setActiveMenuId(activeMenuId === contact.id ? null : contact.id)}
                              className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                            >
                              <MoreHorizontal className="w-3.5 h-3.5" />
                            </button>

                            {/* Custom Floating Card Dropdown */}
                            {activeMenuId === contact.id && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setActiveMenuId(null)}
                                />
                                <div className="absolute right-0 mt-1 w-44 bg-card border border-border rounded-lg shadow-xl py-1 z-20 text-xs animate-fade-in">
                                  {setActiveTab && (
                                    <button
                                      onClick={() => {
                                        setActiveTab('inbox');
                                        setActiveMenuId(null);
                                      }}
                                      className="w-full text-left px-3 py-2 hover:bg-muted text-foreground flex items-center gap-2 cursor-pointer"
                                    >
                                      <MessageCircle className="w-3.5 h-3.5 text-primary" />
                                      <span>{t.openChat}</span>
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleToggleTimeInStage(contact.id)}
                                    className="w-full text-left px-3 py-2 hover:bg-muted text-foreground flex items-center gap-2 cursor-pointer border-t border-border/50"
                                  >
                                    {showTime ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    <span>{t.toggleTime}</span>
                                  </button>
                                  <button
                                    onClick={() => handleDeleteContact(contact.id)}
                                    className="w-full text-left px-3 py-2 hover:bg-muted text-destructive hover:text-destructive flex items-center gap-2 cursor-pointer border-t border-border/50"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>{t.deleteLead}</span>
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Last Message Bubble */}
                        <div className="text-[10px] text-muted-foreground bg-muted/60 dark:bg-muted/20 p-2.5 rounded-lg border border-border/40 min-h-[45px] flex items-center leading-relaxed">
                          <span className="line-clamp-2 break-words" title={lastMsg}>
                            {lastMsg}
                          </span>
                        </div>

                        {/* Assigned Agent badge */}
                        <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
                          <User className="w-3 h-3 text-primary" />
                          <span>{contact.assignedAgent || 'Sem atendente'}</span>
                        </div>

                        {/* Card Footer tags and controls */}
                        <div className="flex items-center justify-between pt-2 border-t border-border/60 flex-wrap gap-2">
                          {/* Tags */}
                          <div className="flex gap-1 flex-wrap">
                            {contact.tags.slice(0, 2).map((tg, idx) => (
                              <span
                                key={idx}
                                className="text-[8px] bg-primary/5 text-primary border border-primary/20 px-1.5 py-0.5 rounded font-semibold flex items-center gap-0.5"
                              >
                                <Tag className="w-2.5 h-2.5" />
                                {tg}
                              </span>
                            ))}
                          </div>

                          {/* Time in stage or notifications */}
                          <div className="flex items-center gap-2 ml-auto shrink-0">
                            {showTime && (
                              <span className="text-[9px] text-muted-foreground flex items-center gap-1 font-semibold">
                                <Clock className="w-2.5 h-2.5 text-primary animate-pulse" />
                                {days > 0 ? `${days}d` : t.todayInStage}
                              </span>
                            )}

                            {/* Quick stage moving buttons */}
                            <div className="flex items-center gap-0.5 shrink-0 bg-muted p-0.5 rounded border border-border/60">
                              {stage !== 'Novos Leads' && (
                                <button
                                  onClick={() => handleMoveStage(contact.id, 'backward')}
                                  className="p-1 rounded hover:bg-card text-muted-foreground hover:text-foreground transition cursor-pointer"
                                  title={t.backward}
                                >
                                  <ChevronLeft className="w-3 h-3" />
                                </button>
                              )}
                              {stage !== 'Ganhos' && (
                                <button
                                  onClick={() => handleMoveStage(contact.id, 'forward')}
                                  className="p-1 rounded bg-primary text-white hover:bg-primary/95 transition cursor-pointer"
                                  title={t.forward}
                                >
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Dialog Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md bg-card p-6 rounded-2xl shadow-2xl border border-border space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border">
              <Sparkles className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{t.addTitle}</h3>
            </div>

            <form onSubmit={handleAddContact} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{t.fullName}</label>
                <input
                  type="text"
                  required
                  placeholder={t.fullNamePlaceholder}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:border-primary transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{t.phone}</label>
                <input
                  type="tel"
                  required
                  placeholder={t.phonePlaceholder}
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:border-primary font-mono transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{t.emailOptional}</label>
                <input
                  type="email"
                  placeholder="Ex: carlos@email.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:border-primary transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{t.tagOrigin}</label>
                <select
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:border-primary cursor-pointer transition"
                >
                  <option value="Lead Quente">Lead Quente</option>
                  <option value="VIP">VIP</option>
                  <option value="Interessado">Interessado</option>
                  <option value="Urgente">Urgente</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 border border-border bg-muted text-muted-foreground py-2.5 rounded-xl text-sm font-semibold hover:bg-muted/80 transition cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white py-2.5 rounded-xl text-sm font-bold hover:bg-primary/90 transition shadow-lg shadow-primary/10 cursor-pointer"
                >
                  {t.createLead}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
