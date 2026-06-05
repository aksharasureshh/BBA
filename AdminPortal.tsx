
import React, { useState, useEffect, useRef } from 'react';
import { Inquiry } from '../types';
import { ArchBackdropRenderer, DetailedCluster } from './ArchBuilder';

const AdminPortal: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [view, setView] = useState<'active' | 'archived' | 'gallery' | 'branding'>('active');
  const [isProcessing, setIsProcessing] = useState(false);
  const [storageUsage, setStorageUsage] = useState(0);
  
  // URL Upload State
  const [urlInput, setUrlInput] = useState('');
  const [urlTitle, setUrlTitle] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);

  const ADMIN_PASSWORD = "aks-admin-2025"; 

  useEffect(() => {
    loadData();
    calculateStorage();
  }, []);

  const loadData = () => {
    const savedInquiries = JSON.parse(localStorage.getItem('balloonsbyaks_inquiries') || '[]');
    const savedGallery = JSON.parse(localStorage.getItem('balloonsbyaks_gallery') || '[]');
    const savedHero = localStorage.getItem('balloonsbyaks_hero_image');
    
    setInquiries(savedInquiries);
    setGallery(savedGallery);
    setHeroImage(savedHero);
  };

  const calculateStorage = () => {
    let total = 0;
    for (const x in localStorage) {
      if (localStorage.hasOwnProperty(x)) {
        total += ((localStorage[x].length + x.length) * 2);
      }
    }
    setStorageUsage(Math.round((total / 1024 / 1024) * 100) / 100);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid management passcode.');
    }
  };

  const compressImage = (base64Str: string, maxWidth = 1000): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isHero = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    try {
      // Fix: Explicitly cast Array.from(files) to File[] to ensure 'file' is typed correctly and not as 'unknown'
      for (const file of Array.from(files) as File[]) {
        const reader = new FileReader();
        const result: string = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        const compressed = await compressImage(result, isHero ? 1200 : 800);

        if (isHero) {
          localStorage.setItem('balloonsbyaks_hero_image', compressed);
          setHeroImage(compressed);
          alert("Hero image updated!");
        } else {
          const newPhoto = {
            id: `local-${Date.now()}-${Math.random()}`,
            title: file.name.split('.')[0].replace(/-/g, ' '),
            img: compressed
          };
          
          setGallery(prev => {
            const updated = [newPhoto, ...prev];
            localStorage.setItem('balloonsbyaks_gallery', JSON.stringify(updated));
            return updated;
          });
        }
      }
      calculateStorage();
    } catch (err) {
      alert("Storage full or file too large. Try using 'Add by URL' for high-quality photos.");
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (heroInputRef.current) heroInputRef.current.value = '';
    }
  };

  const handleUpdateTitle = (id: string | number, newTitle: string) => {
    const updated = gallery.map(photo => 
      photo.id === id ? { ...photo, title: newTitle } : photo
    );
    setGallery(updated);
    localStorage.setItem('balloonsbyaks_gallery', JSON.stringify(updated));
  };

  const handleAddByUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    const newPhoto = {
      id: `url-${Date.now()}`,
      title: urlTitle || 'New Installation',
      img: urlInput.trim()
    };

    const updated = [newPhoto, ...gallery];
    localStorage.setItem('balloonsbyaks_gallery', JSON.stringify(updated));
    setGallery(updated);
    setUrlInput('');
    setUrlTitle('');
    alert("Photo added successfully!");
    calculateStorage();
  };

  const deleteFromGallery = (id: any) => {
    if (window.confirm("Remove this photo?")) {
      const updated = gallery.filter(p => p.id !== id);
      localStorage.setItem('balloonsbyaks_gallery', JSON.stringify(updated));
      setGallery(updated);
      calculateStorage();
    }
  };

  const archiveInquiry = (id: string) => {
    const updated = inquiries.map(iq => iq.id === id ? { ...iq, archived: true } : iq);
    localStorage.setItem('balloonsbyaks_inquiries', JSON.stringify(updated));
    setInquiries(updated);
  };

  const restoreInquiry = (id: string) => {
    const updated = inquiries.map(iq => iq.id === id ? { ...iq, archived: false } : iq);
    localStorage.setItem('balloonsbyaks_inquiries', JSON.stringify(updated));
    setInquiries(updated);
  };

  const permanentlyDeleteInquiry = (id: string) => {
    if (window.confirm("Permanently delete this inquiry?")) {
      const updated = inquiries.filter(iq => iq.id !== id);
      localStorage.setItem('balloonsbyaks_inquiries', JSON.stringify(updated));
      setInquiries(updated);
    }
  };

  const resetHero = () => {
    if (window.confirm("Reset to default hero image?")) {
      localStorage.removeItem('balloonsbyaks_hero_image');
      setHeroImage(null);
      calculateStorage();
    }
  };

  const filteredInquiries = inquiries.filter(iq => 
    view === 'active' ? !iq.archived : iq.archived
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-6">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-2xl border border-stone-100 text-center">
          <div className="w-20 h-20 bg-[#fce7f3] rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <span className="text-2xl">🔒</span>
          </div>
          <h1 className="text-3xl font-serif text-stone-900 mb-2">Management Portal</h1>
          <p className="text-stone-400 text-sm font-light mb-8 italic">BalloonsByAks Internal Access Only</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Passcode"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-6 py-4 text-center text-lg focus:border-stone-900 focus:bg-white outline-none transition-all"
            />
            {error && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest">{error}</p>}
            <button type="submit" className="w-full py-4 bg-stone-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-6">
          <div>
            <h1 className="text-5xl font-serif mb-4 text-stone-900">Dashboard</h1>
            <div className="flex items-center gap-3">
              <p className="text-stone-500 text-lg font-light">Site & Inquiry Management</p>
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${storageUsage > 4 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                Storage: {storageUsage}MB / 5MB
              </span>
            </div>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl border border-stone-200 shadow-sm flex-wrap gap-2">
            <button onClick={() => setView('active')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'active' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-600'}`}>Inquiries</button>
            <button onClick={() => setView('gallery')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'gallery' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-600'}`}>Gallery</button>
            <button onClick={() => setView('branding')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'branding' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-600'}`}>Branding</button>
            <button onClick={() => setView('archived')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'archived' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-600'}`}>Archive</button>
          </div>
        </div>

        {isProcessing && (
          <div className="fixed inset-0 z-[200] bg-white/80 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-xs font-black uppercase tracking-widest text-stone-900">Uploading & Compressing...</p>
            </div>
          </div>
        )}

        {view === 'branding' ? (
          <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
            <div className="bg-white rounded-[3rem] p-12 border border-stone-100 shadow-xl text-center">
              <h3 className="text-3xl font-serif text-stone-900 mb-4">Site Cover Image</h3>
              <p className="text-stone-500 mb-12 font-light italic">Replace the main image on the home page hero section.</p>
              
              <div className="relative w-full max-w-sm aspect-[4/5] mx-auto mb-12 rounded-[2rem] overflow-hidden border-8 border-stone-50 shadow-2xl bg-stone-100">
                <img 
                  src={heroImage || "https://raw.githubusercontent.com/aksharasureshh/balloons/main/cover.JPG"} 
                  className="w-full h-full object-cover" 
                  alt="Hero Preview" 
                />
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => heroInputRef.current?.click()}
                  className="px-10 py-5 bg-stone-900 text-white rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all shadow-xl"
                >
                  Upload New Cover
                </button>
                {heroImage && (
                  <button onClick={resetHero} className="px-10 py-5 text-rose-500 font-black text-[10px] uppercase tracking-[0.3em]">Reset</button>
                )}
              </div>
              <input type="file" accept="image/*" ref={heroInputRef} onChange={(e) => handleFileUpload(e, true)} className="hidden" />
            </div>
          </div>
        ) : view === 'gallery' ? (
          <div className="animate-in fade-in duration-500">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-[3rem] p-12 border border-stone-100 shadow-xl">
                <h3 className="text-2xl font-serif text-stone-900 mb-2">Option A: Upload File</h3>
                <p className="text-stone-400 text-sm font-light italic mb-8">Choose photos from your device.</p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-5 bg-stone-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all"
                >
                  Choose Files
                </button>
                <input type="file" multiple accept="image/*" ref={fileInputRef} onChange={(e) => handleFileUpload(e)} className="hidden" />
              </div>

              <div className="bg-white rounded-[3rem] p-12 border border-stone-100 shadow-xl">
                <h3 className="text-2xl font-serif text-stone-900 mb-2">Option B: Add by URL</h3>
                <p className="text-stone-400 text-sm font-light italic mb-8">Hosted elsewhere (Imgur, Cloudinary, etc).</p>
                <form onSubmit={handleAddByUrl} className="space-y-4">
                  <input type="text" placeholder="Paste Image URL here..." value={urlInput} onChange={(e) => setUrlInput(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-6 py-4 text-xs focus:border-stone-900 outline-none" />
                  <input type="text" placeholder="Title (e.g. Blue & Gold Arch)" value={urlTitle} onChange={(e) => setUrlTitle(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-6 py-4 text-xs focus:border-stone-900 outline-none" />
                  <button type="submit" className="w-full py-5 bg-[#fce7f3] text-stone-900 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em]">Add Link to Gallery</button>
                </form>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {gallery.map((photo) => (
                <div key={photo.id} className="bg-white rounded-[2.5rem] p-4 shadow-lg border border-stone-100 flex flex-col group">
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-4 bg-stone-50">
                    <img src={photo.img} className="w-full h-full object-cover" alt={photo.title} />
                    <button 
                      onClick={() => deleteFromGallery(photo.id)} 
                      className="absolute top-4 right-4 p-3 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600 shadow-xl"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                  <div className="px-2 pb-2">
                    <label className="block text-[8px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2 px-1">Installation Title</label>
                    <input 
                      type="text" 
                      value={photo.title} 
                      onChange={(e) => handleUpdateTitle(photo.id, e.target.value)}
                      placeholder="Enter title..."
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-xs font-medium text-stone-800 focus:border-stone-900 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-12 animate-in fade-in duration-500">
            {filteredInquiries.length === 0 ? (
              <div className="bg-white rounded-[3rem] p-24 text-center border border-stone-100 shadow-sm text-stone-300 font-serif text-2xl">No inquiries yet.</div>
            ) : (
              filteredInquiries.map((iq) => (
                <div key={iq.id} className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-stone-100 flex flex-col lg:grid lg:grid-cols-[1fr_450px]">
                  <div className="p-12">
                    <div className="flex items-center gap-3 mb-8">
                      <span className={`px-3 py-1 text-[9px] font-black uppercase rounded-full ${view === 'active' ? 'bg-rose-50 text-rose-600' : 'bg-stone-100 text-stone-500'}`}>{view === 'active' ? 'New Request' : 'Archived'}</span>
                      <span className="text-stone-300 text-[10px] font-bold uppercase tracking-widest">{iq.date}</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-10 mb-10">
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-4">Customer</h3>
                        <p className="text-2xl font-serif text-stone-900 mb-2">{iq.name}</p>
                        <p className="text-sm text-stone-500">{iq.email}</p>
                        <p className="text-sm text-stone-500">{iq.phone}</p>
                        <p className="text-sm text-stone-800 font-medium">📍 {iq.location}</p>
                      </div>
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-4">Specs</h3>
                        <p className="text-sm text-stone-700">Frame: {iq.backdropShape}</p>
                        <p className="text-sm text-stone-700">Vinyl: {iq.vinylText || 'None'}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      {view === 'active' ? (
                        <button onClick={() => archiveInquiry(iq.id)} className="px-8 py-4 bg-stone-50 text-stone-500 rounded-full font-bold text-[10px] uppercase tracking-widest">Archive</button>
                      ) : (
                        <button onClick={() => restoreInquiry(iq.id)} className="px-8 py-4 bg-stone-900 text-white rounded-full font-bold text-[10px] uppercase tracking-widest">Restore</button>
                      )}
                      <button onClick={() => permanentlyDeleteInquiry(iq.id)} className="px-8 py-4 text-rose-500 font-bold text-[10px] uppercase tracking-widest">Delete</button>
                    </div>
                  </div>
                  <div className="bg-stone-50 p-6 flex items-center justify-center relative min-h-[500px]">
                    <div className="relative w-full max-w-[320px] aspect-[4/5] flex items-end justify-center pb-12">
                      <ArchBackdropRenderer shape={iq.backdropShape} color={iq.backdropColor} />
                      {iq.clusters.map((cluster) => (
                        <div key={cluster.id} className="absolute" style={{ left: `${cluster.x}%`, top: `${cluster.y}%`, width: `${cluster.size}%`, aspectRatio: '1/1', transform: `translate(-50%, -50%) rotate(${cluster.rotation}deg)` }}><DetailedCluster cluster={cluster} /></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPortal;
