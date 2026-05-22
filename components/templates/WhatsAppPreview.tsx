'use client';

import React from 'react';
import { Phone, ExternalLink, MessageSquare, FileText, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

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

interface WhatsAppPreviewProps {
  data?: TemplateComponent[] | null;
}

function formatWhatsAppText(text: string): React.ReactNode[] {
  if (!text) return [];

  const parts = text.split(/(\{\{\d+\}\})/g);
  
  return parts.map((part, index) => {
    if (/^\{\{\d+\}\}$/.test(part)) {
      return (
        <span 
          key={index} 
          className="inline-block px-1.5 py-0.5 mx-0.5 text-[10px] font-bold rounded-md bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
        >
          {part}
        </span>
      );
    }

    const boldParts = part.split(/\*([^*]+)\*/g);
    if (boldParts.length > 1) {
      return (
        <span key={index}>
          {boldParts.map((subPart, subIndex) => 
            subIndex % 2 === 1 ? <strong key={subIndex} className="font-bold">{subPart}</strong> : subPart
          )}
        </span>
      );
    }

    const italicParts = part.split(/_([^_]+)_/g);
    if (italicParts.length > 1) {
      return (
        <span key={index}>
          {italicParts.map((subPart, subIndex) => 
            subIndex % 2 === 1 ? <em key={subIndex} className="italic">{subPart}</em> : subPart
          )}
        </span>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function WhatsAppPreview({ data = [] }: WhatsAppPreviewProps) {
  const components = Array.isArray(data) ? data : [];
  
  const header = components.find(c => c.type === 'HEADER');
  const body = components.find(c => c.type === 'BODY');
  const footer = components.find(c => c.type === 'FOOTER');
  const buttonsGroup = components.find(c => c.type === 'BUTTONS');

  return (
    <div className="w-[300px] h-[520px] bg-[#efeae2] dark:bg-[#0b141a] rounded-[32px] border-8 border-slate-800 dark:border-slate-700 shadow-2xl relative overflow-hidden flex flex-col font-sans select-none">
      {/* Top Status Bar Mockup */}
      <div className="bg-slate-900 text-white px-6 py-2 flex items-center justify-between text-[10px] shrink-0 font-medium z-10">
        <span>09:41</span>
        <div className="w-16 h-3 bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-1" />
        <div className="flex items-center gap-1">
          <span>5G</span>
          <div className="w-4 h-2.5 bg-white/80 rounded-[2px]" />
        </div>
      </div>

      {/* Chat Header Mockup */}
      <div className="bg-[#008069] dark:bg-[#202c33] text-white px-4 py-3 flex items-center gap-3 shrink-0 shadow-md">
        <div className="h-8 w-8 rounded-full bg-emerald-700/50 dark:bg-slate-600 flex items-center justify-center font-bold text-sm">
          W
        </div>
        <div>
          <h4 className="text-xs font-bold leading-tight">WhatsApp Business</h4>
          <p className="text-[9px] text-emerald-100/80 dark:text-muted-foreground mt-0.5">Online</p>
        </div>
      </div>

      {/* Chat Messages Body Container */}
      <div 
        className="flex-1 p-4 overflow-y-auto flex flex-col justify-end bg-repeat"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23000000' fill-opacity='0.02'%3E%3Cpath fill-rule='evenodd' d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zM11 68c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm58 2c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7z'/%3E%3C/g%3E%3C/svg%3E")`
        }}
      >
        {/* WhatsApp Message Bubble */}
        <div className="bg-white dark:bg-[#1f2c34] rounded-2xl rounded-tl-xs shadow-md max-w-[260px] overflow-hidden flex flex-col border border-slate-200/20 dark:border-slate-800/30 animate-in fade-in slide-in-from-bottom-2 duration-300">
          
          {/* Header Component */}
          {header && (
            <div className="p-2 pb-0">
              {header.format === 'TEXT' && header.text && (
                <h5 className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                  {header.text}
                </h5>
              )}
              {header.format === 'IMAGE' && (
                <div className="aspect-video w-full rounded-lg bg-slate-100 dark:bg-[#2a3942] flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-1.5 border border-dashed border-slate-300 dark:border-slate-700">
                  <ImageIcon className="h-6 w-6" />
                  <span className="text-[9px] font-medium uppercase tracking-wider">Imagem</span>
                </div>
              )}
              {header.format === 'VIDEO' && (
                <div className="aspect-video w-full rounded-lg bg-slate-100 dark:bg-[#2a3942] flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-1.5 border border-dashed border-slate-300 dark:border-slate-700">
                  <VideoIcon className="h-6 w-6" />
                  <span className="text-[9px] font-medium uppercase tracking-wider">Vídeo</span>
                </div>
              )}
              {header.format === 'DOCUMENT' && (
                <div className="p-3 w-full rounded-lg bg-slate-100 dark:bg-[#2a3942] flex items-center gap-3 border border-slate-200 dark:border-slate-700">
                  <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200 truncate">documento.pdf</p>
                    <p className="text-[8px] text-muted-foreground">PDF • 2.4 MB</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Body Component */}
          {body && body.text && (
            <div className="p-2.5 text-[11px] leading-normal text-slate-800 dark:text-slate-100 whitespace-pre-wrap break-words">
              {formatWhatsAppText(body.text)}
            </div>
          )}

          {/* Footer Component */}
          {footer && footer.text && (
            <div className="px-2.5 pb-2 text-[9px] text-slate-400 dark:text-slate-500">
              {footer.text}
            </div>
          )}

          {/* Timestamp Indicator */}
          <div className="self-end px-2.5 pb-1 text-[8px] text-slate-400/80 dark:text-slate-500/80 -mt-2">
            09:41
          </div>

          {/* Buttons Component */}
          {buttonsGroup && Array.isArray(buttonsGroup.buttons) && buttonsGroup.buttons.length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-800 flex flex-col shrink-0">
              {buttonsGroup.buttons.map((btn, idx) => {
                let icon = <MessageSquare className="h-3 w-3 shrink-0" />;
                if (btn.type === 'PHONE_NUMBER') icon = <Phone className="h-3 w-3 shrink-0" />;
                if (btn.type === 'URL') icon = <ExternalLink className="h-3 w-3 shrink-0" />;

                return (
                  <div 
                    key={idx}
                    className="border-t first:border-t-0 border-slate-100 dark:border-slate-800/80 py-2.5 px-3 flex items-center justify-center gap-1.5 text-center text-[#53bdeb] dark:text-[#53bdeb] hover:bg-slate-50 dark:hover:bg-slate-800/20 active:bg-slate-100 dark:active:bg-slate-800/40 cursor-pointer transition-colors font-medium text-[10px]"
                  >
                    {icon}
                    <span>{btn.text}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Chat Footer Mockup */}
      <div className="bg-[#f0f2f5] dark:bg-[#111b21] px-3 py-2.5 flex items-center gap-2 border-t border-slate-200/50 dark:border-slate-800/50 shrink-0 z-10">
        <div className="flex-1 bg-white dark:bg-[#2a3942] rounded-full h-8 px-3.5 flex items-center border border-slate-200 dark:border-slate-700">
          <span className="text-[10px] text-slate-400">Mensagem</span>
        </div>
        <div className="h-8 w-8 bg-[#00a884] rounded-full flex items-center justify-center text-white shadow-xs">
          <svg viewBox="0 0 24 24" width="16" height="16" className="fill-current">
            <path d="M1.101,21.757L23.8,12.028L1.101,2.3l0.011,7.912l13.623,1.816L1.112,13.845L1.101,21.757z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
