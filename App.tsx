
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, Link, useParams, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import QuestionField from './components/QuestionField';
import AdminDashboard from './components/AdminDashboard';
import { QUESTIONS, SERVICES, ARTICLES, PILLARS, WHATSAPP_LINK } from './constants';
import { FormData, Submission, Question, Article, PillarPage } from './types';
import { generateReferenceId, saveToLocalStorage, getFromLocalStorage } from './lib/utils';

import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';

// --- SHARED COMPONENTS ---
const CTAButton = ({ text, primary = true, link = WHATSAPP_LINK || '#' }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className={`px-8 py-4 text-[10px] tracking-[0.3em] font-bold uppercase transition-all shadow-xl hover:-translate-y-1 active:translate-y-0 text-center ${primary ? 'bg-gold text-navy hover:bg-white' : 'border border-white/20 text-white hover:bg-white/5'
      }`}
  >
    {text}
  </a>
);

// --- PILLAR PAGE COMPONENT ---
const PillarView: React.FC = () => {
  const { slug } = useParams();
  const pillar = PILLARS.find(p => p.slug === slug);

  if (!pillar) return <div className="p-20 text-center text-white">Pillar Not Found</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 animate-in fade-in duration-1000">
      <SEO
        title={pillar.title}
        description={pillar.subtitle}
        keywords={[pillar.title, 'Asaba Law', 'Delta State Legal Guidance', 'O.E. Agbatutu']}
      />
      <div className="space-y-10 mb-20">
        <div className="flex items-center gap-4 text-[9px] gold-text font-bold uppercase tracking-[0.4em]">
          <span className="w-12 h-[1px] bg-gold" /> Pillar of Authority
        </div>
        <h1 className="text-5xl md:text-8xl serif italic text-white leading-tight">{pillar.title}</h1>
        <p className="text-2xl text-white/50 font-light leading-relaxed">{pillar.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2 space-y-12">
          <div className="prose prose-invert max-w-none text-white/70 text-lg leading-[1.8] font-light">
            {pillar.content}
          </div>

          <div className="space-y-10 pt-10 border-t border-white/10">
            <h3 className="text-3xl serif italic text-white">Critical FAQs</h3>
            <div className="space-y-8">
              {pillar.faqs.map((faq, i) => (
                <div key={i} className="space-y-3">
                  <p className="text-gold font-bold text-xs uppercase tracking-widest">Q: {faq.q}</p>
                  <p className="text-white/50 text-base">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="p-10 bg-white/[0.03] border border-white/10 rounded-sm space-y-8">
            <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.4em]">Cluster Content</h4>
            <div className="space-y-6">
              {pillar.relatedArticles.map(artSlug => {
                const art = ARTICLES.find(a => a.slug === artSlug);
                if (!art) return null;
                return (
                  <Link key={artSlug} to={`/blog/${artSlug}`} className="group block space-y-2">
                    <p className="text-[11px] text-white/80 group-hover:text-gold transition-colors leading-relaxed font-medium uppercase tracking-tight">{art.title}</p>
                    <p className="text-[9px] text-white/30 uppercase tracking-widest">{art.category}</p>
                  </Link>
                );
              })}
            </div>
          </div>
          <CTAButton text="Initiate Command" />
        </div>
      </div>
    </div>
  );
};

// --- BLOG POST COMPONENT ---
const BlogPostView: React.FC = () => {
  const { slug } = useParams();
  const article = ARTICLES.find(a => a.slug === slug);

  if (!article) return <div className="p-20 text-center text-white">Article Not Found</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 animate-in fade-in duration-700">
      <SEO
        title={article.metaTitle || article.title}
        description={article.metaDescription || article.excerpt}
        keywords={article.keywords || [article.category, 'Asaba Law', 'Delta State']}
        ogType="article"
        ogImage={article.image}
        articleData={{
          publishedTime: article.date,
          author: article.author,
          section: article.category,
          tags: article.keywords
        }}
      />
      <div className="space-y-8 mb-16 text-center">
        <p className="text-[10px] gold-text font-bold uppercase tracking-[0.4em]">{article.category}</p>
        <h1 className="text-4xl md:text-7xl serif italic text-white">{article.title}</h1>
        <div className="flex items-center justify-center gap-6 text-[10px] text-white/30 uppercase tracking-widest">
          <span>{article.author}</span>
          <span className="w-1 h-1 rounded-full bg-gold" />
          <span>{article.date}</span>
        </div>
      </div>

      <img
        src={article.image}
        alt={article.alt}
        className="w-full aspect-video object-cover mb-16 grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10"
        loading="lazy"
      />

      <div className="prose prose-invert max-w-none text-white/70 text-lg leading-[1.8] font-light">
        {article.content}
      </div>

      <div className="mt-20 pt-10 border-t border-white/10 text-center">
        <p className="text-white/40 text-sm italic mb-10">Strategic legal insights provided by O.E. Agbatutu & Co.</p>
        <CTAButton text="Consult with Counsel" />
      </div>
    </div>
  );
};

// --- PAGE: LANDING ---
const Landing: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <SEO
        title="Justice by Strategic Design | Asaba Law Firm"
        description="O.E. AGBATUTU & CO: The authority in Civil Litigation and Property Law in Asaba, Delta State. Excellence in legal strategy and property brokerage."
        keywords={['Lawyer in Asaba', 'Property Law Delta State', 'Civil Litigation Asaba', 'O.E. Agbatutu', 'Real Estate Lawyer Nigeria']}
      />
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[180px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl space-y-12 animate-in fade-in zoom-in-95 duration-1000">
          <div className="flex justify-center">
            <span className="px-6 py-2 border border-gold/40 text-[9px] gold-text uppercase tracking-[0.5em] rounded-full bg-gold/10 font-bold backdrop-blur-md">
              Elite Asaba Legal Authority
            </span>
          </div>

          <h1 className="text-6xl md:text-[110px] serif italic text-white leading-[0.95] tracking-tight">
            Justice by <br />
            <span className="gold-text">Strategic Design.</span>
          </h1>

          <p className="text-xl md:text-3xl text-white/50 font-light max-w-5xl mx-auto leading-relaxed">
            Leading Civil Litigation and Property Law experts in Asaba. <br />
            Structured command for high-value disputes and elite property transactions.
          </p>

          <div className="flex justify-center pt-10">
            <CTAButton text="Initiate Consultation" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 px-6 md:px-12 relative border-t border-white/5 bg-[#0A1826]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-8xl serif italic text-white">Practice <span className="gold-text">Pillars.</span></h2>
              <p className="text-white/40 text-[10px] tracking-[0.5em] uppercase font-bold">Comprehensive Command across Delta State</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group p-12 border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-700 flex flex-col">
                <div className="w-16 h-16 bg-gold/5 border border-gold/10 flex items-center justify-center mb-10 group-hover:bg-gold transition-all duration-500">
                  <svg className="w-8 h-8 text-gold group-hover:text-navy transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={s.icon} />
                  </svg>
                </div>
                <h3 className="text-3xl serif text-white mb-6 italic">{s.title}</h3>
                <p className="text-white/50 text-base font-light leading-relaxed mb-10 flex-grow">
                  {s.description}
                </p>
                <Link to={`/practice/${s.slug}`} className="text-[10px] tracking-widest gold-text uppercase hover:underline mb-10">Explore Guide</Link>
                <CTAButton text={s.ctaText} primary={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO Block */}
      <section className="py-32 px-6 md:px-12 bg-navy border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <h2 className="text-4xl serif italic text-white leading-tight">Lawyer in Asaba <br /> <span className="gold-text">Delta State Excellence.</span></h2>
            <p className="text-white/50 text-lg leading-relaxed font-light">
              Our chambers is strategically located near the High Court of Delta State, providing immediate access to the jurisdictional pulse of Asaba. We specialize in navigating the local regulatory ecosystem with a focus on Okpanam, Ibusa, and the core Asaba metropolis.
            </p>
            <div className="grid grid-cols-2 gap-8 text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">
              <div>• Delta State High Court</div>
              <div>• Land Use Act Delta</div>
              <div>• CAC Asaba Hub</div>
              <div>• Real Estate Asaba</div>
            </div>
            <div className="pt-6">
              <CTAButton text="Find Our Chambers" link="https://maps.google.com" />
            </div>
          </div>
          <div className="aspect-square bg-white/5 border border-white/10 p-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d6.7297!3d6.1983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnNTMuOSJOIDbCsDQzJzQ2LjkiRQ!5e0!3m2!1sen!2sng!4v1625567890123!5m2!1sen!2sng"
              title="Office Location Map"
              className="w-full h-full grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Insights Preview */}
      <section className="py-32 px-6 md:px-12 bg-[#091522]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20 border-b border-white/5 pb-8">
            <h2 className="text-4xl serif italic text-white">Knowledge <span className="gold-text">Vault.</span></h2>
            <Link to="/insights" className="text-[10px] tracking-widest gold-text uppercase hover:underline">Full Archive</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {ARTICLES.slice(0, 3).map(article => (
              <Link key={article.id} to={`/blog/${article.slug}`} className="group space-y-8 block">
                <div className="aspect-[16/10] overflow-hidden border border-white/5">
                  <img src={article.image} alt={article.alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] gold-text uppercase tracking-widest font-bold">{article.category}</p>
                  <h3 className="text-2xl serif text-white leading-tight group-hover:text-gold transition-colors">{article.title}</h3>
                  <p className="text-white/40 text-sm font-light leading-relaxed line-clamp-2">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// --- PAGE: INSIGHTS (BLOG ARCHIVE) ---
const Insights: React.FC = () => (
  <div className="max-w-7xl mx-auto px-6 py-24">
    <SEO
      title="Knowledge Vault | Legal Insights & Intelligence"
      description="A comprehensive archive of legal insights, property law guides, and corporate advisory from O.E. AGBATUTU & CO."
      keywords={['Nigerian Law Blog', 'Legal Advice Asaba', 'Property Law Delta', 'Legal Intelligence']}
    />
    <div className="mb-20 space-y-6">
      <h2 className="text-6xl serif italic text-white">Legal <span className="gold-text">Intelligence.</span></h2>
      <p className="text-white/50 text-xl font-light">Topical Authority in Nigerian Law and Property Advisory.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {ARTICLES.map(article => (
        <Link key={article.id} to={`/blog/${article.slug}`} className="p-8 border border-white/5 hover:border-gold/40 bg-white/[0.01] transition-all group">
          <p className="text-[9px] gold-text uppercase tracking-widest font-bold mb-4">{article.category}</p>
          <h3 className="text-2xl serif text-white mb-6 group-hover:text-gold transition-colors">{article.title}</h3>
          <p className="text-white/40 text-sm font-light mb-8">{article.excerpt}</p>
          <div className="flex justify-between items-center text-[8px] text-white/20 uppercase tracking-widest">
            <span>{article.date}</span>
            <span className="group-hover:text-gold transition-colors">READ BRIEF →</span>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

// --- MAIN ROUTING ---
const App: React.FC = () => {
  return (
    <HelmetProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout><Landing /></Layout>} />
          <Route path="/about" element={<Layout><Landing /></Layout>} />
          <Route path="/practice/:slug" element={<Layout><PillarView /></Layout>} />
          <Route path="/insights" element={<Layout><Insights /></Layout>} />
          <Route path="/blog/:slug" element={<Layout><BlogPostView /></Layout>} />
          <Route path="/contact" element={<Layout><Landing /></Layout>} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </HashRouter>
    </HelmetProvider>
  );
};

export default App;
