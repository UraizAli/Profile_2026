'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Play, RotateCcw, Mail, MessageCircle, Linkedin } from 'lucide-react';

type Status = 'idle' | 'playing' | 'paused' | 'ended';

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  const playVideo = () => {
    const video = videoRef.current;
    if (video) void video.play();
  };

  const replay = () => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      void video.play();
    }
  };

  const showPoster = status === 'idle' || status === 'paused';

  return (
    <>
      {showPoster && (
        <span className="about-video-badge">
          <Play size={13} /> Intro · 60s
        </span>
      )}

      <video
        ref={videoRef}
        controls={status === 'playing'}
        playsInline
        preload="metadata"
        poster="/uraiz-intro-poster.jpg"
        onPlay={() => setStatus('playing')}
        onPause={() => {
          const video = videoRef.current;
          if (video && !video.ended) setStatus('paused');
        }}
        onEnded={() => setStatus('ended')}
      >
        <source src="/uraiz-intro.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {showPoster && (
        <button className="video-poster" onClick={playVideo} aria-label="Play introduction video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="video-poster-frame" src="/uraiz-intro-poster.jpg" alt="" aria-hidden />
          <span className="video-poster-scrim" aria-hidden />
          <span className="video-poster-playbtn" aria-hidden>
            <span className="video-poster-pulse" />
            <Play size={30} fill="currentColor" />
          </span>
          <div className="video-poster-info">
            <span className="video-poster-name">Uraiz Ali</span>
            <span className="video-poster-role">AI Systems Architect &amp; CTO at Typin</span>
            <div className="video-poster-tags">
              <span>Agentic AI</span>
              <span>Multi-Agent Systems</span>
              <span>Enterprise Automation</span>
            </div>
          </div>
        </button>
      )}

      {status === 'ended' && (
        <div className="video-endcard">
          <span className="video-endcard-glow" aria-hidden />
          <div className="video-endcard-photo">
            <Image src="/uraiz-profile.png" alt="Uraiz Ali" fill sizes="96px" />
          </div>
          <span className="video-endcard-tag">LET&apos;S CONNECT</span>
          <h3>Thanks for watching. Let&apos;s build something.</h3>
          <div className="video-endcard-links">
            <a href="mailto:uraizali@typin.co">
              <Mail size={18} /> uraizali@typin.co
            </a>
            <a href="https://wa.me/13025606168" target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> +1 302 560 6168
            </a>
            <a href="https://wa.me/923104131563" target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> +92 310 4131563
            </a>
            <a href="https://www.linkedin.com/in/uraizali/" target="_blank" rel="noreferrer">
              <Linkedin size={18} /> linkedin.com/in/uraizali
            </a>
          </div>
          <button className="video-endcard-replay" onClick={replay}>
            <RotateCcw size={15} /> Replay intro
          </button>
        </div>
      )}
    </>
  );
}
