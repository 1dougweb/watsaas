'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutTemplate,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Eye,
  Plus,
  Smartphone,
  Check,
} from 'lucide-react';
import { WhatsAppPreview } from './templates/WhatsAppPreview';

const translations = {
  pt: {
    title: 'Modelos de Mensagem (WABA)',
    subtitle: 'Gerencie e envie templates oficiais homologados pela Meta diretamente do painel.',
    searchPlaceholder: 'Buscar modelos pelo nome...',
    syncBtn: 'Sincronizar Meta',
    syncingText: 'Sincronizando...',
    noTemplates: 'Nenhum modelo WABA sincronizado.',
    noTemplatesDesc: 'Conecte sua API Cloud oficial e sincronize para carregar seus templates aprovados.',
    tableTemplate: 'Modelo',
    tableCategory: 'Categoria',
    tableLanguage: 'Idioma',
    tableStatus: 'Status',
    tableActions: 'Ações',
    statusApproved: 'Aprovado',
    statusRejected: 'Rejeitado',
    statusPending: 'Pendente',
    categoryMarketing: 'Marketing',
    categoryUtility: 'Utilitário',
    categoryAuthentication: 'Autenticação',
    previewTitle: 'Visualização Mobile',
    syncSuccess: 'Templates WABA sincronizados com sucesso!',
    createBtn: 'Criar Template',
  },
  en: {
    title: 'Message Templates (WABA)',
    subtitle: 'Manage and send official Meta-approved templates directly from your panel.',
    searchPlaceholder: 'Search templates by name...',
    syncBtn: 'Sync Meta',
    syncingText: 'Syncing...',
    noTemplates: 'No WABA templates synced.',
    noTemplatesDesc: 'Connect your official Cloud API and synchronize to load your approved templates.',
    tableTemplate: 'Template',
    tableCategory: 'Category',
    tableLanguage: 'Language',
    tableStatus: 'Status',
    tableActions: 'Actions',
    statusApproved: 'Approved',
    statusRejected: 'Rejected',
    statusPending: 'Pending',
    categoryMarketing: 'Marketing',
    categoryUtility: 'Utility',
    categoryAuthentication: 'Authentication',
    previewTitle: 'Mobile Preview',
    syncSuccess: 'WABA templates successfully synced!',
    createBtn: 'Create Template',
  },
  es: {
    title: 'Plantillas de Mensaje (WABA)',
    subtitle: 'Gestione y envíe plantillas oficiales aprobadas por Meta directamente desde el panel.',
    searchPlaceholder: 'Buscar plantillas por nombre...',
    syncBtn: 'Sincronizar Meta',
    syncingText: 'Sincronizando...',
    noTemplates: 'Ninguna plantilla WABA sincronizada.',
    noTemplatesDesc: 'Conecte su API Cloud oficial y sincronice para cargar sus plantillas aprobadas.',
    tableTemplate: 'Plantilla',
    tableCategory: 'Categoría',
    tableLanguage: 'Idioma',
    tableStatus: 'Estado',
    tableActions: 'Acciones',
    statusApproved: 'Aprobado',
    statusRejected: 'Rechazado',
    statusPending: 'Pendiente',
    categoryMarketing: 'Marketing',
    categoryUtility: 'Utilitario',
    categoryAuthentication: 'Autenticación',
    previewTitle: 'Vista previa móvil',
    syncSuccess: '¡Plantillas WABA sincronizadas con éxito!',
    createBtn: 'Crear Plantilla',
  }
};

type TemplateComponent = {
  type: 'HEADER' | 'BODY' | 'FOOTER' | 'BUTTONS';
  format?: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT';
  text?: string;
  buttons?: Array<{
    type: 'PHONE_NUMBER' | 'URL' | 'QUICK_REPLY';
    text: string;
    phone_number?: string;
    url?: string;
  }>;
};

type Template = {
  id: number;
  name: string;
  category: string;
  language: string;
  status: string;
  components: TemplateComponent[];
};

