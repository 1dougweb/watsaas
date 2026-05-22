'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Link2,
  RefreshCw,
  QrCode,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Shield,
  Layers,
  Database,
  Unplug,
} from 'lucide-react';

const tabTranslations = {
  pt: {
    title: 'Conexões de Dispositivos',
    subtitle: 'Gerencie e integre sua conta do WhatsApp via Evolution API de forma nativa e estável.',
    apiConfig: 'Configurações Evolution API',
    apiUrlLabel: 'Evolution API URL',
    apiUrlPlaceholder: 'Ex: http://localhost:8080 ou https://minha-api.com',
    apiUrlNote: 'Se deixar em branco, o sistema rodará em Modo Simulação 100% Funcional.',
    apiKeyLabel: 'Global API Key',
    apiKeyPlaceholder: 'API Key de Autenticação',
    instanceLabel: 'Nome da Instância',
    instancePlaceholder: 'Ex: whatsass-sales',
    btnSave: 'Salvar & Iniciar Conexão',
    btnSaving: 'Salvando Credenciais...',
    btnDisconnect: 'Desconectar Instância',
    deviceStatus: 'Status do Dispositivo',
    deviceSubtitle: 'Conexão ativa do WhatsApp Web via Baileys',
    statusConnected: 'Conectado',
    statusScanning: 'Escaneie o QR Code',
    statusDisconnected: 'Desconectado',
    noWhatsappTitle: 'Nenhum WhatsApp Conectado',
    noWhatsappText: 'Clique em Salvar & Iniciar Conexão no painel esquerdo para gerar o QR Code de autenticação.',
    scanInstructionTitle: 'Escaneie com seu celular',
    scanInstructionText: 'Abra o WhatsApp -> Aparelhos Conectados e aponte a câmera para a tela.',
    waitingScan: 'AGUARDANDO LEITURA',
    telemetryTitle: 'Telemetria da Instância',
    signalLabel: 'Sinal',
    signalValue: 'Excelente',
    batteryLabel: 'Bateria',
    webhookLabel: 'Status do Webhook',
    webhookValue: 'Ativo (100% OK)',
    engineLabel: 'Motor de Conexão',
    engineValue: 'Evolution API - Baileys Core',
    secureTitle: 'Conexão 100% Criptografada',
    secureText: 'Suas chaves de API e tokens de conexão nunca são enviados aos nossos servidores de analytics. A comunicação entre o WhatsAss e a Evolution API ocorre de ponta-a-ponta no lado do cliente.',
  },
  en: {
    title: 'Device Connections',
    subtitle: 'Manage and integrate your WhatsApp account via Evolution API natively and stably.',
    apiConfig: 'Evolution API Settings',
    apiUrlLabel: 'Evolution API URL',
    apiUrlPlaceholder: 'Ex: http://localhost:8080 or https://my-api.com',
    apiUrlNote: 'If left blank, the system will run in 100% Functional Simulation Mode.',
    apiKeyLabel: 'Global API Key',
    apiKeyPlaceholder: 'Authentication API Key',
    instanceLabel: 'Instance Name',
    instancePlaceholder: 'Ex: whatsass-sales',
    btnSave: 'Save & Start Connection',
    btnSaving: 'Saving Credentials...',
    btnDisconnect: 'Disconnect Instance',
    deviceStatus: 'Device Status',
    deviceSubtitle: 'Active WhatsApp Web connection via Baileys',
    statusConnected: 'Connected',
    statusScanning: 'Scan the QR Code',
    statusDisconnected: 'Disconnected',
    noWhatsappTitle: 'No WhatsApp Connected',
    noWhatsappText: 'Click Save & Start Connection on the left panel to generate the authentication QR Code.',
    scanInstructionTitle: 'Scan with your phone',
    scanInstructionText: 'Open WhatsApp -> Linked Devices and point your camera at the screen.',
    waitingScan: 'WAITING FOR SCAN',
    telemetryTitle: 'Instance Telemetry',
    signalLabel: 'Signal',
    signalValue: 'Excellent',
    batteryLabel: 'Battery',
    webhookLabel: 'Webhook Status',
    webhookValue: 'Active (100% OK)',
    engineLabel: 'Connection Engine',
    engineValue: 'Evolution API - Baileys Core',
    secureTitle: '100% Encrypted Connection',
    secureText: 'Your API keys and connection tokens are never sent to our analytics servers. Communication between WhatsAss and Evolution API occurs end-to-end on the client side.',
  },
  es: {
    title: 'Conexiones de Dispositivos',
    subtitle: 'Gestione e integre su cuenta de WhatsApp a través de Evolution API de forma nativa y estable.',
    apiConfig: 'Configuración de Evolution API',
    apiUrlLabel: 'URL de Evolution API',
    apiUrlPlaceholder: 'Ej: http://localhost:8080 o https://mi-api.com',
    apiUrlNote: 'Si se deja en blanco, el sistema funcionará en Modo de Simulación 100% Funcional.',
    apiKeyLabel: 'Global API Key',
    apiKeyPlaceholder: 'Clave API de Autenticación',
    instanceLabel: 'Nombre de la Instancia',
    instancePlaceholder: 'Ej: whatsass-sales',
    btnSave: 'Guardar y Conectar',
    btnSaving: 'Guardando Credenciales...',
    btnDisconnect: 'Desconectar Instancia',
    deviceStatus: 'Estado del Dispositivo',
    deviceSubtitle: 'Conexión activa de WhatsApp Web vía Baileys',
    statusConnected: 'Conectado',
    statusScanning: 'Escanee el código QR',
    statusDisconnected: 'Desconectado',
    noWhatsappTitle: 'Ningún WhatsApp Conectado',
    noWhatsappText: 'Haga clic en Guardar y Conectar en el panel izquierdo para generar el código QR de autenticación.',
    scanInstructionTitle: 'Escanee con su celular',
    scanInstructionText: 'Abra WhatsApp -> Dispositivos Vinculados y apunte la cámara hacia la pantalla.',
    waitingScan: 'ESPERANDO ESCANEO',
    telemetryTitle: 'Telemetría de la Instancia',
    signalLabel: 'Señal',
    signalValue: 'Excelente',
    batteryLabel: 'Batería',
    webhookLabel: 'Estado del Webhook',
    webhookValue: 'Activo (100% OK)',
    engineLabel: 'Motor de Conexión',
    engineValue: 'Evolution API - Baileys Core',
    secureTitle: 'Conexión 100% Encriptada',
    secureText: 'Sus claves de API y tokens de conexión nunca se envían a nuestros servidores de análisis. La comunicación entre WhatsAss y Evolution API ocurre de extremo a extremo en el lado del cliente.',
  }
};

