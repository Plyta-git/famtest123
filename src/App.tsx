/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { questions } from './data/questions';

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [revealedAnswers, setRevealedAnswers] = useState<boolean[]>([]);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setRevealedAnswers(new Array(currentQuestion.answers.length).fill(false));
  }, [currentQuestionIndex, currentQuestion.answers.length]);

  const handleReveal = (index: number) => {
    const newRevealed = [...revealedAnswers];
    newRevealed[index] = true;
    setRevealedAnswers(newRevealed);
  };

  const totalScore = currentQuestion.answers.reduce((sum, answer, index) => {
    return sum + (revealedAnswers[index] ? answer.points : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 font-bitcount text-[#FFD700] select-none">
      
      {/* Question Selector */}
      <div className="mb-8 w-full max-w-5xl flex flex-col sm:flex-row justify-between items-center bg-gray-900 p-4 rounded-lg border border-gray-700 font-sans gap-4">
        <div className="text-white text-xl font-bold">Wybierz pytanie:</div>
        <select 
          className="bg-black text-white border border-gray-600 rounded p-3 text-lg flex-1 cursor-pointer hover:border-gray-400 transition-colors"
          value={currentQuestionIndex}
          onChange={(e) => setCurrentQuestionIndex(Number(e.target.value))}
        >
          {questions.map((q, idx) => (
            <option key={idx} value={idx}>
              {idx + 1}. {q.question}
            </option>
          ))}
        </select>
      </div>

      {/* Top Score */}
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-black to-blue-600 rounded-lg blur-[2px] opacity-80"></div>
        <div className="relative bg-black border-2 border-transparent bg-clip-padding rounded-lg p-1">
          <div className="border border-gray-700 rounded px-12 py-2 text-7xl tracking-widest led-bg text-shadow-glow flex justify-center min-w-[150px]">
            {totalScore}
          </div>
        </div>
      </div>

      {/* Main Board */}
      <div className="relative w-full max-w-5xl">
        {/* Gradient Border Wrapper */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-gray-800 to-blue-600 rounded-2xl blur-[2px]"></div>
        
        <div className="relative bg-black rounded-2xl p-2 m-1">
          <div className="rounded-xl p-4 sm:p-8 led-bg min-h-[450px] flex flex-col relative border border-gray-800 shadow-inner">
            
            {/* Question Display */}
            <div className="text-center text-2xl sm:text-3xl mb-8 text-white opacity-90 tracking-normal px-4 font-bitcount">
              {currentQuestion.question}
            </div>

            {/* Answers Grid */}
            <div className="flex-1 flex flex-col justify-center gap-4 px-2 sm:px-16 z-10 font-bitcount">
              {currentQuestion.answers.map((answer, index) => (
                <div 
                  key={index}
                  onClick={() => handleReveal(index)}
                  className="flex items-center text-3xl sm:text-4xl cursor-pointer hover:bg-white/10 p-2 rounded transition-colors group"
                >
                  <div className="w-8 sm:w-16 text-right pr-2 sm:pr-6 text-shadow-glow">{index + 1}</div>
                  <div className="flex-1 flex justify-between items-center min-w-0 gap-4">
                    {revealedAnswers[index] ? (
                      <>
                        <span className="uppercase tracking-widest text-shadow-glow leading-none break-words flex-1">{answer.text}</span>
                        <span className="w-12 sm:w-20 text-right text-shadow-glow shrink-0">{answer.points}</span>
                      </>
                    ) : (
                      <div className="flex-1 overflow-hidden">
                        <div className="text-gray-600 tracking-widest whitespace-nowrap select-none">
                          ....................................................................................................
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
