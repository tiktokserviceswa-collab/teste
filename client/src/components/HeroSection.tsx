import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  title: string;
  description: string;
  backgroundImage: string;
  onPlayClick?: () => void;
  onInfoClick?: () => void;
  showSubscribeButton?: boolean;
  onSubscribeClick?: () => void;
}

export default function HeroSection({
  title,
  description,
  backgroundImage,
  onPlayClick,
  onInfoClick,
  showSubscribeButton = false,
  onSubscribeClick,
}: HeroSectionProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight" data-testid="text-hero-title">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-foreground/90 mb-8 line-clamp-3" data-testid="text-hero-description">
              {description}
            </p>

            <div className="flex flex-wrap gap-4">
              {showSubscribeButton ? (
                <Button
                  size="lg"
                  variant="default"
                  className="px-8 py-6 text-lg"
                  onClick={onSubscribeClick}
                  data-testid="button-subscribe"
                >
                  Assine Agora
                </Button>
              ) : (
                <>
                  <Button
                    size="lg"
                    variant="default"
                    className="gap-2 px-8"
                    onClick={onPlayClick}
                    data-testid="button-play"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    Assistir
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    className="gap-2 px-8 bg-muted/80 backdrop-blur-sm"
                    onClick={onInfoClick}
                    data-testid="button-more-info"
                  >
                    <Info className="h-5 w-5" />
                    Mais Informações
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
