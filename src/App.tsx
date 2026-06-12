/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, Lightbulb, BookOpen, Code2 } from 'lucide-react';
import { questions } from './data';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);

  const question = questions[currentIndex];
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.answer;

  const handleAnswer = (answer: boolean) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-purple-700 text-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-10 transition-colors">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Guida e Studimit - Java
        </h1>
        <div className="bg-purple-800 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide">
          Pyetja {currentIndex + 1} / {questions.length}
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-6 md:p-8 flex flex-col">
        <div className="flex gap-2 md:gap-6 border-b border-gray-200 mb-8 overflow-x-auto pb-2">
          <button className="text-gray-500 font-medium px-2 py-1 whitespace-nowrap hidden md:block transition-colors hover:text-gray-800">
            ZGJEDHJE E SHUMËFISHTË
          </button>
          <button className="text-purple-600 font-bold border-b-2 border-purple-600 px-2 py-1 whitespace-nowrap">
            Kuizi
          </button>
          <button className="text-gray-500 font-medium px-2 py-1 whitespace-nowrap transition-colors hover:text-gray-800">
            Pyetje me Shkrim
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 mb-8">
          <h2 className="text-2xl text-gray-800 font-medium mb-8 leading-relaxed">
            {question.question}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleAnswer(true)}
              disabled={isAnswered}
              className={`relative flex items-center justify-center p-5 rounded-xl border-2 text-xl font-bold transition-all duration-200 ${
                isAnswered
                  ? question.answer === true
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : selectedAnswer === true
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 text-gray-400 bg-gray-50'
                  : 'border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              Vërtetë
              {isAnswered && question.answer === true && (
                <CheckCircle2 className="absolute right-4 w-6 h-6 text-green-600 animate-in zoom-in" />
              )}
              {isAnswered && selectedAnswer === true && question.answer === false && (
                <XCircle className="absolute right-4 w-6 h-6 text-red-600 animate-in zoom-in" />
              )}
            </button>

            <button
              onClick={() => handleAnswer(false)}
              disabled={isAnswered}
              className={`relative flex items-center justify-center p-5 rounded-xl border-2 text-xl font-bold transition-all duration-200 ${
                isAnswered
                  ? question.answer === false
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : selectedAnswer === false
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 text-gray-400 bg-gray-50'
                  : 'border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              Gabim
              {isAnswered && question.answer === false && (
                <CheckCircle2 className="absolute right-4 w-6 h-6 text-green-600 animate-in zoom-in" />
              )}
              {isAnswered && selectedAnswer === false && question.answer === true && (
                <XCircle className="absolute right-4 w-6 h-6 text-red-600 animate-in zoom-in" />
              )}
            </button>
          </div>
        </div>

        {isAnswered && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 text-blue-800 font-bold mb-3 uppercase">
                <Code2 className="w-5 h-5" />
                PSE KJO PËRGJIGJE ({question.answer ? "E Vërtetë" : "E Gabuar"})?
              </div>
              <p className="text-blue-900 leading-relaxed font-medium">
                {question.explanation}
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 text-yellow-800 font-bold mb-3 uppercase">
                <Lightbulb className="w-5 h-5" />
                SI TA MEMORIZOSH?
              </div>
              <p className="text-yellow-900 leading-relaxed italic font-medium">
                "{question.mnemonic}"
              </p>
            </div>
          </div>
        )}

        {isAnswered && (
          <div className="flex justify-end animate-in fade-in duration-300 mb-8 max-md:pb-12">
            <button
              onClick={handleNext}
              disabled={currentIndex === questions.length - 1}
              className="group flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentIndex === questions.length - 1 ? 'Përfunduar!' : 'Pyetja Tjetër'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
