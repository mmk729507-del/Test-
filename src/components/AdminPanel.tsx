import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  auth, db, loginWithGoogle, logout, 
  handleFirestoreError, OperationType, isConfigured 
} from '../lib/firebase';
import { 
  collection, query, orderBy, onSnapshot, addDoc, serverTimestamp,
  doc, updateDoc, deleteDoc, Timestamp, getDocFromServer 
} from 'firebase/firestore';
import { 
  LogOut, Trash2, Mail, User, Clock, Phone,
  CheckCircle2, AlertCircle, Trash, RefreshCcw,
  LayoutDashboard, Users, MessageSquare, Briefcase,
  Newspaper
} from 'lucide-react';

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  solutionArea: string;
  brief: string;
  createdAt: Timestamp;
  status: 'new' | 'contacted' | 'archived';
}

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl: string;
  publishedAt: Timestamp;
}

export default function AdminPanel() {
  const [user, setUser] = useState(isConfigured ? auth.currentUser : { email: 'demo@mmk.solutions', displayName: 'Demo Admin', uid: 'demo' } as any);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(isConfigured ? null : true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [activeTab, setActiveTab] = useState<'leads' | 'news'>('leads');
  const [loading, setLoading] = useState(true);
  const [isAddingNews, setIsAddingNews] = useState(false);
  const [newsForm, setNewsForm] = useState({
    title: '',
    content: '',
    category: 'AI Insights',
    imageUrl: ''
  });

  useEffect(() => {
    if (!isConfigured) {
      // Load from localStorage in demo mode
      const loadDemoLeads = () => {
        const localLeads = JSON.parse(localStorage.getItem('mmk_leads') || '[]');
        setLeads(localLeads.map((l: any) => ({
          ...l,
          createdAt: { toDate: () => new Date(l.createdAt), toLocaleString: () => new Date(l.createdAt).toLocaleString() }
        })));
        setLoading(false);
      };
      loadDemoLeads();
      return;
    }

    const unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
      setUser(user);
      if (user) {
        // Check if user is admin
        try {
          if (user.email === 'mmk729507@gmail.com' || user.email === 'karimelfaramawy6@gmail.com') {
            setIsAdmin(true);
          } else {
            const adminDoc = await getDocFromServer(doc(db, 'admins', user.uid));
            setIsAdmin(adminDoc.exists());
          }
        } catch (error) {
          console.error("Error checking admin status:", error);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(null);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!isConfigured || !user || isAdmin === false) return;
    if (isAdmin === true) {
      const qLeads = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
      const unsubscribeLeads = onSnapshot(qLeads, (snapshot) => {
        const leadsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Lead[];
        setLeads(leadsData);
        setLoading(false);
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, 'leads');
      });

      const qNews = query(collection(db, 'news'), orderBy('publishedAt', 'desc'));
      const unsubscribeNews = onSnapshot(qNews, (snapshot) => {
        const newsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsArticle[];
        setNews(newsData);
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, 'news');
      });

      return () => {
        unsubscribeLeads();
        unsubscribeNews();
      };
    }
  }, [user, isAdmin]);

  const saveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...newsForm,
        publishedAt: isConfigured ? serverTimestamp() : new Date()
      };

      if (!isConfigured) {
        const newArticle = { ...data, id: Math.random().toString(36).substr(2, 9), publishedAt: { toDate: () => new Date() } } as any;
        setNews([newArticle, ...news]);
        setIsAddingNews(false);
        setNewsForm({ title: '', content: '', category: 'AI Insights', imageUrl: '' });
        return;
      }

      await addDoc(collection(db, 'news'), data);
      setIsAddingNews(false);
      setNewsForm({ title: '', content: '', category: 'AI Insights', imageUrl: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'news');
    }
  };

  const deleteNews = async (id: string) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      if (!isConfigured) {
        setNews(news.filter(n => n.id !== id));
        return;
      }
      await deleteDoc(doc(db, 'news', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
    }
  };

  const updateStatus = async (id: string, status: Lead['status']) => {
    try {
      if (!isConfigured) {
        const updatedLeads = leads.map(l => l.id === id ? { ...l, status } : l);
        setLeads(updatedLeads);
        // Sync back to localStorage
        const rawLocal = JSON.parse(localStorage.getItem('mmk_leads') || '[]');
        const updatedRaw = rawLocal.map((l: any) => l.id === id ? { ...l, status } : l);
        localStorage.setItem('mmk_leads', JSON.stringify(updatedRaw));
        return;
      }
      await updateDoc(doc(db, 'leads', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `leads/${id}`);
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      if (!isConfigured) {
        const updatedLeads = leads.filter(l => l.id !== id);
        setLeads(updatedLeads);
        const rawLocal = JSON.parse(localStorage.getItem('mmk_leads') || '[]');
        const updatedRaw = rawLocal.filter((l: any) => l.id !== id);
        localStorage.setItem('mmk_leads', JSON.stringify(updatedRaw));
        return;
      }
      await deleteDoc(doc(db, 'leads', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `leads/${id}`);
    }
  };

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      alert("Login failed. If you're using an iframe, please open the app in a new tab to allow the login popup.");
      console.error("Login Error:", error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-8 overflow-hidden shadow-inner">
            <img 
              src="https://i.postimg.cc/nrBDvcFJ/Untitled-design-(95).png" 
              alt="Logo" 
              className="w-full h-full object-contain mix-blend-screen brightness-125 p-2"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-3xl font-extrabold text-primary mb-4">Admin Access</h1>
          <p className="text-slate-500 mb-10 leading-relaxed font-medium">
            Please sign in with your authorized account to manage MMK Solutions leads.
            <br />
            <span className="text-xs text-slate-400 mt-2 block">Tip: If the popup doesn't open, try opening the app in a new tab.</span>
          </p>
          <button 
            onClick={handleLogin}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-3"
          >
            Sign in with Google
          </button>
          <a href="/" className="inline-block mt-8 text-sm text-slate-400 font-bold uppercase tracking-widest hover:text-primary transition-colors">
            Back to Website
          </a>
        </div>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border-2 border-red-50">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
            <AlertCircle size={40} />
          </div>
          <h1 className="text-2xl font-extrabold text-primary mb-4">Access Denied</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Your account ({user.email}) is not authorized to access the Admin Panel. 
            Please contact the system administrator if you believe this is an error.
          </p>
          <button 
            onClick={logout}
            className="w-full bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all mb-4"
          >
            Sign Out
          </button>
          <a href="/" className="inline-block text-sm text-slate-400 font-bold uppercase tracking-widest hover:text-primary transition-colors">
            Back to Website
          </a>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-500' },
    { label: 'New', value: leads.filter(l => l.status === 'new').length, icon: AlertCircle, color: 'text-orange-500' },
    { label: 'Articles', value: news.length, icon: Newspaper, color: 'text-purple-500' },
    { label: 'Contacted', value: leads.filter(l => l.status === 'contacted').length, icon: CheckCircle2, color: 'text-green-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-border-light sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-10 h-20 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">
                <LayoutDashboard size={20} />
              </div>
              <h1 className="font-extrabold text-primary text-xl leading-none">Admin Panel</h1>
            </div>

            <nav className="flex gap-1 bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('leads')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'leads' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-primary'
                }`}
              >
                Inquiries
              </button>
              <button 
                onClick={() => setActiveTab('news')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'news' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-primary'
                }`}
              >
                News Manager
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-primary">{user.displayName || 'Admin'}</div>
              <div className="text-[10px] text-slate-400 font-medium">{user.email}</div>
            </div>
            <button 
              onClick={logout}
              className="p-2.5 rounded-xl border border-border-light text-slate-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-10 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-border-light shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-slate-50 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-primary">{stat.value}</div>
              <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {activeTab === 'leads' ? (
          /* Leads Table/Grid */
          <div className="bg-white rounded-[2rem] border border-border-light shadow-sm overflow-hidden">
            <div className="p-8 border-b border-border-light flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-bold text-primary italic">Business Opportunities</h2>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                <RefreshCcw size={18} />
              </button>
            </div>
          </div>
          
          <div className="divide-y divide-border-light">
            {loading ? (
              <div className="p-20 text-center text-slate-400 font-medium italic">Loading leads...</div>
            ) : leads.length === 0 ? (
              <div className="p-20 text-center text-slate-400 font-medium italic">No leads found yet.</div>
            ) : (
              leads.map((lead) => (
                <div key={lead.id} className="p-8 hover:bg-slate-50 transition-colors group">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                          lead.status === 'new' ? 'bg-orange-100 text-orange-600' :
                          lead.status === 'contacted' ? 'bg-green-100 text-green-600' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {lead.status}
                        </span>
                        <div className="text-xs text-slate-400 font-medium flex items-center gap-1">
                          <Clock size={12} />
                          {lead.createdAt?.toDate().toLocaleString() || 'Pending...'}
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-extrabold text-primary mb-1 flex items-center gap-2">
                        <User size={18} className="text-slate-300" />
                        {lead.fullName}
                      </h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-500 mb-6">
                        <span className="flex items-center gap-1.5"><Mail size={14} className="text-slate-300" /> {lead.email}</span>
                        <span className="flex items-center gap-1.5"><Phone size={14} className="text-slate-300" /> {lead.phoneNumber}</span>
                        <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-slate-300" /> {lead.solutionArea}</span>
                      </div>
                      
                      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                        <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <MessageSquare size={12} /> Project Brief
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{lead.brief}</p>
                      </div>
                    </div>

                    <div className="lg:w-48 lg:border-l lg:border-border-light lg:pl-8 flex lg:flex-col justify-center gap-3">
                      {lead.status !== 'contacted' && (
                        <button 
                          onClick={() => updateStatus(lead.id, 'contacted')}
                          className="flex-1 lg:flex-none py-3 px-4 rounded-xl bg-green-50 text-green-600 text-xs font-bold hover:bg-green-100 transition-all text-center"
                        >
                          Mark Contacted
                        </button>
                      )}
                      {lead.status !== 'archived' && (
                        <button 
                          onClick={() => updateStatus(lead.id, 'archived')}
                          className="flex-1 lg:flex-none py-3 px-4 rounded-xl bg-slate-50 text-slate-500 text-xs font-bold hover:bg-slate-100 transition-all text-center"
                        >
                          Archive
                        </button>
                      )}
                      <button 
                        onClick={() => deleteLead(lead.id)}
                        className="p-3 rounded-xl border border-border-light text-slate-300 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all"
                      >
                        <Trash2 size={18} className="mx-auto" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        ) : (
          /* News Management Section */
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-primary">Intelligence Feed Manager</h2>
              <button 
                onClick={() => setIsAddingNews(!isAddingNews)}
                className="bg-primary text-white py-3 px-6 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                {isAddingNews ? 'Cancel' : 'Create New Article'}
              </button>
            </div>

            {isAddingNews && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-3xl border border-border-light shadow-xl"
              >
                <form onSubmit={saveNews} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Article Title</label>
                      <input 
                        required
                        type="text" 
                        value={newsForm.title}
                        onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                        placeholder="e.g., The Future of Autonomous Systems"
                        className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-bold text-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
                      <select 
                        value={newsForm.category}
                        onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                        className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-bold text-primary"
                      >
                        <option>AI Insights</option>
                        <option>Company News</option>
                        <option>Tech Trends</option>
                        <option>Case Study</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Banner Image URL</label>
                    <input 
                      type="url" 
                      value={newsForm.imageUrl}
                      onChange={(e) => setNewsForm({...newsForm, imageUrl: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-medium text-slate-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Article Body</label>
                    <textarea 
                      required
                      rows={6}
                      value={newsForm.content}
                      onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-medium text-slate-600 leading-relaxed"
                    />
                  </div>

                  <button className="w-full bg-secondary text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-secondary/20 hover:bg-slate-800 transition-all">
                    Broadcast Intelligence
                  </button>
                </form>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {news.map((article) => (
                <div key={article.id} className="bg-white rounded-3xl border border-border-light shadow-sm overflow-hidden flex flex-col">
                  <div className="h-40 w-full relative">
                    <img src={article.imageUrl || "https://images.unsplash.com/photo-1620712943543-bcc4628c9757?q=80&w=800&auto=format&fit=crop"} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-lg text-[10px] font-black text-primary uppercase tracking-widest">
                      {article.category}
                    </div>
                  </div>
                  <div className="p-6 flex-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                      {article.publishedAt?.toDate().toLocaleDateString() || 'Draft'}
                    </div>
                    <h3 className="text-lg font-black text-primary mb-3 leading-tight">{article.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-6">{article.content}</p>
                    <div className="flex justify-end gap-2 pt-4 border-t border-slate-50 mt-auto">
                      <button 
                        onClick={() => deleteNews(article.id)}
                        className="p-2 border border-slate-100 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {news.length === 0 && (
                <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200 text-slate-400 font-medium italic">
                  No articles published yet.
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
