import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, LayoutGrid, Monitor, Smartphone, Loader2, Copy, Check, RefreshCw, ImageIcon, AlertCircle, Settings, XCircle, Download, Share2 } from 'lucide-react';
import { AspectRatio } from '../utils/constants';

interface WorkflowTextProps {
  userPrompt: string;
  setUserPrompt: (val: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (val: AspectRatio) => void;
  isEnhanced: boolean;
  isLoading: boolean;
  handleEnhance: () => void;
  enhancedText: string;
  setEnhancedText: (val: string) => void;
  copyToClipboard: (text: string, type: string) => void;
  copySuccess: string | null;
  resetWorkflowA: () => void;
  handleGenerate: () => void;
  error: string | null;
  generatedImage: string | null;
  downloadImage: (url: string, filename: string) => void;
  shareCreation: (item: any) => void;
}

const WorkflowText: React.FC<WorkflowTextProps> = ({
  userPrompt,
  setUserPrompt,
  aspectRatio,
  setAspectRatio,
  isEnhanced,
  isLoading,
  handleEnhance,
  enhancedText,
  setEnhancedText,
  copyToClipboard,
  copySuccess,
  resetWorkflowA,
  handleGenerate,
  error,
  generatedImage,
  downloadImage,
  shareCreation
}) => {
  return (
    <motion.div 
      key="creative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid lg:grid-cols-2 gap-8"
    >
      <div className="space-y-6">
        <div className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-3 text-primary">
            <Sparkles size={24} />
            <h2 className="text-2xl font-bold">Text Workflow</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Your Vision
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  <button 
                    onClick={() => setAspectRatio('1:1')}
                    className={`p-1.5 rounded-md transition-all ${aspectRatio === '1:1' ? 'bg-white dark:bg-slate-600 shadow-sm text-primary dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                    title="Square (1:1)"
                  >
                    <LayoutGrid size={14} />
                  </button>
                  <button 
                    onClick={() => setAspectRatio('16:9')}
                    className={`p-1.5 rounded-md transition-all ${aspectRatio === '16:9' ? 'bg-white dark:bg-slate-600 shadow-sm text-primary dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                    title="Landscape (16:9)"
                  >
                    <Monitor size={14} />
                  </button>
                  <button 
                    onClick={() => setAspectRatio('9:16')}
                    className={`p-1.5 rounded-md transition-all ${aspectRatio === '9:16' ? 'bg-white dark:bg-slate-600 shadow-sm text-primary dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                    title="Portrait (9:16)"
                  >
                    <Smartphone size={14} />
                  </button>
                </div>
              </div>
            </div>
            <textarea 
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Describe what you want to create (e.g., 'A futuristic city in the clouds')"
              className="w-full h-32 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              disabled={isEnhanced}
            />
            {!isEnhanced && (
              <button 
                onClick={handleEnhance}
                disabled={isLoading || !userPrompt.trim()}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Enhance Prompt
              </button>
            )}
          </div>

          {isEnhanced && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Enhanced Masterpiece
                </label>
                <button 
                  onClick={() => copyToClipboard(enhancedText, 'enhanced')}
                  className="text-xs font-bold text-primary dark:text-indigo-400 flex items-center gap-1 hover:opacity-70 transition-opacity"
                >
                  {copySuccess === 'enhanced' ? <Check size={14} /> : <Copy size={14} />}
                  {copySuccess === 'enhanced' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <textarea 
                value={enhancedText}
                onChange={(e) => setEnhancedText(e.target.value)}
                className="w-full h-40 p-4 rounded-xl border border-primary/30 dark:border-primary/50 bg-primary/5 dark:bg-primary/10 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              />
              <div className="flex gap-3">
                <button 
                  onClick={resetWorkflowA}
                  className="btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <RefreshCw size={18} />
                  Start Over
                </button>
                <button 
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="btn-primary flex-[2] flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <ImageIcon size={18} />}
                  Generate Image
                </button>
              </div>
            </motion.div>
          )}
        </div>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium flex items-start gap-3"
          >
            <XCircle size={20} className="shrink-0 mt-0.5" />
            <p>{error}</p>
          </motion.div>
        )}
      </div>

      <div className="relative">
        {isLoading ? (
          <div className="glass-card aspect-square flex flex-col items-center justify-center space-y-4 border-dashed border-2 border-primary/20">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
              <Sparkles className="absolute inset-0 m-auto text-primary animate-pulse" size={32} />
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-slate-800 dark:text-slate-200">Generating Magic...</p>
              <p className="text-sm text-slate-500">Our AI is painting your vision</p>
            </div>
          </div>
        ) : generatedImage ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card overflow-hidden group shadow-2xl"
          >
            <img 
              src={generatedImage} 
              alt="Generated" 
              className="w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6 bg-white dark:bg-slate-900 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Result</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Ready for download</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => downloadImage(generatedImage, 'pear-media-creation.png')}
                  className="btn-secondary p-3"
                  title="Download"
                >
                  <Download size={20} />
                </button>
                <button 
                  onClick={() => shareCreation({ output: generatedImage, input: userPrompt, type: 'creative' })}
                  className="btn-primary p-3"
                  title="Share"
                >
                  <Share2 size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="glass-card aspect-square flex flex-col items-center justify-center space-y-4 bg-slate-50/50 dark:bg-slate-900/50 border-dashed border-2 border-slate-200 dark:border-slate-800">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-700">
              <ImageIcon size={40} />
            </div>
            <div className="text-center">
              <p className="text-slate-500 font-medium">Your masterpiece will appear here</p>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Awaiting prompt...</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default WorkflowText;
