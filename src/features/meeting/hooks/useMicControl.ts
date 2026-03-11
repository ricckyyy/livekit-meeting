    import { useAtom, useAtomValue } from 'jotai';
import { roomAtom, isMutedAtom } from '../stores/meetingAtoms';
import { useCallback } from 'react';

export const useMicControl = () => {
  const room = useAtomValue(roomAtom);
  const [isMuted, setIsMuted] = useAtom(isMutedAtom);

  const toggleMute = useCallback(async () => {
    if (!room) return;
    await room.localParticipant.setMicrophoneEnabled(isMuted);
    setIsMuted(prev => !prev);
  }, [room, isMuted, setIsMuted]);

  return { isMuted, toggleMute };
};
