import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { analyzeComplaintFull } from '../utils/aiEngine';
import { 
  X, 
  Sparkles, 
  Upload, 
  AlertTriangle, 
  Building, 
  Check, 
  Bot,
  Image as ImageIcon,
  MapPin,
  Tag
} from 'lucide-react';

const SAMPLE_EVIDENCE_PRESETS = [
  { name: 'Broken Lab Equipment', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' },
  { name: 'Electrical Sparking', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Wi-Fi Router Outage', url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800' }
];

export default function NewComplaintModal() {
  const { 
    isSubmitModalOpen, 
    setIsSubmitModalOpen, 
    createComplaint, 
    complaints, 
    departments 
  } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState(SAMPLE_EVIDENCE_PRESETS[0].url);
  
  const [aiPreview, setAiPreview] = useState(null);
  const [duplicateWarning, setDuplicateWarning] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Auto AI analysis as user types
  useEffect(() => {
    if (title.length > 5 || description.length > 10) {
      const res = analyzeComplaintFull(title, description, location, complaints);
      setAiPreview(res);
      if (res.duplicateInfo?.isDuplicate) {
        setDuplicateWarning(res.duplicateInfo);
      } else {
        setDuplicateWarning(null);
      }
    } else {
      setAiPreview(null);
      setDuplicateWarning(null);
    }
  }, [title, description, location, complaints]);

  if (!isSubmitModalOpen) return null;

  const handleFillDemo = () => {
    setTitle('The projector in ECE Lab 2 is not working.');
    setDescription('The ceiling mounted projector in ECE Lab 2 fails to turn on during practical sessions. The power LED remains unlit even after checking wall switches.');
    setLocation('ECE Lab 2, Main Engineering Block');
    setCategory('Laboratory Equipment');
    setEvidenceUrl(SAMPLE_EVIDENCE_PRESETS[0].url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim()) {
      alert('Please fill out Title, Location, and Description.');
      return;
    }

    createComplaint({
      title,
      description,
      location,
      category: category || aiPreview?.category || 'Laboratory Equipment',
      evidenceUrl,
      evidenceType: 'image'
    });

    // Reset & Close
    setTitle('');
    setDescription('');
    setLocation('');
    setCategory('');
    setIsSubmitModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-2xl glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white font-outfit">Submit New Complaint</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <Sparkles className="w-3 h-3 inline mr-1" /> AI Assisted
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Report campus issues with real-time AI triage and priority routing.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold transition-all"
              title="Auto-fill mandatory demo scenario"
            >
              Fill Demo Case
            </button>
            <button
              onClick={() => setIsSubmitModalOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Duplicate Warning Alert */}
          {duplicateWarning && (
            <div className="p-4 rounded-2xl bg-amber-950/60 border border-amber-500/40 text-amber-200 text-xs space-y-1.5 animate-pulse">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Possible Duplicate Complaint Detected ({duplicateWarning.matchScore}% match)</span>
              </div>
              <p className="leading-relaxed">
                An active complaint titled <strong>"{duplicateWarning.duplicateTitle}"</strong> is already currently open for this location.
              </p>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Complaint Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The projector in ECE Lab 2 is not working."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          {/* Location & Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Campus Location / Room <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. ECE Lab 2, Main Engineering Block"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-purple-400" /> Category {aiPreview && '(AI Suggested: ' + aiPreview.category + ')'}
              </label>
              <select
                value={category || (aiPreview ? aiPreview.category : '')}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm bg-slate-900 text-slate-100"
              >
                <option value="">Auto-Detect with AI</option>
                <option value="Classroom">Classroom</option>
                <option value="Laboratory Equipment">Laboratory Equipment</option>
                <option value="Internet/Wi-Fi">Internet/Wi-Fi</option>
                <option value="Electrical">Electrical</option>
                <option value="Hostel">Hostel</option>
                <option value="Transport">Transport</option>
                <option value="Cleanliness">Cleanliness</option>
                <option value="Water/Sanitation">Water/Sanitation</option>
                <option value="Library">Library</option>
                <option value="Security">Security</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Detailed Description <span className="text-rose-400">*</span>
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide specific details, error messages, symptoms, or urgency..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          {/* Evidence Image / Photo Upload Simulation */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-indigo-400" /> Photo / Video Evidence Preview
            </label>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {SAMPLE_EVIDENCE_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setEvidenceUrl(preset.url)}
                  className={`p-2 rounded-xl border text-left text-xs transition-all relative overflow-hidden ${
                    evidenceUrl === preset.url ? 'border-indigo-500 bg-indigo-950/40 text-white' : 'border-white/10 bg-slate-900/40 text-slate-400 hover:border-white/20'
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-14 object-cover rounded-lg mb-1" />
                  <span className="truncate block font-medium text-[11px]">{preset.name}</span>
                </button>
              ))}
            </div>
            
            <input
              type="text"
              value={evidenceUrl}
              onChange={(e) => setEvidenceUrl(e.target.value)}
              placeholder="Or paste custom image URL..."
              className="w-full px-4 py-2 rounded-xl glass-input text-xs"
            />
          </div>

          {/* Live AI Analysis Badge Card */}
          {aiPreview && (
            <div className="p-4 rounded-2xl glass-card border-indigo-500/30 bg-slate-900/90 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
                <span className="flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-indigo-400" /> Live AI Triage Prediction
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                  Priority: {aiPreview.priority}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                <strong>Assigned Dept:</strong> {aiPreview.department} • <strong>Urgency:</strong> {aiPreview.sentiment}
              </p>
              <p className="text-[11px] text-slate-400 italic">
                "{aiPreview.suggestedAction}"
              </p>
            </div>
          )}

          {/* Form Actions */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(false)}
              className="px-5 py-2.5 rounded-xl text-slate-300 hover:bg-slate-800 text-xs font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Submit Complaint & Auto-Triage
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
