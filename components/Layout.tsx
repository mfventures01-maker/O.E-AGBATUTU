
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_LINK } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  progress?: number;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, progress = 0, hideNav = false }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'The Firm', path: '/about' },
    { label: 'Practice Pillars', path: '/#services' },
    { label: 'Knowledge Vault', path: '/insights' },
    { label: 'Contact', path: '/contact' },
  ];

  // Breadcrumbs logic
  const pathnames = location.pathname.split('/').filter((x) => x);
  const breadcrumbs = pathnames.map((value, index) => {
    const last = index === pathnames.length - 1;
    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
    return (
      <React.Fragment key={to}>
        <span className="mx-2 text-white/20">/</span>
        <Link 
          to={to} 
          className={`hover:text-gold transition-colors ${last ? 'text-white/40' : 'text-white/60'}`}
        >
          {value.replace(/-/g, ' ').toUpperCase()}
        </Link>
      </React.Fragment>
    );
  });

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col bg-navy selection:bg-[#C8A951] selection:text-navy">
      {/* Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "O.E. Agbatutu & Co",
          "description": "Premium Civil Litigation and Property Law experts in Asaba, Delta State.",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Suite 16 Okey Anwadike Plaza, No 1 Junior Quarters Junction, Okpanam Road",
            "addressLocality": "Asaba",
            "addressRegion": "Delta State",
            "postalCode": "320242",
            "addressCountry": "NG"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "6.2235",
            "longitude": "6.6908"
          },
          "url": "https://agbatutulegal.com",
          "telephone": "+2348060787896"
        })}
      </script>

      {/* Texture Layer */}
      <div className="absolute inset-0 bronze-texture z-0 pointer-events-none opacity-20" />
      
      {/* Watermarks */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 watermark whitespace-nowrap hidden lg:block uppercase tracking-[0.6em]">
        OE AGBATUTU & CO • STRATEGIC LEGAL COMMAND
      </div>

      {/* Header / Navigation */}
      {!hideNav && (
        <nav className="relative z-[100] w-full px-6 py-4 md:px-12 flex justify-between items-center bg-navy/80 backdrop-blur-xl border-b border-white/5 no-print">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border border-gold flex items-center justify-center rotate-45 group-hover:bg-gold transition-all duration-500">
              <span className="text-[11px] text-gold group-hover:text-navy serif -rotate-45 font-bold">OE</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-sm md:text-lg tracking-[0.3em] font-light text-white uppercase">
                O.E. AGBATUTU <span className="gold-text font-bold">& CO</span>
              </h1>
              <p className="text-[7px] tracking-[0.4em] gold-text uppercase opacity-80 leading-tight">
                Asaba's Authority in Property & Litigation
              </p>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(link => (
              <Link 
                key={link.label}
                to={link.path} 
                className="text-[10px] tracking-[0.3em] uppercase text-white/60 hover:text-gold transition-all"
              >
                {link.label}
              </Link>
            ))}
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              className="px-6 py-2.5 bg-gold text-navy text-[10px] tracking-[0.3em] font-bold uppercase hover:bg-white transition-all shadow-xl"
            >
              Command Desk
            </a>
          </div>

          <button className="md:hidden text-gold" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
        </nav>
      )}

      {/* Breadcrumbs */}
      {location.pathname !== '/' && !hideNav && (
        <div className="relative z-10 px-6 md:px-12 py-4 text-[9px] tracking-widest font-bold uppercase no-print">
          <div className="max-w-7xl mx-auto flex items-center">
            <Link to="/" className="text-white/60 hover:text-gold">HOME</Link>
            {breadcrumbs}
          </div>
        </div>
      )}

      {/* Content */}
      <main className="relative z-10 flex-grow flex flex-col">
        {children}
      </main>

      {/* Floating Admin Shield */}
      <Link 
        to="/admin" 
        className="fixed bottom-8 right-8 z-[110] w-14 h-14 bg-navy border border-gold flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(200,169,81,0.3)] hover:scale-110 hover:shadow-[0_0_40px_rgba(200,169,81,0.5)] transition-all group no-print"
        aria-label="Admin Access"
      >
        <svg className="w-6 h-6 text-gold group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <div className="absolute right-full mr-4 bg-navy/90 text-gold text-[9px] px-3 py-1.5 uppercase tracking-widest opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap border border-gold/20">
          Admin Command
        </div>
      </Link>

      {/* Footer */}
      <footer className="relative z-10 pt-24 pb-12 px-6 border-t border-white/5 bg-[#091522] no-print">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 text-left">
             <div className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border border-gold flex items-center justify-center rotate-45"><span className="text-[8px] gold-text -rotate-45">OE</span></div>
                  <h4 className="gold-text text-xs uppercase tracking-[0.3em] font-bold">O.E. AGBATUTU & CO</h4>
               </div>
               <p className="text-white/40 text-[11px] leading-relaxed max-w-xs">
                 The definitive authority for Civil Litigation and Property Law in Asaba, Delta State. Excellence by command.
               </p>
             </div>
             <div className="space-y-6">
               <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Legal Knowledge</h4>
               <ul className="space-y-3 text-[10px] text-white/30 uppercase tracking-widest">
                  {navLinks.map(l => <li key={l.path}><Link to={l.path} className="hover:text-gold transition-colors">{l.label}</Link></li>)}
               </ul>
             </div>
             <div className="space-y-6">
               <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Jurisdiction</h4>
               <p className="text-white/40 text-[11px] leading-relaxed uppercase tracking-tighter">
                 High Court of Delta State<br/>
                 Okey Anwadike Plaza, Asaba
               </p>
             </div>
             <div className="space-y-6">
               <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Emergency Counsel</h4>
               <div className="flex flex-col gap-3">
                 <a href={WHATSAPP_LINK} className="text-gold text-[10px] tracking-widest uppercase hover:underline font-bold">Verified Command Channel</a>
                 <a href="tel:+2348060787896" className="text-white/60 text-[11px]">+234 806 078 7896</a>
               </div>
             </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
            <p className="text-[8px] text-white/20 uppercase tracking-[0.5em]">
              Licensed Legal Practitioners • SCN Enrollment • © {new Date().getFullYear()} O.E. AGBATUTU & CO
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
