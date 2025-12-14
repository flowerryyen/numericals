import React from 'react';
import { ExamTopic, SubTopic } from '../types';

interface TopicExplorerProps {
  exam: ExamTopic;
  onSelectTopic: (topic: SubTopic) => void;
  selectedTopicId: string | null;
}

const TopicExplorer: React.FC<TopicExplorerProps> = ({ exam, onSelectTopic, selectedTopicId }) => {
  return (
    <div className="h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">{exam.title}</h2>
        <p className="text-gray-400">{exam.description}</p>
      </div>

      <div className="space-y-3">
        {exam.topics.map((topic) => {
            const isActive = selectedTopicId === topic.id;
            return (
                <button
                key={topic.id}
                onClick={() => onSelectTopic(topic)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 border ${
                    isActive 
                    ? `bg-gradient-to-r ${exam.color} border-transparent text-white shadow-lg` 
                    : 'bg-surface hover:bg-white/5 border-white/10 text-gray-300 hover:text-white'
                }`}
                >
                <div className="flex justify-between items-center">
                    <span className="font-semibold">{topic.title}</span>
                    {isActive && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                    )}
                </div>
                <p className={`text-xs mt-1 ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                    {topic.description}
                </p>
                </button>
            )
        })}
      </div>
      
      {!selectedTopicId && (
          <div className="mt-8 p-6 rounded-xl border border-dashed border-white/10 bg-white/5 text-center">
            <p className="text-gray-400 text-sm">Select a method from the list to start the AI Tutor.</p>
          </div>
      )}
    </div>
  );
};

export default TopicExplorer;