const INITIAL_TEMPLATES: Template[] = [
  {
    id: 1,
    name: 'boas_vindas_premium',
    category: 'MARKETING',
    language: 'pt_BR',
    status: 'APPROVED',
    components: [
      { type: 'HEADER', format: 'TEXT', text: 'Olá *{{1}}*! Seja Bem-vindo' },
      { type: 'BODY', text: 'Olá! Obrigado por entrar em contato conosco. Seu cadastro foi recebido com sucesso pela nossa equipe e em breve iniciaremos seu atendimento. Diga *ajuda* para ver o menu.' },
      { type: 'FOOTER', text: 'WhatsAss CRM Premium' },
      { 
        type: 'BUTTONS', 
        buttons: [
          { type: 'URL', text: 'Acessar Painel', url: 'https://whatsass.com' },
          { type: 'QUICK_REPLY', text: 'Falar com Atendente' }
        ] 
      }
    ]
  },
  {
    id: 2,
    name: 'cobranca_boleto_pix',
    category: 'UTILITY',
    language: 'pt_BR',
    status: 'APPROVED',
    components: [
      { type: 'HEADER', format: 'DOCUMENT' },
      { type: 'BODY', text: 'Prezado cliente, identificamos uma fatura pendente no valor de *{{1}}* com vencimento para *{{2}}*. O boleto e a chave Pix estão anexados abaixo. Agradecemos a preferência.' },
      { type: 'FOOTER', text: 'Financeiro WhatsAss' },
      { 
        type: 'BUTTONS', 
        buttons: [
          { type: 'PHONE_NUMBER', text: 'Suporte Cobrança', phone_number: '+5511999998888' }
        ] 
      }
    ]
  },
  {
    id: 3,
    name: 'codigo_autenticacao_2fa',
    category: 'AUTHENTICATION',
    language: 'pt_BR',
    status: 'APPROVED',
    components: [
      { type: 'BODY', text: 'Seu código de segurança WhatsAss para login é: *{{1}}*. Não compartilhe este código com ninguém. Ele expira em 10 minutos.' },
      { type: 'FOOTER', text: 'Segurança Contas' }
    ]
  },
  {
    id: 4,
    name: 'oferta_anual_imperdivel',
    category: 'MARKETING',
    language: 'pt_BR',
    status: 'PENDING',
    components: [
      { type: 'HEADER', format: 'IMAGE' },
      { type: 'BODY', text: 'Olá! Temos uma oferta especial para você hoje. Garanta *30% de desconto* vitalício no plano profissional anual utilizando o cupom *ANUAL30*.' },
      { type: 'FOOTER', text: 'Promoção por tempo limitado' },
      { 
        type: 'BUTTONS', 
        buttons: [
          { type: 'URL', text: 'Garantir Desconto', url: 'https://whatsass.com/pricing' }
        ] 
      }
    ]
  },
  {
    id: 5,
    name: 'lembrete_reuniao_zoom',
    category: 'UTILITY',
    language: 'es',
    status: 'APPROVED',
    components: [
      { type: 'BODY', text: 'Hola *{{1}}*, te recordamos que nuestra reunión está programada para hoy a las *{{2}}*. El enlace de acceso a la sala de Zoom está listo.' },
      { type: 'FOOTER', text: 'Calendario de Visitas' },
      { 
        type: 'BUTTONS', 
        buttons: [
          { type: 'URL', text: 'Acceder a Zoom', url: 'https://zoom.us' }
        ] 
      }
    ]
  }
];


