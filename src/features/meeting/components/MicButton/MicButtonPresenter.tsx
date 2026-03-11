import { IconButton } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';

type Props = {
  isMuted: boolean;
  disabled: boolean;
  onToggle: () => void;
};

export const MicButtonPresenter = ({ isMuted, disabled, onToggle }: Props) => {
  return (
    <IconButton onClick={onToggle} disabled={disabled}>
      {isMuted ? <MicOffIcon /> : <MicIcon />}
    </IconButton>
  );
};
