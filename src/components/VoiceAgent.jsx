import React, { useState } from 'react';
import { PhoneCall, PhoneOff, X, Loader2 } from 'lucide-react';
import './VoiceAgent.css';

const VoiceAgent = ({ onClose }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [callStatus, setCallStatus] = useState('idle'); // idle, calling, active, error
  const [message, setMessage] = useState("Enter your phone number to receive a call from HerVoice.");

  const handleAction = async () => {
    if (callStatus === 'active' || callStatus === 'error') {
      setCallStatus('idle');
      setMessage("Enter your phone number to receive a call from HerVoice.");
      setPhoneNumber('');
      return;
    }

    if (!phoneNumber.trim()) {
      setMessage("Please enter a valid phone number.");
      return;
    }

    setCallStatus('calling');
    setMessage("Initiating call...");

    try {
      const apiKey = import.meta.env.VITE_BOLNA_API_KEY;
      const agentId = import.meta.env.VITE_BOLNA_AGENT_ID;

      if (!apiKey || !agentId) {
        throw new Error("Missing Bolna API credentials in .env.local");
      }

      // Ensure the phone number includes +91 for E.164 format if missing
      let formattedPhone = phoneNumber;
      if (phoneNumber.startsWith('+')) {
        formattedPhone = '+' + phoneNumber.replace(/\D/g, '');
      } else {
        formattedPhone = `+91${phoneNumber.replace(/\D/g, '')}`;
      }
      
      const payload = {
        agent_id: agentId,
        recipient_phone_number: formattedPhone
      };
      
      console.log("[Bolna API Request] Initiating call...", payload);

      const response = await fetch('https://api.bolna.dev/call', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.error("[Bolna API Error HTTP " + response.status + "]", errData);
        
        let errorMsg = errData.message || "Failed to initiate call";
        if (errorMsg.includes("recipient_phone_number is not valid")) {
           errorMsg += " Make sure to include the country code (e.g., +15551234567).";
        }
        
        throw new Error(errorMsg);
      }

      console.log("[Bolna API Success]", await response.json().catch(() => ({})));
      setCallStatus('active');
      setMessage("Agent is calling you now! Please answer your phone.");
      
    } catch (error) {
      console.error("Bolna API Error:", error);
      setCallStatus('error');
      setMessage(error.message || "Could not connect to the Voice Agent at this time. Check API credentials.");
    }
  };

  return (
    <div className="voice-container">
      {onClose && (
        <button className="close-btn" onClick={onClose} aria-label="Close Voice Agent">
          <X size={24} />
        </button>
      )}
      
      {callStatus !== 'idle' && (
        <div className="status-badge">
          <span className={`status-dot ${callStatus === 'active' || callStatus === 'calling' ? 'active' : ''}`}></span>
          {callStatus === 'calling' && 'Connecting...'}
          {callStatus === 'active' && 'Call Dispatched'}
          {callStatus === 'error' && 'Connection Failed'}
        </div>
      )}

      <div className="mic-wrapper">
        <div className={`ripple ripple-3 ${(callStatus === 'calling' || callStatus === 'active') ? 'animate' : ''}`}></div>
        <div className={`ripple ripple-2 ${(callStatus === 'calling' || callStatus === 'active') ? 'animate' : ''}`}></div>
        <div className={`ripple ripple-1 ${(callStatus === 'calling' || callStatus === 'active') ? 'animate' : ''}`}></div>
        
        <button 
          className={`main-mic-btn ${callStatus === 'calling' ? 'listening' : ''} ${callStatus === 'active' ? 'active-call' : ''}`}
          onClick={handleAction}
          disabled={callStatus === 'calling'}
          aria-label={callStatus === 'active' ? "End Call" : "Call HerVoice"}
        >
          {callStatus === 'calling' && <Loader2 size={48} className="spin-anim" />}
          {(callStatus === 'idle' || callStatus === 'error') && <PhoneCall size={48} />}
          {callStatus === 'active' && <PhoneOff size={48} />}
        </button>
      </div>
      
      {callStatus === 'idle' || callStatus === 'error' ? (
        <div className="phone-input-container">
          <input 
            type="tel" 
            placeholder="9876543210" 
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="phone-input"
          />
        </div>
      ) : null}

      <div className="transcript-box">
        <p>{message}</p>
      </div>
    </div>
  );
};

export default VoiceAgent;
