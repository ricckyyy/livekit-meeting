export type RoomRecord = {
  id: string;
  name: string;
  createdAt: string;
};

export type ParticipantRecord = {
  id: string;
  name: string;
  identity: string;
  roomId: string;
  joinedAt: string;
};
