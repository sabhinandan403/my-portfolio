import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X, Minimize2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { Input } from '@/components/ui/neu/input';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  actionLink?: {
    label: string;
    url: string;
  };
}

// The dev server runs the same Worker code locally (see vite.config.ts).
const LISA_ENDPOINT = import.meta.env.DEV
  ? '/api/chat'
  : (import.meta.env.VITE_LISA_URL || 'https://my-portfolio.sabhinandan403.workers.dev/api/chat');

export const LisaChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: `Hi! I'm Lisa, Abhinandan's AI assistant. Ask me about his payments work at Pine Labs, his Snowflake, dbt and Databricks pipelines, or his skills.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const samplePrompts = [
    "What does he do at Pine Labs?",
    "Tell me about his Snowflake & dbt experience",
    "How did he cut API latency from 7s to 40–50ms?",
    "What did he build with PySpark & Databricks?",
    "What are his core skills and certifications?"
  ];

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isThinking, isOpen]);

  const askLisa = async (history: ChatMessage[]): Promise<string> => {
    // Drop the greeting, keep the last few turns, and start on a question.
    const recent = history.filter(m => m.id !== 'msg-1').slice(-7);
    const start = recent.findIndex(m => m.sender === 'user');

    const response = await fetch(LISA_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: recent.slice(start).map(m => ({
          role: m.sender === 'user' ? 'user' : 'model',
          text: m.text
        }))
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.reply) {
      throw new Error(data?.error || `HTTP ${response.status}`);
    }
    return data.reply;
  };

  const generateGroundedFallback = (query: string): string => {
    const trimmed = query.trim().toLowerCase();

    // Friendly greeting check
    if (/^(hi|hello|hey|greetings|good\s*(morning|afternoon|evening))\b/i.test(trimmed)) {
      return "Hi there! I'm Lisa, Abhinandan's AI assistant. Ask me about his payments work at Pine Labs, his Snowflake, dbt and Databricks pipelines, or his skills.";
    }

    if (/pine\s*labs|payment|transaction|settlement|current|where does he work|\bnow\b/.test(trimmed)) {
      return "Abhinandan has been a Database Engineer at Pine Labs since October 2026, working on the SQL Server databases behind payment processing, which handle millions of transactions a day. His work covers stored procedures, query tuning, settlement and reconciliation jobs, and production support. Before that he was a Software and Data Engineer at Vantiva India.";
    } else if (trimmed.includes('snowflake') || trimmed.includes('dbt')) {
      return "At Vantiva India, Abhinandan built end-to-end Snowflake ELT pipelines using stages, COPY INTO, Streams, and Tasks for scheduled incremental loads. He developed dbt SQL models across staging, intermediate, and mart layers using surrogate-key joins, and tuned workloads using query profiling and warehouse metrics.";
    } else if (trimmed.includes('pyspark') || trimmed.includes('databricks') || trimmed.includes('telemetry') || trimmed.includes('lakehouse') || trimmed.includes('iot')) {
      return "At Vantiva, Abhinandan engineered automated PySpark & Databricks pipelines processing 10,000+ daily IoT telemetry events to calculate Wi-Fi mesh uptime automatically. He also built AWS Lambda on-demand Excel reporting across 50+ facility sites maintaining a ~99% uptime SLA.";
    } else if (trimmed.includes('latency') || trimmed.includes('40ms') || trimmed.includes('50ms') || trimmed.includes('cache') || trimmed.includes('caching') || trimmed.includes('7s') || trimmed.includes('homesight') || trimmed.includes('kafka')) {
      return "For Vantiva's HomeSight Care ecosystem, Abhinandan migrated core APIs from direct database reads to a Kafka-backed in-memory caching layer with indexed lookups and database fallback. This slashed response times by 99% from ~7 seconds down to 40–50 ms, while enforcing strict RBAC/ABAC role-based security.";
    } else if (trimmed.includes('sql') || trimmed.includes('stored proc') || trimmed.includes('database') || trimmed.includes('postgres') || trimmed.includes('t-sql')) {
      return "Abhinandan has strong SQL expertise across Snowflake, MS SQL Server, and PostgreSQL. He has written stored procedures, triggers, views, CTE-based transformations, and complex multi-table joins supporting analytics and historical-data archival.";
    } else if (trimmed.includes('certification') || trimmed.includes('degree') || trimmed.includes('education') || trimmed.includes('university') || trimmed.includes('college')) {
      return "Abhinandan holds the Databricks Certified Data Engineer Professional & Fundamentals accreditations, completed the McKinsey Forward Learning Program, and graduated with a B.Tech in Computer Science Engineering (GPA: 8.02 / 10).";
    } else if (trimmed.includes('contact') || trimmed.includes('email') || trimmed.includes('hire') || trimmed.includes('reach') || trimmed.includes('linkedin') || trimmed.includes('github') || trimmed.includes('phone')) {
      return `You can reach Abhinandan directly at ${PORTFOLIO_DATA.personal.email} or on LinkedIn at ${PORTFOLIO_DATA.personal.linkedin}.`;
    } else if (trimmed.includes('resume') || trimmed.includes('cv') || trimmed.includes('pdf')) {
      return "You can view or download Abhinandan's complete official resume PDF right now using the button below or from the top navigation bar.";
    } else if (trimmed.includes('experience') || trimmed.includes('work') || trimmed.includes('project') || trimmed.includes('career') || trimmed.includes('vantiva') || trimmed.includes('who is abhinandan') || trimmed.includes('background') || trimmed.includes('about')) {
      return "Abhinandan Kumar is a Database Engineer at Pine Labs with 3+ years of experience specializing in Snowflake, dbt, SQL Server, Databricks, PySpark, and low-latency API caching. What specific area of his work would you like to explore?";
    }

    // Default polite response for out-of-scope questions, jargon, or gibberish
    return "I'm specifically designed to answer questions regarding Abhinandan Kumar's professional career, data engineering projects, and technical skills. I can't answer unrelated questions or jargon, but I'd be happy to share details about his work with Snowflake, dbt, Databricks, PySpark, or low-latency caching!";
  };

  const handleAsk = async (query: string) => {
    if (!query.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputText('');
    setIsThinking(true);

    try {
      const genAIResponse = await askLisa(newHistory);

      const agentMsg: ChatMessage = {
        id: 'agt-' + Date.now(),
        sender: 'agent',
        text: genAIResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionLink: query.toLowerCase().includes('resume') ? {
          label: "Open Official PDF Resume",
          url: PORTFOLIO_DATA.personal.resumeUrl
        } : undefined
      };

      setMessages(prev => [...prev, agentMsg]);
    } catch (error) {
      console.error('Lisa is using a saved answer:', error);
      setTimeout(() => {
        const fallbackText = generateGroundedFallback(query);

        const agentMsg: ChatMessage = {
          id: 'agt-' + Date.now(),
          sender: 'agent',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionLink: (query.toLowerCase().includes('resume') || query.toLowerCase().includes('cv')) ? {
            label: "Open Official PDF Resume",
            url: PORTFOLIO_DATA.personal.resumeUrl
          } : undefined
        };

        setMessages(prev => [...prev, agentMsg]);
      }, 400);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Chat Window */}
      {isOpen ? (
        <div className="w-[90vw] sm:w-[390px] h-[520px] bg-white dark:bg-night-surface border border-line dark:border-white/[0.12] rounded-xl shadow-2xl flex flex-col overflow-hidden transition-all">
          
          {/* Header */}
          <div className="px-4 py-3 bg-canvas dark:bg-night border-b border-line dark:border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-accent/10 dark:bg-accent/20 border border-accent/30 dark:border-accent/40 flex items-center justify-center">
                <Bot className="w-4 h-4 text-accent-ink" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-stone-900 dark:text-snow text-xs">Lisa</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-ok animate-pulse" />
                  <span className="text-xs font-mono px-1.5 py-0.2 rounded bg-emerald-600/10 dark:bg-ok/10 text-emerald-800 dark:text-ok border border-emerald-600/20 dark:border-ok/20 font-semibold">
                    AI Assistant
                  </span>
                </div>
                <div className="text-xs text-stone-500 dark:text-mist font-mono">Ask anything about Abhinandan</div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 dark:text-mist hover:text-stone-900 dark:hover:text-snow hover:bg-stone-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                title="Minimize chat"
                aria-label="Minimize"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 dark:text-mist hover:text-stone-900 dark:hover:text-snow hover:bg-stone-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                title="Close chat"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Questions Pill Carousel */}
          <div className="px-3 py-2 bg-canvas/80 dark:bg-night/60 border-b border-line/70 dark:border-white/[0.04] overflow-x-auto whitespace-nowrap flex gap-1.5 [scrollbar-width:none]">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleAsk(prompt)}
                className="text-xs font-mono px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.04] border border-line dark:border-white/[0.08] text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow hover:border-accent/40 transition-colors shrink-0 cursor-pointer "
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-canvas/40 dark:bg-night/40">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'agent' && (
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3 h-3 text-accent-ink" />
                  </div>
                )}

                <div className="max-w-[85%] space-y-1">
                  <div
                    className={`p-2.5 rounded-xl text-xs leading-relaxed ${
 msg.sender === 'user'
                        ? 'bg-accent text-white font-medium'
                        : 'bg-white dark:bg-night-raised border border-line dark:border-white/[0.08] text-stone-800 dark:text-snow  dark:shadow-none'
                    }`}
                  >
                    {msg.text}

                    {msg.actionLink && (
                      <div className="pt-2 mt-2 border-t border-stone-200 dark:border-white/[0.08]">
                        <a
                          href={msg.actionLink.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent-ink hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>{msg.actionLink.label}</span>
                        </a>
                      </div>
                    )}
                  </div>

                  <div className={`text-xs text-stone-500 dark:text-dim font-mono ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-1.5 text-xs font-mono text-accent-ink p-2 bg-accent/[0.06] rounded-lg w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                Lisa is thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk(inputText);
            }}
            className="p-2.5 bg-canvas dark:bg-night border-t border-line dark:border-white/[0.08] flex items-center gap-1.5"
          >
            <Input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={500}
              placeholder="Ask about Abhinandan's work..."
              aria-label="Your question for Lisa"
              className="h-9 flex-1"
            />
            <Button
              type="submit"
              variant="accent"
              size="icon"
              disabled={!inputText.trim() || isThinking}
              title="Send message"
              aria-label="Send message"
            >
              <Send className="size-3.5" />
            </Button>
          </form>

        </div>
      ) : (
        /* Floating Trigger Launcher Button (Clean & Minimized) */
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          aria-label="Chat with Lisa"
          title="Chat with Lisa"
          className="font-mono text-xs font-semibold [--neu-radius:999px] max-sm:size-12 max-sm:p-0"
        >
          <div className="relative">
            <Bot className="size-5 sm:size-4 text-accent-ink" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-ok animate-pulse"></span>
          </div>
          <span className="max-sm:hidden">Chat with Lisa</span>
        </Button>
      )}

    </div>
  );
};
