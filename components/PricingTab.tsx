'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Check,
  X,
  CreditCard,
  MessageCircle,
  Sparkles,
  Zap,
  Shield,
  Users,
  Bot,
  GitBranch,
  Megaphone,
  LayoutTemplate,
  ArrowRight,
  Crown,
  Building2,
} from 'lucide-react';

const translations = {
  pt: {
    title: 'Planos & Faturas',
    subtitle: 'Escolha o plano ideal para o seu volume de mensagens e automações.',
    monthly: 'Mensal',
    annually: 'Anual',
    saveLabel: 'Economize 20%',
    currentPlan: 'Plano Atual',
    downgradeFree: 'Usar Plano Gratuito',
    upgradeBtn: 'Assinar Agora',
    switchBtn: 'Trocar Plano',
    whatsIncluded: 'O que está incluído',
    manageBilling: 'Gerenciar assinatura',
    perMonth: '/mês',
    perYear: '/ano',
    freeLabel: 'Grátis',
    plans: [
      {
        id: 'free',
        name: 'Gratuito',
        description: 'Perfeito para testar e projetos pessoais.',
        monthlyPrice: 0,
        yearlyPrice: 0,
        currency: 'BRL',
        maxUsers: 1,
        maxContacts: 100,
        maxInstances: 1,
        isAiEnabled: false,
        isFlowBuilderEnabled: false,
        isCampaignsEnabled: false,
        isTemplatesEnabled: false,
      },
      {
        id: 'pro',
        name: 'Profissional',
        description: 'Para empresas em crescimento que precisam de automação avançada.',
        monthlyPrice: 19700,
        yearlyPrice: 18900,
        currency: 'BRL',
        maxUsers: 10,
        maxContacts: 5000,
        maxInstances: 5,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
        featured: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'Para grandes operações com volume massivo e suporte dedicado.',
        monthlyPrice: 49700,
        yearlyPrice: 47700,
        currency: 'BRL',
        maxUsers: 999,
        maxContacts: 999999,
        maxInstances: 30,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
      },
    ],
    features: {
      teamMembers: 'Membros da Equipe',
      contacts: 'Contatos',
      whatsappConnections: 'Conexões WhatsApp',
      aiAgent: 'Agente IA (OpenAI/Gemini)',
      flowBuilder: 'Construtor de Fluxos Visual',
      massCampaigns: 'Campanhas em Massa',
      wabaTemplates: 'Templates WABA',
      prioritySupport: 'Suporte Prioritário',
      customBranding: 'White-Label / Marca Própria',
      apiAccess: 'Acesso à API',
    },
    unlimited: 'Ilimitado',
    faq: {
      title: 'Perguntas Frequentes',
      items: [
        {
          q: 'Posso cancelar a qualquer momento?',
          a: 'Sim. Você pode cancelar ou fazer downgrade a qualquer momento, sem multa. Os benefícios ficam ativos até o final do período pago.'
        },
        {
          q: 'Os preços incluem impostos?',
          a: 'Os preços exibidos não incluem impostos. Dependendo da sua localização, podem ser aplicados impostos adicionais.'
        },
        {
          q: 'Qual é a política de reembolso?',
          a: 'Oferecemos garantia de satisfação de 7 dias. Se não estiver satisfeito, entre em contato com o suporte para solicitar o reembolso.'
        },
      ]
    }
  },
  en: {
    title: 'Plans & Billing',
    subtitle: 'Choose the perfect plan for your message volume and automation needs.',
    monthly: 'Monthly',
    annually: 'Annually',
    saveLabel: 'Save 20%',
    currentPlan: 'Current Plan',
    downgradeFree: 'Use Free Plan',
    upgradeBtn: 'Subscribe Now',
    switchBtn: 'Switch Plan',
    whatsIncluded: "What's included",
    manageBilling: 'Manage subscription',
    perMonth: '/month',
    perYear: '/year',
    freeLabel: 'Free',
    plans: [
      {
        id: 'free',
        name: 'Free',
        description: 'Perfect for testing and personal projects.',
        monthlyPrice: 0,
        yearlyPrice: 0,
        currency: 'USD',
        maxUsers: 1,
        maxContacts: 100,
        maxInstances: 1,
        isAiEnabled: false,
        isFlowBuilderEnabled: false,
        isCampaignsEnabled: false,
        isTemplatesEnabled: false,
      },
      {
        id: 'pro',
        name: 'Professional',
        description: 'For growing businesses that need advanced automation.',
        monthlyPrice: 3700,
        yearlyPrice: 2900,
        currency: 'USD',
        maxUsers: 10,
        maxContacts: 5000,
        maxInstances: 5,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
        featured: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'For large operations with massive volume and dedicated support.',
        monthlyPrice: 9700,
        yearlyPrice: 7700,
        currency: 'USD',
        maxUsers: 999,
        maxContacts: 999999,
        maxInstances: 30,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
      },
    ],
    features: {
      teamMembers: 'Team Members',
      contacts: 'Contacts',
      whatsappConnections: 'WhatsApp Connections',
      aiAgent: 'AI Agent (OpenAI/Gemini)',
      flowBuilder: 'Visual Flow Builder',
      massCampaigns: 'Mass Campaigns',
      wabaTemplates: 'WABA Templates',
      prioritySupport: 'Priority Support',
      customBranding: 'White-Label / Custom Branding',
      apiAccess: 'API Access',
    },
    unlimited: 'Unlimited',
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Can I cancel at any time?',
          a: 'Yes. You can cancel or downgrade at any time, penalty-free. Benefits remain active until the end of the paid period.'
        },
        {
          q: 'Do prices include taxes?',
          a: 'Listed prices do not include taxes. Depending on your location, additional taxes may apply.'
        },
        {
          q: "What's the refund policy?",
          a: 'We offer a 7-day satisfaction guarantee. If you are not satisfied, contact support to request a refund.'
        },
      ]
    }
  },
  es: {
    title: 'Planes & Facturación',
    subtitle: 'Elige el plan ideal para tu volumen de mensajes y necesidades de automatización.',
    monthly: 'Mensual',
    annually: 'Anual',
    saveLabel: 'Ahorra 20%',
    currentPlan: 'Plan Actual',
    downgradeFree: 'Usar Plan Gratuito',
    upgradeBtn: 'Suscribirse',
    switchBtn: 'Cambiar Plan',
    whatsIncluded: 'Qué está incluido',
    manageBilling: 'Gestionar suscripción',
    perMonth: '/mes',
    perYear: '/año',
    freeLabel: 'Gratis',
    plans: [
      {
        id: 'free',
        name: 'Gratuito',
        description: 'Perfecto para probar y proyectos personales.',
        monthlyPrice: 0,
        yearlyPrice: 0,
        currency: 'USD',
        maxUsers: 1,
        maxContacts: 100,
        maxInstances: 1,
        isAiEnabled: false,
        isFlowBuilderEnabled: false,
        isCampaignsEnabled: false,
        isTemplatesEnabled: false,
      },
      {
        id: 'pro',
        name: 'Profesional',
        description: 'Para negocios en crecimiento que necesitan automatización avanzada.',
        monthlyPrice: 3700,
        yearlyPrice: 2900,
        currency: 'USD',
        maxUsers: 10,
        maxContacts: 5000,
        maxInstances: 5,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
        featured: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'Para grandes operaciones con volumen masivo y soporte dedicado.',
        monthlyPrice: 9700,
        yearlyPrice: 7700,
        currency: 'USD',
        maxUsers: 999,
        maxContacts: 999999,
        maxInstances: 30,
        isAiEnabled: true,
        isFlowBuilderEnabled: true,
        isCampaignsEnabled: true,
        isTemplatesEnabled: true,
      },
    ],
    features: {
      teamMembers: 'Miembros del Equipo',
      contacts: 'Contactos',
      whatsappConnections: 'Conexiones WhatsApp',
      aiAgent: 'Agente IA (OpenAI/Gemini)',
      flowBuilder: 'Constructor de Flujos Visual',
      massCampaigns: 'Campañas Masivas',
      wabaTemplates: 'Plantillas WABA',
      prioritySupport: 'Soporte Prioritario',
      customBranding: 'White-Label / Marca Propia',
      apiAccess: 'Acceso a API',
    },
    unlimited: 'Ilimitado',
    faq: {
      title: 'Preguntas Frecuentes',
      items: [
        {
          q: '¿Puedo cancelar en cualquier momento?',
          a: 'Sí. Puedes cancelar o hacer downgrade en cualquier momento, sin penalización. Los beneficios permanecen activos hasta el final del período pagado.'
        },
        {
          q: '¿Los precios incluyen impuestos?',
          a: 'Los precios mostrados no incluyen impuestos. Dependiendo de tu ubicación, pueden aplicarse impuestos adicionales.'
        },
        {
          q: '¿Cuál es la política de reembolso?',
          a: 'Ofrecemos garantía de satisfacción de 7 días. Si no estás satisfecho, contacta al soporte para solicitar el reembolso.'
        },
      ]
    }
  }
};

