import { useAtomValue } from 'jotai';
import { roomAtom } from '../../stores/meetingAtoms';
import { useCameraControl } from '../../hooks/useCameraControl';
import { CameraButtonPresenter } from './CameraButtonPresenter';

export const CameraButtonContainer = () => {
  const room = useAtomValue(roomAtom);
  const { isCameraOff, toggleCamera } = useCameraControl();

  return (
    <CameraButtonPresenter
      isCameraOff={isCameraOff}
      disabled={!room}
      onToggle={toggleCamera}
    />
  );
};
