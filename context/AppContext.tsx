'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { EvolutionClient, EvolutionConfig, EvolutionInstanceInfo } from '../lib/evolution';

// ==========================================
// TYPES & INTERFACES
// ==========================================

export interface Message {
  id: string;
  sender: 'user' | 'bot' | 'agent';
  text: string;
  timestamp: string;
  fileUrl?: string;
  fileName?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  avatarColor: string;
  tags: string[];
  stage: 'Novos Leads' | 'Contato Inicial' | 'Qualificados' | 'Proposta' | 'Ganhos';
  status: 'lead' | 'contacted' | 'qualified' | 'won' | 'lost';
  notes: string;
  assignedAgent: string;
  customFields: Record<string, string>;
  chatHistory: Message[];
  activeFlowState?: {
    flowId: string;
    currentNodeId: string;
    collectingField?: string;
  };
  botMode?: 'idle' | 'flow' | 'ai_agent';
  updatedAt?: string;
  showTimeInStage?: boolean;
}

export interface FlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    // node specific settings
    text?: string;
    delay?: number;
    fieldName?: string;
    questionText?: string;
    agentId?: string;
    mediaUrl?: string;
    mediaName?: string;
  };
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface VisualFlow {
  id: string;
  name: string;
  triggerKeyword: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface AiAgent {
  id: string;
  name: string;
  role: string;
  systemPrompt: string;
  model: string;
  tools: string[];
}

export interface BroadcastCampaign {
  id: string;
  name: string;
  message: string;
  status: 'draft' | 'running' | 'completed' | 'paused';
  progress: number;
  targetTag: string;
  sentCount: number;
  totalCount: number;
  failedCount: number;
  flowId: string | null;
  logs: string[];
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Gerente' | 'Atendente';
  status: 'online' | 'ocupado' | 'offline';
  avatar: string;
}

interface AppContextType {
  evolutionConfig: EvolutionConfig;
  evolutionStatus: 'DESCONECTADO' | 'GERANDO_QR' | 'CONECTADO';
  evolutionInfo: EvolutionInstanceInfo | null;
  qrCodeData: string | null;
  contacts: Contact[];
  activeContactId: string | null;
  flows: VisualFlow[];
  aiAgents: AiAgent[];
  campaigns: BroadcastCampaign[];
  teamMembers: TeamMember[];
  distributionRule: 'round_robin' | 'least_busy';
  theme: 'light' | 'dark';
  language: 'pt' | 'en' | 'es';
  sidebarCollapsed: boolean;
  setEvolutionConfig: (config: EvolutionConfig) => void;
  setActiveContactId: (id: string | null) => void;
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  setFlows: React.Dispatch<React.SetStateAction<VisualFlow[]>>;
  setAiAgents: React.Dispatch<React.SetStateAction<AiAgent[]>>;
  setCampaigns: React.Dispatch<React.SetStateAction<BroadcastCampaign[]>>;
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  setDistributionRule: (rule: 'round_robin' | 'least_busy') => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (lang: 'pt' | 'en' | 'es') => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  // Dynamic functions
  connectEvolution: () => Promise<void>;
  disconnectEvolution: () => Promise<void>;
  createEvolutionInstance: (name: string) => Promise<void>;
  sendAgentMessage: (contactId: string, text: string) => Promise<void>;
  simulateIncomingMessage: (contactId: string, text: string) => void;
  runCampaign: (campaignId: string) => void;
  saveFlow: (flowId: string, nodes: any[], edges: any[]) => void;
  triggerFlowOnContact: (contactId: string, flowId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// ==========================================
// DEFAULT MOCK DATA
// ==========================================

const DEFAULT_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'João Silva',
    phone: '5511999999999',
    email: 'joao.silva@email.com',
    avatar: 'JS',
    avatarColor: 'bg-emerald-500',
    tags: ['Lead Quente', 'WhatsApp Web'],
    stage: 'Novos Leads',
    status: 'lead',
    notes: 'Interessado no plano corporativo. Solicitou apresentação comercial.',
    assignedAgent: 'Thiago (Você)',
    customFields: { cargo: 'CEO', empresa: 'Silva Logística' },
    botMode: 'idle',
    chatHistory: [
      { id: 'm1', sender: 'user', text: 'Olá, gostaria de saber como funciona o plano de disparos em massa.', timestamp: '10:30' },
      { id: 'm2', sender: 'agent', text: 'Olá João! Tudo bem? O nosso plano de disparos permite enviar mensagens com delays customizados para evitar banimentos, além de integrar diretamente com o CRM.', timestamp: '10:32' },
      { id: 'm3', sender: 'user', text: 'Entendi, excelente. Qual o valor?', timestamp: '10:35' },
    ],
  },
  {
    id: 'c2',
    name: 'Maria Santos',
    phone: '5521988888888',
    email: 'maria.santos@gmail.com',
    avatar: 'MS',
    avatarColor: 'bg-violet-500',
    tags: ['Interessado'],
    stage: 'Contato Inicial',
    status: 'contacted',
    notes: 'Demonstrou forte interesse no Chatbot com ReactFlow.',
    assignedAgent: 'Camila',
    customFields: { cargo: 'Gerente de Vendas', empresa: 'Maria Store' },
    botMode: 'idle',
    chatHistory: [
      { id: 'm4', sender: 'user', text: 'Bom dia! Gostei do criador de fluxos de vocês.', timestamp: '09:15' },
      { id: 'm5', sender: 'agent', text: 'Bom dia Maria! O nosso construtor de fluxos é baseado em ReactFlow, super simples de arrastar e conectar. Você pode criar caminhos complexos!', timestamp: '09:20' },
    ],
  },
  {
    id: 'c3',
    name: 'Pedro Oliveira',
    phone: '5531977777777',
    email: 'pedro@tecnologia.com.br',
    avatar: 'PO',
    avatarColor: 'bg-indigo-500',
    tags: ['VIP'],
    stage: 'Qualificados',
    status: 'qualified',
    notes: 'Precisa de integração via API. Já conhece a Evolution API.',
    assignedAgent: 'Bernardo',
    customFields: { cargo: 'CTO', empresa: 'Inova Tech' },
    botMode: 'idle',
    chatHistory: [
      { id: 'm6', sender: 'user', text: 'A integração com a Evolution API é estável?', timestamp: 'Ontem' },
      { id: 'm7', sender: 'agent', text: 'Sim Pedro! Suporta conexões estáveis com instâncias ilimitadas, leitura de QR Code em tempo real e webhooks rápidos.', timestamp: 'Ontem' },
    ],
  },
  {
    id: 'c4',
    name: 'Ana Souza',
    phone: '5511966666666',
    email: 'ana@estetica.com',
    avatar: 'AS',
    avatarColor: 'bg-pink-500',
    tags: ['Urgente', 'Lead Quente'],
    stage: 'Proposta',
    status: 'lead',
    notes: 'Aguardando desconto de 10% para fechar o plano anual.',
    assignedAgent: 'Thiago (Você)',
    customFields: { cargo: 'Proprietária', empresa: 'Espaço Ana Souza' },
    botMode: 'idle',
    chatHistory: [
      { id: 'm8', sender: 'user', text: 'Se eu fechar o plano anual hoje, conseguem um desconto?', timestamp: 'Ontem' },
      { id: 'm9', sender: 'agent', text: 'Olá Ana! Deixe-me validar com a gerência. Com certeza faremos uma ótima condição para você!', timestamp: 'Ontem' },
    ],
  },
  {
    id: 'c5',
    name: 'Carlos Pereira',
    phone: '5581955555555',
    email: 'carlos@construtora.com',
    avatar: 'CP',
    avatarColor: 'bg-amber-500',
    tags: ['VIP', 'Cliente'],
    stage: 'Ganhos',
    status: 'won',
    notes: 'Cliente ativo. Utiliza agente de suporte de IA para qualificar novos leads.',
    assignedAgent: 'Camila',
    customFields: { cargo: 'Diretor Comercial', empresa: 'Pernambuco Imóveis' },
    botMode: 'ai_agent',
    chatHistory: [
      { id: 'm10', sender: 'user', text: 'Olá, a IA agendou a visita com sucesso.', timestamp: 'Anteontem' },
      { id: 'm11', sender: 'bot', text: 'Excelente Carlos! Fico feliz que o nosso Agente de IA tenha agendado seu compromisso utilizando a ferramenta estruturada de calendário.', timestamp: 'Anteontem' },
    ],
  },
];

const DEFAULT_FLOWS: VisualFlow[] = [
  {
    id: 'f1',
    name: 'Fluxo de Boas Vindas',
    triggerKeyword: 'ajuda',
    nodes: [
      {
        id: 'node-1',
        type: 'trigger',
        position: { x: 100, y: 150 },
        data: { label: 'Palavra-chave: ajuda' },
      },
      {
        id: 'node-2',
        type: 'delay',
        position: { x: 350, y: 150 },
        data: { label: 'Aguardar 2s', delay: 2 },
      },
      {
        id: 'node-3',
        type: 'message',
        position: { x: 600, y: 150 },
        data: {
          label: 'Enviar Saudação',
          text: 'Olá! Seja muito bem-vindo ao WhatsAss automações! 🚀\n\nSou o seu assistente virtual. Para prosseguirmos, escolha o que deseja saber:\n1️⃣ Preços e Planos\n2️⃣ Falar com um Atendente Humano\n3️⃣ Testar o Agente de IA',
        },
      },
      {
        id: 'node-4',
        type: 'collect',
        position: { x: 880, y: 150 },
        data: {
          label: 'Coletar E-mail',
          fieldName: 'email',
          questionText: 'Por favor, digite o seu e-mail para cadastrar em nosso sistema:',
        },
      },
      {
        id: 'node-5',
        type: 'message',
        position: { x: 1150, y: 150 },
        data: {
          label: 'Agradecimento',
          text: 'Muito obrigado! O seu e-mail foi salvo em seu perfil do CRM! Em instantes nosso time entrará em contato.',
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2' },
      { id: 'e2-3', source: 'node-2', target: 'node-3' },
      { id: 'e3-4', source: 'node-3', target: 'node-4' },
      { id: 'e4-5', source: 'node-4', target: 'node-5' },
    ],
  },
];

const DEFAULT_AI_AGENTS: AiAgent[] = [
  {
    id: 'a1',
    name: 'WhatsAss AI Support',
    role: 'Suporte Geral & Dúvidas',
    systemPrompt: `Você é o agente inteligente oficial de suporte do WhatsAss.
    Seu papel é responder dúvidas de forma simpática, prestativa e profissional.
    Preços do WhatsAss:
    - Plano Pro: R$ 97/mês (1 número, CRM integrado, fluxos ilimitados)
    - Plano Enterprise: R$ 247/mês (3 números, Multi-agente, IA ilimitada, API da Evolution API inclusa)
    Regras:
    1. Se o cliente quiser assinar, fale para ele escolher o plano Pro ou Enterprise.
    2. Se o cliente perguntar da Evolution API, diga que integramos perfeitamente com controle de instâncias e disparo ágil.
    3. Mantenha respostas curtas e objetivas (máximo 3 parágrafos). Use emojis.`,
    model: 'gpt-4o',
    tools: ['Consultar Preços', 'Agendar Reunião', 'Enviar Catálogo PDF'],
  },
];

const DEFAULT_TEAM: TeamMember[] = [
  { id: 't1', name: 'Thiago (Você)', email: 'thiago@whatsass.com', role: 'Admin', status: 'online', avatar: 'T' },
  { id: 't2', name: 'Bernardo', email: 'bernardo@whatsass.com', role: 'Atendente', status: 'ocupado', avatar: 'B' },
  { id: 't3', name: 'Camila', email: 'camila@whatsass.com', role: 'Atendente', status: 'online', avatar: 'C' },
];

const DEFAULT_CAMPAIGNS: BroadcastCampaign[] = [
  {
    id: 'camp1',
    name: 'Promoção de Lançamento Pro',
    message: 'Olá {name}! Tudo bem? Estamos com 20% de desconto no plano Pro esta semana. Digite "ajuda" para ver nossas opções automatizadas!',
    status: 'completed',
    progress: 100,
    targetTag: 'Lead Quente',
    sentCount: 24,
    totalCount: 26,
    failedCount: 2,
    flowId: 'f1',
    logs: ['Campanha iniciada.', 'Enviados 8 disparos...', 'Enviados 16 disparos...', 'Enviados 24 disparos...', 'Campanha finalizada com sucesso. 24/26 enviados.'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'camp2',
    name: 'Reengajamento Leads Frios',
    message: 'Oi {name}! Faz um tempo que não conversamos. Posso te ajudar com algo hoje? 😊',
    status: 'draft',
    progress: 0,
    targetTag: 'Lead Frio',
    sentCount: 0,
    totalCount: 0,
    failedCount: 0,
    flowId: null,
    logs: [],
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

// ==========================================
// CONTEXT PROVIDER IMPLEMENTATION
// ==========================================

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [evolutionConfig, setEvolutionConfigState] = useState<EvolutionConfig>({
    apiUrl: '',
    apiKey: '',
    instanceName: '',
  });

  const [evolutionStatus, setEvolutionStatus] = useState<'DESCONECTADO' | 'GERANDO_QR' | 'CONECTADO'>('DESCONECTADO');
  const [evolutionInfo, setEvolutionInfo] = useState<EvolutionInstanceInfo | null>(null);
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);
  const [contacts, setContacts] = useState<Contact[]>(DEFAULT_CONTACTS);
  const [activeContactId, setActiveContactId] = useState<string | null>(DEFAULT_CONTACTS[0].id);
  const [flows, setFlows] = useState<VisualFlow[]>(DEFAULT_FLOWS);
  const [aiAgents, setAiAgents] = useState<AiAgent[]>(DEFAULT_AI_AGENTS);
  const [campaigns, setCampaigns] = useState<BroadcastCampaign[]>(DEFAULT_CAMPAIGNS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(DEFAULT_TEAM);
  const [distributionRule, setDistributionRule] = useState<'round_robin' | 'least_busy'>('round_robin');
  const [theme, setThemeState] = useState<'light' | 'dark'>('dark');
  const [language, setLanguageState] = useState<'pt' | 'en' | 'es'>('pt');
  const [sidebarCollapsed, setSidebarCollapsedState] = useState<boolean>(false);

  // Sync theme with HTML tag
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedConfig = localStorage.getItem('whatsass_evolution_config');
      if (savedConfig) {
        setEvolutionConfigState(JSON.parse(savedConfig));
      }
      const savedContacts = localStorage.getItem('whatsass_contacts');
      if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
      }
      const savedFlows = localStorage.getItem('whatsass_flows');
      if (savedFlows) {
        setFlows(JSON.parse(savedFlows));
      }
      const savedAgents = localStorage.getItem('whatsass_ai_agents');
      if (savedAgents) {
        setAiAgents(JSON.parse(savedAgents));
      }
      const savedCampaigns = localStorage.getItem('whatsass_campaigns');
      if (savedCampaigns) {
        setCampaigns(JSON.parse(savedCampaigns));
      }
      const savedTheme = localStorage.getItem('whatsass_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setThemeState(savedTheme);
      }
      const savedLanguage = localStorage.getItem('whatsass_language') as 'pt' | 'en' | 'es' | null;
      if (savedLanguage) {
        setLanguageState(savedLanguage);
      }
      const savedCollapsed = localStorage.getItem('whatsass_sidebar_collapsed');
      if (savedCollapsed) {
        setSidebarCollapsedState(savedCollapsed === 'true');
      }
    }
  }, []);

  const setTheme = (t: 'light' | 'dark') => {
    setThemeState(t);
    localStorage.setItem('whatsass_theme', t);
  };

  const setLanguage = (l: 'pt' | 'en' | 'es') => {
    setLanguageState(l);
    localStorage.setItem('whatsass_language', l);
  };

  const setSidebarCollapsed = (c: boolean) => {
    setSidebarCollapsedState(c);
    localStorage.setItem('whatsass_sidebar_collapsed', String(c));
  };

  // Save to localStorage when state changes
  const setEvolutionConfig = (config: EvolutionConfig) => {
    setEvolutionConfigState(config);
    localStorage.setItem('whatsass_evolution_config', JSON.stringify(config));
  };

  useEffect(() => {
    if (contacts.length > 0) {
      localStorage.setItem('whatsass_contacts', JSON.stringify(contacts));
    }
  }, [contacts]);

  useEffect(() => {
    if (flows.length > 0) {
      localStorage.setItem('whatsass_flows', JSON.stringify(flows));
    }
  }, [flows]);

  useEffect(() => {
    if (aiAgents.length > 0) {
      localStorage.setItem('whatsass_ai_agents', JSON.stringify(aiAgents));
    }
  }, [aiAgents]);

  useEffect(() => {
    if (campaigns.length > 0) {
      localStorage.setItem('whatsass_campaigns', JSON.stringify(campaigns));
    }
  }, [campaigns]);

  // Periodic Evolution connection checking
  useEffect(() => {
    if (evolutionConfig.apiUrl && evolutionConfig.apiKey && evolutionConfig.instanceName) {
      const client = new EvolutionClient(evolutionConfig);
      client.checkConnection().then((info) => {
        setEvolutionInfo(info);
        if (info.status === 'CONNECTED') {
          setEvolutionStatus('CONECTADO');
          setQrCodeData(null);
        } else {
          setEvolutionStatus('DESCONECTADO');
        }
      });
    }
  }, [evolutionConfig]);

  // ==========================================
  // EVOLUTION API CORE ACTIONS
  // ==========================================

  const connectEvolution = async () => {
    if (!evolutionConfig.apiUrl || !evolutionConfig.apiKey || !evolutionConfig.instanceName) {
      // Simulate connection
      setEvolutionStatus('GERANDO_QR');
      setQrCodeData('MOCK_QR_CODE_DATA_' + Math.random());
      
      setTimeout(() => {
        setEvolutionStatus('CONECTADO');
        setEvolutionInfo({
          name: evolutionConfig.instanceName || 'whatsass-marketing',
          status: 'CONNECTED',
          phone: '+55 (11) 99999-8888',
        });
        setQrCodeData(null);
      }, 5000);
      return;
    }

    setEvolutionStatus('GERANDO_QR');
    const client = new EvolutionClient(evolutionConfig);
    
    // Attempt status check
    const status = await client.checkConnection();
    if (status.status === 'CONNECTED') {
      setEvolutionStatus('CONECTADO');
      setEvolutionInfo(status);
      return;
    }

    // Try to create instance
    await client.createInstance();
    
    // Fetch QR code
    const qr = await client.getQrCode();
    if (qr) {
      setQrCodeData(qr);
    } else {
      // simulated QR fallback
      setQrCodeData('MOCK_QR_CODE_FALLBACK');
    }

    // Poll for status
    let attempts = 0;
    const interval = setInterval(async () => {
      attempts++;
      const currentStatus = await client.checkConnection();
      if (currentStatus.status === 'CONNECTED') {
        setEvolutionStatus('CONECTADO');
        setEvolutionInfo(currentStatus);
        setQrCodeData(null);
        clearInterval(interval);
      }
      if (attempts > 30) {
        clearInterval(interval);
        if (evolutionStatus !== 'CONECTADO') {
          setEvolutionStatus('DESCONECTADO');
        }
      }
    }, 3000);
  };

  const disconnectEvolution = async () => {
    if (evolutionConfig.apiUrl && evolutionConfig.apiKey && evolutionConfig.instanceName) {
      const client = new EvolutionClient(evolutionConfig);
      await client.logout();
    }
    setEvolutionStatus('DESCONECTADO');
    setEvolutionInfo(null);
    setQrCodeData(null);
  };

  const createEvolutionInstance = async (name: string) => {
    const updated = { ...evolutionConfig, instanceName: name };
    setEvolutionConfig(updated);
  };

  // ==========================================
  // AUTOMATION ENGINE & FLOW EXECUTION
  // ==========================================

  const executeNextNode = async (contactId: string, flowId: string, nodeId: string) => {
    const flow = flows.find(f => f.id === flowId);
    if (!flow) return;

    const node = flow.nodes.find(n => n.id === nodeId);
    if (!node) return;

    // Highlight flow nodes executing in the CRM contacts (shows simulated bot states)
    if (node.type === 'delay') {
      const delayTime = (node.data.delay || 2) * 1000;
      
      // Update bot status to 'thinking'
      setContacts((prev) =>
        prev.map((c) =>
          c.id === contactId
            ? {
                ...c,
                botMode: 'flow',
                activeFlowState: { flowId, currentNodeId: node.id },
              }
            : c
        )
      );

      // Wait delay
      await new Promise(resolve => setTimeout(resolve, delayTime));
      
      // Transition to next node
      const nextEdge = flow.edges.find(e => e.source === nodeId);
      if (nextEdge) {
        executeNextNode(contactId, flowId, nextEdge.target);
      } else {
        // End of flow
        setContacts(prev =>
          prev.map(c => (c.id === contactId ? { ...c, botMode: 'idle', activeFlowState: undefined } : c))
        );
      }
    } 
    else if (node.type === 'message') {
      const messageText = node.data.text || '';
      
      // Send bot message
      await addBotMessage(contactId, messageText);

      // Find next connected node
      const nextEdge = flow.edges.find(e => e.source === nodeId);
      if (nextEdge) {
        executeNextNode(contactId, flowId, nextEdge.target);
      } else {
        // End of flow
        setContacts(prev =>
          prev.map(c => (c.id === contactId ? { ...c, botMode: 'idle', activeFlowState: undefined } : c))
        );
      }
    } 
    else if (node.type === 'collect') {
      const field = node.data.fieldName || 'email';
      const question = node.data.questionText || 'Por favor insira os dados:';

      // Send the question
      await addBotMessage(contactId, question);

      // Pause flow and register that we are collecting this specific field
      setContacts((prev) =>
        prev.map((c) =>
          c.id === contactId
            ? {
                ...c,
                botMode: 'flow',
                activeFlowState: { flowId, currentNodeId: node.id, collectingField: field },
              }
            : c
        )
      );
    } 
    else if (node.type === 'ai') {
      // Divert contact into AI Agent mode
      setContacts((prev) =>
        prev.map((c) =>
          c.id === contactId
            ? {
                ...c,
                botMode: 'ai_agent',
                activeFlowState: undefined,
              }
            : c
        )
      );

      // Generate first AI agent greeting message
      const defaultAgent = aiAgents[0];
      const aiResponse = `Olá! Fui acionado para te auxiliar de forma inteligente. Sou o assistente ${defaultAgent?.name}. Como posso te ajudar hoje?`;
      await addBotMessage(contactId, aiResponse);
    }
  };

  const triggerFlowOnContact = (contactId: string, flowId: string) => {
    const flow = flows.find(f => f.id === flowId);
    if (!flow) return;

    // Find trigger node or first node connected to trigger
    const triggerNode = flow.nodes.find(n => n.type === 'trigger');
    if (!triggerNode) return;

    const firstEdge = flow.edges.find(e => e.source === triggerNode.id);
    if (firstEdge) {
      executeNextNode(contactId, flowId, firstEdge.target);
    }
  };

  // Helper: Adds bot message to contact history
  const addBotMessage = async (contactId: string, text: string) => {
    const botMsg: Message = {
      id: 'bot-' + Math.random().toString(36).substr(2, 9),
      sender: 'bot',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          return {
            ...c,
            chatHistory: [...c.chatHistory, botMsg],
          };
        }
        return c;
      })
    );
  };

  // ==========================================
  // SEND & RECEIVE SIMULATIONS
  // ==========================================

  const sendAgentMessage = async (contactId: string, text: string) => {
    const agentMsg: Message = {
      id: 'agent-' + Math.random().toString(36).substr(2, 9),
      sender: 'agent',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Update locally
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          return {
            ...c,
            chatHistory: [...c.chatHistory, agentMsg],
            status: 'contacted', // CRM status change on message send
          };
        }
        return c;
      })
    );

    // Call real Evolution API if connected
    const targetContact = contacts.find((c) => c.id === contactId);
    if (targetContact && evolutionStatus === 'CONECTADO') {
      const client = new EvolutionClient(evolutionConfig);
      await client.sendTextMessage(targetContact.phone, text);
    }
  };

  const simulateIncomingMessage = (contactId: string, text: string) => {
    const userMsg: Message = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          let updatedContact = { ...c, chatHistory: [...c.chatHistory, userMsg] };

          // 1. Check if we are collecting a custom field
          if (c.activeFlowState && c.activeFlowState.collectingField) {
            const field = c.activeFlowState.collectingField;
            const flowId = c.activeFlowState.flowId;
            const nodeId = c.activeFlowState.currentNodeId;

            // Save collect data into CRM customFields
            updatedContact.customFields = {
              ...updatedContact.customFields,
              [field]: text,
            };

            // Transition flow to the next node after collect
            setTimeout(() => {
              const flow = flows.find((f) => f.id === flowId);
              if (flow) {
                const nextEdge = flow.edges.find((e) => e.source === nodeId);
                if (nextEdge) {
                  executeNextNode(contactId, flowId, nextEdge.target);
                } else {
                  // End flow
                  setContacts((prevSub) =>
                    prevSub.map((cs) =>
                      cs.id === contactId
                        ? { ...cs, botMode: 'idle', activeFlowState: undefined }
                        : cs
                    )
                  );
                }
              }
            }, 1000);

            return updatedContact;
          }

          // 2. Check if contact is in AI Agent mode
          if (c.botMode === 'ai_agent') {
            const agent = aiAgents[0];
            
            // Simulating a thinking agent delay
            setTimeout(() => {
              const aiAnswer = `[Suporte IA] Com base na sua mensagem: "${text}", analisei as regras do meu painel. 

De acordo com o nosso catálogo, o plano Pro custa R$ 97/mês e o Enterprise custa R$ 247/mês. Gostaria de agendar uma reunião ou prosseguir com a assinatura? 🌐`;
              addBotMessage(contactId, aiAnswer);
            }, 2000);

            return updatedContact;
          }

          // 3. Otherwise, check if keyword triggers a new flow
          const matchingFlow = flows.find(
            (f) => f.triggerKeyword.toLowerCase() === text.trim().toLowerCase()
          );
          if (matchingFlow) {
            setTimeout(() => {
              triggerFlowOnContact(contactId, matchingFlow.id);
            }, 1000);
          }

          return updatedContact;
        }
        return c;
      })
    );
  };

  // ==========================================
  // CAMPAIGNS (MASS BROADCASTS) RUNNER
  // ==========================================

  const runCampaign = async (campaignId: string) => {
    const camp = campaigns.find(c => c.id === campaignId);
    if (!camp) return;

    // Filter target contacts by CRM Tag
    const targetList = contacts.filter(c => c.tags.includes(camp.targetTag));
    if (targetList.length === 0) {
      setCampaigns(prev =>
        prev.map(c =>
          c.id === campaignId
            ? {
                ...c,
                status: 'completed',
                progress: 100,
                logs: ['Erro: Nenhum contato encontrado com a tag ' + camp.targetTag],
              }
            : c
        )
      );
      return;
    }

    // Set to running
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId
          ? {
              ...c,
              status: 'running',
              sentCount: 0,
              totalCount: targetList.length,
              logs: [`Iniciando campanha para ${targetList.length} contatos...`],
            }
          : c
      )
    );

    // Simulated sequential sends with delay to reflect anti-ban rules
    let sent = 0;
    const client = new EvolutionClient(evolutionConfig);

    for (const contact of targetList) {
      // Check if campaign was paused or cancelled in between
      let currentCamp: BroadcastCampaign | undefined;
      setCampaigns((prev) => {
        currentCamp = prev.find(c => c.id === campaignId);
        return prev;
      });

      if (currentCamp && currentCamp.status !== 'running') {
        break;
      }

      // Customize message variables, e.g. {name}
      const customizedText = camp.message.replace(/{name}/g, contact.name);

      // Logging sending message
      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === campaignId
            ? {
                ...c,
                logs: [...c.logs, `Enviando para ${contact.name} (${contact.phone})...`],
              }
            : c
        )
      );

      // Call API if connected, else simulate
      if (evolutionStatus === 'CONECTADO') {
        await client.sendTextMessage(contact.phone, customizedText);
      }

      // Append broadcast message to chat history
      const campaignMsg: Message = {
        id: 'broadcast-' + Math.random().toString(36).substr(2, 9),
        sender: 'agent',
        text: customizedText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setContacts((prev) =>
        prev.map((c) =>
          c.id === contact.id
            ? { ...c, chatHistory: [...c.chatHistory, campaignMsg], status: 'contacted' }
            : c
        )
      );

      // Trigger visual flow if selected
      if (camp.flowId) {
        triggerFlowOnContact(contact.id, camp.flowId);
      }

      // Wait anti-ban delay (e.g. 2.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2500));

      sent++;
      const pct = Math.round((sent / targetList.length) * 100);

      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === campaignId
            ? {
                ...c,
                sentCount: sent,
                progress: pct,
                logs: [...c.logs, `Mensagem enviada com sucesso para ${contact.name}!`],
              }
            : c
        )
      );
    }

    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId
          ? {
              ...c,
              status: 'completed',
              progress: 100,
              logs: [...c.logs, `Campanha finalizada com sucesso! Total de disparos: ${sent}.`],
            }
          : c
      )
    );
  };

  // ==========================================
  // FLOW SAVING UTILITIES
  // ==========================================

  const saveFlow = (flowId: string, nodes: FlowNode[], edges: FlowEdge[]) => {
    setFlows((prev) =>
      prev.map((f) => {
        if (f.id === flowId) {
          return {
            ...f,
            nodes,
            edges,
          };
        }
        return f;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        evolutionConfig,
        evolutionStatus,
        evolutionInfo,
        qrCodeData,
        contacts,
        activeContactId,
        flows,
        aiAgents,
        campaigns,
        teamMembers,
        distributionRule,
        theme,
        language,
        sidebarCollapsed,
        setEvolutionConfig,
        setActiveContactId,
        setContacts,
        setFlows,
        setAiAgents,
        setCampaigns,
        setTeamMembers,
        setDistributionRule,
        setTheme,
        setLanguage,
        setSidebarCollapsed,
        connectEvolution,
        disconnectEvolution,
        createEvolutionInstance,
        sendAgentMessage,
        simulateIncomingMessage,
        runCampaign,
        saveFlow,
        triggerFlowOnContact,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
