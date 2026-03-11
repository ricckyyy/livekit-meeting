'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button, TextField, List, ListItem,
  ListItemButton, ListItemText, Container, Typography, Stack
} from '@mui/material';
import type { RoomRecord } from '@/features/meeting/types/meeting';

export default function TopPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<RoomRecord[]>([]);
  const [roomName, setRoomName] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then(r => r.json()).then(setRooms);
  }, []);

  const createRoom = async () => {
    if (!roomName.trim()) return;
    const res = await fetch('/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: roomName }),
    });
    const room = await res.json();
    router.push(`/meeting/${room.id}`);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>会議システム</Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
        <TextField
          label="会議室名"
          value={roomName}
          onChange={e => setRoomName(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={createRoom}>作成</Button>
      </Stack>

      <Typography variant="h6" gutterBottom>会議室一覧</Typography>
      <List>
        {rooms.map(room => (
          <ListItem key={room.id} disablePadding>
            <ListItemButton onClick={() => router.push(`/meeting/${room.id}`)}>
              <ListItemText
                primary={room.name}
                secondary={new Date(room.createdAt).toLocaleString('ja-JP')}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
