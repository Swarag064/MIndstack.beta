import { createFileRoute } from '@tanstack/react-router'
import {
  useUIMessages,
  useSmoothText,
  optimisticallySendMessage,
} from "@convex-dev/agent/react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { UIMessage } from "@convex-dev/agent";
import { useState, useEffect, useRef } from "react";
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';

export const Route = createFileRoute('/chat')({
  component: ChatPage,
})

function ChatPage() {
  const [threadId, setThreadId] = useState<string | null>(null);
  const createThread = useMutation(api.chat.createThread);

  useEffect(() => {
    const saved = localStorage.getItem('study_thread_id');
    if (saved) {
      setThreadId(saved);
    } else {
      createThread({}).then(({ threadId }) => {
        localStorage.setItem('study_thread_id', threadId);
        setThreadId(threadId);
      });
    }
  }, []);

  if (!threadId) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="animate-spin text-purple-500" size={32} />
      </div>
    );
  }

  return <ChatInterface threadId={threadId} />;
}

function ChatInterface({ threadId }: { threadId: string }) {
  const { results, status, loadMore } = useUIMessages(
    api.chat.listMessages,
    { threadId },
    { initialNumItems: 50, stream: true },
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [results]);

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="text-purple-500" />
          AI Study Assistant
        </h1>
        <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Central RAG Pipeline — Knowledge Brain</p>
      </header>

      <div className="flex-1 bg-[#1e1e2e] rounded-2xl border border-white/5 flex flex-col overflow-hidden shadow-2xl">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {status === "CanLoadMore" && (
            <button 
              onClick={() => loadMore(20)}
              className="w-full py-2 text-xs text-gray-500 hover:text-white transition-colors"
            >
              Load earlier messages
            </button>
          )}
          
          {results.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4 opacity-50">
               <Bot size={48} />
               <p className="text-sm">Ask me anything about your notes, research, or study plan.</p>
            </div>
          )}

          {results.map((msg) => (
            <Message key={msg.key} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-black/20 border-t border-white/5">
          <ChatInput threadId={threadId} />
        </div>
      </div>
    </div>
  );
}

function Message({ message }: { message: UIMessage }) {
  const isBot = message.role === "assistant";
  const [visibleText] = useSmoothText(message.text, {
    startStreaming: message.status === "streaming",
  });

  return (
    <div className={`flex gap-4 ${isBot ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
        isBot ? 'bg-purple-600/20 text-purple-400' : 'bg-blue-600/20 text-blue-400'
      }`}>
        {isBot ? <Bot size={18} /> : <User size={18} />}
      </div>
      <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
        isBot ? 'bg-white/5 text-[#f5f0e8] border border-white/5' : 'bg-blue-600 text-white'
      }`}>
        <p className="whitespace-pre-wrap">{visibleText}</p>
        {message.status === "streaming" && (
          <span className="inline-block w-1 h-4 ml-1 bg-purple-500 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}

function ChatInput({ threadId }: { threadId: string }) {
  const [input, setInput] = useState("");
  const sendMessage = useMutation(api.chat.sendMessage).withOptimisticUpdate(
    optimisticallySendMessage(api.chat.listMessages),
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const prompt = input;
    setInput("");
    await sendMessage({ threadId, prompt });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask your notes..."
        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50"
      />
      <button 
        type="submit" 
        className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl transition-all active:scale-95 disabled:opacity-50"
        disabled={!input.trim()}
      >
        <Send size={20} />
      </button>
    </form>
  );
}
