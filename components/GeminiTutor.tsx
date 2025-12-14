import React, { useState, useEffect, useRef } from 'react';
import { SubTopic, ChatMessage } from '../types';
import { generateExplanation, solveProblem } from '../services/geminiService';

interface GeminiTutorProps {
  topic: SubTopic;
  examTitle: string;
}

const GeminiTutor: React.FC<GeminiTutorProps> = ({ topic, examTitle }) => {
  const [activeTab, setActiveTab] = useState<'explain' | 'solve'>('explain');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Clear chat when topic changes
  useEffect(() => {
    setMessages([{
      role: 'model',
      text: `Hello! I can help you with **${topic.title}**. \n\nAsk me for an explanation or switch to 'Problem Solver' to calculate something!`,
      timestamp: Date.now()
    }]);
    setActiveTab('explain');
  }, [topic]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    let responseText = '';

    if (activeTab === 'explain') {
      responseText = await generateExplanation(topic.title, input);
    } else {
      responseText = await solveProblem(input, topic.title);
    }

    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleQuickAction = async (action: string) => {
    let prompt = "";
    if (action === 'concept') prompt = `Explain the concept of ${topic.title} simply.`;
    if (action === 'steps') prompt = `What is the algorithm/steps for ${topic.title}?`;
    if (action === 'example') prompt = `Give me a simple numerical example of ${topic.title}.`;
    
    setInput(prompt);
    // Don't auto send, let user confirm or edit.
    // actually, let's auto send for better UX
    const userMsg: ChatMessage = { role: 'user', text: prompt, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    
    const responseText = await generateExplanation(topic.title, prompt);
    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[600px] bg-surface rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-dark/50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-100">AI Tutor: {topic.title}</h3>
            <p className="text-xs text-gray-400">{examTitle}</p>
          </div>
        </div>

        <div className="flex bg-dark rounded-lg p-1 border border-white/5">
          <button
            onClick={() => setActiveTab('explain')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'explain' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            Concept
          </button>
          <button
            onClick={() => setActiveTab('solve')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'solve' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            Solver
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-dark/50 to-surface/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-white/10 text-gray-200 rounded-bl-none border border-white/5'
              }`}
            >
              <div className="whitespace-pre-wrap leading-relaxed text-sm">
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-2xl rounded-bl-none p-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions (Only for Explain mode and empty state) */}
      {activeTab === 'explain' && messages.length < 3 && !isLoading && (
        <div className="px-4 py-2 flex gap-2 overflow-x-auto">
          <button onClick={() => handleQuickAction('concept')} className="whitespace-nowrap px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-blue-300 transition-colors">
            Explain Concept
          </button>
          <button onClick={() => handleQuickAction('steps')} className="whitespace-nowrap px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-blue-300 transition-colors">
            Algorithm Steps
          </button>
          <button onClick={() => handleQuickAction('example')} className="whitespace-nowrap px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-blue-300 transition-colors">
            Show Example
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-dark border-t border-white/10">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={activeTab === 'explain' ? "Ask about this method..." : "Paste your problem here (e.g., 'Find root of x^2 - 4 using Newton method starting at x=1')"}
            className="w-full bg-surface text-white placeholder-gray-500 rounded-xl py-3 pl-4 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/10 h-14"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 p-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
        <p className="text-[10px] text-gray-500 mt-2 text-center">
          Powered by Gemini 2.5 Flash. Calculations may vary slightly. Check with your calculator.
        </p>
      </div>
    </div>
  );
};

export default GeminiTutor;
