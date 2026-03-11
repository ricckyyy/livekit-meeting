import { Box } from '@mui/material';
import { useEffect, useRef } from 'react';

type Props = {
  stream: MediaStream | null;
  label: string;
};

export const VideoTilePresenter = ({ stream, label }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <Box sx={{ position: 'relative', bgcolor: '#000', borderRadius: 1, overflow: 'hidden' }}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{ width: '100%', display: 'block' }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 8,
          left: 8,
          color: '#fff',
          fontSize: 14,
          bgcolor: 'rgba(0,0,0,0.5)',
          px: 1,
          borderRadius: 0.5,
        }}
      >
        {label}
      </Box>
    </Box>
  );
};
