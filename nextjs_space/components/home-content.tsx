'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Users, Plus, LogIn, Sparkles, Minus, Settings2 } from 'lucide-react';

type ScaleType = 'fibonacci' | 'tshirt' | 'custom';

export function HomeContent() {
  const router = useRouter();
  const [roomCode, setRoomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [scale, setScale] = useState<ScaleType>('fibonacci');
  const [customMin, setCustomMin] = useState('1');
  const [customMax, setCustomMax] = useState('5');
  const [customStep, setCustomStep] = useState('1');

  const getCustomValues = (): string[] => {
    const min = Number(customMin) || 1;
    const max = Number(customMax) || 5;
    const step = Number(customStep) || 1;
    if (step <= 0 || min > max) return [];
    const values: string[] = [];
    for (let i = min; i <= max && values.length < 20; i += step) {
      values.push(String(i));
    }
    return values;
  };

  const createRoom = async () => {
    setLoading(true);
    try {
      const payload: any = { scale };
      if (scale === 'custom') {
        const values = getCustomValues();
        if (values.length === 0) return;
        payload.customValues = values;
      }
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.id) {
        router.push(`/room/${data.id}`);
      }
    } catch (error) {
      console.error('Error creating room:', error);
    } finally {
      setLoading(false);
    }
  };

  const joinRoom = () => {
    if (roomCode?.trim()) {
      router.push(`/room/${roomCode.trim()}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-10 h-10 text-purple-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-white">Planning Poker</h1>
        </div>
        <p className="text-lg text-purple-200/80 max-w-md mx-auto">
          Estimativas colaborativas para times ágeis. Crie uma sala e convide sua equipe!
        </p>
      </motion.div>

      <div className="w-full max-w-md space-y-6">
        {/* Create Room */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/10"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Criar Nova Sala
          </h2>

          <div className="mb-4">
            <label className="block text-sm text-purple-200 mb-2">Escala de Votação</label>
            <div className="flex gap-2">
              <button
                onClick={() => setScale('fibonacci')}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  scale === 'fibonacci'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                Fibonacci
              </button>
              <button
                onClick={() => setScale('tshirt')}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  scale === 'tshirt'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                T-Shirt
              </button>
              <button
                onClick={() => setScale('custom')}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                  scale === 'custom'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                <Settings2 className="w-3.5 h-3.5" />
                Personalizada
              </button>
            </div>

            {scale === 'custom' ? (
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs text-purple-300/70 mb-1">Mínimo</label>
                    <input
                      type="number"
                      value={customMin}
                      onChange={(e) => setCustomMin(e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-purple-300/70 mb-1">Máximo</label>
                    <input
                      type="number"
                      value={customMax}
                      onChange={(e) => setCustomMax(e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-purple-300/70 mb-1">Intervalo</label>
                    <input
                      type="number"
                      value={customStep}
                      onChange={(e) => setCustomStep(e.target.value)}
                      min="1"
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg px-3 py-2">
                  <p className="text-xs text-purple-300/60 mb-1">Cartões gerados:</p>
                  <p className="text-sm text-white font-medium">
                    {getCustomValues().length > 0 ? getCustomValues().join(', ') : 'Configure os valores acima'}
                  </p>
                  <p className="text-xs text-purple-300/50 mt-1">{getCustomValues().length} cartão(ões) • Máx. 20</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-purple-300/60 mt-2">
                {scale === 'fibonacci' ? '1, 2, 3, 5, 8, 13, 21' : 'XS, S, M, L, XL'}
              </p>
            )}
          </div>

          <button
            onClick={createRoom}
            disabled={loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Users className="w-5 h-5" />
                Criar Sala
              </>
            )}
          </button>
        </motion.div>

        {/* Join Room */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/10"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <LogIn className="w-5 h-5" />
            Entrar em uma Sala
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              placeholder="Código da sala"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              onKeyDown={(e) => e.key === 'Enter' && joinRoom()}
            />
            <button
              onClick={joinRoom}
              disabled={!roomCode?.trim()}
              className="py-3 px-6 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-all disabled:opacity-50"
            >
              Entrar
            </button>
          </div>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-purple-300/60 text-sm"
      >
        Acesso livre • Sem cadastro necessário
      </motion.p>
    </div>
  );
}
