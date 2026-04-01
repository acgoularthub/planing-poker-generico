import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const participantId = params?.id ?? '';
    if (!participantId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Delete votes first, then participant
    await prisma.vote.deleteMany({ where: { participantId } });
    await prisma.participant.delete({ where: { id: participantId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error leaving room:', error);
    return NextResponse.json({ error: 'Failed to leave room' }, { status: 500 });
  }
}
