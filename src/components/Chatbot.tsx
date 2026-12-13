import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Sparkles, ExternalLink, Download, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion, AnimatePresence } from 'framer-motion';

type ActionLink = {
  label: string;
  href: string;
  download?: string;
};

type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  links?: ActionLink[];
};

const QUICK_PROMPTS = [
  'Projects & Live Links',
  'Skills & Tech Stack',
  'CGPA & Education',
  'Certificates',
  'Download Resume',
  'Contact',
];

const INITIAL_MESSAGE: Message = {
  id: '0',
  text: "Hi! I'm Himanshu's virtual assistant. Ask me about his live AI/ML projects, tech stack, CGPA (8.12), certificates, or download his updated resume!",
  sender: 'bot',
};

const getBotResponse = (input: string): { text: string; links?: ActionLink[] } => {
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes('healthgpt') || lowerInput.includes('health gpt')) {
    return {
      text: "Health GPT (Mar' 2026 – May' 2026) is a context-aware AI health assistant built with RAG, WHO-verified documents, React, FastAPI, LangChain, ChromaDB, FAISS, and Gemini 2.5 Flash. It adapts to user profiles and detects high-risk queries.",
      links: [
        { label: 'HealthGPT Live', href: 'https://health-gpt-tau.vercel.app/' },
        { label: 'GitHub', href: 'https://github.com/HimanshuKumar83/HealthGPT' },
      ],
    };
  }

  if (lowerInput.includes('plant') || lowerInput.includes('doctor')) {
    return {
      text: "Plant Doctor (Nov' 2025 – Jan' 2026) detects crop diseases from leaf images using a CNN (TensorFlow) and delivers real-time treatment advice in English & Hindi with weather risk analysis via Open-Meteo API and Streamlit.",
      links: [
        { label: 'Plant Doctor Live', href: 'https://plant-doctor-mm21.onrender.com/' },
        { label: 'GitHub', href: 'https://github.com/HimanshuKumar83/Plant-Doctor' },
      ],
    };
  }

  if (lowerInput.includes('brainstorm') || lowerInput.includes('campus')) {
    return {
      text: "Brainstorm Connect (May' 2025 – Jun' 2025) is a MERN stack platform (ReactJS, NodeJS, MongoDB) enabling college clubs and organizations to manage announcements, memberships, and activities.",
      links: [
        { label: 'Brainstorm Connect Live', href: 'https://campus-connect-six-livid.vercel.app/' },
        { label: 'GitHub', href: 'https://github.com/HimanshuKumar83/CampusConnect' },
      ],
    };
  }

  if (lowerInput.includes('project') || lowerInput.includes('portfolio') || lowerInput.includes('build') || lowerInput.includes('live')) {
    return {
      text: "Himanshu has built three flagship projects — all deployed live: Health GPT (RAG AI Health Assistant), Plant Doctor (CNN Crop Disease Predictor), and Brainstorm Connect (MERN Community Platform).",
      links: [
        { label: 'HealthGPT Live', href: 'https://health-gpt-tau.vercel.app/' },
        { label: 'Plant Doctor Live', href: 'https://plant-doctor-mm21.onrender.com/' },
        { label: 'Brainstorm Connect Live', href: 'https://campus-connect-six-livid.vercel.app/' },
      ],
    };
  }

  if (lowerInput.includes('skill') || lowerInput.includes('tech') || lowerInput.includes('stack') || lowerInput.includes('language')) {
    return {
      text: "Languages: Python, C++, JavaScript, Java. AI/ML: TensorFlow, PyTorch, Scikit-Learn, LangChain, LangGraph, NumPy, Pandas, Matplotlib. Web & Tools: React, NodeJS, Express, Tailwind CSS, MySQL, MongoDB, Docker, Git, Postman, Vercel, Automation Anywhere, N8N.",
    };
  }

  if (lowerInput.includes('cert') || lowerInput.includes('training') || lowerInput.includes('course')) {
    return {
      text: "Himanshu completed Summer Training in Full Stack Development (React & Node) at LPU (Jul' 2025) and holds certificates in Data Analytics Essentials (Cisco), Python for Data Science (IBM), SQL Advanced (HackerRank), and Responsive Web Design (freeCodeCamp).",
    };
  }

  if (lowerInput.includes('achieve') || lowerInput.includes('dsa') || lowerInput.includes('leetcode') || lowerInput.includes('hackerrank') || lowerInput.includes('badge')) {
    return {
      text: "He has solved 300+ coding problems across LeetCode, GeeksforGeeks & HackerRank, and earned Gold Level Badges in C++ and Python on HackerRank.",
      links: [{ label: 'LeetCode Profile', href: 'https://leetcode.com/u/Himanshu8320/' }],
    };
  }

  if (lowerInput.includes('cgpa') || lowerInput.includes('grade') || lowerInput.includes('score') || lowerInput.includes('percentage') || lowerInput.includes('marks')) {
    return {
      text: "Himanshu currently maintains a CGPA of 8.12/10 in his B.Tech (CSE) at Lovely Professional University. He also scored 77.8% in 12th (National College) and 86% in 10th (S.S Public School).",
    };
  }

  if (lowerInput.includes('education') || lowerInput.includes('degree') || lowerInput.includes('study') || lowerInput.includes('college') || lowerInput.includes('school')) {
    return {
      text: "He is pursuing a B.Tech in Computer Science & Engineering at Lovely Professional University (Aug' 2023 – Present) with a CGPA of 8.12/10, following Intermediate (77.8%) and Matriculation (86%).",
    };
  }

  if (lowerInput.includes('resume') || lowerInput.includes('cv') || lowerInput.includes('download')) {
    return {
      text: "You can download Himanshu's latest updated CV directly below or from the Hero/Navbar sections!",
      links: [
        {
          label: 'Download Updated CV',
          href: '/Himanshu_Kumar_Resume.pdf',
          download: 'Himanshu_Kumar_Resume.pdf',
        },
      ],
    };
  }

  if (lowerInput.includes('experience') || lowerInput.includes('work') || lowerInput.includes('job') || lowerInput.includes('intern')) {
    return {
      text: "Himanshu is an AI/ML Engineer & Full-Stack Developer pursuing B.Tech CSE at LPU. He has built production-deployed RAG, CNN, and MERN applications, and completed LPU's Full Stack Development summer training.",
    };
  }

  if (lowerInput.includes('contact') || lowerInput.includes('email') || lowerInput.includes('hire') || lowerInput.includes('reach') || lowerInput.includes('phone') || lowerInput.includes('linkedin')) {
    return {
      text: "You can reach Himanshu at himanshukumarsingh454@gmail.com or +91-8320552114, or connect via LinkedIn and GitHub.",
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/himanshukumar011/' },
        { label: 'GitHub', href: 'https://github.com/HimanshuKumar83' },
        { label: 'Email', href: 'mailto:himanshukumarsingh454@gmail.com' },
      ],
    };
  }

  if (lowerInput.includes('hi') || lowerInput.includes('hello') || lowerInput.includes('hey')) {
    return {
      text: "Hello! Feel free to tap one of the quick topics below or ask about Himanshu's live projects, skills, CGPA (8.12), certificates, or resume.",
    };
  }

  return {
    text: "I didn't catch that. Try asking about his live projects (HealthGPT, Plant Doctor), skills, CGPA (8.12), certificates, resume, or contact info!",
  };
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isTyping]);

  const sendMessageText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmed,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = getBotResponse(trimmed);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: reply.text,
        sender: 'bot',
        links: reply.links,
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 400);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    sendMessageText(inputValue);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
      >
        <Button
          size="icon"
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-lg hover:shadow-glow/50 transition-all hover:scale-110 bg-primary text-primary-foreground relative group overflow-hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary via-accent to-primary opacity-0 group-hover:opacity-20 transition-opacity" />
          {isOpen ? (
            <X size={24} className="relative z-10" />
          ) : (
            <div className="relative z-10">
              <Sparkles size={16} className="absolute -top-1.5 -right-1.5 text-primary-foreground animate-pulse" />
              <Bot size={24} />
            </div>
          )}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 w-[calc(100%-2rem)] sm:w-[26rem] h-[540px] max-h-[calc(100vh-120px)] bg-card border border-border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-muted/80 backdrop-blur-md px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center">
                  <Bot className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-foreground leading-tight">Himanshu's Assistant</h3>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                    Online • Portfolio & CV
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={resetChat}
                  title="Reset chat"
                  aria-label="Reset chat"
                >
                  <RotateCcw size={15} />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                >
                  <X size={18} />
                </Button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      message.sender === 'user' ? 'bg-primary/20 text-primary' : 'bg-muted text-foreground'
                    }`}
                  >
                    {message.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`max-w-[82%] space-y-2 ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-muted text-foreground rounded-tl-sm'
                      }`}
                    >
                      {message.text}
                    </div>
                    {message.links && message.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {message.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            download={link.download}
                            target={link.download ? undefined : '_blank'}
                            rel={link.download ? undefined : 'noopener noreferrer'}
                            className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                          >
                            {link.download ? <Download size={12} /> : <ExternalLink size={12} />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2">
                  <div className="h-7 w-7 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0">
                    <Bot size={14} />
                  </div>
                  <div className="bg-muted text-muted-foreground px-3.5 py-2.5 rounded-2xl rounded-tl-sm text-sm flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 border-t border-border/60 bg-muted/30 flex gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessageText(prompt)}
                  className="shrink-0 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border bg-card">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <Input
                  className="flex-1 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary text-sm"
                  placeholder="Ask about projects, CGPA, CV..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <Button
                  type="submit"
                  size="icon"
                  className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                >
                  <Send size={16} />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
