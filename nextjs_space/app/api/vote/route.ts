import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { roomId, participantId, value } = body ?? {};

    if (!roomId || !participantId || !value) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Check if room is not revealed
    const room = await prisma.room.findUnique({ where: { id: roomId } });
    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }
    if (room.revealed) {
      return NextResponse.json({ error: 'Votes already revealed' }, { status: 400 });
    }

    // Upsert vote
    await prisma.vote.upsert({
      where: {
        roomId_participantId: { roomId, participantId },
      },
      update: { value },
      create: { roomId, participantId, value },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error voting:', error);
    return NextResponse.json({ error: 'Failed to vote' }, { status: 500 });
  }
}
