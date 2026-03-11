import { Room, RoomOptions } from 'livekit-client';

export const createRoom = (options?: RoomOptions): Room => {
  return new Room(options);
};
