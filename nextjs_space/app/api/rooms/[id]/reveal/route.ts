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

    await prisma.room.update({
      where: { id: roomId },
      data: { revealed: true },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error revealing votes:', error);
    return NextResponse.json({ error: 'Failed to reveal votes' }, { status: 500 });
  }
}
