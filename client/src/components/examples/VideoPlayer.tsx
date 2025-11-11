import VideoPlayer from "../VideoPlayer";

export default function VideoPlayerExample() {
  return (
    <VideoPlayer
      title="Cyberpunk 2077: The Movie"
      onBackClick={() => console.log("Back clicked")}
    />
  );
}
