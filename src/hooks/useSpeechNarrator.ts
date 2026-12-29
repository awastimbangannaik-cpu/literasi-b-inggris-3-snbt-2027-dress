import { useCallback, useEffect, useRef, useState } from 'react';
import { SpeechSegment } from '../types/exam';

export type NarratorStatus = 'idle' | 'playing' | 'paused';

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: 'en-US' | 'id-ID'): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const targetPrefix = lang === 'id-ID' ? 'id' : 'en';

  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (matching.length === 0) return null;

  // Prefer natural/neural/Google/Microsoft voices when available
  const preferred = matching.find((v) =>
    /natural|neural|google|microsoft|samantha|daniel|damayanti|andika/i.test(v.name)
  );
  if (preferred) return preferred;

  if (lang === 'en-US') {
    const us = matching.find((v) => v.lang.toLowerCase() === 'en-us');
    if (us) return us;
    const gb = matching.find((v) => v.lang.toLowerCase() === 'en-gb');
    if (gb) return gb;
  }

  return matching[0];
}

export function useSpeechNarrator() {
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [rate, setRate] = useState<number>(0.95);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [activeLang, setActiveLang] = useState<'en-US' | 'id-ID' | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const queueRef = useRef<SpeechSegment[]>([]);
  const indexRef = useRef<number>(0);
  const rateRef = useRef<number>(rate);
  const tokenRef = useRef<number>(0);

  rateRef.current = rate;

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    tokenRef.current += 1;
    queueRef.current = [];
    indexRef.current = 0;
    setStatus('idle');
    setActiveLabel('');
    setActiveLang(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakNext = useCallback(
    (runToken: number) => {
      if (runToken !== tokenRef.current) return;
      const list = queueRef.current;
      const idx = indexRef.current;

      if (idx >= list.length) {
        setStatus('idle');
        setActiveLabel('');
        setActiveLang(null);
        return;
      }

      const segment = list[idx];
      const cleaned = segment.text.replace(/\s+/g, ' ').trim();
      if (!cleaned) {
        indexRef.current += 1;
        speakNext(runToken);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = segment.lang;
      utterance.rate = rateRef.current;
      utterance.pitch = 1.0;

      const availableVoices =
        voices.length > 0 ? voices : window.speechSynthesis.getVoices();
      const matched = pickBestVoice(availableVoices, segment.lang);
      if (matched) {
        utterance.voice = matched;
      }

      setActiveLang(segment.lang);

      utterance.onend = () => {
        if (runToken !== tokenRef.current) return;
        indexRef.current += 1;
        speakNext(runToken);
      };

      utterance.onerror = () => {
        if (runToken !== tokenRef.current) return;
        indexRef.current += 1;
        speakNext(runToken);
      };

      window.speechSynthesis.speak(utterance);
    },
    [voices]
  );

  const playSegments = useCallback(
    (segments: SpeechSegment[], label: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      stop();
      const filtered = segments.filter((s) => s.text.trim().length > 0);
      if (filtered.length === 0) return;

      const runToken = tokenRef.current;
      queueRef.current = filtered;
      indexRef.current = 0;
      setActiveLabel(label);
      setStatus('playing');
      speakNext(runToken);
    },
    [speakNext, stop]
  );

  const pause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [status]);

  const resume = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  }, [status]);

  return {
    isSupported,
    status,
    rate,
    setRate,
    activeLabel,
    activeLang,
    playSegments,
    pause,
    resume,
    stop,
  };
}
