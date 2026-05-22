'use client';

import React, { useState, useCallback, useEffect, useMemo } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useApp, VisualFlow, FlowNode, FlowEdge } from '../context/AppContext';
import {
  Save,
  Plus,
  Play,
  Cpu,
  Clock,
  MessageSquare,
  Database,
  ArrowRight,
  Sparkles,
  HelpCircle,
  AlertCircle,
  FileText,
} from 'lucide-react';

const builderTranslations = {
  pt: {
    triggerNodeLabel: 'Palavra-chave Gatilho',
    triggerDefaultKeyword: 'Palavra-chave: ',
    delayNodeLabel: 'Atraso de Tempo',
    delayNodeWait: 'de espera',
    messageNodeLabel: 'Enviar Mensagem',
    messagePlaceholder: 'Digite sua mensagem...',
    collectNodeLabel: 'Coleta de Variável',
    collectSaveIn: 'Salvar em: ',
    collectPlaceholder: 'Pergunta...',
    aiNodeLabel: 'Redirecionar para IA',
    aiNodeTitle: 'WhatsAss AI Agent',
    flowNamePlaceholder: 'Nome do Fluxo',
    triggerKeywordTitle: 'Palavra-chave Gatilho:',
    btnSaveFlow: 'Salvar Fluxo',
    savedSuccess: 'Fluxo de automação salvo com sucesso!',
    noFlowLoaded: 'Nenhum fluxo carregado',
    quickMessage: 'Mensagem',
    quickDelay: 'Delay',
    quickCollect: 'Coletar Variável',
    quickAi: 'Agente IA',
    configPanelTitle: 'Configurações do Nó',
    configSelectNode: 'Selecione um nó no canvas para configurar os parâmetros de mensagens, atrasos e variáveis.',
    configNodeId: 'Node ID',
    configMsgTemplate: 'Template da Mensagem',
    configMsgPlaceholder: 'Olá! Que bom ter você aqui...',
    configMsgTip: '💡 *Dica: Você pode utilizar {name} para injetar automaticamente o nome do lead importado pelo CRM!*',
    configDelayTime: 'Tempo de Espera (Atraso)',
    configDelayTip: '🕐 *Adicionar delays simula digitação humana, aumentando a segurança e evitando banimentos no WhatsApp.*',
    configCollectVariable: 'Salvar em qual variável CRM?',
    configCollectQuestion: 'Pergunta de Coleta (WhatsApp)',
    configCollectPlaceholder: 'Qual é o seu melhor e-mail?',
    configAiActive: 'AGENTE IA ATIVO',
    configAiDesc: 'Este nó redireciona o cliente para o seu Agente de IA do WhatsAss.',
    configAiSub: 'O bot deixará de responder via fluxos sequenciais e passará a responder utilizando o prompt e os arquivos carregados na aba de Agentes de IA.',
    configTriggerEntry: 'Gatilho de Entrada',
    configTriggerDesc: 'O fluxo é iniciado quando a primeira palavra que o lead enviar for exatamente a palavra chave trigger configurada: ',
  },
  en: {
    triggerNodeLabel: 'Trigger Keyword',
    triggerDefaultKeyword: 'Keyword: ',
    delayNodeLabel: 'Time Delay',
    delayNodeWait: 'wait',
    messageNodeLabel: 'Send Message',
    messagePlaceholder: 'Type your message...',
    collectNodeLabel: 'Collect Variable',
    collectSaveIn: 'Save in: ',
    collectPlaceholder: 'Question...',
    aiNodeLabel: 'Redirect to AI',
    aiNodeTitle: 'WhatsAss AI Agent',
    flowNamePlaceholder: 'Flow Name',
    triggerKeywordTitle: 'Trigger Keyword:',
    btnSaveFlow: 'Save Flow',
    savedSuccess: 'Automation flow saved successfully!',
    noFlowLoaded: 'No flow loaded',
    quickMessage: 'Message',
    quickDelay: 'Delay',
    quickCollect: 'Collect Variable',
    quickAi: 'AI Agent',
    configPanelTitle: 'Node Settings',
    configSelectNode: 'Select a node on the canvas to configure message templates, delays, and variables.',
    configNodeId: 'Node ID',
    configMsgTemplate: 'Message Template',
    configMsgPlaceholder: 'Hello! Great to have you here...',
    configMsgTip: '💡 *Tip: You can use {name} to automatically inject the lead\'s name imported by the CRM!*',
    configDelayTime: 'Wait Time (Delay)',
    configDelayTip: '🕐 *Adding delays simulates human typing, increasing safety and avoiding WhatsApp bans.*',
    configCollectVariable: 'Save to which CRM variable?',
    configCollectQuestion: 'Collection Question (WhatsApp)',
    configCollectPlaceholder: 'What is your best email?',
    configAiActive: 'AI AGENT ACTIVE',
    configAiDesc: 'This node redirects the client to your WhatsAss AI Agent.',
    configAiSub: 'The bot will stop responding via sequential flows and will respond using the prompt and files uploaded in the AI Agents tab.',
    configTriggerEntry: 'Entry Trigger',
    configTriggerDesc: 'The flow is initiated when the first word the lead sends is exactly the configured trigger keyword: ',
  },
  es: {
    triggerNodeLabel: 'Palabra Clave Gatillo',
    triggerDefaultKeyword: 'Palabra clave: ',
    delayNodeLabel: 'Retraso de Tiempo',
    delayNodeWait: 'de espera',
    messageNodeLabel: 'Enviar Mensaje',
    messagePlaceholder: 'Escriba su mensaje...',
    collectNodeLabel: 'Recopilar Variable',
    collectSaveIn: 'Guardar en: ',
    collectPlaceholder: 'Pregunta...',
    aiNodeLabel: 'Redirigir a IA',
    aiNodeTitle: 'WhatsAss AI Agent',
    flowNamePlaceholder: 'Nombre del Flujo',
    triggerKeywordTitle: 'Palabra Clave Gatillo:',
    btnSaveFlow: 'Guardar Flujo',
    savedSuccess: '¡Flujo de automatización guardado con éxito!',
    noFlowLoaded: 'Ningún flujo cargado',
    quickMessage: 'Mensaje',
    quickDelay: 'Delay',
    quickCollect: 'Recopilar Variable',
    quickAi: 'Agente de IA',
    configPanelTitle: 'Configuración del Nodo',
    configSelectNode: 'Seleccione un nodo en el lienzo para configurar los parámetros de mensajes, retrasos y variables.',
    configNodeId: 'ID del Nodo',
    configMsgTemplate: 'Plantilla de Mensaje',
    configMsgPlaceholder: '¡Hola! Qué bueno tenerte aquí...',
    configMsgTip: '💡 *Consejo: ¡Puede usar {name} para inyectar automáticamente el nombre del cliente potencial importado por el CRM!*',
    configDelayTime: 'Tiempo de Espera (Retraso)',
    configDelayTip: '🕐 *Agregar retrasos simula la escritura humana, aumentando la seguridad y evitando bloqueos en WhatsApp.*',
    configCollectVariable: '¿Guardar en qué variable de CRM?',
    configCollectQuestion: 'Pregunta de Recopilación (WhatsApp)',
    configCollectPlaceholder: '¿Cuál es su mejor correo electrónico?',
    configAiActive: 'AGENTE DE IA ACTIVO',
    configAiDesc: 'Este nodo redirige al cliente a su Agente de IA de WhatsAss.',
    configAiSub: 'El bot dejará de responder a través de flujos secuenciales y responderá utilizando el prompt y los archivos cargados en la pestaña de Agentes de IA.',
    configTriggerEntry: 'Gatillo de Entrada',
    configTriggerDesc: 'El flujo se inicia cuando la primera palabra que envíe el cliente potencial sea exactamente la palabra clave configurada: ',
  }
};

