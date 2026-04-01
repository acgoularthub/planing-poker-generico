import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const roomId = params?.id ?? '';
    const body = await req.json().catch(() => ({}));
    const name = body?.name?.trim?.() ?? '';

    if (!roomId || !name) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Check if room exists
    const room = await prisma.room.findUnique({ where: { id: roomId } });
    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    const isObserver = body?.isObserver === true;

    // Create participant
    const participant = await prisma.participant.create({
      data: {
        name,
        roomId,
        isObserver,
        lastSeen: new Date(),
      },
    });

    return NextResponse.json({ id: participant?.id ?? '', isObserver: participant?.isObserver ?? false });
  } catch (error) {
    console.error('Error joining room:', error);
    return NextResponse.json({ error: 'Failed to join room' }, { status: 500 });
  }
}
