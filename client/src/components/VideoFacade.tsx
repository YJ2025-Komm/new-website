import { useState } from "react";
import { Play } from "lucide-react";

interface VideoFacadeProps {
  videoId: string;
  title: string;
}

/**
 * Click-to-load YouTube embed. Nothing from YouTube is requested until the
 * visitor presses play, so the video adds only one small lazy-loaded image to
 * the initial page weight on every device.
 */
export default function VideoFacade({ videoId, title }: VideoFacadeProps) {
  const [active, setActive] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  return (
    <div className="relative w-full aspect-video rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl shadow-slate-900/20">
      {active ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 w-full h-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400"
        >
          <img
            src={thumb}
            onError={() => setThumb(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/20 transition-colors" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600 fill-blue-600 ml-1" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
