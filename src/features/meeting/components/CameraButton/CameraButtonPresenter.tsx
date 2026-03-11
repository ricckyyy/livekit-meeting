import { IconButton } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';

type Props = {
  isCameraOff: boolean;
  disabled: boolean;
  onToggle: () => void;
};

export const CameraButtonPresenter = ({ isCameraOff, disabled, onToggle }: Props) => {
  return (
    <IconButton onClick={onToggle} disabled={disabled}>
      {isCameraOff ? <VideocamOffIcon /> : <VideocamIcon />}
    </IconButton>
  );
};