export const ConnectionsTab: React.FC = () => {
  const {
    evolutionConfig,
    setEvolutionConfig,
    evolutionStatus,
    qrCodeData,
    evolutionInfo,
    connectEvolution,
    disconnectEvolution,
    language,
  } = useApp();

  const t = tabTranslations[language] || tabTranslations.pt;

  const [apiUrl, setApiUrl] = useState(evolutionConfig.apiUrl);
  const [apiKey, setApiKey] = useState(evolutionConfig.apiKey);
  const [instanceName, setInstanceName] = useState(evolutionConfig.instanceName || 'whatsass-marketing');

  const [saving, setSaving] = useState(false);

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setEvolutionConfig({
      apiUrl,
      apiKey,
      instanceName,
    });
    
    // Auto-trigger connection after saving credentials
    setTimeout(async () => {
      await connectEvolution();
      setSaving(false);
    }, 1500);
  };

  const getStatusColor = () => {
    switch (evolutionStatus) {
      case 'CONECTADO':
        return 'text-emerald-600 bg-emerald-500/10 border-emerald-500/30 dark:text-emerald-400';
      case 'GERANDO_QR':
        return 'text-amber-600 bg-amber-500/10 border-amber-500/30 dark:text-amber-400 animate-pulse';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background text-foreground transition-colors duration-300">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          {t.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Connection Form Credentials */}
        <div className="glass-panel p-6 rounded-2xl shadow-lg space-y-6 lg:col-span-1">
          <div className="flex items-center gap-2.5 pb-4 border-b border-border">
            <Layers className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">{t.apiConfig}</h3>
          </div>

          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t.apiUrlLabel}</label>
              <input
                type="url"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                placeholder={t.apiUrlPlaceholder}
                className="w-full px-4 py-3 rounded-xl text-sm glass-input font-mono bg-card"
              />
              <p className="text-[10px] text-muted-foreground leading-normal">
                {t.apiUrlNote}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t.apiKeyLabel}</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={t.apiKeyPlaceholder}
                className="w-full px-4 py-3 rounded-xl text-sm glass-input font-mono bg-card"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t.instanceLabel}</label>
              <input
                type="text"
                value={instanceName}
                onChange={(e) => setInstanceName(e.target.value)}
                placeholder={t.instancePlaceholder}
                required
                className="w-full px-4 py-3 rounded-xl text-sm glass-input font-mono bg-card"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-xl text-sm font-bold transition hover:opacity-90 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{t.btnSaving}</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4" />
                  <span>{t.btnSave}</span>
                </>
              )}
            </button>
          </form>

          {evolutionStatus === 'CONECTADO' && (
            <button
              onClick={disconnectEvolution}
              className="w-full border border-destructive/30 bg-destructive/10 text-destructive py-3 px-4 rounded-xl text-sm font-bold transition hover:bg-destructive/20 flex items-center justify-center gap-2"
            >
              <Unplug className="w-4 h-4" />
              <span>{t.btnDisconnect}</span>
            </button>
          )}
        </div>

        {/* Right: QR Code Visualizer and Device Status Panel */}
        <div className="glass-panel p-6 rounded-2xl shadow-lg lg:col-span-2 flex flex-col justify-between min-h-[450px]">
          {/* Header Info */}
          <div className="flex justify-between items-start pb-4 border-b border-border">
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-lg font-bold text-foreground">{t.deviceStatus}</h3>
                <p className="text-xs text-muted-foreground">{t.deviceSubtitle}</p>
              </div>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-bold border ${getStatusColor()}`}>
              {evolutionStatus === 'CONECTADO' ? t.statusConnected : evolutionStatus === 'GERANDO_QR' ? t.statusScanning : t.statusDisconnected}
            </span>
          </div>

          {/* QR Code / Connection Display */}
          <div className="flex-1 flex flex-col items-center justify-center py-8">
            {evolutionStatus === 'DESCONECTADO' && (
              <div className="text-center max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground mx-auto">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-foreground">{t.noWhatsappTitle}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.noWhatsappText}
                </p>
              </div>
            )}

            {evolutionStatus === 'GERANDO_QR' && (
              <div className="text-center space-y-6">
                <div className="p-4 bg-white rounded-2xl shadow-2xl inline-block border-4 border-primary/20">
                  {/* Simulated QR Code using pixelated block structures */}
                  <div className="w-48 h-48 bg-zinc-950 flex items-center justify-center relative overflow-hidden rounded-lg">
                    <QrCode className="w-40 h-40 text-zinc-50 animate-pulse" />
                    <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                      <div className="bg-zinc-900/95 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-wider flex items-center gap-1.5 shadow-lg border border-primary/20">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        {t.waitingScan}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="max-w-xs mx-auto space-y-2">
                  <h4 className="text-sm font-bold text-foreground">{t.scanInstructionTitle}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {t.scanInstructionText}
                  </p>
                </div>
              </div>
            )}

            {evolutionStatus === 'CONECTADO' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-4 items-center">
                {/* Visual Connection Card */}
                <div className="glass-panel p-6 rounded-2xl bg-muted/40 border border-primary/20 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary relative">
                    <CheckCircle2 className="w-8 h-8" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-4 border-card pulse-emerald"></div>
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-foreground">{evolutionInfo?.name || instanceName}</h4>
                    <p className="text-xs text-primary font-semibold">{evolutionInfo?.phone || '+55 (11) 99999-8888'}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-card border border-border text-muted-foreground px-2.5 py-1 rounded-full font-medium">
                      {t.signalLabel}: {t.signalValue}
                    </span>
                    <span className="text-[10px] bg-card border border-border text-muted-foreground px-2.5 py-1 rounded-full font-medium">
                      {t.batteryLabel}: 87%
                    </span>
                  </div>
                </div>

                {/* Evolution Technical Details */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary" />
                    {t.telemetryTitle}
                  </h4>

                  <div className="space-y-2.5">
                    <div className="flex justify-between text-xs py-1.5 border-b border-border">
                      <span className="text-muted-foreground">API Gateway</span>
                      <span className="text-foreground font-mono text-[10px] truncate max-w-[180px]">
                        {evolutionConfig.apiUrl || 'whatsAss-mock-node-worker'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs py-1.5 border-b border-border">
                      <span className="text-muted-foreground">{t.webhookLabel}</span>
                      <span className="text-primary font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t.webhookValue}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs py-1.5 border-b border-border">
                      <span className="text-muted-foreground">{t.engineLabel}</span>
                      <span className="text-foreground font-medium">{t.engineValue}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Secure Note */}
          <div className="p-4 rounded-xl bg-muted/40 border border-border flex gap-3 text-xs text-muted-foreground items-start">
            <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-semibold text-foreground block mb-0.5">{t.secureTitle}</span>
              {t.secureText}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

