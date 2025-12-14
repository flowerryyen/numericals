import React from 'react';
import { EXAM_TOPICS } from '../constants';
import { ExamTopic } from '../types';

interface ExamSelectorProps {
  selectedExamId: number;
  onSelect: (id: number) => void;
}

const ExamSelector: React.FC<ExamSelectorProps> = ({ selectedExamId, onSelect }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <div className="relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-surface/50 backdrop-blur-md p-2 rounded-2xl border border-white/5 shadow-xl">
          {EXAM_TOPICS.map((exam) => {
            const isSelected = selectedExamId === exam.id;
            return (
              <button
                key={exam.id}
                onClick={() => onSelect(exam.id)}
                className={`relative group flex-1 w-full md:w-auto h-24 md:h-32 rounded-xl transition-all duration-300 ease-out overflow-hidden ${
                  isSelected 
                    ? 'ring-2 ring-white/20 shadow-lg scale-[1.02]' 
                    : 'hover:bg-white/5 opacity-70 hover:opacity-100'
                }`}
              >
                {/* Background Gradient for Active State */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${exam.color} transition-opacity duration-300 ${
                    isSelected ? 'opacity-20' : 'opacity-0'
                  }`} 
                />
                
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 text-center">
                  <div className={`p-2 rounded-full mb-2 transition-colors duration-300 ${
                    isSelected ? `bg-gradient-to-br ${exam.color} text-white` : 'bg-surface text-gray-400'
                  }`}>
                    {exam.icon}
                  </div>
                  <span className={`text-sm font-bold uppercase tracking-wider ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                    Exam {exam.id}
                  </span>
                  <span className={`text-xs md:text-sm mt-1 font-medium truncate max-w-full px-2 ${isSelected ? 'text-gray-200' : 'text-gray-500'}`}>
                    {exam.shortTitle}
                  </span>
                </div>
                
                {/* Active Indicator Bar */}
                {isSelected && (
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${exam.color}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExamSelector;
