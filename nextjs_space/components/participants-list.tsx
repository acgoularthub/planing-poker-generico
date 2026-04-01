'use client';

import { motion } from 'framer-motion';
import { Check, Clock, User, Eye } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  isObserver?: boolean;
}

interface Vote {
  participantId: string;
  value: string;
}

interface ParticipantsListProps {
  participants: Participant[];
  votes: Vote[];
  revealed: boolean;
  currentParticipantId: string;
}

export function ParticipantsList({ participants, votes, revealed, currentParticipantId }: ParticipantsListProps) {
  const safeParticipants = participants ?? [];
  const safeVotes = votes ?? [];

  const voters = safeParticipants.filter(p => !p?.isObserver);
  const observers = safeParticipants.filter(p => p?.isObserver);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10"
    >
      <h2 className="text-sm font-medium text-purple-200/70 mb-3 flex items-center gap-2">
        <User className="w-4 h-4" />
        Participantes ({voters.length})
        {observers.length > 0 && (
          <span className="text-yellow-400/70 ml-2 flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {observers.length} observador{observers.length > 1 ? 'es' : ''}
          </span>
        )}
      </h2>
      <div className="flex flex-wrap gap-2">
        {safeParticipants.map?.((participant) => {
          const vote = safeVotes.find?.((v) => v?.participantId === participant?.id);
          const hasVoted = !!vote;
          const isCurrentUser = participant?.id === currentParticipantId;
          const isObserver = participant?.isObserver ?? false;

          return (
            <motion.div
              key={participant?.id ?? Math.random()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${
                isCurrentUser
                  ? 'bg-purple-500/30 border border-purple-400/30'
                  : isObserver
                  ? 'bg-yellow-500/10 border border-yellow-400/20'
                  : 'bg-white/10'
              }`}
            >
              <span className="text-white font-medium">{participant?.name ?? 'Anônimo'}</span>
              {isObserver ? (
                <Eye className="w-4 h-4 text-yellow-400/70" />
              ) : hasVoted ? (
                revealed ? (
                  <span className="px-2 py-0.5 bg-purple-500 text-white text-xs font-bold rounded-md">
                    {vote?.value ?? '?'}
                  </span>
                ) : (
                  <Check className="w-4 h-4 text-green-400" />
                )
              ) : (
                <Clock className="w-4 h-4 text-yellow-400/70" />
              )}
            </motion.div>
          );
        }) ?? []}
      </div>
    </motion.div>
  );
}
