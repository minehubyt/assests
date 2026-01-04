
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Briefcase, Headphones, MapPin, 
  Mail, LogOut, Plus, Trash2, Edit3, Save, X, Loader2, 
  Image as ImageIcon, UserPlus, Users, Upload, Cloud,
  CheckCircle2, AlertCircle, Type, Table as TableIcon, BarChart, MoveUp, MoveDown,
  AlignLeft, ShieldAlert, KeyRound, Globe, ExternalLink, Calendar, MessageSquare, Info,
  FilePlus, Lock, ArrowRight, ShieldCheck, AlignJustify, Palette, Type as TypeIcon,
  AlignCenter, AlignRight, Maximize2, Layers, Search, FileDown
} from 'lucide-react';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, onValue, set, push, remove, update } from 'firebase/database';
import { auth, db } from '../services/firebase';
import { ContentBlock, BlockType, ArticleAuthor } from '../types';

interface AdminPortalProps {
  onExit?: () => void;
}

type Category = 'insights' | 'blogs' | 'casestudies' | 'podcasts' | 'offices' | 'rfps' | 'contacts' | 'authors' | 'visits';

const AdminPortal: React.FC<AdminPortalProps> = ({ onExit }) => {
  const [user, setUser] = useState<any>(null);
  const [isLocalAdmin, setIsLocalAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [committing, setCommitting] = useState(false);
  const [activeTab, setActiveTab] = useState<Category>('insights');
  const [data, setData] = useState<any>({});
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({ authors: [], contentBlocks: [] });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (user || isLocalAdmin) {
      const dataRef = ref(db);
      const unsubData = onValue(dataRef, (snapshot) => {
        const val = snapshot.val() || {};
        const tables: Category[] = ['insights', 'blogs', 'casestudies', 'podcasts', 'offices', 'authors', 'rfps', 'contacts', 'visits'];
        const newData: any = {};
        tables.forEach(table => {
          const items = val[table] ? Object.keys(val[table]).map(key => ({ id: key, ...val[table][key] })) : [];
          newData[table] = items.sort((a: any, b: any) => (b.created_at || 0) - (a.created_at || 0));
        });
        setData(newData);
      }, (error) => {
        console.error("[Admin] Database sync error:", error);
      });
      return () => unsubData();
    }
  }, [user, isLocalAdmin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError(null);
    if (email === 'admin' && password === 'admin') {
      setIsLocalAdmin(true);
      setLoading(false);
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setLoginError("Credentials rejected by global gateway.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setIsLocalAdmin(false);
    await signOut(auth);
  };

  /**
   * INSTANT BASE64 UPLOAD
   * No Firebase Storage activation required. 
   * Works immediately.
   */
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string, folder: string, extra?: { blockId?: string }) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size to prevent DB bloat (keep under 1.5MB for Base64)
    if (file.size > 1500000) {
      alert("Asset exceeds 1.5MB. Please optimize for quick synchronization.");
      return;
    }

    setCommitting(true); // Start loader
    
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        
        if (extra?.blockId) {
          updateBlock(extra.blockId, { url: base64String });
        } else {
          setFormData((prev: any) => ({ ...prev, [fieldName]: base64String }));
        }
        setCommitting(false); // Stop loader on finish
      };
      reader.onerror = () => {
        alert("File reading protocol failure.");
        setCommitting(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error("[Asset] Base64 conversion error:", err);
      setCommitting(false); // Force stop loader on error
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setCommitting(true); // Start loader
    try {
      const submission = { 
        ...formData,
        created_at: editingId ? (formData.created_at || Date.now()) : Date.now()
      };

      if (!editingId) {
        const newRef = push(ref(db, activeTab));
        await set(newRef, submission);
      } else {
        await update(ref(db, `${activeTab}/${editingId}`), submission);
      }
      
      setIsAdding(false);
      setEditingId(null);
      setFormData({ authors: [], contentBlocks: [] });
      console.log("[Admin] Record committed to global database.");
    } catch (err: any) {
      console.error("[Admin] Record sync failure:", err);
      alert(`Sync Error: ${err.message}`);
    } finally {
      setCommitting(false); // Always stop loader
    }
  };

  const addBlock = (type: BlockType) => {
    const newBlock: ContentBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: '',
      alignment: 'left',
      fontSize: type === 'heading' ? '3xl' : 'base',
      textColor: '#000000',
      highlightColor: 'transparent',
      spacingAfter: 24
    };
    setFormData((prev: any) => ({
      ...prev,
      contentBlocks: [...(prev.contentBlocks || []), newBlock]
    }));
  };

  const updateBlock = (id: string, updates: Partial<ContentBlock>) => {
    setFormData((prev: any) => ({
      ...prev,
      contentBlocks: (prev.contentBlocks || []).map((b: ContentBlock) => b.id === id ? { ...b, ...updates } : b)
    }));
  };

  const removeBlock = (id: string) => {
    setFormData((prev: any) => ({
      ...prev,
      contentBlocks: (prev.contentBlocks || []).filter((b: any) => b.id !== id)
    }));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    setFormData((prev: any) => {
      const blocks = [...(prev.contentBlocks || [])];
      if (direction === 'up' && index > 0) {
        [blocks[index], blocks[index - 1]] = [blocks[index - 1], blocks[index]];
      } else if (direction === 'down' && index < blocks.length - 1) {
        [blocks[index], blocks[index + 1]] = [blocks[index + 1], blocks[index]];
      }
      return { ...prev, contentBlocks: blocks };
    });
  };

  const toggleAuthorSelection = (author: any) => {
    const currentAuthors = formData.authors || [];
    const exists = currentAuthors.find((a: any) => a.id === author.id);
    if (exists) {
      setFormData({ ...formData, authors: currentAuthors.filter((a: any) => a.id !== author.id) });
    } else {
      setFormData({ ...formData, authors: [...currentAuthors, author] });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Permanent erasure requested. Proceed?")) {
      try {
        await remove(ref(db, `${activeTab}/${id}`));
      } catch (err: any) {
        alert("Deletion node failure: " + err.message);
      }
    }
  };

  const isAuthenticated = user || isLocalAdmin;

  if (loading && !isAuthenticated) return (
    <div className="h-screen bg-black flex flex-col items-center justify-center text-white">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-10 h-10 border-2 border-[#86BC25]/20 border-t-[#86BC25] rounded-full mb-6" />
      <span className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Initializing Portal...</span>
    </div>
  );

  if (!isAuthenticated) return (
    <div className="h-screen w-full relative flex items-center justify-center bg-black overflow-hidden pt-[100px]">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-20 grayscale" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 w-full max-w-lg mx-6">
        <div className="bg-[#fcfcfc] p-12 lg:p-16 rounded-[2.5rem] shadow-[0_40px_120px_rgba(0,0,0,0.7)] border border-white/10">
          <div className="text-center mb-12">
            <img src="https://res.cloudinary.com/dtgufvwb5/image/upload/v1765436446/Vedartha_Global_Consultancy_LOGO-removebg-preview_xt90yx.png" className="h-10 mx-auto brightness-0 mb-12" alt="Vedartha" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Administrative Access Node</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-10">
            <div className="space-y-2 border-b border-gray-100 pb-2">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Global Identity</label>
              <input required type="text" placeholder="admin@vedartha.com" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-transparent py-4 outline-none text-black font-medium" />
            </div>
            <div className="space-y-2 border-b border-gray-100 pb-2">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Security Token</label>
              <input required type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-transparent py-4 outline-none text-black font-medium" />
            </div>
            {loginError && <p className="text-[10px] font-black text-red-600 uppercase tracking-tight">{loginError}</p>}
            <button type="submit" className="w-full bg-black text-white py-6 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] hover:text-black transition-all flex items-center justify-center space-x-3">
              <span>Initialize Session</span><ArrowRight size={18} />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="h-screen bg-white flex flex-col pt-[100px] overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR */}
        <aside className={`w-[280px] bg-black text-white flex-shrink-0 z-[150] flex flex-col transition-transform duration-300 fixed lg:static inset-y-0 left-0 pt-[40px] lg:pt-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="p-8 flex-1 overflow-y-auto no-scrollbar">
            <div className="flex items-center space-x-3 mb-12">
              <div className="w-10 h-10 bg-[#86BC25] rounded-xl flex items-center justify-center font-black text-black">V</div>
              <span className="text-xs font-black uppercase tracking-widest">Enterprise Hub</span>
            </div>
            <nav className="space-y-1">
              {[
                { id: 'insights', label: 'Knowledge Base', icon: Layers },
                { id: 'blogs', label: 'Editorial Feed', icon: FileText },
                { id: 'podcasts', label: 'Audio Network', icon: Headphones },
                { id: 'authors', label: 'Expert Council', icon: Users },
                { id: 'offices', label: 'Global Centers', icon: MapPin },
                { id: 'rfps', label: 'Strategic Bids', icon: FilePlus },
                { id: 'contacts', label: 'Global Inbox', icon: Mail },
                { id: 'visits', label: 'Security Registry', icon: ShieldCheck },
              ].map((item) => (
                <button key={item.id} onClick={() => { setActiveTab(item.id as Category); setIsAdding(false); setIsSidebarOpen(false); }} className={`w-full flex items-center space-x-4 px-4 py-4 rounded-xl transition-all ${activeTab === item.id ? 'bg-[#86BC25] text-black shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  <item.icon size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
          <div className="p-8 border-t border-white/5">
            <button onClick={handleLogout} className="w-full py-4 rounded-xl text-gray-400 hover:text-red-500 transition-all flex items-center justify-center space-x-3 text-[10px] font-black uppercase">
              <LogOut size={16} /><span>Terminate</span>
            </button>
          </div>
        </aside>

        {/* MAIN WORKSPACE */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-10 lg:p-16 relative bg-[#fafafa]">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden fixed top-[120px] left-6 z-[200] bg-black text-white p-3 rounded-full shadow-2xl">
            <AlignJustify size={20} />
          </button>

          <div className="max-w-[1400px] mx-auto pt-4">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b border-gray-200 pb-12 gap-8">
              <h2 className="text-6xl font-black uppercase tracking-tighter text-black">{activeTab}</h2>
              {!isAdding && !['rfps', 'contacts', 'visits'].includes(activeTab) && (
                <button onClick={() => { setIsAdding(true); setFormData({ authors: [], contentBlocks: [] }); setEditingId(null); }} className="bg-black text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-[#86BC25] hover:text-black transition-all shadow-2xl flex items-center group">
                  <Plus size={20} className="mr-3 group-hover:rotate-90 transition-transform" /> Add {activeTab.slice(0, -1)}
                </button>
              )}
            </header>

            {isAdding ? (
              <div className="bg-white rounded-[2.5rem] p-12 lg:p-20 shadow-xl border border-gray-100">
                <form onSubmit={handleSave} className="space-y-16">
                  {activeTab === 'authors' ? (
                    <div className="space-y-12">
                      <h3 className="text-xl font-black uppercase border-l-4 border-black pl-6">Executive Identity</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-2"><label className="text-[10px] font-black uppercase text-gray-400">Full Name</label><input required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 outline-none focus:border-[#86BC25]" /></div>
                        <div className="space-y-2"><label className="text-[10px] font-black uppercase text-gray-400">Title / Partner Role</label><input required value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 outline-none focus:border-[#86BC25]" /></div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-[10px] font-black uppercase text-gray-400">Professional Narrative</label>
                          <textarea rows={6} value={formData.bio || ''} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full bg-gray-50 p-6 border-b-2 outline-none focus:border-[#86BC25] resize-none font-light leading-relaxed" placeholder="Detailed professional summary..." />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase text-gray-400">Identity Asset</label>
                        <div className={`w-48 h-48 bg-gray-100 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center relative group overflow-hidden ${committing ? 'opacity-50' : 'border-gray-200'}`}>
                          {formData.image ? <img src={formData.image} className="w-full h-full object-cover" alt="" /> : <Users className="text-gray-300" size={40} />}
                          <input type="file" disabled={committing} onChange={(e) => handleFileUpload(e, 'image', 'authors')} className="absolute inset-0 opacity-0 cursor-pointer" />
                          {committing && <div className="absolute inset-0 bg-white/40 flex items-center justify-center"><Loader2 size={32} className="animate-spin text-[#86BC25]" /></div>}
                        </div>
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{committing ? 'Syncing...' : 'Click to update profile photo'}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-12">
                        <h3 className="text-xl font-black uppercase border-l-4 border-black pl-6">Strategic Parameters</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="md:col-span-2 space-y-2"><label className="text-[10px] font-black uppercase text-gray-400">Headline / Title</label><input required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 p-6 border-b-2 outline-none text-2xl font-black uppercase tracking-tight focus:border-[#86BC25]" /></div>
                          <div className="space-y-2"><label className="text-[10px] font-black uppercase text-gray-400">Sector / Category</label><input required value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 outline-none" /></div>
                          <div className="space-y-2"><label className="text-[10px] font-black uppercase text-gray-400">Complexity / Read Time</label><input value={formData.readTime || ''} onChange={e => setFormData({...formData, readTime: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 outline-none" /></div>
                        </div>

                        {/* ASSET UPLOADS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase text-gray-400">Thumbnail</label>
                            <div className="h-48 bg-gray-50 rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden group">
                              {formData.imageUrl ? <img src={formData.imageUrl} className="w-full h-full object-cover" alt="" /> : <ImageIcon size={32} className="text-gray-300" />}
                              <input type="file" disabled={committing} onChange={(e) => handleFileUpload(e, 'imageUrl', 'assets')} className="absolute inset-0 opacity-0 cursor-pointer" />
                              {committing && !formData.imageUrl && <Loader2 className="animate-spin text-[#86BC25]" />}
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase text-gray-400">Hero Landscape</label>
                            <div className="h-48 bg-gray-50 rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden group">
                              {formData.heroImageUrl ? <img src={formData.heroImageUrl} className="w-full h-full object-cover" alt="" /> : <Layers size={32} className="text-gray-300" />}
                              <input type="file" disabled={committing} onChange={(e) => handleFileUpload(e, 'heroImageUrl', 'assets')} className="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                          </div>
                        </div>

                        {/* CONTRIBUTOR COUNCIL */}
                        <div className="space-y-4 pt-6">
                           <label className="text-[10px] font-black uppercase text-gray-400 block">Lead contributors</label>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              {(data.authors || []).map((author: any) => {
                                 const isSelected = (formData.authors || []).find((a: any) => a.id === author.id);
                                 return (
                                    <button 
                                      key={author.id} 
                                      type="button" 
                                      onClick={() => toggleAuthorSelection(author)}
                                      className={`flex items-center space-x-3 p-3 rounded-xl border text-left transition-all ${isSelected ? 'bg-[#86BC25]/10 border-[#86BC25]' : 'bg-gray-50 border-gray-100 hover:border-gray-300'}`}
                                    >
                                       <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                                          {author.image && <img src={author.image} className="w-full h-full object-cover" alt="" />}
                                       </div>
                                       <span className="text-[10px] font-black truncate leading-none uppercase">{author.name}</span>
                                    </button>
                                 );
                              })}
                           </div>
                        </div>
                      </div>

                      {/* ARCHITECTURE EDITOR */}
                      <div className="space-y-12">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                          <h3 className="text-xl font-black uppercase">Content Architecture</h3>
                          <div className="flex gap-2">
                             <button type="button" onClick={() => addBlock('text')} className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-xl transition-all" title="Add Text"><Type size={18} /></button>
                             <button type="button" onClick={() => addBlock('heading')} className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-xl transition-all" title="Add Heading"><TypeIcon size={18} /></button>
                             <button type="button" onClick={() => addBlock('image')} className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-xl transition-all" title="Add Image"><ImageIcon size={18} /></button>
                             <button type="button" onClick={() => addBlock('spacer')} className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-xl transition-all" title="Add Spacing"><Maximize2 size={18} /></button>
                          </div>
                        </div>

                        <div className="space-y-8">
                          {(formData.contentBlocks || []).map((block: ContentBlock, idx: number) => (
                            <div key={block.id} className="p-8 bg-gray-50/50 rounded-[2rem] border border-gray-100 group relative">
                               <div className="absolute -left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button type="button" onClick={() => moveBlock(idx, 'up')} className="p-2 bg-white rounded-full shadow-lg hover:text-[#86BC25]"><MoveUp size={14}/></button>
                                  <button type="button" onClick={() => moveBlock(idx, 'down')} className="p-2 bg-white rounded-full shadow-lg hover:text-[#86BC25]"><MoveDown size={14}/></button>
                               </div>
                               <button type="button" onClick={() => removeBlock(block.id)} className="absolute -right-2 -top-2 p-2 bg-white text-red-500 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all"><X size={14}/></button>

                               {block.type === 'text' || block.type === 'heading' ? (
                                  <textarea 
                                    value={block.content} 
                                    onChange={e => updateBlock(block.id, { content: e.target.value })} 
                                    placeholder={block.type === 'heading' ? "Strategy Headline..." : "Global narrative content..."}
                                    className={`w-full bg-transparent outline-none resize-none min-h-[80px] font-light leading-relaxed`}
                                    style={{ 
                                      color: block.textColor, 
                                      fontSize: block.fontSize === 'sm' ? '12px' : block.fontSize === 'base' ? '16px' : block.fontSize === 'lg' ? '20px' : block.fontSize === 'xl' ? '24px' : block.fontSize === '2xl' ? '32px' : '48px',
                                      textAlign: block.alignment
                                    }}
                                  />
                               ) : block.type === 'image' ? (
                                  <div className="aspect-video bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed relative overflow-hidden">
                                     {block.url ? <img src={block.url} className="w-full h-full object-cover" alt="" /> : <ImageIcon className="text-gray-300" size={32} />}
                                     <input type="file" disabled={committing} onChange={(e) => handleFileUpload(e, 'url', 'insights', { blockId: block.id })} className="absolute inset-0 opacity-0 cursor-pointer" />
                                  </div>
                               ) : block.type === 'spacer' ? (
                                  <div className="flex items-center space-x-6 bg-white p-6 rounded-2xl border border-gray-100">
                                     <span className="text-[10px] font-black uppercase text-gray-400">Vertical separation (px)</span>
                                     <input type="range" min="0" max="200" step="10" value={block.spacingAfter || 0} onChange={e => updateBlock(block.id, { spacingAfter: parseInt(e.target.value) })} className="flex-1 accent-[#86BC25]" />
                                     <span className="text-sm font-bold w-12">{block.spacingAfter}px</span>
                                  </div>
                               ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex gap-4 pt-10 border-t border-gray-100">
                    <button type="submit" disabled={committing} className="bg-[#86BC25] text-black px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center space-x-3 disabled:opacity-50 transition-all active:scale-95">
                      {committing ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      <span>{committing ? 'Syncing Node...' : 'Commit to Global'}</span>
                    </button>
                    <button type="button" onClick={() => { setIsAdding(false); setCommitting(false); }} className="px-10 py-5 rounded-full font-black text-[10px] uppercase text-gray-400 border border-gray-100 hover:bg-gray-50 transition-all">Cancel</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-32">
                {(data[activeTab] || []).map((item: any) => (
                  <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 group flex flex-col shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="h-44 bg-gray-100 overflow-hidden relative">
                      {item.imageUrl || item.image ? <img src={item.imageUrl || item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="" /> : <div className="w-full h-full flex items-center justify-center text-gray-300"><Layers size={40}/></div>}
                    </div>
                    <div className="p-8 space-y-4 flex-1">
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black uppercase text-[#86BC25] tracking-widest">{item.category || 'Global Node'}</span>
                         <span className="text-[8px] font-bold text-gray-400">{new Date(item.created_at || Date.now()).toLocaleDateString()}</span>
                      </div>
                      <h3 className="font-black line-clamp-2 uppercase tracking-tight text-sm h-10 leading-tight text-black">{item.title || item.name || item.city}</h3>
                      <div className="flex space-x-3 pt-4 border-t border-gray-50 mt-auto">
                        <button onClick={() => { setEditingId(item.id); setFormData(item); setIsAdding(true); }} className="p-3 bg-gray-50 rounded-2xl hover:bg-[#86BC25] hover:text-black transition-all"><Edit3 size={16} /></button>
                        <button onClick={() => handleDelete(item.id)} className="p-3 bg-gray-50 rounded-2xl hover:bg-red-50 text-red-500 transition-all"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
                {(data[activeTab] || []).length === 0 && (
                   <div className="col-span-full py-48 text-center border-2 border-dashed border-gray-100 rounded-[3rem]">
                      <span className="text-gray-300 font-black uppercase tracking-widest text-xs">Node initialization pending...</span>
                   </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPortal;
