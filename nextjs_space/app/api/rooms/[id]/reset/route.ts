import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const roomId = params?.id ?? '';
    if (!roomId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Delete all votes and reset revealed
    await prisma.$transaction([
      prisma.vote.deleteMany({ where: { roomId } }),
      prisma.room.update({
        where: { id: roomId },
        data: { revealed: false },
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resetting votes:', error);
    return NextResponse.json({ error: 'Failed to reset votes' }, { status: 500 });
  }
}
