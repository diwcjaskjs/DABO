import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { NoteItem } from '../types';
import { polishNoteContent } from '../services/geminiService';

interface NotePadProps {
  note: NoteItem;
  setNote: React.Dispatch<React.SetStateAction<NoteItem>>;
}

const NotePad: React.FC<NotePadProps> = ({ note, setNote }) => {
  const [isPolishing, setIsPolishing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNote({
      ...note,
      content: e.target.value,
      lastModified: Date.now(),
    });
  };

  const handlePolish = async () => {
    if (!note.content.trim()) return;
    setIsPolishing(true);
    try {
      const polished = await polishNoteContent(note.content);
      setNote(prev => ({ ...prev, content: polished, lastModified: Date.now() }));
    } catch (e) {
      alert("Could not polish note. Check API key.");
    } finally {
      setIsPolishing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(note.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Quick Notes</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <button
            onClick={handlePolish}
            disabled={isPolishing || !note.content.trim()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 transition-all disabled:opacity-50"
          >
            {isPolishing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            <span className="text-sm font-medium">AI Polish</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1">
        <textarea
          value={note.content}
          onChange={handleChange}
          placeholder="Type your thoughts here..."
          className="w-full h-full resize-none bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/20 outline-none focus:border-white/30 focus:bg-white/10 transition-all font-mono leading-relaxed"
          spellCheck={false}
        />
        <div className="absolute bottom-4 right-4 text-xs text-white/30 pointer-events-none">
          {note.content.length} chars
        </div>
      </div>
    </div>
  );
};

export default NotePad;