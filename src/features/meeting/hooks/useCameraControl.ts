import { useAtom, useAtomValue } from 'jotai';
import { roomAtom, isCameraOffAtom } from '../stores/meetingAtoms';
import { useCallback, useEffect } from 'react';

export const useCameraControl = () => {
  const room = useAtomValue(roomAtom);
  const [isCameraOff, setIsCameraOff] = useAtom(isCameraOffAtom);

  const toggleCamera = useCallback(async () => {
    if (!room) return;
    await room.localParticipant.setCameraEnabled(isCameraOff);
    setIsCameraOff(prev => !prev);
  }, [room, isCameraOff, setIsCameraOff]);

  useEffect(() => {
    return () => {
      room?.localParticipant.setCameraEnabled(false);
    };
  }, [room]);

  return { isCameraOff, toggleCamera };
};
