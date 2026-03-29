import React from 'react';
import { Clock, ExternalLink, Download, Share2, Trash2, Check } from 'lucide-react';
import { HistoryItem } from '../utils/constants';

interface ImageCardProps {
  item: HistoryItem;
  viewMode: 'grid' | 'list';
  reuseHistoryItem: (item: HistoryItem) => void;
  downloadImage: (url: string, filename: string) => void;
  shareCreation: (item: HistoryItem) => void;
  deleteHistoryItem: (id: string) => void;
  copySuccess: string | null;
  formatDate: (timestamp: number) => string;
}

const ImageCard: React.FC<ImageCardProps> = ({
  item,
  viewMode,
  reuseHistoryItem,
  downloadImage,
  shareCreation,
  deleteHistoryItem,
  copySuccess,
  formatDate
}) => {
  return (
    <div className={`glass-card overflow-hidden group hover:shadow-xl transition-all duration-300 flex ${viewMode === 'grid' ? 'flex-col' : 'flex-row items-center p-3 gap-4'}`}>
      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${viewMode === 'grid' ? 'aspect-square' : 'w-24 h-24 rounded-xl flex-shrink-0'}`}>
        <img 
          src={item.output} 
          alt={item.input} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {viewMode === 'grid' && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <div className="flex gap-2 w-full">
              <button 
                onClick={() => reuseHistoryItem(item)}
                className="flex-1 bg-white/20 backdrop-blur-md text-white py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink size={14} />
                Reuse
              </button>
              <button 
                onClick={() => downloadImage(item.output, `pear-media-${item.id}.png`)}
                className="bg-white/20 backdrop-blur-md text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                title="Download"
              >
                <Download size={14} />
              </button>
              <button 
                onClick={() => shareCreation(item)}
                className="bg-white/20 backdrop-blur-md text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
              >
                {copySuccess === `share-${item.id}` ? <Check size={14} /> : <Share2 size={14} />}
              </button>
              <button 
                onClick={() => deleteHistoryItem(item.id)}
                className="bg-red-500/80 backdrop-blur-md text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest text-white shadow-sm ${item.type === 'creative' ? 'bg-primary' : 'bg-secondary'}`}>
            {item.type === 'creative' ? 'Text' : 'Style'}
          </span>
        </div>
      </div>
      <div className={`flex-1 flex flex-col ${viewMode === 'grid' ? 'p-4 space-y-2' : 'space-y-1'}`}>
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
            <Clock size={10} />
            {formatDate(item.timestamp)}
          </p>
          {viewMode === 'list' && (
            <div className="flex gap-2">
              <button onClick={() => reuseHistoryItem(item)} className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-indigo-400 transition-colors">
                <ExternalLink size={16} />
              </button>
              <button onClick={() => downloadImage(item.output, `pear-media-${item.id}.png`)} className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-indigo-400 transition-colors" title="Download">
                <Download size={16} />
              </button>
              <button onClick={() => shareCreation(item)} className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-indigo-400 transition-colors">
                {copySuccess === `share-${item.id}` ? <Check size={16} /> : <Share2 size={16} />}
              </button>
              <button onClick={() => deleteHistoryItem(item.id)} className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 font-medium line-clamp-2 italic">
          "{item.type === 'creative' ? item.input : (item.enhanced || 'Image Variation')}"
        </p>
        {item.type === 'creative' && item.enhanced && viewMode === 'list' && (
          <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
            {item.enhanced}
          </p>
        )}
      </div>
    </div>
  );
};

export default ImageCard;
