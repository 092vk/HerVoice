import React from 'react';
import { Home, MessageCircle, FileText, ShoppingBag, Mic } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Layout.css';

const Layout = ({ children, activeTab = 'chat', onTabChange }) => {
  return (
    <div className="layout-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="logo-placeholder"></div>
          <h1 className="brand-name">HerVoice</h1>
        </div>
        <div className="header-actions">
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {children}
      </main>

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
