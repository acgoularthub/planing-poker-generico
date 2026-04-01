'use client';

import { motion } from 'framer-motion';
import { BarChart3, RotateCcw, Calculator } from 'lucide-react';

interface Vote {
  participantId: string;
  value: string;
}

interface Participant {
  id: string;
  name: string;
  isObserver?: boolean;
}

interface VoteResultsProps {
  votes: Vote[];
  participants: Participant[];
  scale: string;
  customValues?: string[] | null;
  onReset: () => void;
}

const FIBONACCI_VALUES: Record<string, number> = {
  '1': 1,
  '2': 2,
  '3': 3,
  '5': 5,
  '8': 8,
  '13': 13,
  '21': 21,
};

export function VoteResults({ votes, participants, scale, customValues, onReset }: VoteResultsProps) {
  const safeVotes = votes ?? [];
  const safeParticipants = participants ?? [];

  // Get only voter participant IDs (exclude observers)
  const voterIds = new Set(
    safeParticipants
      .filter(p => !p?.isObserver)
      .map(p => p?.id)
  );

  // Filter votes to only include votes from non-observers
  const voterVotes = safeVotes.filter(v => voterIds.has(v?.participantId));

  // Calculate vote distribution (only from voters)
  const distribution: Record<string, number> = {};
  voterVotes.forEach?.((vote) => {
    const val = vote?.value ?? '';
    distribution[val] = (distribution[val] ?? 0) + 1;
  });

  // Determine if scale is numeric (fibonacci or custom)
  const isNumericScale = scale === 'fibonacci' || scale === 'custom';

  // Build numeric values map
  const numericValues: Record<string, number> = {};
  if (scale === 'fibonacci') {
    Object.assign(numericValues, FIBONACCI_VALUES);
  } else if (scale === 'custom' && Array.isArray(customValues)) {
    customValues.forEach(v => {
      const num = Number(v);
      if (!isNaN(num)) numericValues[v] = num;
    });
  }

  // Calculate average for numeric scales (only from voters)
  let average: number | null = null;
  if (isNumericScale && voterVotes.length > 0) {
    let sum = 0;
    let count = 0;
    voterVotes.forEach?.((vote) => {
      const numVal = numericValues[vote?.value ?? ''];
      if (numVal !== undefined) {
        sum += numVal;
        count++;
      }
    });
    if (count > 0) {
      average = sum / count;
    }
  }

  // Find closest value from the scale for recommendation
  const findClosestValue = (avg: number): string => {
    const scaleValues = Object.values(numericValues).sort((a, b) => a - b);
    if (scaleValues.length === 0) return String(Math.round(avg));
    let closest = scaleValues[0];
    let minDiff = Math.abs(avg - (closest ?? 0));
    scaleValues.forEach((val) => {
      const diff = Math.abs(avg - (val ?? 0));
      if (diff < minDiff) {
        minDiff = diff;
        closest = val;
      }
    });
    return String(closest);
  };

  const maxVotes = Math.max(...Object.values(distribution ?? {}), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-8 space-y-6"
    >
      {/* Average (Fibonacci only) */}
      {average !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-2xl p-6 border border-purple-400/20 text-center"
        >
          <Calculator className="w-8 h-8 text-purple-400 mx-auto mb-2" />
          <p className="text-purple-200/70 text-sm mb-1">Média dos votos</p>
          <p className="text-4xl font-bold text-white">{average?.toFixed?.(1) ?? '0'}</p>
          <p className="text-purple-200/60 text-sm mt-2">
            Sugestão: <span className="font-bold text-purple-300">{findClosestValue(average)}</span>
          </p>
        </motion.div>
      )}

      {/* Vote Distribution */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Distribuição dos Votos
        </h3>
        <div className="space-y-3">
          {Object.entries(distribution ?? {}).sort((a, b) => {
            const aNum = numericValues[a?.[0] ?? ''] ?? 0;
            const bNum = numericValues[b?.[0] ?? ''] ?? 0;
            return aNum - bNum;
          }).map?.(([value, count]) => (
            <div key={value} className="flex items-center gap-3">
              <span className="w-10 text-right font-bold text-white">{value}</span>
              <div className="flex-1 h-8 bg-white/10 rounded-lg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((count ?? 0) / maxVotes) * 100}%` }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-end pr-2"
                >
                  <span className="text-white text-sm font-medium">{count}</span>
                </motion.div>
              </div>
              <span className="text-purple-200/60 text-sm w-16">
                {voterVotes.length > 0 ? (((count ?? 0) / voterVotes.length) * 100).toFixed(0) : 0}%
              </span>
            </div>
          )) ?? []}
        </div>
      </motion.div>

      {/* Reset Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center"
      >
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Nova Votação
        </button>
      </motion.div>
    </motion.div>
  );
}
