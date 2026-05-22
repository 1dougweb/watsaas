'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp, Contact, Message } from '../context/AppContext';
import {
  Search,
  Send,
  User,
  Phone,
  Cpu,
  BrainCircuit,
  MessageSquare,
  Play,
  UserCheck,
} from 'lucide-react';

const translations = {
  pt: {
    searchPlaceholder: 'Buscar conversa...',
    allTags: 'Todos',
    noConversations: 'Nenhuma conversa encontrada',
    botRunning: 'Rodando Fluxo',
    aiActive: 'IA Ativa',
    noMessages: 'Sem mensagens',
    trafficSim: 'Simulador Cliente',
    trafficSimPlaceholder: 'Digitar como o cliente...',
    sendAsCustomer: 'Enviar como cliente',
    botDelay: 'Bot WhatsAss está processando atraso (delay)...',
    manualSendPlaceholder: 'Digite sua resposta manual...',
    noSelectedChat: 'Nenhuma conversa selecionada',
    noSelectedChatSub: 'Selecione uma conversa na barra esquerda para iniciar.',
    crmData: 'Dados do CRM',
    salesStage: 'Estágio de Vendas',
    assignedAgent: 'Atendente Responsável',
    customFields: 'Campos Customizados',
    email: 'Email',
    company: 'Empresa',
    role: 'Cargo',
    customFieldsWarning: '⚠️ *Campos customizados são preenchidos automaticamente quando o lead responde às perguntas do nó de Coleta no Construtor Visual!*',
    triggerFlowTitle: 'Disparar Automação Manual',
    forceFlow: 'Forçar Fluxo no Contato',
    leadNotes: 'Observações do Lead',
    notesPlaceholder: 'Digite anotações comerciais sobre este lead...',
    chatbotHeader: 'Chatbot Automação',
    agentHeader: 'Você (Atendente)',
    stages: {
      'Novos Leads': 'Novos Leads',
      'Contato Inicial': 'Contato Inicial',
      'Qualificados': 'Qualificados',
      'Proposta': 'Proposta',
      'Ganhos': 'Fechado / Ganho',
    }
  },
  en: {
    searchPlaceholder: 'Search conversation...',
    allTags: 'All',
    noConversations: 'No conversation found',
    botRunning: 'Flow Active',
    aiActive: 'AI Active',
    noMessages: 'No messages',
    trafficSim: 'Customer Simulator',
    trafficSimPlaceholder: 'Type as the customer...',
    sendAsCustomer: 'Send as customer',
    botDelay: 'WhatsAss bot is processing delay...',
    manualSendPlaceholder: 'Type your manual response...',
    noSelectedChat: 'No conversation selected',
    noSelectedChatSub: 'Select a conversation on the left bar to start.',
    crmData: 'CRM Data',
    salesStage: 'Sales Stage',
    assignedAgent: 'Assigned Agent',
    customFields: 'Custom Fields',
    email: 'Email',
    company: 'Company',
    role: 'Role',
    customFieldsWarning: '⚠️ *Custom fields are populated automatically when the lead answers the question of a Collect Node in the Visual Builder!*',
    triggerFlowTitle: 'Trigger Manual Automation',
    forceFlow: 'Force Flow on Contact',
    leadNotes: 'Lead Notes',
    notesPlaceholder: 'Type business notes about this lead...',
    chatbotHeader: 'Chatbot Automation',
    agentHeader: 'You (Agent)',
    stages: {
      'Novos Leads': 'New Leads',
      'Contato Inicial': 'Initial Contact',
      'Qualificados': 'Qualified',
      'Proposta': 'Proposal',
      'Ganhos': 'Won',
    }
  },
  es: {
    searchPlaceholder: 'Buscar conversación...',
    allTags: 'Todos',
    noConversations: 'No se encontraron conversaciones',
    botRunning: 'Flujo Activo',
    aiActive: 'IA Activa',
    noMessages: 'Sin mensajes',
    trafficSim: 'Simulador de Cliente',
    trafficSimPlaceholder: 'Escribir como el cliente...',
    sendAsCustomer: 'Enviar como cliente',
    botDelay: 'WhatsAss bot está procesando retraso (delay)...',
    manualSendPlaceholder: 'Escriba su respuesta manual...',
    noSelectedChat: 'Ninguna conversación seleccionada',
    noSelectedChatSub: 'Seleccione una conversación en la barra izquierda para comenzar.',
    crmData: 'Datos del CRM',
    salesStage: 'Etapa de Ventas',
    assignedAgent: 'Agente Asignado',
    customFields: 'Campos Personalizados',
    email: 'Correo',
    company: 'Empresa',
    role: 'Cargo',
    customFieldsWarning: '⚠️ *¡Los campos personalizados se completan automáticamente cuando el cliente potencial responde a las preguntas del nodo de recopilación en el creador visual!*',
    triggerFlowTitle: 'Activar Automatización Manual',
    forceFlow: 'Forzar Flujo en el Contacto',
    leadNotes: 'Notas del Lead',
    notesPlaceholder: 'Escriba notas comerciales sobre este cliente potencial...',
    chatbotHeader: 'Automatización Chatbot',
    agentHeader: 'Usted (Agente)',
    stages: {
      'Novos Leads': 'Nuevos Leads',
      'Contato Inicial': 'Contacto Inicial',
      'Qualificados': 'Calificados',
      'Proposta': 'Propuesta',
      'Ganhos': 'Ganados',
    }
  }
};

