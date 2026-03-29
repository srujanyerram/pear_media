import React from 'react';
import { motion } from 'motion/react';
import { ImageIcon, Upload, RefreshCw, Loader2, Sparkles, AlertCircle, Settings, Download, Share2, ArrowRight } from 'lucide-react';
interface WorkflowImageProps {
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploadedImage: string | null;
  resetWorkflowB: () => void;
  handleAnalyzeAndVary: () => void;
  isLoading: boolean;
  analysisResult: string;
  variationImage: string | null;
  downloadImage: (url: string, filename: string) => void;
  shareCreation: (item: any) => void;
  loadingMessage: string;
  user: any;
}

const WorkflowImage: React.FC<WorkflowImageProps> = ({
  fileInputRef,
  handleImageUpload,
  uploadedImage,
  resetWorkflowB,
  handleAnalyzeAndVary,
  isLoading,
  analysisResult,
  variationImage,
  downloadImage,
  shareCreation,
  loadingMessage,
  user
}) => {
  return (
    <motion.div 
      key="style"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid lg:grid-cols-2 gap-8"
    >
      <div className="space-y-6">
        <div className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-3 text-secondary">
            <ImageIcon size={24} />
            <h2 className="text-2xl font-bold">Image Workflow</h2>
          </div>

          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 ${uploadedImage ? 'border-secondary/50 bg-secondary/5 dark:bg-secondary/10' : 'border-slate-200 dark:border-slate-700 hover:border-secondary/30 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              className="hidden" 
            />
            {uploadedImage ? (
              <img src={uploadedImage} alt="Uploaded" className="max-h-64 rounded-xl shadow-lg" />
            ) : (
              <>
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                  <Upload size={24} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-700 dark:text-slate-200">Click to upload image</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">PNG, JPG up to 5MB</p>
                </div>
              </>
            )}
          </div>

          {uploadedImage && (
            <div className="flex gap-3">
              <button 
                onClick={resetWorkflowB}
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <RefreshCw size={18} />
                Clear
              </button>
              <button 
                onClick={handleAnalyzeAndVary}
                disabled={isLoading}
                className="btn-primary flex-[2] bg-secondary hover:bg-purple-700 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Analyze & Create Variation
              </button>
            </div>
          )}
        </div>

        {analysisResult && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 space-y-3"
          >
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Visual Analysis</h3>
            <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">"{analysisResult}"</p>
          </motion.div>
        )}
      </div>

      <div className="space-y-6">
        <div className="glass-card p-8 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
          {variationImage ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full space-y-6"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm">
                  <img src={uploadedImage!} alt="Original" className="w-full h-full object-cover" />
                </div>
                <ArrowRight className="text-slate-300" />
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-white shadow-sm">
                  <Sparkles size={20} />
                </div>
              </div>
              <img 
                src={variationImage} 
                alt="Generated" 
                className="w-full aspect-square object-cover rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="flex gap-3">
                <button 
                  onClick={() => downloadImage(variationImage!, 'pear-media-creation.png')}
                  className="btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <Download size={18} />
                  Download
                </button>
                <button 
                  onClick={() => shareCreation({
                    id: 'temp',
                    uid: user?.uid || '',
                    type: 'style',
                    input: analysisResult,
                    output: variationImage!,
                    timestamp: Date.now()
                  })}
                  className="btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center space-y-4 text-slate-400 dark:text-slate-500">
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto">
                <ImageIcon size={32} />
              </div>
              <p className="font-medium">Your creation will appear here</p>
            </div>
          )}
          
          {isLoading && (
            <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="animate-spin text-primary" size={48} />
                <p className="text-sm font-bold text-primary uppercase tracking-widest">{loadingMessage || 'Processing Magic...'}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default WorkflowImage;
