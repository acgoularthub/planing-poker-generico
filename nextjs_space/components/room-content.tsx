'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useSWR from 'swr';
import { Copy, Eye, RotateCcw, Check, Users, ArrowLeft, LogOut } from 'lucide-react';
import Link from 'next/link';
import { VotingCards } from './voting-cards';
import { ParticipantsList } from './participants-list';
import { VoteResults } from './vote-results';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface RoomContentProps {
  roomId: string;
}

export function RoomContent({ roomId }: RoomContentProps) {
  const [participantName, setParticipantName] = useState('');
  const [participantId, setParticipantId] = useState<string | null>(null);
  const [isObserver, setIsObserver] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [observerInput, setObserverInput] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);

  // Load participant from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(`participant_${roomId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setParticipantId(parsed?.id ?? null);
        setParticipantName(parsed?.name ?? '');
        setIsObserver(parsed?.isObserver ?? false);
      } catch (e) {
        console.error('Error parsing stored participant:', e);
      }
    }
  }, [roomId]);

  // Fetch room data with SWR polling
  const { data: room, mutate } = useSWR(
    roomId ? `/api/rooms/${roomId}` : null,
    fetcher,
    { refreshInterval: 1500 }
  );

  // Update participant lastSeen
  useEffect(() => {
    if (!participantId) return;
    const interval = setInterval(() => {
      fetch(`/api/participants/${participantId}/heartbeat`, { method: 'POST' }).catch(console.error);
    }, 5000);
    return () => clearInterval(interval);
  }, [participantId]);

  // Set selected vote from room data
  useEffect(() => {
    if (room?.revealed === false) {
      const myVote = room?.votes?.find?.((v: any) => v?.participantId === participantId);
      setSelectedVote(myVote?.value ?? null);
    } else if (room?.revealed) {
      const myVote = room?.votes?.find?.((v: any) => v?.participantId === participantId);
      setSelectedVote(myVote?.value ?? null);
    }
  }, [room, participantId]);

  const joinRoom = async () => {
    if (!nameInput?.trim()) return;
    try {
      const res = await fetch(`/api/rooms/${roomId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameInput.trim(), isObserver: observerInput }),
      });
      const data = await res.json();
      if (data?.id) {
        localStorage.setItem(`participant_${roomId}`, JSON.stringify({ id: data.id, name: nameInput.trim(), isObserver: data.isObserver }));
        setParticipantId(data.id);
        setParticipantName(nameInput.trim());
        setIsObserver(data.isObserver ?? false);
        mutate();
      }
    } catch (error) {
      console.error('Error joining room:', error);
    }
  };

  const vote = useCallback(async (value: string) => {
    if (!participantId || room?.revealed) return;
    setSelectedVote(value);
    try {
      await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, participantId, value }),
      });
      mutate();
    } catch (error) {
      console.error('Error voting:', error);
    }
  }, [participantId, roomId, room?.revealed, mutate]);

  const revealVotes = async () => {
    try {
      await fetch(`/api/rooms/${roomId}/reveal`, { method: 'POST' });
      mutate();
    } catch (error) {
      console.error('Error revealing votes:', error);
    }
  };

  const resetVotes = async () => {
    try {
      await fetch(`/api/rooms/${roomId}/reset`, { method: 'POST' });
      setSelectedVote(null);
      mutate();
    } catch (error) {
      console.error('Error resetting votes:', error);
    }
  };

  const copyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const leaveRoom = async () => {
    if (!participantId) return;
    try {
      await fetch(`/api/participants/${participantId}/leave`, { method: 'POST' });
    } catch (error) {
      console.error('Error leaving room:', error);
    }
    localStorage.removeItem(`participant_${roomId}`);
    setParticipantId(null);
    setParticipantName('');
    setIsObserver(false);
    setSelectedVote(null);
  };

  // Name entry screen
  if (!participantId) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/10 w-full max-w-md"
        >
          <div className="text-center mb-6">
            <Users className="w-12 h-12 text-purple-400 mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-white">Entrar na Sala</h1>
            <p className="text-purple-200/70 mt-2">Digite seu nome para participar</p>
          </div>

          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Seu nome"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
            onKeyDown={(e) => e.key === 'Enter' && joinRoom()}
            autoFocus
          />

          <label className="flex items-center gap-3 mb-4 cursor-pointer select-none">
            <div className="relative">
              <input
                type="checkbox"
                checked={observerInput}
                onChange={(e) => setObserverInput(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-white/20 rounded-full peer peer-checked:bg-purple-500 transition-colors"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
            </div>
            <div>
              <span className="text-white font-medium">Entrar como observador</span>
              <p className="text-purple-200/50 text-xs">Observadores não votam e não influenciam na média</p>
            </div>
          </label>

          <button
            onClick={joinRoom}
            disabled={!nameInput?.trim()}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50"
          >
            {observerInput ? 'Entrar como Observador' : 'Entrar'}
          </button>

          <Link
            href="/"
            className="mt-4 text-purple-300/70 text-sm hover:text-purple-200 flex items-center justify-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para início
          </Link>
        </motion.div>
      </div>
    );
  }

  // Room not found
  if (room?.error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Sala não encontrada</h1>
          <Link
            href="/"
            className="text-purple-300 hover:text-purple-200 flex items-center justify-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para início
          </Link>
        </div>
      </div>
    );
  }

  const activeParticipants = room?.participants?.filter?.((p: any) => {
    const lastSeen = new Date(p?.lastSeen ?? 0).getTime();
    return Date.now() - lastSeen < 300000; // 5 minutes timeout
  }) ?? [];

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
        >
          <div>
            <Link href="/" className="text-purple-300/70 text-sm hover:text-purple-200 flex items-center gap-1 mb-1">
              <ArrowLeft className="w-3 h-3" />
              Início
            </Link>
            <h1 className="text-2xl font-bold text-white">Planning Poker</h1>
            <p className="text-purple-200/60 text-sm">
              {room?.scale === 'fibonacci' ? 'Fibonacci' : room?.scale === 'custom' ? 'Personalizada' : 'T-Shirt Sizes'} • {participantName}
              {isObserver && <span className="ml-2 px-2 py-0.5 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">Observador</span>}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={copyLink}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-sm transition-all"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiado!' : 'Copiar link'}
            </button>
            <button
              onClick={leaveRoom}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-400/20 rounded-xl text-red-300 text-sm transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </motion.div>

        {/* Participants */}
        <ParticipantsList
          participants={activeParticipants}
          votes={room?.votes ?? []}
          revealed={room?.revealed ?? false}
          currentParticipantId={participantId}
        />

        {/* Voting Cards */}
        <AnimatePresence mode="wait">
          {room?.revealed ? (
            <VoteResults
              key="results"
              votes={room?.votes ?? []}
              participants={activeParticipants}
              scale={room?.scale ?? 'fibonacci'}
              customValues={room?.customValues}
              onReset={resetVotes}
            />
          ) : isObserver ? (
            <motion.div
              key="observer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center"
            >
              <Eye className="w-12 h-12 text-yellow-400/70 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">Modo Observador</h3>
              <p className="text-purple-200/60">
                Você está assistindo a votação. Aguarde os participantes votarem.
              </p>
            </motion.div>
          ) : (
            <VotingCards
              key="voting"
              scale={room?.scale ?? 'fibonacci'}
              customValues={room?.customValues}
              selectedVote={selectedVote}
              onVote={vote}
            />
          )}
        </AnimatePresence>

        {/* Actions */}
        {!room?.revealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-4 mt-8"
          >
            <button
              onClick={revealVotes}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
            >
              <Eye className="w-5 h-5" />
              Revelar Votos
            </button>
            <button
              onClick={resetVotes}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              Resetar
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
