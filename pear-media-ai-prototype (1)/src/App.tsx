import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Loader2, 
  LogIn, 
  User as UserIcon, 
  XCircle, 
  LogOut, 
  LayoutGrid, 
  List, 
  Share2, 
  Twitter, 
  Facebook, 
  MessageCircle, 
  Check, 
  Link as LinkIcon,
  Image as ImageIcon
} from 'lucide-react';
import { auth, db } from './firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  Timestamp 
} from 'firebase/firestore';

// Components
import Navbar from './components/Navbar';
import WorkflowText from './components/WorkflowText';
import WorkflowImage from './components/WorkflowImage';
import ImageCard from './components/ImageCard';

// Utils
import { Tab, AspectRatio, HistoryItem } from './utils/constants';
import { enhancePrompt, generateImage, analyzeImage } from './utils/apiHelpers';

// Styles
import './index.css';

// Extend window for AI Studio API Key
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

function App() {
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // App State
  const [activeTab, setActiveTab] = useState<Tab>('creative');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  // Workflow A (Creative) State
  const [userPrompt, setUserPrompt] = useState('');
  const [enhancedText, setEnhancedText] = useState('');
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');

  // Workflow B (Style) State
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState('');
  const [variationImage, setVariationImage] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sharing State
  const [sharingItem, setSharingItem] = useState<any>(null);

  // Theme Sync
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // History Listener
  useEffect(() => {
    if (!user) {
      setHistory([]);
      return;
    }

    const q = query(
      collection(db, 'history'),
      where('uid', '==', user.uid),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: HistoryItem[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as HistoryItem);
      });
      setHistory(items);
    });

    return () => unsubscribe();
  }, [user]);

  // Handlers
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login Error:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setShowProfile(false);
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  const handleEnhance = async () => {
    if (!userPrompt.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const enhanced = await enhancePrompt(userPrompt);
      setEnhancedText(enhanced);
      setIsEnhanced(true);
    } catch (err) {
      setError("Failed to enhance prompt. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const imageUrl = await generateImage(enhancedText, aspectRatio);
      setGeneratedImage(imageUrl);
      
      if (user) {
        await addDoc(collection(db, 'history'), {
          uid: user.uid,
          type: 'creative',
          input: userPrompt,
          enhanced: enhancedText,
          output: imageUrl,
          timestamp: Date.now()
        });
      }
    } catch (err) {
      setError("Generation failed. Check your API key or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setAnalysisResult('');
        setVariationImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeAndVary = async () => {
    if (!uploadedImage) return;
    setIsLoading(true);
    setError(null);
    setLoadingMessage('Analyzing Visual DNA...');
    
    try {
      const analysis = await analyzeImage(uploadedImage);
      setAnalysisResult(analysis);
      
      setLoadingMessage('Creating Variation...');
      const variationUrl = await generateImage(analysis, '1:1');
      setVariationImage(variationUrl);

      if (user) {
        await addDoc(collection(db, 'history'), {
          uid: user.uid,
          type: 'style',
          input: 'Image Variation',
          enhanced: analysis,
          output: variationUrl,
          timestamp: Date.now()
        });
      }
    } catch (err) {
      setError("Style analysis or variation failed.");
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const deleteHistoryItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'history', id));
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  const reuseHistoryItem = (item: HistoryItem) => {
    if (item.type === 'creative') {
      setActiveTab('creative');
      setUserPrompt(item.input);
      setEnhancedText(item.enhanced || '');
      setIsEnhanced(true);
      setGeneratedImage(item.output);
    } else {
      setActiveTab('style');
      setUploadedImage(null); // Can't easily recover original upload from history in this prototype
      setAnalysisResult(item.enhanced || '');
      setVariationImage(item.output);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(type);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const shareCreation = (item: any) => {
    setSharingItem(item);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const resetWorkflowA = () => {
    setUserPrompt('');
    setEnhancedText('');
    setIsEnhanced(false);
    setGeneratedImage(null);
  };

  const resetWorkflowB = () => {
    setUploadedImage(null);
    setAnalysisResult('');
    setVariationImage(null);
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        setShowProfile={setShowProfile} 
      />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 pb-12 space-y-12">
        {!user && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 text-center space-y-4 bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/50"
          >
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
              <UserIcon size={32} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome to Pear Media</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">Login with Google to save your creations to the cloud and access them from anywhere.</p>
            </div>
            <button onClick={handleLogin} className="btn-primary inline-flex items-center gap-2">
              <LogIn size={20} />
              Get Started with Google
            </button>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'creative' && (
            <WorkflowText 
              userPrompt={userPrompt}
              setUserPrompt={setUserPrompt}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              isEnhanced={isEnhanced}
              isLoading={isLoading}
              handleEnhance={handleEnhance}
              enhancedText={enhancedText}
              setEnhancedText={setEnhancedText}
              copyToClipboard={copyToClipboard}
              copySuccess={copySuccess}
              resetWorkflowA={resetWorkflowA}
              handleGenerate={handleGenerate}
              error={error}
              generatedImage={generatedImage}
              downloadImage={downloadImage}
              shareCreation={shareCreation}
            />
          )}

          {activeTab === 'style' && (
            <WorkflowImage 
              fileInputRef={fileInputRef}
              handleImageUpload={handleImageUpload}
              uploadedImage={uploadedImage}
              resetWorkflowB={resetWorkflowB}
              handleAnalyzeAndVary={handleAnalyzeAndVary}
              isLoading={isLoading}
              analysisResult={analysisResult}
              variationImage={variationImage}
              downloadImage={downloadImage}
              shareCreation={shareCreation}
              loadingMessage={loadingMessage}
              user={user}
            />
          )}

          {activeTab === 'history' && user && (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Your Gallery</h2>
                  <p className="text-slate-500 dark:text-slate-400">Manage and share your AI generated masterpieces</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                  >
                    <LayoutGrid size={20} />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>

              {history.length > 0 ? (
                <div className={viewMode === 'grid' ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                  {history.map((item) => (
                    <ImageCard 
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      reuseHistoryItem={reuseHistoryItem}
                      downloadImage={downloadImage}
                      shareCreation={shareCreation}
                      deleteHistoryItem={deleteHistoryItem}
                      copySuccess={copySuccess}
                      formatDate={formatDate}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-20 text-center space-y-4 border-dashed border-2 border-slate-200 dark:border-slate-800">
                  <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-300 dark:text-slate-700">
                    <ImageIcon size={40} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-800 dark:text-slate-200 font-bold">No creations yet</p>
                    <p className="text-slate-500 text-sm">Start creating to see your history here.</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && user && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfile(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-md p-8 relative z-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">User Profile</h2>
                <button onClick={() => setShowProfile(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <XCircle size={24} />
                </button>
              </div>

              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <img src={user.photoURL || ''} alt="Profile" className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-700 shadow-xl" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white dark:border-slate-700 rounded-full shadow-sm" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{user.displayName}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">{user.email}</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <span className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Creations</span>
                  <span className="text-lg font-bold text-primary dark:text-indigo-400">{history.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <span className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Member Since</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{new Date(user.metadata.creationTime || '').toLocaleDateString()}</span>
                </div>
              </div>

              <button 
                onClick={handleLogout}
                className="w-full btn-secondary text-red-500 border-red-100 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center justify-center gap-2"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {sharingItem && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSharingItem(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-md p-8 relative z-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Share2 size={20} className="text-primary" />
                  Share Creation
                </h2>
                <button onClick={() => setSharingItem(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <XCircle size={24} />
                </button>
              </div>

              <div className="aspect-square rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-inner bg-slate-50 dark:bg-slate-800">
                <img 
                  src={sharingItem.output} 
                  alt="Share Preview" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <a 
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out this AI creation: "${sharingItem.type === 'creative' ? sharingItem.input : 'Image Variation'}" via Pear Media`)}&url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-900/20 text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-all group"
                  >
                    <Twitter size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Twitter</span>
                  </a>
                  <a 
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all group"
                  >
                    <Facebook size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Facebook</span>
                  </a>
                  <a 
                    href={`https://wa.me/?text=${encodeURIComponent(`Check out this AI creation: "${sharingItem.type === 'creative' ? sharingItem.input : 'Image Variation'}" via Pear Media ` + window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-green-900/20 text-slate-600 dark:text-slate-400 hover:text-green-500 dark:hover:text-green-400 transition-all group"
                  >
                    <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</span>
                  </a>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Copy Link</p>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs text-slate-500 dark:text-slate-400 truncate border border-slate-100 dark:border-slate-700 flex items-center">
                      {window.location.href}
                    </div>
                    <button 
                      onClick={() => copyToClipboard(window.location.href, 'share-link')}
                      className="p-2 bg-primary dark:bg-indigo-600 text-white rounded-xl hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors"
                    >
                      {copySuccess === 'share-link' ? <Check size={18} /> : <LinkIcon size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 dark:text-slate-500 text-sm border-t border-slate-100 dark:border-slate-800 mt-auto">
        <p>© 2026 Pear Media AI Prototype. Built with Gemini 3 Flash.</p>
      </footer>
    </div>
  );
}

export default App;
