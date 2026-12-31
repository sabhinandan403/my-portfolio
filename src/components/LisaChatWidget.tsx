import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Send, X } from 'lucide-react';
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
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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

  if (!isOpen) {
    return (
      <button type="button" className="lisa-open" onClick={() => setIsOpen(true)} aria-label="Chat with Lisa">
        <LisaFace /><span>Chat with Lisa</span>
      </button>
    );
  }

  return (
    <section className="lisa" aria-label="Chat with Lisa">
      <header>
        <LisaFace />
        <div><strong>Lisa</strong><p>AI assistant. Ask about Abhinandan.</p></div>
        <button type="button" className="round" onClick={() => setIsOpen(false)} aria-label="Close"><X /></button>
      </header>
      <div className="lisa-log" tabIndex={0} role="log" aria-label="Messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`msg ${msg.sender === 'user' ? 'msg-you' : ''}`}>
            <p>{msg.text}</p>
            {msg.actionLink && (
              <a href={msg.actionLink.url} target="_blank" rel="noreferrer"><ExternalLink />{msg.actionLink.label}</a>
            )}
            <time>{msg.timestamp}</time>
          </div>
        ))}
        {isThinking && <p className="thinking">Lisa is thinking...</p>}
        {messages.length === 1 && !isThinking && (
          <div className="prompts">
            {samplePrompts.map((prompt) => <button key={prompt} type="button" onClick={() => handleAsk(prompt)}>{prompt}</button>)}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); handleAsk(inputText); }}>
        <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} maxLength={500} placeholder="Type a question" aria-label="Your question for Lisa" />
        <button type="submit" className="round" disabled={!inputText.trim() || isThinking} aria-label="Send message"><Send /></button>
      </form>
    </section>
  );
};

/** One of the machine's coins, with a face. */
const LisaFace: React.FC = () => (
  <svg className="lisa-face" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="22" r="17" className="edge" /><circle cx="20" cy="19" r="17" className="face" />
    <circle cx="14.5" cy="17" r="2.4" className="ink" /><circle cx="25.5" cy="17" r="2.4" className="ink" />
    <path d="M13.5 23.5c3 4 10 4 13 0" className="smile" />
  </svg>
);
