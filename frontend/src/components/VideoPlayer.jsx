import { forwardRef, useImperativeHandle, useRef } from "react";

const VideoPlayer = forwardRef(function VideoPlayer({ videoId }, ref) {
  const iframeRef = useRef(null);

  useImperativeHandle(ref, () => ({
    seekTo(seconds) {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [seconds, true] }), "*");
      win.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
    },
  }));

  if (!videoId) return null;

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden border border-zinc-800 bg-black">
      <iframe
        ref={iframeRef}
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
        title="YouTube Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
});

export default VideoPlayer;