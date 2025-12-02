import React, { useState, useCallback, useRef, useEffect } from 'react';
import { generateBFSIAnalysis } from './services/geminiService';
import { AnalysisData, AppStatus } from './types';
import { FrameworkDisplay } from './components/FrameworkDisplay';
import { TopTargets } from './components/TopTargets';
import { CompanyTable } from './components/CompanyTable';

export default function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [data, setData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [noBtnPosition, setNoBtnPosition] = useState({ top: '0px', left: '0px', position: 'static' as const });
  const [progress, setProgress] = useState(0);

  const noBtnRef = useRef<HTMLButtonElement>(null);

  const handleGenerate = useCallback(async () => {
    setStatus(AppStatus.LOADING);
    setError(null);
    setProgress(10);
    
    // Accelerated progress bar for faster feel
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        // Move significantly faster (10-20% jumps)
        return prev + Math.random() * 15 + 5; 
      });
    }, 200);

    try {
      const result = await generateBFSIAnalysis();
      clearInterval(progressInterval);
      setProgress(100);
      
      // Immediate transition
      setTimeout(() => {
        setData(result);
        setStatus(AppStatus.SUCCESS);
      }, 150);
    } catch (err: any) {
      clearInterval(progressInterval);
      setError(err.message || "An unexpected error occurred.");
      setStatus(AppStatus.ERROR);
    }
  }, []);

  const goHome = () => {
    setStatus(AppStatus.IDLE);
    setData(null);
    setProgress(0);
  };

  const moveButton = () => {
    if (!noBtnRef.current) return;
    const x = Math.random() * (window.innerWidth - 250); 
    const y = Math.random() * (window.innerHeight - 100);
    setNoBtnPosition({
      position: 'fixed',
      top: `${y}px`,
      left: `${x}px`
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 font-sans">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 md:px-6 h-16 flex justify-between items-center">
          <div 
            onClick={goHome}
            className="flex items-center gap-3 cursor-pointer hover:opacity-70 transition-opacity select-none"
            role="button"
            aria-label="Go to Home"
          >
             <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                F
             </div>
             <span className="text-sm font-semibold tracking-tight text-slate-900">Founder's Office <span className="text-slate-400 font-normal">| Assignment</span></span>
          </div>
          <div className="flex items-center gap-4">
             {status === AppStatus.SUCCESS && (
               <a 
                  href="https://docs.google.com/spreadsheets/d/1Foxlb4JkXPd5c0HM0JVGpnVbIvDWtScKTz26TZvagIA/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-full transition-all shadow-sm shadow-green-200"
               >
                 <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/><path d="M7 7h10v2H7zm0 4h10v2H7zm0 4h7v2H7z"/></svg>
                 View Spreadsheet
               </a>
             )}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 md:px-6 py-12">
        {status === AppStatus.IDLE && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-4xl mx-auto">
            <div className="space-y-8 animate-fade-in-up">
               <span className="inline-block py-1 px-3 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
                  Market Intelligence Task
               </span>
               <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                  BFSI Target Identification <br/> & Prioritization
               </h1>
               <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-light">
                  A strategic breakdown of the top 25 financial institutions in India, ranked by a custom efficiency framework.
               </p>

               <div className="flex items-center justify-center pt-8">
                  <button 
                    onClick={handleGenerate}
                    className="group relative px-8 py-4 bg-slate-900 text-white font-medium rounded-xl transition-all hover:bg-slate-800 shadow-xl shadow-slate-200 overflow-hidden transform hover:-translate-y-1"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                       Run Analysis
                       <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </span>
                  </button>
               </div>

               {/* Hire Me Section */}
               <div className="mt-24 pt-12 border-t border-slate-200 w-full">
                  <p className="text-2xl font-bold text-slate-800 mb-8">
                    Should we take this forward?
                  </p>
                  <div className="flex items-center justify-center gap-8 h-20 relative">
                    <a 
                      href="https://rajatgurav.netlify.app/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg shadow-blue-200 transition-all hover:scale-105 z-10"
                    >
                      → Yes, explore my work
                    </a>
                    <button
                      ref={noBtnRef}
                      onMouseEnter={moveButton}
                      style={{ 
                        position: noBtnPosition.position as any, 
                        top: noBtnPosition.top, 
                        left: noBtnPosition.left,
                        transition: 'all 0.15s ease-out'
                      }}
                      className="px-8 py-3 bg-slate-100 text-slate-400 rounded-lg font-bold cursor-not-allowed hover:bg-slate-200 border border-slate-200 whitespace-nowrap"
                    >
                      → No (not recommended)
                    </button>
                  </div>
               </div>
            </div>
          </div>
        )}

        {status === AppStatus.LOADING && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-full max-w-md space-y-4 text-center">
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-slate-900 h-1.5 rounded-full transition-all duration-300 ease-out" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-slate-900">Generating Strategy</h3>
                <p className="text-slate-500 text-sm">Identifying top 25 high-value targets...</p>
              </div>
            </div>
          </div>
        )}

        {status === AppStatus.ERROR && (
          <div className="bg-red-50 border border-red-100 p-8 rounded-2xl max-w-lg mx-auto mt-20 text-center animate-fade-in">
            <h3 className="text-xl font-bold text-red-900 mb-2">Analysis Failed</h3>
            <p className="text-red-600 mb-6">{error}</p>
            <button 
              onClick={handleGenerate}
              className="px-6 py-2 bg-white border border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {status === AppStatus.SUCCESS && data && (
          <div className="space-y-12 animate-fade-in max-w-6xl mx-auto pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
                <div>
                   <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Strategic Output</h2>
                   <p className="text-slate-500 mt-2">Analysis generated on {new Date(data.generatedAt).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-3">
                   <a 
                      href="https://docs.google.com/spreadsheets/d/1Foxlb4JkXPd5c0HM0JVGpnVbIvDWtScKTz26TZvagIA/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 text-sm font-bold shadow-lg shadow-green-200 transform hover:-translate-y-0.5"
                   >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/><path d="M7 7h10v2H7zm0 4h10v2H7zm0 4h7v2H7z"/></svg>
                      View Spreadsheet
                   </a>
                </div>
            </div>

            {/* Top Cards */}
            <section>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">High Priority Targets</h3>
              <TopTargets targets={data.topTargets} />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
               {/* Main Table */}
               <div className="lg:col-span-2">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Ranked List (25)</h3>
                 </div>
                 <CompanyTable companies={data.companies} />
               </div>
               
               {/* Sidebar Framework */}
               <div className="lg:col-span-1 space-y-8">
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Framework Logic</h3>
                    <FrameworkDisplay framework={data.framework} />
                 </div>
                 
                 <div className="bg-slate-100 rounded-xl p-6 border border-slate-200 text-center">
                    <p className="text-slate-600 font-medium mb-4">View Full Analysis in Excel</p>
                    <a 
                      href="https://docs.google.com/spreadsheets/d/1Foxlb4JkXPd5c0HM0JVGpnVbIvDWtScKTz26TZvagIA/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 bg-white border border-slate-300 rounded-lg shadow-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/><path d="M7 7h10v2H7zm0 4h10v2H7zm0 4h7v2H7z"/></svg>
                      Open Google Sheet
                    </a>
                 </div>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}