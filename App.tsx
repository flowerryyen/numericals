import React, { useState, useEffect } from 'react';
import ExamSelector from './components/ExamSelector';
import TopicExplorer from './components/TopicExplorer';
import GeminiTutor from './components/GeminiTutor';
import { EXAM_TOPICS } from './constants';
import { SubTopic } from './types';

const App: React.FC = () => {
  const [selectedExamId, setSelectedExamId] = useState<number>(1);
  const [selectedTopic, setSelectedTopic] = useState<SubTopic | null>(null);

  const currentExam = EXAM_TOPICS.find(e => e.id === selectedExamId) || EXAM_TOPICS[0];

  useEffect(() => {
    // Reset topic selection when exam changes
    setSelectedTopic(currentExam.topics[0]);
  }, [selectedExamId, currentExam]);

  return (
    <div className="min-h-screen bg-dark text-gray-200 font-sans selection:bg-primary/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="border-b border-white/5 bg-dark/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                N
              </div>
              <span className="font-bold text-xl tracking-tight text-white">NumMeth<span className="text-primary">Master</span></span>
            </div>
            
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Numerical Analysis Prep
            </a>
          </div>
        </header>

        {/* Exam Slide Selection */}
        <section className="pt-8 pb-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Choose Your Exam Topic</h1>
            <p className="text-gray-400 max-w-lg mx-auto">Select one of the four modules below to access specific methods and AI-powered assistance.</p>
          </div>
          <ExamSelector 
            selectedExamId={selectedExamId} 
            onSelect={setSelectedExamId} 
          />
        </section>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-slide-up">
            
            {/* Left Column: Topics */}
            <div className="lg:col-span-4">
              <TopicExplorer 
                exam={currentExam} 
                selectedTopicId={selectedTopic?.id || null} 
                onSelectTopic={setSelectedTopic} 
              />
            </div>

            {/* Right Column: AI Tutor / Solver */}
            <div className="lg:col-span-8">
              {selectedTopic ? (
                <GeminiTutor topic={selectedTopic} examTitle={currentExam.title} />
              ) : (
                <div className="h-full flex items-center justify-center bg-white/5 rounded-2xl border border-dashed border-white/10 p-12">
                   <div className="text-center opacity-50">
                      <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <p className="text-xl font-medium">Select a topic to begin</p>
                   </div>
                </div>
              )}
            </div>
            
          </div>
        </main>
        
        <footer className="py-8 text-center text-gray-600 text-sm border-t border-white/5 bg-dark/50">
          <p>&copy; {new Date().getFullYear()} NumMeth Master. Built with React, Tailwind & Gemini API.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
