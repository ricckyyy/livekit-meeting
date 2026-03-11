import { useSetAtom } from 'jotai';
import { roomAtom } from '../stores/meetingAtoms';
import { createRoom } from '../../../lib/livekit/createRoom';

export const useRoom = () => {
  const setRoom = useSetAtom(roomAtom);

  const joinRoom = async (
    roomId: string,
    roomName: string,
    participantName: string
  ) => {
    const tokenRes = await fetch('/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomName, participantName }),
    });
    const { token } = await tokenRes.json();

    const room = createRoom();
    await room.connect(process.env.NEXT_PUBLIC_LIVEKIT_URL!, token);
    setRoom(room);

    await fetch(`/api/rooms/${roomId}/participants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: participantName, identity: participantName }),
    });
  };

  const leaveRoom = async (room: import('livekit-client').Room) => {
    await room.disconnect();
    setRoom(null);
  };

  return { joinRoom, leaveRoom };
};