const MOCK_CURRENT_PLAN_ID = 'free'; // simulate the user is on free plan

function formatCurrency(amount: number, currency: string) {
  if (amount === 0) return null;
  const localeMap: Record<string, string> = { BRL: 'pt-BR', USD: 'en-US', EUR: 'de-DE' };
  return new Intl.NumberFormat(localeMap[currency] || 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount / 100);
}

interface FeatureItemProps {
  icon: React.ReactNode;
  text: string;
  isEnabled?: boolean;
  isFeatured: boolean;
}

function FeatureItem({ icon, text, isEnabled = true, isFeatured }: FeatureItemProps) {
  return (
    <li className="flex items-center gap-3">
      <div
        className={`flex items-center justify-center h-5 w-5 rounded-full border shrink-0 transition-colors ${
          isEnabled
            ? isFeatured
              ? 'border-primary text-primary bg-primary/15'
              : 'border-foreground/40 text-foreground/80 bg-foreground/5'
            : isFeatured
            ? 'border-zinc-600 text-zinc-700'
            : 'border-border text-border'
        }`}
      >
        {isEnabled ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
      </div>
      <span
        className={`text-sm transition-colors ${
          isEnabled
            ? isFeatured
              ? 'text-zinc-200'
              : 'text-muted-foreground'
            : isFeatured
            ? 'text-zinc-600 line-through'
            : 'text-border line-through'
        }`}
      >
        {text}
      </span>
    </li>
  );
}

interface FaqItemProps {
  q: string;
  a: string;
}

function FaqItem({ q, a }: FaqItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-border rounded-xl overflow-hidden bg-card transition-all duration-200"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-5 text-left cursor-pointer hover:bg-muted/30 transition"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <span
          className={`text-primary transition-transform duration-200 ${open ? 'rotate-45' : 'rotate-0'}`}
        >
          <ArrowRight className="w-4 h-4 rotate-90" />
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export const PricingTab: React.FC = () => {
  const { language } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const t = translations[language] || translations.pt;
  const plans = t.plans;

  const handlePlanSelect = (planId: string) => {
    if (planId === MOCK_CURRENT_PLAN_ID) return;
    setIsLoading(true);
    setSelectedPlanId(planId);
    // Simulate async operation
    setTimeout(() => {
      setIsLoading(false);
      setSelectedPlanId(null);
    }, 1500);
  };

  const getPlanIcon = (planId: string) => {
    if (planId === 'free') return <MessageCircle className="w-6 h-6" />;
    if (planId === 'pro') return <Zap className="w-6 h-6" />;
    return <Crown className="w-6 h-6" />;
  };

  return (
    <div className="flex-1 overflow-y-auto bg-background text-foreground">
      {/* Hero Header Section */}
      <div className="relative overflow-hidden py-16 px-8">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CreditCard className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">
              WhatsAss
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4 leading-tight">
            {t.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            {t.subtitle}
          </p>

          {/* Billing Toggle Pill */}
          <div className="inline-flex items-center bg-muted/60 dark:bg-zinc-900 border border-border p-1.5 rounded-full gap-1 relative">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`relative w-32 py-2 text-sm font-semibold rounded-full z-10 transition-colors duration-200 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.monthly}
            </button>
            <button
              onClick={() => setBillingCycle('annually')}
              className={`relative w-32 py-2 text-sm font-semibold rounded-full z-10 transition-colors duration-200 cursor-pointer ${
                billingCycle === 'annually'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.annually}
            </button>
            {/* Sliding pill indicator */}
            <div
              className={`absolute top-1.5 bottom-1.5 left-1.5 w-32 bg-card dark:bg-zinc-800 rounded-full shadow-sm border border-border/50 transition-transform duration-300 ease-in-out pointer-events-none ${
                billingCycle === 'annually' ? 'translate-x-[calc(100%+4px)]' : ''
              }`}
            />
            {/* Annual savings badge */}
            {billingCycle === 'annually' && (
              <div className="absolute -top-8 right-0 flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full animate-fade-in">
                <Sparkles className="w-3 h-3" />
                {t.saveLabel}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="px-8 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, index) => {
            const isFeatured = 'featured' in plan && plan.featured === true;
            const isCurrentPlan = plan.id === MOCK_CURRENT_PLAN_ID;
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const periodLabel = billingCycle === 'monthly' ? t.perMonth : t.perYear;
            const isProcessing = isLoading && selectedPlanId === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col p-8 rounded-[2rem] border transition-all duration-300 ${
                  isFeatured
                    ? 'bg-zinc-900 border-primary shadow-[0_0_60px_-12px_hsl(var(--primary)/0.5)] dark:bg-zinc-900 z-10 scale-105'
                    : 'bg-card border-border hover:border-foreground/20 dark:bg-zinc-950 dark:border-zinc-800'
                }`}
              >
                {/* Featured badge */}
                {isFeatured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-primary text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-primary/30">
                    <Sparkles className="w-3 h-3" />
                    Mais Popular
                  </div>
                )}

                {/* Plan Icon */}
                <div
                  className={`h-14 w-14 rounded-2xl border flex items-center justify-center mb-6 ${
                    isFeatured
                      ? 'border-primary/40 bg-primary/10 text-primary'
                      : 'border-border bg-muted text-foreground'
                  }`}
                >
                  {getPlanIcon(plan.id)}
                </div>

                {/* Plan name & description */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3
                      className={`text-2xl font-bold ${
                        isFeatured ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {isCurrentPlan && (
                      <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full border border-primary/30 font-bold">
                        {t.currentPlan}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      isFeatured ? 'text-zinc-400' : 'text-muted-foreground'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                {/* Price display */}
                <div className="mb-8">
                  {price === 0 ? (
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-5xl font-bold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-foreground'
                        }`}
                      >
                        {t.freeLabel}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-5xl font-bold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-foreground'
                        }`}
                      >
                        {formatCurrency(price, plan.currency)}
                      </span>
                      <span
                        className={`text-sm ${
                          isFeatured ? 'text-zinc-500' : 'text-muted-foreground'
                        }`}
                      >
                        {periodLabel}
                      </span>
                    </div>
                  )}
                  {billingCycle === 'annually' && price > 0 && (
                    <p className="text-xs text-primary mt-1 font-medium">
                      ≈ {formatCurrency(Math.round(price / 12), plan.currency)}/mês
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handlePlanSelect(plan.id)}
                  disabled={isCurrentPlan || isProcessing}
                  className={`w-full rounded-2xl h-12 font-bold text-sm mb-8 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] ${
                    isCurrentPlan
                      ? 'opacity-50 cursor-not-allowed bg-muted text-muted-foreground'
                      : isFeatured
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25 border-0'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-zinc-700'
                  }`}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processando...
                    </span>
                  ) : isCurrentPlan ? (
                    t.currentPlan
                  ) : plan.id === 'free' ? (
                    <>
                      <ArrowRight className="w-4 h-4" />
                      {t.downgradeFree}
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      {t.upgradeBtn}
                    </>
                  )}
                </button>

                {/* Features List */}
                <div className="space-y-5 flex-1">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isFeatured ? 'text-zinc-400' : 'text-muted-foreground'
                    }`}
                  >
                    {t.whatsIncluded}
                  </p>
                  <ul className="space-y-3.5">
                    <FeatureItem
                      icon={<Users className="w-3 h-3" />}
                      text={`${plan.maxUsers === 999 ? t.unlimited : plan.maxUsers} ${t.features.teamMembers}`}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<Users className="w-3 h-3" />}
                      text={`${plan.maxContacts >= 999999 ? t.unlimited : plan.maxContacts.toLocaleString()} ${t.features.contacts}`}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<MessageCircle className="w-3 h-3" />}
                      text={`${plan.maxInstances === 30 ? '30' : plan.maxInstances} ${t.features.whatsappConnections}`}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<Bot className="w-3 h-3" />}
                      text={t.features.aiAgent}
                      isEnabled={plan.isAiEnabled}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<GitBranch className="w-3 h-3" />}
                      text={t.features.flowBuilder}
                      isEnabled={plan.isFlowBuilderEnabled}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<Megaphone className="w-3 h-3" />}
                      text={t.features.massCampaigns}
                      isEnabled={plan.isCampaignsEnabled}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<LayoutTemplate className="w-3 h-3" />}
                      text={t.features.wabaTemplates}
                      isEnabled={plan.isTemplatesEnabled}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<Shield className="w-3 h-3" />}
                      text={t.features.prioritySupport}
                      isEnabled={plan.id !== 'free'}
                      isFeatured={isFeatured}
                    />
                    <FeatureItem
                      icon={<Building2 className="w-3 h-3" />}
                      text={t.features.customBranding}
                      isEnabled={plan.id === 'enterprise'}
                      isFeatured={isFeatured}
                    />
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust badges / additional info section */}
      <div className="px-8 pb-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[
              { icon: <Shield className="w-5 h-5 text-primary" />, label: 'SSL & Criptografia', desc: 'Seus dados protegidos com TLS 1.3' },
              { icon: <Zap className="w-5 h-5 text-primary" />, label: 'Cancele quando quiser', desc: 'Sem fidelidade ou multas de cancelamento' },
              { icon: <Sparkles className="w-5 h-5 text-primary" />, label: 'Garantia 7 dias', desc: 'Reembolso completo sem burocracia' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <div className="shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              {t.faq.title}
            </h2>
            <div className="space-y-3">
              {t.faq.items.map((item, idx) => (
                <FaqItem key={idx} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
