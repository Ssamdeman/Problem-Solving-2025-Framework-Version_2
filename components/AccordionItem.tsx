import React from 'react';
import type { FrameworkStep } from '../types';

interface AccordionItemProps {
  step: FrameworkStep;
  isOpen: boolean;
  onToggle: () => void;
  note: string;
  onNoteChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={`w-6 h-6 ${className}`}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
  </svg>
);

export const AccordionItem: React.FC<AccordionItemProps> = ({ step, isOpen, onToggle, note, onNoteChange }) => {
  return (
    <div className="border border-slate-700/80 rounded-lg overflow-hidden bg-slate-800/30 backdrop-blur-sm shadow-lg">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-4 sm:p-5 text-left"
      >
        <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-teal-300 text-xl">
                {step.letter}
            </div>
            <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-100">{step.title}</h2>
                <p className="text-sm text-slate-400">{step.subtitle}</p>
            </div>
        </div>
        <ChevronDownIcon className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-700/80">
            <div className="prose prose-invert prose-sm max-w-none text-slate-300">
                <p className="italic">Core Question: "{step.coreQuestion}"</p>
                <p>{step.description}</p>
                <h4 className="text-slate-200 font-semibold">Beginner Actions:</h4>
                <ul>
                    {step.actions.map((action, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: action }} />
                    ))}
                </ul>
            </div>
            
            <div className="mt-6">
                <label htmlFor={`notes-${step.letter}`} className="block text-sm font-medium text-teal-300 mb-2">
                    My Notes
                </label>
                <textarea
                    id={`notes-${step.letter}`}
                    rows={8}
                    className="w-full p-3 bg-slate-900/70 border border-slate-700 rounded-md text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-teal-400 focus:border-teal-400 transition-shadow duration-200"
                    placeholder={`Jot down clues, ideas, or results for Step ${step.id}...`}
                    value={note}
                    onChange={onNoteChange}
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
