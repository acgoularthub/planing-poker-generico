import { RoomContent } from '@/components/room-content';

export const dynamic = 'force-dynamic';

export default function RoomPage({ params }: { params: { roomId: string } }) {
  return <RoomContent roomId={params?.roomId ?? ''} />;
}
