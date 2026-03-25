import React, { useEffect, useState } from 'react';
import { Home, MessageCircle, FileText, ShoppingBag, Mic, Menu, X } from 'lucide-react';
// import ThemeToggle from './ThemeToggle';
import './Layout.css';

const Layout = ({ children, activeTab = 'chat', onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }, []);

  const handleNavClick = (tab) => {
    onTabChange(tab);
    setIsMenuOpen(false);
  };

  return (
    <div className="layout-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="logo-placeholder"></div>
          <h1 className="brand-name">HerVoice</h1>
        </div>
        <div className="header-actions">
          <button className="menu-toggle-btn" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} color="var(--text-primary)" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {children}
      </main>

      {/* Slider Menu Overlay */}
      <div 
        className={`slider-menu-overlay ${isMenuOpen ? 'open' : ''}`} 
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Slider Menu */}
      <aside className={`slider-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="slider-header">
          <h2>Menu</h2>
          <button className="close-menu-btn" onClick={() => setIsMenuOpen(false)}>
            <X size={24} color="var(--text-primary)" />
          </button>
        </div>
        <nav className="slider-nav">
          <button className={`slider-nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => handleNavClick('home')}>
            <Home size={20} /><span>Home</span>
          </button>
          <button className={`slider-nav-item ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => handleNavClick('chat')}>
            <MessageCircle size={20} /><span>Chatbot</span>
          </button>
          <button className={`slider-nav-item ${activeTab === 'voice' ? 'active' : ''}`} onClick={() => handleNavClick('voice')}>
            <Mic size={20} /><span>Voice</span>
          </button>
          <button className={`slider-nav-item ${activeTab === 'files' ? 'active' : ''}`} onClick={() => handleNavClick('files')}>
            <FileText size={20} /><span>Files</span>
          </button>
          <button className={`slider-nav-item ${activeTab === 'shop' ? 'active' : ''}`} onClick={() => handleNavClick('shop')}>
            <ShoppingBag size={20} /><span>Shop</span>
          </button>
        </nav>
      </aside>

      {/* Footer Navigation */}
      <footer className="app-footer">
        <nav className="bottom-nav">
          <button 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => onTabChange('home')}
          >
            <Home size={24} />
            <span>Home</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => onTabChange('chat')}
          >
            <MessageCircle size={24} />
            <span>Chatbot</span>
          </button>
          
          {/* Prominent Voice Action Button */}
          <div className="nav-item-center">
            <button 
              className={`voice-fab ${activeTab === 'voice' ? 'active' : ''}`}
              onClick={() => onTabChange('voice')}
            >
              <Mic size={28} />
            </button>
          </div>
          
          <button 
            className={`nav-item ${activeTab === 'files' ? 'active' : ''}`}
            onClick={() => onTabChange('files')}
          >
            <FileText size={24} />
            <span>Files</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'shop' ? 'active' : ''}`}
            onClick={() => onTabChange('shop')}
          >
            <ShoppingBag size={24} />
            <span>Shop</span>
          </button>
        </nav>
      </footer>
    </div>
  );
};

export default Layout;