export const InboxTab: React.FC = () => {
  const {
    contacts,
    activeContactId,
    setActiveContactId,
    flows,
    teamMembers,
    sendAgentMessage,
    simulateIncomingMessage,
    triggerFlowOnContact,
    setContacts,
    language,
  } = useApp();

  const t = translations[language] || translations.pt;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);
  const [typedMessage, setTypedMessage] = useState('');
  const [simulatedUserMessage, setSimulatedUserMessage] = useState('');

  // CRM Pane editing state
  const [crmNotes, setCrmNotes] = useState('');
  const [selectedFlowId, setSelectedFlowId] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');
  const [selectedStage, setSelectedStage] = useState<'Novos Leads' | 'Contato Inicial' | 'Qualificados' | 'Proposta' | 'Ganhos'>('Novos Leads');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Retrieve active contact
  const activeContact = contacts.find((c) => c.id === activeContactId) || null;

  // Scroll to bottom on history load
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeContact?.chatHistory]);

  // Load CRM Pane states when contact changes
  useEffect(() => {
    if (activeContact) {
      setCrmNotes(activeContact.notes || '');
      setSelectedAgent(activeContact.assignedAgent || '');
      setSelectedStage(activeContact.stage || 'Novos Leads');
      if (flows.length > 0) {
        setSelectedFlowId(flows[0].id);
      }
    }
  }, [activeContactId, activeContact, flows]);

  // Filter contacts
  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery);
    
    const matchesTag = selectedTagFilter ? c.tags.includes(selectedTagFilter) : true;
    
    return matchesSearch && matchesTag;
  });

  // Extract all unique tags for filter pills
  const allTags = Array.from(new Set(contacts.flatMap((c) => c.tags)));

  const handleSendAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeContactId) return;
    
    await sendAgentMessage(activeContactId, typedMessage.trim());
    setTypedMessage('');
  };

  const handleSimulateUser = () => {
    if (!simulatedUserMessage.trim() || !activeContactId) return;

    simulateIncomingMessage(activeContactId, simulatedUserMessage.trim());
    setSimulatedUserMessage('');
  };

  const handleTriggerFlow = () => {
    if (!selectedFlowId || !activeContactId) return;
    triggerFlowOnContact(activeContactId, selectedFlowId);
  };

  const handleSaveCrm = () => {
    if (!activeContactId) return;
    setContacts((prev) =>
      prev.map((c) =>
        c.id === activeContactId
          ? {
              ...c,
              notes: crmNotes,
              assignedAgent: selectedAgent,
              stage: selectedStage,
              status: selectedStage === 'Ganhos' ? 'won' : selectedStage === 'Qualificados' ? 'qualified' : c.status,
            }
          : c
      )
    );
  };

  // Helper for message sender name & styling
  const renderMessageBubble = (msg: Message) => {
    const isAgent = msg.sender === 'agent';
    const isBot = msg.sender === 'bot';

    let bubbleStyle = 'bg-card border border-border text-foreground';
    let containerStyle = 'justify-start';

    if (isAgent) {
      bubbleStyle = 'bg-primary text-white font-medium shadow-sm';
      containerStyle = 'justify-end';
    } else if (isBot) {
      bubbleStyle = 'bg-primary/10 border border-primary/20 text-foreground';
      containerStyle = 'justify-start';
    }

    return (
      <div key={msg.id} className={`flex ${containerStyle} w-full`}>
        <div className={`max-w-[70%] px-4 py-3 rounded-lg space-y-1.5 ${bubbleStyle}`}>
          {isBot && (
            <span className="text-[9px] font-extrabold uppercase text-primary tracking-wider flex items-center gap-1">
              <Cpu className="w-2.5 h-2.5" />
              {t.chatbotHeader}
            </span>
          )}
          {isAgent && (
            <span className="text-[9px] font-extrabold uppercase text-white/80 tracking-wider flex items-center gap-1">
              <UserCheck className="w-2.5 h-2.5" />
              {t.agentHeader}
            </span>
          )}
          <p className="text-xs leading-relaxed whitespace-pre-line">{msg.text}</p>
          <span className={`text-[8px] block text-right font-medium ${isAgent ? 'text-white/60' : 'text-muted-foreground'}`}>{msg.timestamp}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-background">
      {/* 1. Left Chat List Panel */}
      <div className="w-80 border-r border-border flex flex-col h-full bg-card/45 shrink-0">
        {/* Search Bar */}
        <div className="p-4 border-b border-border space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-xs bg-background text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          {/* Tag filtering capsules */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0 scrollbar-none">
            <button
              onClick={() => setSelectedTagFilter(null)}
              className={`text-[9px] px-2.5 py-1 rounded-full font-bold uppercase transition cursor-pointer ${
                selectedTagFilter === null
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {t.allTags}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTagFilter(tag)}
                className={`text-[9px] px-2.5 py-1 rounded-full font-bold uppercase transition shrink-0 cursor-pointer ${
                  selectedTagFilter === tag
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Contacts scrolling list */}
        <div className="flex-1 overflow-y-auto divide-y divide-border/60">
          {filteredContacts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-xs font-medium">
              {t.noConversations}
            </div>
          ) : (
            filteredContacts.map((c) => {
              const lastMsg = c.chatHistory[c.chatHistory.length - 1];
              const isActive = c.id === activeContactId;
              const hasActiveBot = c.botMode && c.botMode !== 'idle';
              
              return (
                <div
                  key={c.id}
                  onClick={() => setActiveContactId(c.id)}
                  className={`p-4 flex gap-3 cursor-pointer transition-all duration-150 ${
                    isActive
                      ? 'bg-primary/5 text-foreground'
                      : 'text-muted-foreground hover:bg-muted/30 hover:text-foreground'
                  }`}
                >
                  <div className={`w-10 h-10 rounded ${c.avatarColor} flex items-center justify-center font-extrabold text-white shadow-sm shrink-0`}>
                    {c.avatar}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-xs font-bold truncate text-foreground">{c.name}</h4>
                      <span className="text-[9px] text-muted-foreground">{lastMsg ? lastMsg.timestamp : ''}</span>
                    </div>

                    <p className="text-[10px] text-muted-foreground truncate font-medium">
                      {lastMsg ? lastMsg.text : t.noMessages}
                    </p>

                    {/* Bot active state indicator badges */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                      {hasActiveBot && (
                        <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-md flex items-center gap-0.5 border ${
                          c.botMode === 'ai_agent' 
                            ? 'bg-primary/10 text-primary border-primary/20' 
                            : 'bg-primary/15 text-primary border-primary/30 animate-pulse'
                        }`}>
                          <Cpu className="w-2.5 h-2.5" />
                          {c.botMode === 'ai_agent' ? t.aiActive : t.botRunning}
                        </span>
                      )}
                      <span className="text-[8px] bg-muted border border-border text-muted-foreground px-1.5 py-0.5 rounded uppercase font-semibold">
                        {t.stages[c.stage] || c.stage}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 2. Middle Main Chat Section */}
      {activeContact ? (
        <div className="flex-1 flex flex-col h-full bg-background">
          {/* Chat Window Header */}
          <div className="p-4 border-b border-border flex justify-between items-center bg-card/20">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded ${activeContact.avatarColor} flex items-center justify-center font-bold text-white`}>
                {activeContact.avatar}
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">{activeContact.name}</h3>
                <p className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
                  <Phone className="w-3 h-3 text-primary" />
                  {activeContact.phone}
                </p>
              </div>
            </div>

            {/* Quick Interactive WhatsApp Simulator Widget */}
            <div className="flex items-center gap-2 p-1.5 rounded-lg bg-card border border-border shadow-sm">
              <div className="flex items-center gap-1.5 px-2">
                <BrainCircuit className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-bold text-foreground">{t.trafficSim}</span>
              </div>
              <input
                type="text"
                placeholder={t.trafficSimPlaceholder}
                value={simulatedUserMessage}
                onChange={(e) => setSimulatedUserMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSimulateUser()}
                className="w-44 px-2.5 py-1.5 rounded border border-border text-[10px] bg-background text-foreground focus:outline-none focus:border-primary"
              />
              <button
                onClick={handleSimulateUser}
                className="p-1.5 bg-primary text-white rounded hover:bg-primary/95 transition active:scale-95 cursor-pointer"
                title={t.sendAsCustomer}
              >
                <Play className="w-3 h-3 fill-white" />
              </button>
            </div>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-muted/20">
            {activeContact.chatHistory.map(renderMessageBubble)}
            
            {/* Thinking simulated animation indicators */}
            {activeContact.botMode === 'flow' && (
              <div className="flex justify-start w-full">
                <div className="bg-primary/10 border border-primary/20 px-4 py-2.5 rounded-lg text-[10px] text-primary flex items-center gap-2 animate-pulse">
                  <Cpu className="w-3.5 h-3.5 text-primary animate-spin" />
                  <span>{t.botDelay}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Field Composer */}
          <form onSubmit={handleSendAgent} className="p-4 border-t border-border bg-card/25 flex gap-3 items-center">
            <input
              type="text"
              placeholder={t.manualSendPlaceholder}
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-border rounded-lg text-xs bg-background text-foreground focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary text-white rounded-lg transition hover:bg-primary/90 active:scale-95 flex items-center justify-center shrink-0 shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 bg-background">
          <MessageSquare className="w-10 h-10 text-muted-foreground" />
          <h3 className="text-base font-bold text-muted-foreground">{t.noSelectedChat}</h3>
          <p className="text-xs text-muted-foreground/80">{t.noSelectedChatSub}</p>
        </div>
      )}

      {/* 3. Right CRM Profile Details Pane */}
      {activeContact && (
        <div className="w-72 border-l border-border bg-card/65 p-5 flex flex-col h-full overflow-y-auto shrink-0 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-border">
            <User className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-foreground">{t.crmData}</h3>
          </div>

          {/* CRM Sales stage dropdown selectors */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.salesStage}</label>
              <select
                value={selectedStage}
                onChange={(e) => {
                  setSelectedStage(e.target.value as any);
                  setContacts((prev) =>
                    prev.map((c) => (c.id === activeContactId ? { ...c, stage: e.target.value as any } : c))
                  );
                }}
                className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-lg text-xs focus:outline-none focus:border-primary cursor-pointer"
              >
                <option value="Novos Leads">{t.stages['Novos Leads']}</option>
                <option value="Contato Inicial">{t.stages['Contato Inicial']}</option>
                <option value="Qualificados">{t.stages['Qualificados']}</option>
                <option value="Proposta">{t.stages['Proposta']}</option>
                <option value="Ganhos">{t.stages['Ganhos']}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t.assignedAgent}</label>
              <select
                value={selectedAgent}
                onChange={(e) => {
                  setSelectedAgent(e.target.value);
                  setContacts((prev) =>
                    prev.map((c) => (c.id === activeContactId ? { ...c, assignedAgent: e.target.value } : c))
                  );
                }}
                className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-lg text-xs focus:outline-none focus:border-primary cursor-pointer"
              >
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom collected variables checklist */}
          <div className="space-y-3">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.customFields}</span>
            
            <div className="p-3 bg-muted/65 border border-border rounded-lg space-y-2.5">
              <div className="flex justify-between items-center text-[11px] py-1 border-b border-border/70">
                <span className="text-muted-foreground font-medium">{t.email}</span>
                <span className="text-foreground font-semibold truncate max-w-[130px] font-mono">
                  {activeContact.customFields.email || activeContact.email || '-'}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] py-1 border-b border-border/70">
                <span className="text-muted-foreground font-medium">{t.company}</span>
                <span className="text-foreground font-semibold truncate max-w-[130px]">
                  {activeContact.customFields.empresa || '-'}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] py-1">
                <span className="text-muted-foreground font-medium">{t.role}</span>
                <span className="text-foreground font-semibold truncate max-w-[130px]">
                  {activeContact.customFields.cargo || '-'}
                </span>
              </div>
            </div>
            <p className="text-[9px] text-muted-foreground/80 leading-relaxed italic">
              {t.customFieldsWarning}
            </p>
          </div>

          {/* Trigger flow triggers manually */}
          <div className="space-y-3 pt-3 border-t border-border">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block flex items-center gap-1">
              <Play className="w-2.5 h-2.5 text-primary fill-primary" />
              {t.triggerFlowTitle}
            </span>

            <div className="space-y-2">
              <select
                value={selectedFlowId}
                onChange={(e) => setSelectedFlowId(e.target.value)}
                className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-lg text-xs focus:outline-none focus:border-primary cursor-pointer"
              >
                {flows.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleTriggerFlow}
                className="w-full bg-primary text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition hover:bg-primary/90 active:scale-95 cursor-pointer shadow-sm"
              >
                {t.forceFlow}
              </button>
            </div>
          </div>

          {/* CRM Internal notes */}
          <div className="space-y-3 pt-3 border-t border-border flex-1 flex flex-col">
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.leadNotes}</label>
            <textarea
              value={crmNotes}
              onChange={(e) => setCrmNotes(e.target.value)}
              onBlur={handleSaveCrm}
              placeholder={t.notesPlaceholder}
              className="flex-1 min-h-[100px] w-full p-3 border border-border rounded-lg text-xs bg-background text-foreground focus:outline-none focus:border-primary resize-none leading-relaxed"
            />
          </div>
        </div>
      )}
    </div>
  );
};