export const FlowBuilderTab: React.FC = () => {
  const { flows, saveFlow, setFlows, language } = useApp();

  const t = builderTranslations[language] || builderTranslations.pt;

  // Load first flow by default
  const activeFlow = flows[0] || null;

  // ReactFlow hooks for state management
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);

  const [triggerKeyword, setTriggerKeyword] = useState(activeFlow?.triggerKeyword || 'ajuda');
  const [flowName, setFlowName] = useState(activeFlow?.name || 'Fluxo Principal');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Sync state with active flow
  useEffect(() => {
    if (activeFlow) {
      setNodes(activeFlow.nodes as any);
      setEdges(activeFlow.edges as any);
      setTriggerKeyword(activeFlow.triggerKeyword);
      setFlowName(activeFlow.name);
    }
  }, [activeFlow, setNodes, setEdges]);

  // Connect handler
  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Get active selected node
  const selectedNode = useMemo(() => {
    return nodes.find((n) => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]);

  // Update selected node values inside canvas State
  const updateNodeData = (updates: any) => {
    if (!selectedNodeId) return;

    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNodeId) {
          const updatedLabel =
            node.type === 'trigger'
              ? `${t.triggerDefaultKeyword}${updates.keyword || triggerKeyword}`
              : node.type === 'delay'
              ? `${t.delayNodeLabel} ${updates.delay || 2}s`
              : node.type === 'collect'
              ? `${t.collectNodeLabel} (${updates.fieldName || 'email'})`
              : node.data.label;

          return {
            ...node,
            data: {
              ...node.data,
              ...updates,
              label: updatedLabel,
            },
          };
        }
        return node;
      })
    );
  };

  const handleSaveFlow = () => {
    if (!activeFlow) return;

    // Save flow into central AppContext state
    saveFlow(activeFlow.id, nodes as any, edges as any);

    // Update keyword globally
    setFlows((prev) =>
      prev.map((f) =>
        f.id === activeFlow.id
          ? { ...f, triggerKeyword: triggerKeyword, name: flowName }
          : f
      )
    );

    alert(t.savedSuccess);
  };

  // Add new nodes manually on canvas
  const handleAddNode = (type: 'message' | 'delay' | 'collect' | 'ai') => {
    const id = `${type}-${Math.random().toString(36).substr(2, 9)}`;
    const position = { x: 250 + Math.random() * 100, y: 150 + Math.random() * 100 };

    let data: any = {};
    if (type === 'message') {
      data = { label: t.messageNodeLabel, text: '...' };
    } else if (type === 'delay') {
      data = { label: `${t.delayNodeLabel} 2s`, delay: 2 };
    } else if (type === 'collect') {
      data = { label: `${t.collectNodeLabel} (email)`, fieldName: 'email', questionText: '...' };
    } else if (type === 'ai') {
      data = { label: t.aiNodeTitle };
    }

    const newNode = {
      id,
      type,
      position,
      data,
    };

    setNodes((nds) => [...nds, newNode]);
    setSelectedNodeId(id);
  };

  // Setup node Types dictionary for ReactFlow inside useMemo closure
  const nodeTypes = useMemo(() => {
    const CustomTriggerNode = ({ data }: any) => (
      <div className="px-4 py-3 rounded-xl border border-violet-500/40 bg-card text-card-foreground shadow-sm shadow-violet-500/5 w-48 text-center">
        <Handle type="source" position={Position.Right} />
        <span className="text-[9px] font-extrabold uppercase text-violet-600 dark:text-violet-400 tracking-wider flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 animate-pulse" />
          {t.triggerNodeLabel}
        </span>
        <p className="text-xs font-bold text-foreground mt-1 truncate">{data.label}</p>
      </div>
    );

    const CustomDelayNode = ({ data }: any) => (
      <div className="px-4 py-3 rounded-xl border border-border bg-card text-card-foreground shadow-sm w-44 text-center">
        <Handle type="target" position={Position.Left} />
        <Handle type="source" position={Position.Right} />
        <span className="text-[9px] font-extrabold uppercase text-muted-foreground tracking-wider flex items-center justify-center gap-1">
          <Clock className="w-3 h-3 text-muted-foreground" />
          {t.delayNodeLabel}
        </span>
        <p className="text-xs font-bold text-foreground mt-1">{data.delay || 2}s {t.delayNodeWait}</p>
      </div>
    );

    const CustomMessageNode = ({ data }: any) => (
      <div className="px-4 py-3 rounded-xl border border-primary/40 bg-card text-card-foreground shadow-sm shadow-primary/5 w-56 text-left">
        <Handle type="target" position={Position.Left} />
        <Handle type="source" position={Position.Right} />
        <span className="text-[9px] font-extrabold uppercase text-primary tracking-wider flex items-center gap-1">
          <MessageSquare className="w-3 h-3" />
          {t.messageNodeLabel}
        </span>
        <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed line-clamp-2 italic">
          "{data.text || t.messagePlaceholder}"
        </p>
      </div>
    );

    const CustomCollectNode = ({ data }: any) => (
      <div className="px-4 py-3 rounded-xl border border-blue-500/40 bg-card text-card-foreground shadow-sm shadow-blue-500/5 w-52 text-left">
        <Handle type="target" position={Position.Left} />
        <Handle type="source" position={Position.Right} />
        <span className="text-[9px] font-extrabold uppercase text-blue-600 dark:text-blue-400 tracking-wider flex items-center gap-1">
          <Database className="w-3 h-3" />
          {t.collectNodeLabel}
        </span>
        <div className="mt-1.5 text-[10px]">
          <span className="text-muted-foreground block">{t.collectSaveIn}<strong className="text-blue-500 dark:text-blue-400 font-mono">{data.fieldName || 'email'}</strong></span>
          <p className="text-muted-foreground line-clamp-1 italic">"{data.questionText || t.collectPlaceholder}"</p>
        </div>
      </div>
    );

    const CustomAiNode = ({ data }: any) => (
      <div className="px-4 py-3 rounded-xl border border-amber-500/40 bg-card text-card-foreground shadow-sm shadow-amber-500/5 w-48 text-center">
        <Handle type="target" position={Position.Left} />
        <span className="text-[9px] font-extrabold uppercase text-amber-600 dark:text-amber-400 tracking-wider flex items-center justify-center gap-1">
          <Cpu className="w-3 h-3" />
          {t.aiNodeLabel}
        </span>
        <p className="text-xs font-bold text-foreground mt-1">{t.aiNodeTitle}</p>
      </div>
    );

    return {
      trigger: CustomTriggerNode,
      delay: CustomDelayNode,
      message: CustomMessageNode,
      collect: CustomCollectNode,
      ai: CustomAiNode,
    };
  }, [t]);

  return (
    <div className="flex-1 flex overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Visual Canvas Panel */}
      <div className="flex-1 flex flex-col h-full relative border-r border-border">
        
        {/* Workspace Toolbar */}
        <div className="p-4 border-b border-border bg-muted/20 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              className="text-base font-bold bg-transparent border-b border-transparent hover:border-border focus:border-primary focus:outline-none text-foreground px-1 py-0.5"
            />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-[10px] text-muted-foreground font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
              {t.triggerKeywordTitle}
              <input
                type="text"
                value={triggerKeyword}
                onChange={(e) => setTriggerKeyword(e.target.value)}
                className="bg-transparent text-violet-600 dark:text-violet-400 outline-none font-bold text-center w-14 border-b border-transparent focus:border-violet-500 ml-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveFlow}
              className="bg-primary text-primary-foreground font-bold text-xs py-2.5 px-4 rounded-xl transition hover:opacity-90 flex items-center gap-2 active:scale-95 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{t.btnSaveFlow}</span>
            </button>
          </div>
        </div>

        {/* The ReactFlow Drag Area */}
        <div className="flex-1 w-full h-full relative">
          {activeFlow ? (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              onNodeClick={(e, node) => setSelectedNodeId(node.id)}
              fitView
            >
              <Background color="var(--border)" gap={16} size={1} />
              <Controls />
              <MiniMap 
                nodeColor={(n) => {
                  if (n.type === 'trigger') return 'rgba(139, 92, 246, 0.4)';
                  if (n.type === 'message') return 'rgba(73, 182, 83, 0.4)';
                  if (n.type === 'collect') return 'rgba(59, 130, 246, 0.4)';
                  if (n.type === 'ai') return 'rgba(245, 158, 11, 0.4)';
                  return 'var(--border)';
                }}
                maskColor="rgba(var(--background), 0.8)"
              />
            </ReactFlow>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-2">
              <AlertCircle className="w-8 h-8 text-muted-foreground" />
              <span className="text-muted-foreground text-sm">{t.noFlowLoaded}</span>
            </div>
          )}

          {/* Quick Node Creator Panel */}
          <div className="absolute bottom-6 left-6 z-10 glass-panel p-3 rounded-2xl border border-border flex gap-2.5 shadow-2xl">
            <button
              onClick={() => handleAddNode('message')}
              className="px-3 py-2 bg-card border border-border hover:border-primary text-primary hover:bg-primary/5 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {t.quickMessage}
            </button>
            <button
              onClick={() => handleAddNode('delay')}
              className="px-3 py-2 bg-card border border-border hover:border-muted-foreground text-foreground hover:bg-muted text-xs font-semibold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm"
            >
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
              {t.quickDelay}
            </button>
            <button
              onClick={() => handleAddNode('collect')}
              className="px-3 py-2 bg-card border border-border hover:border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-500/5 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm"
            >
              <Database className="w-3.5 h-3.5" />
              {t.quickCollect}
            </button>
            <button
              onClick={() => handleAddNode('ai')}
              className="px-3 py-2 bg-card border border-border hover:border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-500/5 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm"
            >
              <Cpu className="w-3.5 h-3.5" />
              {t.quickAi}
            </button>
          </div>
        </div>
      </div>

      {/* Editor sidebar drawer (Node configuration properties) */}
      <div className="w-80 glass-panel border-l border-border p-5 flex flex-col h-full bg-card overflow-y-auto shrink-0 space-y-6">
        <div className="pb-3 border-b border-border">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-primary" />
            {t.configPanelTitle}
          </h3>
        </div>

        {selectedNode ? (
          <div className="space-y-6 flex-1 flex flex-col">
            {/* Header info */}
            <div className="p-3 bg-muted/40 border border-border rounded-xl space-y-1">
              <span className="text-[10px] font-extrabold uppercase text-primary tracking-wider font-mono">
                {selectedNode.type} {t.configNodeId}
              </span>
              <p className="text-[10px] text-muted-foreground font-mono truncate">{selectedNode.id}</p>
            </div>

            {/* Custom Field Forms by node Type */}
            {selectedNode.type === 'message' && (
              <div className="space-y-2 flex-1 flex flex-col">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.configMsgTemplate}</label>
                <textarea
                  value={selectedNode.data.text || ''}
                  onChange={(e) => updateNodeData({ text: e.target.value })}
                  placeholder={t.configMsgPlaceholder}
                  className="flex-1 w-full min-h-[220px] p-3 rounded-xl text-xs glass-input resize-none bg-card leading-relaxed font-sans"
                />
                <p className="text-[9px] text-muted-foreground leading-relaxed pt-1">
                  {t.configMsgTip}
                </p>
              </div>
            )}

            {selectedNode.type === 'delay' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.configDelayTime}</label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={selectedNode.data.delay || 2}
                      onChange={(e) => updateNodeData({ delay: parseInt(e.target.value) })}
                      className="flex-1 accent-primary"
                    />
                    <span className="text-sm font-bold text-foreground font-mono w-10 text-right">
                      {selectedNode.data.delay || 2}s
                    </span>
                  </div>
                </div>
                <p className="text-[9px] text-muted-foreground leading-relaxed">
                  {t.configDelayTip}
                </p>
              </div>
            )}

            {selectedNode.type === 'collect' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.configCollectVariable}</label>
                  <select
                    value={selectedNode.data.fieldName || 'email'}
                    onChange={(e) => updateNodeData({ fieldName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-xs glass-input font-mono bg-card"
                  >
                    <option value="email">email (Email do lead)</option>
                    <option value="empresa">empresa (Empresa)</option>
                    <option value="cargo">cargo (Cargo/Função)</option>
                    <option value="orcamento">orcamento (Orçamento)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.configCollectQuestion}</label>
                  <textarea
                    value={selectedNode.data.questionText || ''}
                    onChange={(e) => updateNodeData({ questionText: e.target.value })}
                    placeholder={t.configCollectPlaceholder}
                    className="w-full h-24 p-3 rounded-xl text-xs glass-input resize-none bg-card leading-relaxed"
                  />
                </div>
              </div>
            )}

            {selectedNode.type === 'ai' && (
              <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-2 text-xs text-amber-600 dark:text-amber-400">
                <div className="flex items-center gap-1.5 font-bold">
                  <Cpu className="w-4 h-4" />
                  {t.configAiActive}
                </div>
                <p className="leading-relaxed font-semibold">
                  {t.configAiDesc}
                </p>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  {t.configAiSub}
                </p>
              </div>
            )}

            {selectedNode.type === 'trigger' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">{t.configTriggerEntry}</label>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {t.configTriggerDesc} <strong className="text-violet-600 dark:text-violet-400 font-mono bg-violet-500/5 border border-violet-500/20 px-1.5 py-0.5 rounded">"{triggerKeyword}"</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2 text-muted-foreground py-12">
            <HelpCircle className="w-8 h-8 text-muted-foreground" />
            <p className="text-xs">{t.configSelectNode}</p>
          </div>
        )}
      </div>
    </div>
  );
};

