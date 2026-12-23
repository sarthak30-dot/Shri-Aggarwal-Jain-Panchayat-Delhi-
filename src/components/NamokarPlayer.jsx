import React, { useEffect, useRef, useState } from 'react';

// Devotional background audio. The recording itself isn't something to
// source or fabricate here — an official temple site should use audio it
// actually holds the rights to, ideally chanted by the community itself.
// Drop the real file at public/audio/namokar-mantra.mp3 and this wires up
// end to end; until then the control works, it just has nothing to play.
const AUDIO_SRC = '/audio/namokar-mantra.mp3';
const STORAGE_KEY = 'namokarAudioPlaying';

// This used to render a full-viewport "Begin Darshan" gate over every route
// on every load: it locked body scroll, blocked every deep link (someone
// sent /donate saw a splash screen, not the donation page), held a second
// <h1>, trapped no focus and offered no Escape, and started audio off a
// button that didn't say it would. The mantra is worth offering; it isn't
// worth charging admission for. It is now a single opt-in control, and the
// page behind it is never hidden.
//
// The choice persists, so a visitor who turns the mantra on once gets it
// again on their next visit without being asked — and one who never turns
// it on is never interrupted. Browsers block audio that isn't started by a
// user gesture, so a returning listener is armed rather than auto-played:
// the first click, tap or key anywhere on the page resumes it.
export default function NamokarPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [armed, setArmed] = useState(false);

  // Was it playing when they last left?
  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'true') setArmed(true);
    } catch { /* private browsing — stay silent */ }
  }, []);

  // Resume on the first real gesture, then stop listening.
  useEffect(() => {
    if (!armed) return undefined;
    const resume = () => {
      audioRef.current?.play()
        .then(() => setIsPlaying(true))
        .catch(() => { /* no file yet, or still declined */ });
      setArmed(false);
    };
    const opts = { once: true, passive: true };
    window.addEventListener('pointerdown', resume, opts);
    window.addEventListener('keydown', resume, opts);
    return () => {
      window.removeEventListener('pointerdown', resume);
      window.removeEventListener('keydown', resume);
    };
  }, [armed]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setArmed(false);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      try { localStorage.setItem(STORAGE_KEY, 'false'); } catch { /* ignore */ }
    } else {
      audio.play()
        .then(() => {
          setIsPlaying(true);
          try { localStorage.setItem(STORAGE_KEY, 'true'); } catch { /* ignore */ }
        })
        .catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" />

      <div className="mandir-audio-bar" role="group" aria-label="णमोकार मंत्र">
        <button
          className="mandir-audio-bar__btn"
          onClick={toggle}
          aria-label={isPlaying ? 'णमोकार मंत्र रोकें (Pause the Namokar Mantra)' : 'णमोकार मंत्र सुनें (Play the Namokar Mantra)'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5-13-7.5z" />
            </svg>
          )}
        </button>
        <span className="mandir-audio-bar__label deva">णमोकार मंत्र</span>
      </div>
    </>
  );
}
