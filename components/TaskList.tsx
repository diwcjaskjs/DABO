import React, { useState, useRef, useEffect } from 'react';
import { Plus, Trash2, Check, Sparkles, Loader2, X } from 'lucide-react';
import { TodoItem } from '../types';
import { generateTasksFromInput } from '../services/geminiService';

interface TaskListProps {
  tasks: TodoItem[];
  setTasks: React.Dispatch<React.SetStateAction<TodoItem[]>>;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, setTasks }) => {
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAiInput, setShowAiInput] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showAiInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showAiInput]);

  const addTask = (text: string) => {
    if (!text.trim()) return;
    const newTask: TodoItem = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
    setInput('');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleAiGenerate = async () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    try {
      const newTasks = await generateTasksFromInput(input);
      setTasks(prev => [...(newTasks as TodoItem[]), ...prev]);
      setInput('');
      setShowAiInput(false);
    } catch (e) {
      alert("Failed to generate tasks. Please check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (showAiInput) {
        handleAiGenerate();
      } else {
        addTask(input);
      }
    }
  };

  return (
    <div className="flex flex-col h-full text-white">
      {/* Header / Input Area */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">My Plans</h2>
          <button
            onClick={() => setShowAiInput(!showAiInput)}
            className={`p-2 rounded-full transition-colors ${showAiInput ? 'bg-indigo-500 text-white' : 'bg-white/10 hover:bg-white/20 text-indigo-300'}`}
            title="Toggle AI Magic Add"
          >
            <Sparkles size={18} />
          </button>
        </div>

        <div className="relative group">
           <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={showAiInput ? "Describe your day to AI..." : "Add a new task..."}
            className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-white/30 transition-all placeholder:text-white/30 ${showAiInput ? 'border-indigo-500/50 focus:border-indigo-400 ring-1 ring-indigo-500/20' : ''}`}
            disabled={isGenerating}
          />
          <button 
            onClick={() => showAiInput ? handleAiGenerate() : addTask(input)}
            disabled={isGenerating || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? <Loader2 size={18} className="animate-spin" /> : (showAiInput ? <Sparkles size={18} /> : <Plus size={18} />)}
          </button>
        </div>
        {showAiInput && (
           <p className="text-xs text-indigo-300 ml-1">AI Mode: Describe a goal, and I'll break it down into tasks.</p>
        )}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-2">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-white/20">
            <Check size={48} className="mb-4 opacity-50" />
            <p>No tasks yet. Enjoy your time!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div 
              key={task.id} 
              className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${task.completed ? 'bg-white/5' : 'bg-white/10 hover:bg-white/15'}`}
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-white/40 hover:border-white/80'}`}
              >
                {task.completed && <Check size={12} className="text-black" />}
              </button>
              
              <span className={`flex-1 break-words transition-all ${task.completed ? 'line-through text-white/30' : 'text-white'}`}>
                {task.text}
              </span>
              
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;