'use client';

import React from 'react';
import type { Message } from '../../types';
import { SourceDrawer } from './SourceDrawer';
import { Bot, User as UserIcon, Zap, CheckCircle, AlertTriangle } from 'lucide-react';
import { Badge } from '../ui/UIComponents';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === 'user';

  const getConfidenceBadge = (confidence: number | null) => {
    if (confidence === null || confidence === undefined) return null;
    if (confidence >= 0.75) {
      return (
        <Badge color="success">
          <CheckCircle className="w-3 h-3 inline mr-1" />
          Confiance: Élevée ({Math.round(confidence * 100)}%)
        </Badge>
      );
    } else if (confidence >= 0.5) {
      return (
        <Badge color="warning">
          <AlertTriangle className="w-3 h-3 inline mr-1" />
          Confiance: Moyenne ({Math.round(confidence * 100)}%)
        </Badge>
      );
    }
    return (
      <Badge color="error">
        <AlertTriangle className="w-3 h-3 inline mr-1" />
        Confiance: Faible ({Math.round(confidence * 100)}%)
      </Badge>
    );
  };

  return (
    <div
      className={`flex gap-3.5 p-4.5 rounded-[14px] transition-all duration-150 ${
        isUser
          ? 'bg-[#0F2749] text-white ml-10 md:ml-20 shadow-sm border border-[#0F2749]'
          : 'bg-white border border-[#E2E8F0] text-[#1E293B] mr-10 md:mr-20 shadow-xs'
      }`}
    >
      {/* Avatar */}
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 font-display font-extrabold text-xs shadow-xs ${
          isUser
            ? 'bg-[#F19A40] text-[#0F2749]'
            : 'bg-[#0F2749] text-white'
        }`}
      >
        {isUser ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#F19A40]" />}
      </div>

      {/* Content Body */}
      <div className="flex-1 min-w-0 space-y-2">
        {/* Header Metadata */}
        <div className="flex items-center justify-between text-xs">
          <span className={`font-semibold ${isUser ? 'text-[#F19A40]' : 'text-[#0F2749]'}`}>
            {isUser ? 'Vous' : 'Enterprise AI Assistant'}
          </span>
          <div className="flex items-center gap-2">
            {!isUser && message.response_time_ms && (
              <span className="inline-flex items-center gap-1 text-[10px] text-[#64748B] font-mono bg-[#F5F7FA] px-2 py-0.5 rounded border border-[#E2E8F0]">
                <Zap className="w-3 h-3 text-[#F19A40]" /> {message.response_time_ms} ms
              </span>
            )}
            {!isUser && getConfidenceBadge(message.confidence)}
          </div>
        </div>

        {/* Text Message */}
        <div className={`text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${isUser ? 'text-white' : 'text-[#1E293B]'}`}>
          {message.content}
        </div>

        {/* Sources Accordion */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceDrawer sources={message.sources} />
        )}
      </div>
    </div>
  );
};
