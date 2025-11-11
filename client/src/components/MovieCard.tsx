import { Play } from "lucide-react";
import { useState } from "react";

interface MovieCardProps {
  id: string;
  title: string;
  thumbnail: string;
  genre?: string;
  year?: number;
  onClick?: () => void;
}

export default function MovieCard({ id, title, thumbnail, genre, year, onClick }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-testid={`card-movie-${id}`}
    >
      <div className="aspect-[3/4] rounded-md overflow-hidden bg-card">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent rounded-md flex flex-col justify-end p-4 transition-opacity duration-300">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/90 flex items-center justify-center hover-elevate active-elevate-2">
              <Play className="h-4 w-4 fill-current text-primary-foreground" />
            </div>
          </div>
          <h3 className="font-medium text-sm mb-1 line-clamp-2" data-testid={`text-movie-title-${id}`}>
            {title}
          </h3>
          {(genre || year) && (
            <p className="text-xs text-muted-foreground">
              {year} {genre && `• ${genre}`}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
