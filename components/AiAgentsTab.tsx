'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Save,
  Send,
  HelpCircle,
  Wrench,
  Sparkles,
  Bot,
  Brain,
  Layers,
  Terminal,
  RefreshCw,
} from 'lucide-react';

interface PlaygroundMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  toolCall?: string;
}

const agentsTranslations = {
  pt: {
    title: 'Agentes de IA Inteligentes',
    subtitle: 'Treine inteligências artificiais com instruções personalizadas e ferramentas integradas.',
    trainingCardTitle: 'Treinamento & Personalização',
    agentNameLabel: 'Nome do Agente',
    modelLabel: 'Modelo Cognitivo',
    promptLabel: 'Prompt de Instruções (Regras de Negócio)',
    promptPlaceholder: 'Insira as regras detalhadas de atendimento do bot aqui...',
    promptTip: 'O prompt define a personalidade, tom de voz e os conhecimentos comerciais que a IA utilizará para interagir com seus leads.',
    toolsTitle: 'Habilitar Ferramentas Estruturadas (Function Calling)',
    btnSave: 'Salvar Diretrizes & Treinar IA',
    playgroundTitle: 'Playground de Testes',
    playgroundSubtitle: 'Chat de depuração em tempo real',
    playgroundPlaceholder: 'Pergunte algo ao seu bot de IA...',
    welcomeText: 'Olá! Sou seu Agente de IA recém-treinado. Digite qualquer pergunta para testar meus conhecimentos e minhas ferramentas ativas em tempo real! 🧠',
    systemTrainedLog: '🤖 Sistema: Agente de IA "{name}" treinado com sucesso utilizando o modelo {model}! Pergunte-me algo para verificar minhas novas diretrizes.',
    thinkingText: 'IA analisando regras do prompt...',
    toolCallLabel: 'Chamada de Função',
    pricesQueryResponse: 'Nossos planos no WhatsAss são excelentes! Temos o plano **Pro** por R$ 97/mês (inclui CRM completo e fluxos sequenciais ilimitados) e o plano **Enterprise** por R$ 247/mês (inclui até 3 números conectados, IA ilimitada e API oficial). Qual deles se encaixa melhor no seu negócio? 🌐',
    meetingQueryResponse: 'Com certeza! Posso agendar um bate-papo exclusivo para você com nossos especialistas. Acabei de acionar minha ferramenta **Agendar Reunião**. Por favor, informe seu dia e horário preferido! 🗓️',
    catalogQueryResponse: 'Claro! Estou enviando o nosso catálogo institucional completo em anexo (PDF). Acabei de carregar a ferramenta **Enviar Catálogo PDF** para o seu WhatsApp! 📂',
    greetingQueryResponse: 'Olá! Tudo bem? Sou o Agente de IA oficial do WhatsAss. Como posso te auxiliar hoje? Se quiser saber preços, agendar reuniões ou receber documentos, é só me pedir! 🚀',
    fallbackQueryResponse: '[Resposta IA baseada no Prompt] Fico feliz com a sua dúvida! Com base nas minhas diretrizes do sistema para o modelo {model}, posso te ajudar a entender melhor o WhatsAss, nossa integração nativa com a Evolution API ou nossos fluxos visuais em ReactFlow. O que gostaria de explorar? ✨',
  },
  en: {
    title: 'Intelligent AI Agents',
    subtitle: 'Train artificial intelligences with custom instructions and integrated tools.',
    trainingCardTitle: 'Training & Personalization',
    agentNameLabel: 'Agent Name',
    modelLabel: 'Cognitive Model',
    promptLabel: 'Instruction Prompt (Business Rules)',
    promptPlaceholder: 'Insert detailed bot response rules here...',
    promptTip: 'The prompt defines the personality, tone of voice, and commercial knowledge that the AI will use to interact with your leads.',
    toolsTitle: 'Enable Structured Tools (Function Calling)',
    btnSave: 'Save Guidelines & Train AI',
    playgroundTitle: 'Testing Playground',
    playgroundSubtitle: 'Real-time debugging chat',
    playgroundPlaceholder: 'Ask your AI bot anything...',
    welcomeText: 'Hello! I am your newly trained AI Agent. Type any question to test my knowledge and active tools in real time! 🧠',
    systemTrainedLog: '🤖 System: AI Agent "{name}" trained successfully using model {model}! Ask me anything to check my new guidelines.',
    thinkingText: 'AI analyzing prompt rules...',
    toolCallLabel: 'Function Call',
    pricesQueryResponse: 'Our plans at WhatsAss are excellent! We have the **Pro** plan for R$ 97/month (includes full CRM and unlimited sequential flows) and the **Enterprise** plan for R$ 247/month (includes up to 3 connected numbers, unlimited AI, and official API). Which one fits best in your business? 🌐',
    meetingQueryResponse: 'Absolutely! I can schedule an exclusive talk for you with our specialists. I just triggered my **Schedule Meeting** tool. Please let me know your preferred day and time! 🗓️',
    catalogQueryResponse: 'Sure! I am sending our complete institutional catalog attached (PDF). I just loaded the **Send Catalog PDF** tool to your WhatsApp! 📂',
    greetingQueryResponse: 'Hello! How are you? I am the official WhatsAss AI Agent. How can I help you today? If you want to know about prices, schedule meetings, or receive documents, just ask! 🚀',
    fallbackQueryResponse: '[AI Response based on Prompt] I am happy with your question! Based on my system guidelines for model {model}, I can help you better understand WhatsAss, our native integration with Evolution API, or our visual flows in ReactFlow. What would you like to explore? ✨',
  },
  es: {
    title: 'Agentes de IA Inteligentes',
    subtitle: 'Entrene inteligencias artificiales con instrucciones personalizadas y herramientas integradas.',
    trainingCardTitle: 'Entrenamiento y Personalización',
    agentNameLabel: 'Nombre del Agente',
    modelLabel: 'Modelo Cognitivo',
    promptLabel: 'Prompt de Instrucciones (Reglas de Negocio)',
    promptPlaceholder: 'Inserte las reglas detalladas de atención del bot aquí...',
    promptTip: 'El prompt define la personalidad, tono de voz y conocimientos comerciales que la IA utilizará para interactuar con sus clientes potenciales.',
    toolsTitle: 'Habilitar Herramientas Estructuradas (Function Calling)',
    btnSave: 'Guardar Directrices y Entrenar IA',
    playgroundTitle: 'Campo de Pruebas de Pruebas',
    playgroundSubtitle: 'Chat de depuración en tiempo real',
    playgroundPlaceholder: 'Pregúntele algo a su bot de IA...',
    welcomeText: '¡Hola! Soy su Agente de IA recién entrenado. ¡Escriba cualquier pregunta para probar mis conocimientos y mis herramientas activas en tiempo real! 🧠',
    systemTrainedLog: '🤖 Sistema: ¡Agente de IA "{name}" entrenado con éxito utilizando el modelo {model}! Pregúntame algo para verificar mis nuevas directrices.',
    thinkingText: 'IA analizando reglas del prompt...',
    toolCallLabel: 'Llamada de Función',
    pricesQueryResponse: '¡Nuestros planes en WhatsAss son excelentes! Tenemos el plan **Pro** por R$ 97/mes (incluye CRM completo y flujos secuenciales ilimitados) y el plan **Enterprise** por R$ 247/mes (incluye hasta 3 números conectados, IA ilimitada y API oficial). ¿Cuál de ellos se adapta mejor a su negocio? 🌐',
    meetingQueryResponse: '¡Por supuesto! Puedo programar una charla exclusiva para usted con nuestros especialistas. Acabo de activar mi herramienta **Programar Reunión**. ¡Por favor, infórmeme su día y hora de preferencia! 🗓️',
    catalogQueryResponse: '¡Claro! Le estoy enviando nuestro catálogo institucional completo adjunto (PDF). ¡Acabo de cargar la herramienta **Enviar Catálogo PDF** para su WhatsApp! 📂',
    greetingQueryResponse: '¡Hola! ¿Cómo estás? Soy el Agente de IA oficial de WhatsAss. ¿Cómo le puedo ayudar hoy? Si desea saber precios, programar reuniones o recibir documentos, ¡solo pídamelo! 🚀',
    fallbackQueryResponse: '[Respuesta de IA basada en el Prompt] ¡Me alegra tu duda! Con base en mis directrices del sistema para el modelo {model}, puedo ayudarle a entender mejor WhatsAss, nuestra integración nativa con Evolution API o nuestros flujos visuales en ReactFlow. ¿Qué le gustaría explorar? ✨',
  }
};

