'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useAtomValue } from 'jotai';
import { Container, TextField, Button, Stack, Box } from '@mui/material';
import { roomAtom } from '@/features/meeting/stores/meetingAtoms';
import { useRoom } from '@/features/meeting/hooks/useRoom';
import { MicButtonContainer } from '@/features/meeting/components/MicButton/MicButtonContainer';
import { CameraButtonContainer } from '@/features/meeting/components/CameraButton/CameraButtonContainer';

export default function MeetingPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const room = useAtomValue(roomAtom);
  const { joinRoom, leaveRoom } = useRoom();
  const [participantName, setParticipantName] = useState('');

  if (!room) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Stack spacing={2}>
          <TextField
            label="表示名"
            value={participantName}
            onChange={e => setParticipantName(e.target.value)}
          />
          <Button
            variant="contained"
            disabled={!participantName.trim()}
            onClick={() => joinRoom(roomId, roomId, participantName)}
          >
            参加する
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 2 }}>
        <MicButtonContainer />
        <CameraButtonContainer />
        <Button
          variant="outlined"
          color="error"
          onClick={() => leaveRoom(room)}
        >
          退出
        </Button>
      </Box>
    </Container>
  );
}
