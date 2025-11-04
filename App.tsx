import React, { useState } from 'react';
import { AccordionItem } from './components/AccordionItem';
import { StudyLog } from './components/StudyLog';
import { FRAMEWORK_STEPS } from './constants';
import type { FrameworkStep } from './types';

const App: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));
  const [notes, setNotes] = useState<string[]>(['', '', '']);

  const handleToggle = (index: number) => {
    setOpenIndices(prevIndices => {
      const newIndices = new Set(prevIndices);
      if (newIndices.has(index)) {
        newIndices.delete(index);
      } else {
        newIndices.add(index);
      }
      return newIndices;
    });
  };

  const handleNoteChange = (index: number, value: string) => {
    const newNotes = [...notes];
    newNotes[index] = value;
    setNotes(newNotes);
  };

  const handleReset = () => {
    setNotes(['', '', '']);
    setOpenIndices(new Set([0]));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-500">
            The F-C-T Framework
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            A simple, repeatable process for finding any CTF flag.
          </p>
        </header>

        <main>
          <div className="space-y-4">
            {FRAMEWORK_STEPS.map((step: FrameworkStep, index: number) => (
              <AccordionItem
                key={index}
                step={step}
                isOpen={openIndices.has(index)}
                onToggle={() => handleToggle(index)}
                note={notes[index]}
                onNoteChange={(e) => handleNoteChange(index, e.target.value)}
              />
            ))}
          </div>

          <StudyLog />
        </main>

        <footer className="mt-8 text-center">
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-teal-400"
          >
            Reset for New Challenge
          </button>
        </footer>
      </div>
    </div>
  );
};

export default App;