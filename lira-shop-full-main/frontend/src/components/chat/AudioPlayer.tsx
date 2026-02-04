import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AudioPlayerProps {
    src: string;
    autoPlay?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, autoPlay = false }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
    };

    return (
        <div className="flex items-center gap-2 mt-2 bg-secondary/30 p-2 rounded-lg max-w-[200px]">
            <audio
                ref={audioRef}
                src={src}
                autoPlay={autoPlay}
                onEnded={handleEnded}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="hidden"
            />
            <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full bg-accent/10 text-accent hover:bg-accent/20"
                onClick={togglePlay}
            >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </Button>
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                {isPlaying && (
                    <div className="h-full bg-accent animate-[pulse_1s_ease-in-out_infinite]" style={{ width: '60%' }} />
                )}
            </div>
            <Volume2 className="h-4 w-4 text-muted-foreground" />
        </div>
    );
};
