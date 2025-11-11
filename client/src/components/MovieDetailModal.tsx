import { X, Play, Plus, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface MovieDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    genre: string;
    year: number;
    duration?: string;
    rating?: string;
    trailerUrl?: string;
  };
  onPlayClick?: () => void;
  onAddToListClick?: () => void;
}

export default function MovieDetailModal({
  isOpen,
  onClose,
  movie,
  onPlayClick,
  onAddToListClick,
}: MovieDetailModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-card border-card-border overflow-hidden" data-testid="modal-movie-detail">
        <Button
          size="icon"
          variant="ghost"
          className="absolute right-4 top-4 z-50 bg-black/60 backdrop-blur-sm rounded-full"
          onClick={onClose}
          data-testid="button-close-modal"
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="relative aspect-video w-full bg-black">
          {movie.trailerUrl ? (
            <iframe
              src={movie.trailerUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={`${movie.title} trailer`}
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={movie.thumbnail}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>
          )}
        </div>

        <div className="p-8">
          <DialogHeader>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-modal-title">
              {movie.title}
            </h2>
          </DialogHeader>

          <div className="flex flex-wrap gap-3 mb-6">
            <Button
              size="lg"
              variant="default"
              className="gap-2"
              onClick={onPlayClick}
              data-testid="button-modal-play"
            >
              <Play className="h-5 w-5 fill-current" />
              Assistir
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={onAddToListClick}
              data-testid="button-add-to-list"
            >
              <Plus className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="secondary" data-testid="button-like">
              <ThumbsUp className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
            <span className="text-green-500 font-medium">{movie.rating || "16+"}</span>
            <span className="text-muted-foreground">{movie.year}</span>
            <span className="text-muted-foreground">{movie.duration || "2h 15min"}</span>
          </div>

          <div className="mb-4">
            <Badge variant="secondary" className="mr-2">
              {movie.genre}
            </Badge>
          </div>

          <p className="text-foreground/90 leading-relaxed" data-testid="text-modal-description">
            {movie.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
