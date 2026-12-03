import { useEffect, useRef, useState } from 'react';
import { BRAND_LOGO_URL } from '../data/products';
import { I18N } from '../data/i18n';
import { useMagnetic } from '../hooks/useMagnetic';
import { Language, PageView, ProductCategory } from '../types';
import { SmartImage } from './SmartImage';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  currentView: PageView;
  activeSection: string;
  onNavigateView: (view: PageView) => void;
  onScrollToSection: (sectionId: string) => void;
  onJumpToCategory: (category: ProductCategory) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  isSticky: boolean;
}

export function Navbar({
  lang,
  onToggleLang,
  currentView,
  activeSection,
  onNavigateView,
  onScrollToSection,
  onJumpToCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  isSticky,
}: NavbarProps) {
  const t = I18N[lang];
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const cartMagnetic = useMagnetic<HTMLButtonElement>();

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleDropdownEnter = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    openTimerRef.current = window.setTimeout(() => setDropdownOpen(true), 120);
  };

  const handleDropdownLeave = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setDropdownOpen(false), 300);
  };

  const handleDropdownSelect = (category: ProductCategory) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onJumpToCategory(category);
  };

  const navLinkClass = (isActive: boolean) =>
    `px-2.5 py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-light-primary bg-light-surface-container-low'
        : 'text-light-on-surface hover:bg-light-surface-container-low'
    }`;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-6 text-center">
        <p className="font-label text-label-sm tracking-wide">{t.announcement}</p>
      </div>

      {/* Sticky Frosted-Glass Navbar */}
      <header
        id="site-header"
        className={`site-navbar sticky top-0 z-40 w-full border-b border-light-outline-variant/30 ${
          isSticky ? 'is-sticky' : ''
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('hero');
            }}
            className="flex items-center gap-2 shrink-0"
          >
            <SmartImage
              src={BRAND_LOGO_URL}
              alt="LUMAA LIFE Logo"
              className="w-10 h-10 rounded-[12px] object-cover border border-light-outline-variant/40"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface tracking-tight whitespace-nowrap">
                LUMAA LIFE
              </span>
              <span className="font-label text-label-sm text-light-secondary whitespace-nowrap">
                by LUMAA GROUP
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-0.5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('hero');
              }}
              className={navLinkClass(currentView === 'home' && activeSection === 'hero')}
            >
              {t.nav_home}
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('about');
              }}
              className={navLinkClass(currentView === 'home' && activeSection === 'about')}
            >
              {t.nav_about}
            </a>

            <a
              href="#collaborators"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('collaborators');
              }}
              className={navLinkClass(
                currentView === 'home' && activeSection === 'collaborators'
              )}
            >
              {t.nav_creators}
            </a>

            {/* IP Merch Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-0.5 ${navLinkClass(
                  currentView === 'home' && activeSection === 'merch'
                )}`}
              >
                <span>{t.nav_merch}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel ${
                  dropdownOpen ? 'is-open' : ''
                } absolute left-0 top-full w-60 rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleDropdownSelect('all')}
                    className="w-full text-left px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t.dd_all}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleDropdownSelect('饰品挂件')}
                    className="w-full text-left px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t.dd_acc}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleDropdownSelect('包袋收纳')}
                    className="w-full text-left px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t.dd_bag}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleDropdownSelect('桌面文具')}
                    className="w-full text-left px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t.dd_stat}
                  </button>
                </li>
              </ul>
            </div>

            <a
              href="#socials"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('socials');
              }}
              className={navLinkClass(currentView === 'home' && activeSection === 'socials')}
            >
              {t.nav_socials}
            </a>

            <button
              type="button"
              onClick={() => onNavigateView('catalog')}
              className={navLinkClass(currentView === 'catalog')}
            >
              {t.nav_catalog}
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('policies')}
              className={navLinkClass(currentView === 'policies')}
            >
              {t.nav_tc}
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('faq')}
              className={navLinkClass(currentView === 'faq')}
            >
              {t.nav_faq}
            </button>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0 font-label text-label-sm whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                translate
              </span>
              <span>{lang === 'en' ? '中文' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={t.btn_wishlist}
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
                favorite
              </span>
              <span className="hidden sm:inline font-label text-label-sm whitespace-nowrap">
                {t.btn_wishlist}
              </span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md tabular-nums">
                {wishlistCount}
              </span>
            </button>

            <button
              ref={cartMagnetic.ref}
              style={cartMagnetic.style}
              type="button"
              onClick={onOpenCart}
              aria-label={t.btn_cart}
              className="lumaa-magnetic inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-sm cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">
                {t.btn_cart}
              </span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-mono-md tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 text-light-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-light-surface-container-lowest border-b border-light-outline-variant/50 px-6 py-4 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('hero');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_home}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('about');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_about}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('collaborators');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_creators}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('merch');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_merch}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('socials');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_socials}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateView('catalog');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-primary"
              >
                {t.nav_catalog}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateView('policies');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_tc}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateView('faq');
                }}
                className="text-left px-3 py-2.5 rounded-[12px] bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                {t.nav_faq}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
