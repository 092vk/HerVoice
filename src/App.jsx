import React, { useState } from 'react';
import Layout from './components/Layout';
import ChatInterface from './components/ChatInterface';
import VoiceAgent from './components/VoiceAgent';
import ShopInterface from './components/ShopInterface';
import HomeInterface from './components/HomeInterface';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [initialQuery, setInitialQuery] = useState(null);

  const handleIssueSelect = (issue) => {
    setInitialQuery(issue);
    setActiveTab('chat');
  };

  const handleQueryProcessed = () => {
    setInitialQuery(null);
  };
  
  const renderContent = () => {
    switch(activeTab) {
      case 'chat':
        return <ChatInterface initialQuery={initialQuery} onQueryProcessed={handleQueryProcessed} />;
      case 'voice':
        return <VoiceAgent onClose={() => setActiveTab('chat')} />;
      case 'shop':
        return <ShopInterface />;
      case 'home':
        return <HomeInterface onSelectIssue={handleIssueSelect} onStartVoice={() => setActiveTab('voice')} />;
      case 'files':
      default:
        return (
          <div className="demo-content">
            <div className="hero-section">
              <h2>Welcome to HerVoice</h2>
              <p>Your premium conversational AI healthcare assistant. How can we help you today?</p>
              <button className="premium-btn" onClick={() => setActiveTab('voice')}>
                Start Voice Consultation
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;