export const AiAgentsTab: React.FC = () => {
  const { aiAgents, setAiAgents, language } = useApp();
  const agent = aiAgents[0] || null;

  const t = agentsTranslations[language] || agentsTranslations.pt;

  const [agentName, setAgentName] = useState(agent?.name || 'WhatsAss AI Support');
  const [systemPrompt, setSystemPrompt] = useState(agent?.systemPrompt || '');
  const [selectedModel, setSelectedModel] = useState(agent?.model || 'gpt-4o');
  
  // Available tools checkboxes state
  const [tools, setTools] = useState<Record<string, boolean>>({
    'Consultar Preços': agent?.tools.includes('Consultar Preços') || true,
    'Agendar Reunião': agent?.tools.includes('Agendar Reunião') || true,
    'Enviar Catálogo PDF': agent?.tools.includes('Enviar Catálogo PDF') || true,
  });

  // Playground chat history state
  const [playgroundChat, setPlaygroundChat] = useState<PlaygroundMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: t.welcomeText,
    },
  ]);
  const [playgroundTyped, setPlaygroundTyped] = useState('');
  const [aiThinking, setAiThinking] = useState(false);

  const handleSaveAgent = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to AppContext state
    const activeTools = Object.keys(tools).filter((k) => tools[k]);
    setAiAgents((prev) =>
      prev.map((a) =>
        a.id === agent.id
          ? {
              ...a,
              name: agentName,
              systemPrompt: systemPrompt,
              model: selectedModel,
              tools: activeTools,
            }
          : a
      )
    );

    // Dynamic logging inside playground
    setPlaygroundChat((prev) => [
      ...prev,
      {
        id: 'save-log-' + Math.random(),
        sender: 'agent',
        text: t.systemTrainedLog.replace('{name}', agentName).replace('{model}', selectedModel),
      },
    ]);
  };

  const handlePlaygroundSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playgroundTyped.trim()) return;

    const userText = playgroundTyped.trim();
    const userMsg: PlaygroundMessage = {
      id: 'usr-' + Math.random(),
      sender: 'user',
      text: userText,
    };

    setPlaygroundChat((prev) => [...prev, userMsg]);
    setPlaygroundTyped('');
    setAiThinking(true);

    // Realistic simulated answer based on prompt guidelines
    setTimeout(() => {
      let aiResponse = '';
      let toolTriggered = '';

      const lowerText = userText.toLowerCase();

      // Tool call checks
      if (lowerText.includes('pdf') || lowerText.includes('catalogo') || lowerText.includes('enviar') || lowerText.includes('catalog') || lowerText.includes('enviá')) {
        toolTriggered = 'Enviar Catálogo PDF';
      } else if (lowerText.includes('reuniao') || lowerText.includes('agendar') || lowerText.includes('compromisso') || lowerText.includes('meeting') || lowerText.includes('schedule') || lowerText.includes('reunión') || lowerText.includes('programar')) {
        toolTriggered = 'Agendar Reunião';
      } else if (lowerText.includes('preco') || lowerText.includes('valor') || lowerText.includes('planos') || lowerText.includes('price') || lowerText.includes('prices') || lowerText.includes('plans') || lowerText.includes('precio') || lowerText.includes('precios')) {
        toolTriggered = 'Consultar Preços';
      }

      // Response customization based on prompt guidelines
      if (lowerText.includes('preco') || lowerText.includes('valor') || lowerText.includes('plano') || lowerText.includes('price') || lowerText.includes('prices') || lowerText.includes('plans') || lowerText.includes('precio') || lowerText.includes('precios')) {
        aiResponse = t.pricesQueryResponse;
      } else if (lowerText.includes('reuniao') || lowerText.includes('agendar') || lowerText.includes('falar com alguem') || lowerText.includes('meeting') || lowerText.includes('schedule') || lowerText.includes('reunión') || lowerText.includes('programar')) {
        aiResponse = t.meetingQueryResponse;
      } else if (lowerText.includes('pdf') || lowerText.includes('catalogo') || lowerText.includes('catalog') || lowerText.includes('catálogo')) {
        aiResponse = t.catalogQueryResponse;
      } else if (lowerText.includes('oi') || lowerText.includes('ola') || lowerText.includes('bom dia') || lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hola') || lowerText.includes('buenos dias')) {
        aiResponse = t.greetingQueryResponse;
      } else {
        // Fallback reading system prompt guidelines
        aiResponse = t.fallbackQueryResponse.replace('{model}', selectedModel);
      }

      const agentMsg: PlaygroundMessage = {
        id: 'agent-' + Math.random(),
        sender: 'agent',
        text: aiResponse,
        toolCall: toolTriggered || undefined,
      };

      setPlaygroundChat((prev) => [...prev, agentMsg]);
      setAiThinking(false);
    }, 1800);
  };

  const handleToggleTool = (toolName: string) => {
    setTools((prev) => ({
      ...prev,
      [toolName]: !prev[toolName],
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background text-foreground transition-colors duration-300">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          {t.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form: Agent Customizer */}
        <form onSubmit={handleSaveAgent} className="glass-panel p-6 rounded-2xl shadow-lg space-y-6 lg:col-span-2 flex flex-col justify-between bg-card">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-border">
              <Brain className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{t.trainingCardTitle}</h3>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t.agentNameLabel}</label>
                <input
                  type="text"
                  required
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm glass-input bg-card text-foreground border-border focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t.modelLabel}</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm glass-input bg-card text-foreground border-border focus:border-primary cursor-pointer"
                >
                  <option value="gpt-4o">gpt-4o (Linguagem avançada, mais ágil)</option>
                  <option value="claude-3.5-sonnet">claude-3.5-sonnet (Ideal para roteiros e suporte complexo)</option>
                  <option value="gpt-3.5-turbo">gpt-3.5-turbo (Excelente custo benefício)</option>
                </select>
              </div>
            </div>

            {/* Prompt textarea */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">{t.promptLabel}</label>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder={t.promptPlaceholder}
                className="w-full h-64 p-4 rounded-xl text-xs glass-input resize-none bg-card leading-relaxed font-mono text-foreground border-border focus:border-primary"
              />
              <p className="text-[10px] text-muted-foreground leading-normal">
                {t.promptTip}
              </p>
            </div>

            {/* Active tools checklist */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-primary" />
                {t.toolsTitle}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.keys(tools).map((toolKey) => (
                  <div
                    key={toolKey}
                    onClick={() => handleToggleTool(toolKey)}
                    className={`p-3 rounded-xl border cursor-pointer transition select-none flex items-center justify-between shadow-sm ${
                      tools[toolKey]
                        ? 'bg-primary/10 border-primary/30 text-primary'
                        : 'bg-card border-border text-muted-foreground hover:border-muted-foreground/30'
                    }`}
                  >
                    <span className="text-xs font-bold">{toolKey}</span>
                    <input 
                      type="checkbox" 
                      checked={tools[toolKey]} 
                      onChange={() => {}} // handled by click
                      className="accent-primary w-3 h-3" 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border mt-6">
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-bold transition hover:opacity-90 flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <Save className="w-4 h-4" />
              <span>{t.btnSave}</span>
            </button>
          </div>
        </form>

        {/* Right Panel: Interactive Playground Chat */}
        <div className="glass-panel rounded-2xl shadow-lg lg:col-span-1 flex flex-col h-[580px] bg-card overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border bg-muted/20 flex items-center gap-3">
            <Bot className="w-5 h-5 text-primary" />
            <div>
              <h3 className="text-sm font-bold text-foreground">{t.playgroundTitle}</h3>
              <p className="text-[10px] text-muted-foreground">{t.playgroundSubtitle}</p>
            </div>
          </div>

          {/* Playground history */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-muted/5">
            {playgroundChat.map((msg) => (
              <div key={msg.id} className="space-y-1.5">
                <div className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : msg.text.startsWith('🤖') || msg.text.startsWith('🤖 Sistema:') || msg.text.startsWith('🤖 System:')
                      ? 'bg-muted border border-border text-primary font-mono text-[10px] rounded-lg'
                      : 'bg-card border border-border text-foreground rounded-2xl'
                  }`}>
                    {msg.text}
                  </div>
                </div>

                {/* Tool call simulated indicators */}
                {msg.toolCall && (
                  <div className="flex justify-start pl-2">
                    <div className="bg-primary/10 border border-primary/20 rounded-lg px-2.5 py-1 text-[9px] font-bold text-primary flex items-center gap-1.5 font-mono shadow-sm">
                      <Terminal className="w-3.5 h-3.5 animate-pulse" />
                      <span>{t.toolCallLabel}: {msg.toolCall}()</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {aiThinking && (
              <div className="flex justify-start">
                <div className="bg-muted border border-border px-3.5 py-2 rounded-2xl text-[10px] text-muted-foreground flex items-center gap-2 shadow-sm">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-primary" />
                  <span>{t.thinkingText}</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handlePlaygroundSend} className="p-3 border-t border-border bg-muted/20 flex gap-2">
            <input
              type="text"
              placeholder={t.playgroundPlaceholder}
              value={playgroundTyped}
              onChange={(e) => setPlaygroundTyped(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl text-xs glass-input bg-card text-foreground border-border focus:border-primary"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 active:scale-95 transition shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

