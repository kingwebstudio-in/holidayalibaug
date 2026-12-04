import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { whatsappGeneralUrl } from '../../lib/whatsapp';

interface SiteHeaderProps {
  onOpenMobileNav: () => void;
  onEnquire: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onOpenMobileNav, onEnquire }) => {
  const { settings } = useSiteData();
  const wa = whatsappGeneralUrl(settings?.whatsappNumber, settings?.whatsappDefaultMessage);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (pathname !== '/') return;
      const sections = ['home', 'villas', 'experiences', 'explore-alibaug', 'list-your-villa'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const navLinks = [
    { label: 'Villas', href: '#villas', id: 'villas' },
    { label: 'Experiences', href: '#experiences', id: 'experiences' },
    { label: 'About Alibaug', href: '#explore-alibaug', id: 'explore-alibaug' },
    { label: 'List Your Villa', href: '#list-your-villa', id: 'list-your-villa' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname !== '/') {
      navigate(`/${href === '#home' ? '' : href}`);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-[#092D28]/95 backdrop-blur-md border-b border-[#D8AD57]/15 ${
        isScrolled ? 'shadow-lg py-2.5' : 'py-3'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2">
        {/* Brand Logo Lockup */}
        <a
          href="/"
          onClick={(e) => {
            if (pathname === '/') {
              handleNavClick(e, '#home');
            } else {
              e.preventDefault();
              navigate('/');
            }
          }}
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8AD57] rounded-sm shrink-0"
        >
          {/* Coastal Palm Emblem */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 text-[#D8AD57] shrink-0 transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 48 48" fill="none" className="w-full h-full drop-shadow">
              {/* Sun / Sunset backdrop */}
              <circle cx="24" cy="24" r="16" fill="url(#goldSunGrad)" fillOpacity="0.25" stroke="#D8AD57" strokeWidth="1.2" />
              {/* Palm trunk */}
              <path d="M22 36C23 30 24 24 23 18" stroke="#D8AD57" strokeWidth="2.4" strokeLinecap="round" />
              {/* Left fronds */}
              <path d="M23 18C18 16 13 19 10 23" stroke="#D8AD57" strokeWidth="2" strokeLinecap="round" />
              <path d="M23 18C16 13 13 11 9 13" stroke="#D8AD57" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M23 18C19 11 16 7 12 7" stroke="#D8AD57" strokeWidth="1.8" strokeLinecap="round" />
              {/* Right fronds */}
              <path d="M23 18C28 15 33 18 37 21" stroke="#D8AD57" strokeWidth="2" strokeLinecap="round" />
              <path d="M23 18C30 13 34 10 38 12" stroke="#D8AD57" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M23 18C27 10 31 7 35 6" stroke="#D8AD57" strokeWidth="1.8" strokeLinecap="round" />
              {/* Coastal waves base */}
              <path d="M12 37C15 35 18 37 22 36C26 35 30 37 34 36" stroke="#D8AD57" strokeWidth="1.6" strokeLinecap="round" />
              <defs>
                <linearGradient id="goldSunGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E8C77F" />
                  <stop offset="1" stopColor="#B58B35" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="font-editorial text-[20px] sm:text-[24px] font-semibold tracking-tight text-white leading-none">
              Holiday<span className="text-[#E8C77F]">Alibag</span>
            </span>
            <span className="text-[7px] sm:text-[8px] font-medium tracking-[0.22em] text-[#D8AD57] uppercase mt-1">
              Villas · Stays · Experiences
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = (pathname === '/' && activeSection === link.id) || (pathname === '/villas' && link.id === 'villas');
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-[13px] font-medium tracking-wide transition-colors relative py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D8AD57] ${
                  isActive ? 'text-[#E8C77F] font-semibold' : 'text-white/90 hover:text-[#D8AD57]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-[#D8AD57] rounded-full transition-all"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-[12px] font-semibold text-[#171916] bg-gradient-to-r from-[#E8C77F] to-[#D8AD57] hover:from-[#F0D597] hover:to-[#E0B55E] active:scale-[0.98] rounded-[6px] shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Enquire on WhatsApp (opens new tab)"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
              <span className="whitespace-nowrap">Enquire on WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onEnquire}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 text-[11.5px] sm:text-[12px] font-semibold text-[#171916] bg-gradient-to-r from-[#E8C77F] to-[#D8AD57] hover:from-[#F0D597] hover:to-[#E0B55E] active:scale-[0.98] rounded-[6px] shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="whitespace-nowrap">Enquire Now</span>
            </button>
          )}

          {/* Menu Button */}
          <button
            onClick={onOpenMobileNav}
            className="p-2 text-white hover:text-[#D8AD57] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8AD57] rounded min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
