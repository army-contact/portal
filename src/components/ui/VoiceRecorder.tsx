'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, Square, Play, Pause, Trash2, Loader2 } from 'lucide-react';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { MAX_VOICE_DURATION, VOICE_MIME_TYPES } from '@/lib/constants';

function getSupportedMimeType(): string | null {
  if (typeof MediaRecorder === 'undefined') return null;
  for (const mime of VOICE_MIME_TYPES) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return null;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

async function convertToMp3(blob: Blob): Promise<Blob> {
  const lamejs = (await import('lamejs')).default ?? (await import('lamejs'));

  const arrayBuffer = await blob.arrayBuffer();
  const audioCtx = new AudioContext();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  audioCtx.close();

  const sampleRate = audioBuffer.sampleRate;
  const channels = audioBuffer.numberOfChannels;
  const samples = audioBuffer.getChannelData(0);

  // Convert float32 to int16
  const int16 = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }

  const encoder = new lamejs.Mp3Encoder(channels === 1 ? 1 : 1, sampleRate, 128);
  const mp3Chunks: BlobPart[] = [];
  const blockSize = 1152;

  for (let i = 0; i < int16.length; i += blockSize) {
    const chunk = int16.subarray(i, i + blockSize);
    const encoded = encoder.encodeBuffer(chunk);
    if (encoded.length > 0) mp3Chunks.push(new Uint8Array(encoded.buffer) as BlobPart);
  }

  const flushed = encoder.flush();
  if (flushed.length > 0) mp3Chunks.push(new Uint8Array(flushed.buffer) as BlobPart);

  return new Blob(mp3Chunks, { type: 'audio/mpeg' });
}

export default function VoiceRecorder() {
  const { formData, dispatch, language } = useFormContext();
  const [isRecording, setIsRecording] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [permissionError, setPermissionError] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const durationRef = useRef(0);

  useEffect(() => {
    setIsSupported(
      typeof navigator !== 'undefined' &&
        !!navigator.mediaDevices?.getUserMedia &&
        getSupportedMimeType() !== null
    );
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsRecording(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      setPermissionError(false);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = getSupportedMimeType()!;
      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const webmBlob = new Blob(chunksRef.current, { type: mimeType });
        setIsConverting(true);
        try {
          const mp3Blob = await convertToMp3(webmBlob);
          const reader = new FileReader();
          reader.onloadend = () => {
            dispatch({
              type: 'SET_VOICE_NOTE',
              payload: { data: reader.result as string, duration: durationRef.current },
            });
            setIsConverting(false);
          };
          reader.readAsDataURL(mp3Blob);
        } catch {
          // Fallback to webm if conversion fails
          const reader = new FileReader();
          reader.onloadend = () => {
            dispatch({
              type: 'SET_VOICE_NOTE',
              payload: { data: reader.result as string, duration: durationRef.current },
            });
            setIsConverting(false);
          };
          reader.readAsDataURL(webmBlob);
        }
      };

      recorder.start(1000);
      setIsRecording(true);
      setDuration(0);
      durationRef.current = 0;

      timerRef.current = setInterval(() => {
        setDuration((prev) => {
          const next = prev + 1;
          durationRef.current = next;
          if (next >= MAX_VOICE_DURATION) {
            stopRecording();
            return prev;
          }
          return next;
        });
      }, 1000);
    } catch {
      setPermissionError(true);
    }
  };

  const deleteRecording = () => {
    dispatch({ type: 'SET_VOICE_NOTE', payload: { data: null, duration: 0 } });
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (!formData.voiceNote) return;

    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    const audio = new Audio(formData.voiceNote);
    audioRef.current = audio;
    audio.onended = () => setIsPlaying(false);
    audio.play();
    setIsPlaying(true);
  };

  if (!isSupported) {
    return (
      <div className="text-center py-6 text-stone-500 text-sm">
        {t('voice.unsupported', language)}
      </div>
    );
  }

  if (permissionError) {
    return (
      <div className="text-center py-6 text-red-500 text-sm">
        {t('voice.permission', language)}
      </div>
    );
  }

  // Converting
  if (isConverting) {
    return (
      <div className="flex flex-col items-center gap-3 py-8">
        <Loader2 size={32} className="animate-spin text-terracotta" />
        <p className="text-sm text-stone-500">Converting...</p>
      </div>
    );
  }

  // Has recording
  if (formData.voiceNote) {
    return (
      <div className="flex items-center gap-3 p-4 bg-sage/10 rounded-2xl border border-sage/30">
        <button
          onClick={togglePlayback}
          className="w-12 h-12 rounded-full bg-sage text-white flex items-center justify-center"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <div className="flex-1">
          <p className="text-sm font-medium text-stone-700">
            {t('voice.play', language)}
          </p>
          <p className="text-xs text-stone-500">
            {formatDuration(formData.voiceNoteDuration)}
          </p>
        </div>
        <button
          onClick={deleteRecording}
          className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200"
        >
          <Trash2 size={18} />
        </button>
      </div>
    );
  }

  // Recording UI
  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
          isRecording
            ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30'
            : 'bg-terracotta text-white hover:bg-terracotta/90 shadow-md'
        }`}
      >
        {isRecording ? <Square size={28} /> : <Mic size={32} />}
      </button>

      {isRecording ? (
        <div className="text-center">
          <p className="text-lg font-semibold text-red-600">{formatDuration(duration)}</p>
          <p className="text-sm text-stone-500">{t('voice.recording', language)}</p>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-sm font-medium text-stone-700">{t('voice.start', language)}</p>
          <p className="text-xs text-stone-400 mt-1">{t('voice.max', language)}</p>
        </div>
      )}
    </div>
  );
}