export const TemplatesTab: React.FC = () => {
  const { language } = useApp();
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<typeof INITIAL_TEMPLATES[0] | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const t = translations[language] || translations.pt;

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setShowToast(true);
      
      // Add a simulated new synced template to prove interactivity!
      const hasTemplate = templates.some(tpl => tpl.name === 'alerta_sucesso_ativacao');
      if (!hasTemplate) {
        const newTemplate: Template = {
          id: Date.now(),
          name: 'alerta_sucesso_ativacao',
          category: 'UTILITY',
          language: 'pt_BR',
          status: 'APPROVED',
          components: [
            { type: 'HEADER', format: 'TEXT', text: 'Ativação Concluída! 🎉' },
            { type: 'BODY', text: 'Parabéns! Sua conta premium WhatsAss foi ativada com sucesso. Todos os recursos do construtor de fluxos e CRM estão liberados.' },
            { type: 'FOOTER', text: 'Boas-vindas WhatsAss' }
          ]
        };
        setTemplates(prev => [newTemplate, ...prev]);
      }

      setTimeout(() => setShowToast(false), 4000);
    }, 2000);
  };

  const filteredTemplates = templates.filter(tpl => {
    const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || tpl.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'APPROVED') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{t.statusApproved}</span>
        </span>
      );
    }
    if (status === 'PENDING') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
          <Clock className="w-3.5 h-3.5" />
          <span>{t.statusPending}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20">
        <XCircle className="w-3.5 h-3.5" />
        <span>{t.statusRejected}</span>
      </span>
    );
  };

  const getCategoryBadge = (category: string) => {
    let classes = "bg-muted text-muted-foreground border-border";
    let text = category;
    if (category === 'MARKETING') {
      classes = "bg-purple-500/10 text-purple-500 border-purple-500/20";
      text = t.categoryMarketing;
    } else if (category === 'UTILITY') {
      classes = "bg-blue-500/10 text-blue-500 border-blue-500/20";
      text = t.categoryUtility;
    } else if (category === 'AUTHENTICATION') {
      classes = "bg-orange-500/10 text-orange-500 border-orange-500/20";
      text = t.categoryAuthentication;
    }
    return (
      <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold uppercase tracking-wider ${classes}`}>
        {text}
      </span>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background text-foreground relative">
      {/* Sync success toast notification */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 bg-card border border-primary/30 text-foreground px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold">{t.syncSuccess}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Meta Cloud API conectada</p>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            <LayoutTemplate className="w-8 h-8 text-primary" />
            {t.title}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="border border-border bg-card text-foreground py-2.5 px-4 rounded-xl text-sm font-bold transition hover:bg-muted/80 flex items-center gap-2 active:scale-95 shadow-sm cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 text-primary ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? t.syncingText : t.syncBtn}</span>
          </button>

          <button
            className="bg-primary text-white py-2.5 px-4 rounded-xl text-sm font-bold transition hover:bg-primary/90 flex items-center gap-2 active:scale-95 shadow-lg shadow-primary/10 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>{t.createBtn}</span>
          </button>
        </div>
      </div>

      {/* Filter and search controls row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 bg-muted/10 p-4 rounded-2xl border border-border/80">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:border-primary transition"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-muted p-0.5 rounded-lg border border-border/80 text-xs font-bold text-muted-foreground select-none">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${selectedCategory === 'ALL' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
          >
            Todos
          </button>
          <button
            onClick={() => setSelectedCategory('MARKETING')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${selectedCategory === 'MARKETING' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
          >
            Marketing
          </button>
          <button
            onClick={() => setSelectedCategory('UTILITY')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${selectedCategory === 'UTILITY' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
          >
            Utilitário
          </button>
          <button
            onClick={() => setSelectedCategory('AUTHENTICATION')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${selectedCategory === 'AUTHENTICATION' ? 'bg-card text-foreground shadow-sm' : 'hover:text-foreground'}`}
          >
            2FA
          </button>
        </div>
      </div>

      {/* Grid of Templates / Table representation */}
      <div className="bg-card rounded-2xl border border-border/80 shadow-md overflow-hidden flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-border bg-muted/40 text-[10px] font-extrabold text-muted-foreground uppercase tracking-wider select-none">
          <div className="col-span-4 md:col-span-5">{t.tableTemplate}</div>
          <div className="col-span-3 md:col-span-3">{t.tableCategory}</div>
          <div className="col-span-2 md:col-span-2">{t.tableLanguage}</div>
          <div className="col-span-3 md:col-span-2 text-right">{t.tableStatus}</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-border/60">
          {filteredTemplates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <LayoutTemplate className="h-16 w-16 mb-3 opacity-20 text-primary animate-pulse" />
              <p className="font-bold text-foreground/80">{t.noTemplates}</p>
              <p className="text-xs mt-1 text-center max-w-xs">{t.noTemplatesDesc}</p>
            </div>
          ) : (
            filteredTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="grid grid-cols-12 gap-4 p-4 hover:bg-muted/30 transition items-center group"
              >
                {/* Template name + quick hover button to view */}
                <div className="col-span-4 md:col-span-5 flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0 border border-primary/10">
                    <LayoutTemplate className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1 flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground truncate">{tpl.name}</span>
                    <button
                      onClick={() => {
                        setSelectedTemplate(tpl);
                        setIsPreviewOpen(true);
                      }}
                      className="p-1 rounded bg-muted/80 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/80 cursor-pointer shadow-xs shrink-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-150"
                      title="Pré-visualizar no Smartphone"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="col-span-3 md:col-span-3 flex">
                  {getCategoryBadge(tpl.category)}
                </div>

                <div className="col-span-2 md:col-span-2 text-xs font-semibold text-muted-foreground uppercase">
                  {tpl.language}
                </div>

                <div className="col-span-3 md:col-span-2 flex justify-end">
                  {getStatusBadge(tpl.status)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Floating Smartphone Mockup Dialog Modal */}
      {isPreviewOpen && selectedTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative flex flex-col items-center">
            {/* Close trigger on backdrop */}
            <div className="absolute -top-10 right-0">
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="text-white hover:text-primary text-xs font-bold uppercase cursor-pointer"
              >
                Fechar [x]
              </button>
            </div>

            <WhatsAppPreview data={selectedTemplate.components} />

            <div className="mt-4 bg-card/90 backdrop-blur border border-border text-foreground px-4 py-1.5 rounded-full text-xs font-bold shadow-2xl">
              {selectedTemplate.name} ({selectedTemplate.language})
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
