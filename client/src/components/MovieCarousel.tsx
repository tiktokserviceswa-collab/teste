import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import MovieCard from "./MovieCard";

interface Movie {
  id: string;
  title: string;
  thumbnail: string;
  genre?: string;
  year?: number;
}

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  onMovieClick?: (movieId: string) => void;
}

export default function MovieCarousel({ title, movies, onMovieClick }: MovieCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      const newScrollLeft =
        direction === "left"
          ? scrollRef.current.scrollLeft - scrollAmount
          : scrollRef.current.scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="relative group" data-testid={`carousel-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <h2 className="text-2xl font-semibold mb-4 px-4 sm:px-6 lg:px-8" data-testid={`text-carousel-title-${title.toLowerCase().replace(/\s+/g, "-")}`}>
        {title}
      </h2>

      <div className="relative px-4 sm:px-6 lg:px-8">
        {showLeftArrow && (
          <Button
            size="icon"
            variant="secondary"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm"
            onClick={() => scroll("left")}
            data-testid="button-carousel-left"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="flex-none w-48 sm:w-56 lg:w-64">
              <MovieCard {...movie} onClick={() => onMovieClick?.(movie.id)} />
            </div>
          ))}
        </div>

        {showRightArrow && (
          <Button
            size="icon"
            variant="secondary"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm"
            onClick={() => scroll("right")}
            data-testid="button-carousel-right"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        )}
      </div>
    </div>
  );
}
