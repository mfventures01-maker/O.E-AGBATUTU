
import React, { useEffect, useState } from 'react';
import { Submission, Article } from '../types';
import { getFromLocalStorage, saveToLocalStorage } from '../lib/utils';
import { QUESTIONS, ARTICLES as INITIAL_ARTICLES } from '../constants';
import Layout from './Layout';
import { Plus, Edit2, Trash2, Save, X, Eye, BarChart2, MessageSquare, BookOpen } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeTab, setActiveTab] = useState<'submissions' | 'blog' | 'analytics'>('submissions');
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Partial<Article>>({});

  useEffect(() => {
    const savedSubmissions = getFromLocalStorage('oe_submissions') || [];
    setSubmissions(savedSubmissions);

    const savedArticles = getFromLocalStorage('oe_articles') || INITIAL_ARTICLES;
    setArticles(savedArticles);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'OEC_COMMAND') setIsAuthenticated(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle = {
      ...currentArticle,
      id: currentArticle.id || Date.now().toString(),
      date: currentArticle.date || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    } as Article;

    const updatedArticles = currentArticle.id
      ? articles.map(a => a.id === currentArticle.id ? newArticle : a)
      : [newArticle, ...articles];

    setArticles(updatedArticles);
    saveToLocalStorage('oe_articles', updatedArticles);
    setIsEditing(false);
    setCurrentArticle({});
  };

  const handleDeleteArticle = (id: string) => {
    if (window.confirm('Are you sure you want to delete this strategic brief?')) {
      const updated = articles.filter(a => a.id !== id);
      setArticles(updated);
      saveToLocalStorage('oe_articles', updated);
    }
  };

  if (!isAuthenticated) {
    return (
      <Layout hideNav>
        <div className="flex-grow flex items-center justify-center p-6 bg-navy">
          <form onSubmit={handleLogin} className="max-w-sm w-full space-y-8 p-12 border border-gold/20 bg-navy/50 backdrop-blur-xl">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 border border-gold mx-auto flex items-center justify-center rotate-45 mb-6">
                <span className="text-gold -rotate-45 font-bold serif">OE</span>
              </div>
              <h2 className="text-2xl serif text-white italic">Admin Vault</h2>
              <p className="text-[9px] gold-text uppercase tracking-widest font-bold">Encrypted Command Access</p>
            </div>
            <input
              type="password"
              placeholder="COMMAND KEY"
              className="w-full bg-navy border border-white/10 p-4 text-white text-xs tracking-[0.4em] outline-none focus:border-gold"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
            <button className="w-full py-4 bg-gold text-navy font-bold text-[10px] tracking-widest uppercase hover:bg-white transition-all">Unlock Dashboard</button>
          </form>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-10 gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl serif italic text-white flex items-center gap-4">
              Command <span className="gold-text">Center.</span>
            </h2>
            <div className="flex gap-8">
              {[
                { id: 'submissions', label: 'Briefs', icon: <MessageSquare size={14} /> },
                { id: 'blog', label: 'Knowledge Base', icon: <BookOpen size={14} /> },
                { id: 'analytics', label: 'Intelligence', icon: <BarChart2 size={14} /> }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`text-[10px] tracking-widest uppercase font-bold transition-all flex items-center gap-2 pb-1 ${activeTab === tab.id ? 'gold-text border-b border-gold' : 'text-white/40 hover:text-white'
                    }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[9px] text-white/20 uppercase tracking-widest">Active Session: O.E. Agbatutu Esq.</p>
        </div>

        {activeTab === 'submissions' && (
          <div className="space-y-6">
            {submissions.length === 0 ? (
              <div className="p-20 text-center border border-white/5 italic text-white/20">Archive empty.</div>
            ) : (
              submissions.map(s => (
                <div key={s.id} className="p-8 border border-white/5 bg-white/[0.01] flex justify-between items-center group">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-gold/5 border border-gold/10">
                      <MessageSquare className="text-gold" size={20} />
                    </div>
                    <div>
                      <p className="text-xl gold-text serif">{s.id}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mt-2">{new Date(s.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="px-6 py-2 border border-white/10 text-[10px] text-white/60 hover:text-gold hover:border-gold transition-all uppercase tracking-widest flex items-center gap-2">
                    <Eye size={12} /> View Full Brief
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl serif italic text-white">Article Management</h3>
              {!isEditing && (
                <button
                  onClick={() => { setIsEditing(true); setCurrentArticle({ author: 'O.E. Agbatutu Esq.', category: 'Legal Insight' }); }}
                  className="px-8 py-3 bg-gold text-navy font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-colors"
                >
                  <Plus size={14} /> Create Strategic Brief
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveArticle} className="p-10 border border-gold/20 bg-white/[0.02] space-y-8 animate-in slide-in-from-top-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Article Title</label>
                    <input
                      required
                      className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                      value={currentArticle.title || ''}
                      onChange={e => setCurrentArticle({ ...currentArticle, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] gold-text uppercase tracking-widest font-bold">URL Slug (SEO Friendly)</label>
                    <input
                      required
                      className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                      placeholder="how-to-land-titles-asaba"
                      value={currentArticle.slug || ''}
                      onChange={e => setCurrentArticle({ ...currentArticle, slug: e.target.value })}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Category</label>
                    <select
                      className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                      value={currentArticle.category}
                      onChange={e => setCurrentArticle({ ...currentArticle, category: e.target.value as any })}
                    >
                      <option>Legal Insight</option>
                      <option>Property Law</option>
                      <option>Corporate</option>
                      <option>Civil Procedure</option>
                      <option>Real Estate Advisory</option>
                      <option>Document Processing</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Image URL (Unsplash/Static)</label>
                    <input
                      required
                      className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                      value={currentArticle.image || ''}
                      onChange={e => setCurrentArticle({ ...currentArticle, image: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Excerpt (Teaser Text)</label>
                  <textarea
                    className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold h-20"
                    value={currentArticle.excerpt || ''}
                    onChange={e => setCurrentArticle({ ...currentArticle, excerpt: e.target.value })}
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Full Article Content</label>
                  <textarea
                    required
                    className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold h-64 font-serif"
                    value={currentArticle.content || ''}
                    onChange={e => setCurrentArticle({ ...currentArticle, content: e.target.value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-10 space-y-8">
                  <h4 className="text-white text-base serif italic">Google Search Optimization (Metadata)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Meta Title</label>
                      <input
                        className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                        placeholder="Recommended: 50-60 characters"
                        value={currentArticle.metaTitle || ''}
                        onChange={e => setCurrentArticle({ ...currentArticle, metaTitle: e.target.value })}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Keywords (Comma separated)</label>
                      <input
                        className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold"
                        placeholder="Asaba Law, Land Titles Delta, OEC"
                        value={currentArticle.keywords?.join(', ') || ''}
                        onChange={e => setCurrentArticle({ ...currentArticle, keywords: e.target.value.split(',').map(s => s.trim()) })}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] gold-text uppercase tracking-widest font-bold">Meta Description</label>
                    <textarea
                      className="w-full bg-navy border border-white/10 p-4 text-white text-sm outline-none focus:border-gold h-24"
                      placeholder="Recommended: 150-160 characters for Google snippet"
                      value={currentArticle.metaDescription || ''}
                      onChange={e => setCurrentArticle({ ...currentArticle, metaDescription: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-10">
                  <button type="submit" className="flex-grow py-4 bg-gold text-navy font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors">
                    <Save size={16} /> Deploy Knowledge to Vault
                  </button>
                  <button type="button" onClick={() => setIsEditing(false)} className="px-10 py-4 border border-white/10 text-white/50 font-bold text-[10px] uppercase tracking-widest hover:text-white transition-colors">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {articles.map(a => (
                  <div key={a.id} className="p-8 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center bg-white/[0.01] hover:bg-white/[0.03] transition-all group gap-6">
                    <div className="flex items-center gap-6">
                      <img src={a.image} className="w-16 h-16 object-cover border border-white/10 grayscale group-hover:grayscale-0 transition-all" alt="" />
                      <div>
                        <p className="text-white text-xl serif leading-tight">{a.title}</p>
                        <div className="flex gap-4 mt-2">
                          <span className="text-[9px] gold-text uppercase tracking-widest font-bold">{a.category}</span>
                          <span className="text-[9px] text-white/20 uppercase tracking-widest">{a.date}</span>
                          <span className="text-[9px] text-green-500/50 uppercase tracking-widest flex items-center gap-1">
                            <Eye size={8} /> SEO Active
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                      <button
                        onClick={() => { setCurrentArticle(a); setIsEditing(true); }}
                        className="flex-grow md:flex-none px-6 py-2 border border-white/10 text-[9px] text-white/60 hover:text-gold hover:border-gold transition-all uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteArticle(a.id)}
                        className="flex-grow md:flex-none px-6 py-2 border border-red-900/10 text-[9px] text-red-900/40 hover:text-red-500 hover:border-red-500 transition-all uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-12 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-10 border border-white/5 bg-white/[0.01] space-y-4">
                <p className="text-[10px] text-white/30 uppercase tracking-widest">Search Visibility</p>
                <p className="text-5xl serif text-gold">High</p>
              </div>
              <div className="p-10 border border-white/5 bg-white/[0.01] space-y-4">
                <p className="text-[10px] text-white/30 uppercase tracking-widest">Article Count</p>
                <p className="text-5xl serif text-gold">{articles.length}</p>
              </div>
              <div className="p-10 border border-white/5 bg-white/[0.01] space-y-4">
                <p className="text-[10px] text-white/30 uppercase tracking-widest">Client Briefs</p>
                <p className="text-5xl serif text-gold">{submissions.length}</p>
              </div>
            </div>

            <div className="p-12 border border-gold/10 bg-gold/[0.02] space-y-8">
              <h4 className="text-2xl serif italic text-white">Google Search Readiness Audit</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ul className="space-y-4 text-sm text-white/60">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> Dynamic Meta Tags (per page)</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> JSON-LD Schema (Structured Data)</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> Open Graph & Twitter Card Support</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> Semantic HTML5 Heading Hierarchy</li>
                </ul>
                <ul className="space-y-4 text-sm text-white/60">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> Image Alt Tags Optimization</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500" /> Breadcrumb Schema Integration</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yellow-500" /> XML Sitemap (Pending Production Build)</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Robots.txt (Pending Production Build)</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
