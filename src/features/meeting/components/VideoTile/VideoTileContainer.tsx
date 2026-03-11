import { VideoTilePresenter } from './VideoTilePresenter';

type Props = {
  stream: MediaStream | null;
  label: string;
};

export const VideoTileContainer = ({ stream, label }: Props) => {
  return <VideoTilePresenter stream={stream} label={label} />;
};
