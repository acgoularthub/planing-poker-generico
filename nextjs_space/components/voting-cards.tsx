'use client';

import { motion } from 'framer-motion';

const FIBONACCI_SCALE = ['1', '2', '3', '5', '8', '13', '21'];
const TSHIRT_SCALE = ['XS', 'S', 'M', 'L', 'XL'];

interface VotingCardsProps {
  scale: string;
  customValues?: string[] | null;
  selectedVote: string | null;
  onVote: (value: string) => void;
}

export function VotingCards({ scale, customValues, selectedVote, onVote }: VotingCardsProps) {
  const cards = scale === 'custom' && Array.isArray(customValues) && customValues.length > 0
    ? customValues
    : scale === 'fibonacci' ? FIBONACCI_SCALE : TSHIRT_SCALE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-8"
    >
      <h2 className="text-lg font-semibold text-white text-center mb-4">Escolha sua estimativa</h2>
      <div className="flex flex-wrap justify-center gap-3">
        {cards?.map?.((value, index) => (
          <motion.button
            key={value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onVote?.(value)}
            className={`w-16 h-24 md:w-20 md:h-28 rounded-xl text-xl md:text-2xl font-bold transition-all shadow-lg ${
              selectedVote === value
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white scale-110 shadow-purple-500/40'
                : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
            }`}
          >
            {value}
          </motion.button>
        )) ?? []}
      </div>
    </motion.div>
  );
}
