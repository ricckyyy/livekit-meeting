import { useAtomValue } from 'jotai';
import { roomAtom } from '../../stores/meetingAtoms';
import { useMicControl } from '../../hooks/useMicControl';
import { MicButtonPresenter } from './MicButtonPresenter';

export const MicButtonContainer = () => {
  const room = useAtomValue(roomAtom);
  const { isMuted, toggleMute } = useMicControl();

  return (
    <MicButtonPresenter
      isMuted={isMuted}
      disabled={!room}
      onToggle={toggleMute}
    />
  );
};
