import React from 'react';
import { ArrowRight, ShieldCheck, Clock, MessageCircleHeart, Sparkles, Mic } from 'lucide-react';
import './HomeInterface.css';

const COMMON_ISSUES = [
  "Delayed Periods",
  "Missed Periods",
  "Trying for a Baby",
  "Irregular Periods",
  "UTI",
  "Itching Down There",
  "Vaginal Discharge Issues",
  "Scanty Periods",
  "PCOS or PCOD",
  "Worried I maybe Pregnant",
  "Spotting After taking ECP Pill",
  "Painful Period Cramps",
  "Postpone my Periods",
  "Burning Sensation during Periods"
];

const HomeInterface = ({ onSelectIssue, onStartVoice }) => {
  return (
    <div className="home-container premium-landing">
      {/* Background Ambience */}
      <div className="ambient-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="landing-content">
        {/* Hero Section */}
        <section className="hero-section premium-hero">
          {/* <div className="hero-badge">
            <Sparkles size={14} className="sparkle-icon" />
            <span>HerVoice AI Assistant</span>
          </div> */}
          <h1 className="hero-title">
            Healthcare that actually <span className="highlight-gradient">listens to women.</span>
          </h1>
          <p className="hero-subtitle">
            Experience premium, judgment-free medical guidance backed by advanced conversational AI. Available 24/7.
          </p>
          <div className="hero-cta-group">
            <button 
              className="primary-cta-btn"
              onClick={() => onSelectIssue("Hi, I'd like a general consultation.")}
            >
              Start Chat <ArrowRight size={18} />
            </button>
            <button 
              className="secondary-cta-btn"
              onClick={onStartVoice}
            >
              Start Voice <Mic size={18} />
            </button>
          </div>
        </section>

        {/* Quick Start / Issues Grid */}
        <section className="quick-start-section">
          <h2 className="section-title">What's Bothering You <span className="highlight-text">Today?</span></h2>
          <div className="issues-grid styled-grid">
            {COMMON_ISSUES.map((issue, index) => (
              <button 
                key={index} 
                className="issue-badge glass-badge"
                onClick={() => onSelectIssue(issue)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span>{issue}</span>
                <div className="icon-circle">
                  <ArrowRight size={14} />
                </div>
              </button>
            ))}
          </div>

          <div className="other-issues-container">
            <button 
              className="other-issues-btn glowing-btn"
              onClick={() => onSelectIssue("Other Issues")}
            >
              <span>Ask anything else</span>
              <div className="icon-circle-white">
                <ArrowRight size={14} />
              </div>
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Clock size={24} />
            </div>
            <h3>Always Available</h3>
            <p>Instant answers and medical guidance anytime you need it, day or night.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <MessageCircleHeart size={24} />
            </div>
            <h3>Judgment-Free</h3>
            <p>A safe, private space to ask any question without fear or hesitation.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ShieldCheck size={24} />
            </div>
            <h3>Private & Secure</h3>
            <p>Your health data is encrypted and handled with the highest security standards.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomeInterface;
