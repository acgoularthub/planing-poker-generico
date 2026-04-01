import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const validScales = ['fibonacci', 'tshirt', 'custom'];
    const scale = validScales.includes(body?.scale) ? body.scale : 'fibonacci';

    let customValues: string | null = null;
    if (scale === 'custom' && Array.isArray(body?.customValues) && body.customValues.length > 0) {
      // Validate: all values must be numeric strings
      const values = body.customValues.map((v: any) => String(v).trim()).filter((v: string) => v !== '' && !isNaN(Number(v)));
      if (values.length === 0) {
        return NextResponse.json({ error: 'Custom scale must have at least one numeric value' }, { status: 400 });
      }
      customValues = JSON.stringify(values);
    } else if (scale === 'custom') {
      return NextResponse.json({ error: 'Custom scale requires customValues array' }, { status: 400 });
    }

    const room = await prisma.room.create({
      data: { scale, customValues },
    });

    return NextResponse.json({ id: room?.id ?? '' });
  } catch (error) {
    console.error('Error creating room:', error);
    return NextResponse.json({ error: 'Failed to create room' }, { status: 500 });
  }
}
