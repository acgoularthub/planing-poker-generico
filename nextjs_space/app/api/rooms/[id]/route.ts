import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const roomId = params?.id ?? '';
    if (!roomId) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    const room = await prisma.room.findUnique({
      where: { id: roomId },
      include: {
        participants: {
          orderBy: { createdAt: 'asc' },
        },
        votes: true,
      },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    let customValues: string[] | null = null;
    if (room.scale === 'custom' && room.customValues) {
      try { customValues = JSON.parse(room.customValues); } catch { customValues = null; }
    }

    return NextResponse.json({
      id: room.id,
      scale: room.scale,
      customValues,
      revealed: room.revealed,
      participants: room.participants?.map?.((p: { id: string; name: string; isObserver: boolean; lastSeen: Date }) => ({
        id: p?.id ?? '',
        name: p?.name ?? '',
        isObserver: p?.isObserver ?? false,
        lastSeen: p?.lastSeen?.toISOString?.() ?? new Date().toISOString(),
      })) ?? [],
      votes: room.votes?.map?.((v: { participantId: string; value: string }) => ({
        participantId: v?.participantId ?? '',
        value: v?.value ?? '',
      })) ?? [],
    });
  } catch (error) {
    console.error('Error fetching room:', error);
    return NextResponse.json({ error: 'Failed to fetch room' }, { status: 500 });
  }
}
