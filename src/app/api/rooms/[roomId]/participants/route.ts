import { prisma } from '@/lib/prisma/client';
import { NextResponse } from 'next/server';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ roomId: string }> }
) {
  const { roomId } = await params;
  const { name, identity } = await req.json();
  const participant = await prisma.participant.upsert({
    where: {
      identity_roomId: { identity, roomId },
    },
    update: { joinedAt: new Date() },
    create: { name, identity, roomId },
  });
  return NextResponse.json(participant);
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ roomId: string }> }
) {
  const { roomId } = await params;
  const participants = await prisma.participant.findMany({
    where: { roomId },
    orderBy: { joinedAt: 'asc' },
  });
  return NextResponse.json(participants);
}
