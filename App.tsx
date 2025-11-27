import React, { useState, useEffect } from 'react';
import { X, ListTodo, StickyNote } from 'lucide-react';
import Clock from './components/Clock';
import TaskList from './components/TaskList';
import NotePad from './components/NotePad';
import { TodoItem, NoteItem, DashboardTab } from './types';

// Placeholder background image - nature/abstract for calm vibe
const BG_IMAGE = "https://picsum.photos/1920/1080?grayscale&blur=2";

const App: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.TASKS);
  
  // Persist tasks and notes in local storage
  const [tasks, setTasks] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem('zenclock_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [note, setNote] = useState<NoteItem>(() => {
    const saved = localStorage.getItem('zenclock_note');
    return saved ? JSON.parse(saved) : { id: 'default', content: '', lastModified: Date.now() };
  });

  useEffect(() => {
    localStorage.setItem('zenclock_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('zenclock_note', JSON.stringify(note));
  }, [note]);

  const toggleDashboard = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div className="absolute inset-0 z-0 bg-black/40" />

      {/* Main Clock Layer */}
      <div className="z-10 relative w-full h-full flex flex-col items-center justify-center p-4">
        <Clock onClick={toggleDashboard} isExpanded={isExpanded} />
      </div>

      {/* Dashboard Modal / Panel */}
      <div 
        className={`
          absolute z-20 bottom-0 md:bottom-[10vh] w-full md:w-[800px] h-[70vh] md:h-[60vh]
          transform transition-all duration-500 ease-cubic-bezier
          ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0 pointer-events-none'}
        `}
      >
        <div className="w-full h-full bg-black/60 backdrop-blur-xl border border-white/10 rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Sidebar Navigation (Desktop) / Topbar (Mobile) */}
          <div className="w-full md:w-20 bg-white/5 border-b md:border-b-0 md:border-r border-white/10 flex md:flex-col items-center justify-center md:justify-start md:pt-8 gap-6 p-4 md:p-0">
            <button 
              onClick={() => setActiveTab(DashboardTab.TASKS)}
              className={`p-3 rounded-xl transition-all ${activeTab === DashboardTab.TASKS ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'text-white/50 hover:text-white hover:bg-white/10'}`}
              title="Tasks"
            >
              <ListTodo size={24} />
            </button>
            <button 
              onClick={() => setActiveTab(DashboardTab.NOTES)}
              className={`p-3 rounded-xl transition-all ${activeTab === DashboardTab.NOTES ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'text-white/50 hover:text-white hover:bg-white/10'}`}
              title="Notes"
            >
              <StickyNote size={24} />
            </button>
            
            <div className="flex-1 md:hidden" /> {/* Spacer for mobile */}
            
            <button 
              onClick={() => setIsExpanded(false)}
              className="md:mt-auto md:mb-8 p-3 rounded-xl text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              title="Close"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-6 md:p-8 overflow-hidden relative">
            {activeTab === DashboardTab.TASKS && (
               <div className="h-full animate-fade-in">
                 <TaskList tasks={tasks} setTasks={setTasks} />
               </div>
            )}
            {activeTab === DashboardTab.NOTES && (
              <div className="h-full animate-fade-in">
                <NotePad note={note} setNote={setNote} />
              </div>
            )}
          </div>

        </div>
      </div>
      
      {/* Help Tip if API Key missing - purely informative for the demo context */}
      {!process.env.API_KEY && isExpanded && (
        <div className="absolute top-4 left-4 z-50 bg-red-500/80 text-white px-4 py-2 rounded-lg text-xs backdrop-blur-md">
          ⚠️ AI features require an API_KEY in env.
        </div>
      )}

    </div>
  );
};

export default App;