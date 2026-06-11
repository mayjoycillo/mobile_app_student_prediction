import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-container font-sans bg-slate-50 text-slate-900 min-h-screen relative overflow-hidden">
      {/* Decorative Background Graphics */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-400/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="relative z-10 w-full">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
