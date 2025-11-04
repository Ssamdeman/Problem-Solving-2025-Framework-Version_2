import React, { useState } from 'react';
import { appendToSheet } from '../utils/googleSheets';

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

const BookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6-2.292m0 0V21M12 6.042A8.967 8.967 0 0 1 18 3.75m-6 2.292A8.967 8.967 0 0 0 6 3.75" />
    </svg>
);

const difficultyOptions = ['Easy', 'Medium', 'Hard'];

export const StudyLog: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [studied, setStudied] = useState(false);
  const [solved, setSolved] = useState(false);
  const [difficulty, setDifficulty] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  const onToggle = () => setIsOpen(!isOpen);

  const handleSolvedChange = (isChecked: boolean) => {
    setSolved(isChecked);
    if (!isChecked) {
      setDifficulty('');
    }
  };

  const handleLog = async () => {
      setError('');
      setMessage('');
      if (!email.endsWith('@umb.edu')) {
          setError('Please use a valid @umb.edu email address.');
          return;
      }
      if (!studied && !solved) {
        setError('Please check at least one box to log your session.');
        return;
      }
      if (solved && !difficulty) {
        setError('Please select a difficulty for the challenge you solved.');
        return;
      }
      
      setLoading(true);
      try {
        await appendToSheet({ email, studied, solved, difficulty });
        setMessage('Session logged successfully to Google Sheet!');
      } catch (e: any) {
        console.error(e);
        setError(`Failed to log session: ${e.message}`);
      } finally {
        setLoading(false);
        setTimeout(() => {
            setMessage('');
            setError('');
        }, 5000);
      }
  };

  return (
    <div className="mt-8 border border-slate-700/80 rounded-lg overflow-hidden bg-slate-800/30 backdrop-blur-sm shadow-lg">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-4 sm:p-5 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                <BookIcon className="w-6 h-6 text-blue-400" />
            </div>
            <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-100">Log Study Session</h2>
                <p className="text-sm text-slate-400">Track your progress</p>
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
          <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-slate-700/80 space-y-4">
            
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                </label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-slate-900/70 border border-slate-700 rounded-md text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-shadow duration-200"
                    placeholder="student@umb.edu"
                />
            </div>

            <div className="space-y-3 pt-2">
                <div className="relative flex items-start">
                    <div className="flex h-6 items-center">
                        <input
                            id="studied-25min"
                            aria-describedby="studied-description"
                            type="checkbox"
                            checked={studied}
                            onChange={(e) => setStudied(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500"
                        />
                    </div>
                    <div className="ml-3 text-base leading-6">
                        <label htmlFor="studied-25min" className="font-medium text-slate-300 cursor-pointer">I have studied for at least 25 minutes.</label>
                    </div>
                </div>
                 <div className="relative flex items-center justify-between">
                    <div className="flex items-start">
                      <div className="flex h-6 items-center">
                          <input
                              id="solved-challenge"
                              aria-describedby="solved-description"
                              type="checkbox"
                              checked={solved}
                              onChange={(e) => handleSolvedChange(e.target.checked)}
                              className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500"
                          />
                      </div>
                      <div className="ml-3 text-base leading-6">
                          <label htmlFor="solved-challenge" className="font-medium text-slate-300 cursor-pointer">I solved at least 1 CTF challenge.</label>
                      </div>
                    </div>
                    {solved && (
                      <div className="ml-4 flex items-center space-x-2">
                        {difficultyOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setDifficulty(option)}
                            className={`px-3 py-1 text-sm rounded-full transition-colors duration-200 ${
                              difficulty === option
                                ? 'bg-blue-600 text-white font-semibold'
                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
            </div>

            <div className="pt-2">
                <button
                    onClick={handleLog}
                    disabled={loading}
                    className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Logging...' : 'Log Session'}
                </button>
            </div>
             {error && <p className="text-sm text-red-400 text-center">{error}</p>}
             {message && <p className="text-sm text-green-400 text-center">{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
