import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Play, Eye, Calendar } from "lucide-react";
import { useState } from "react";

/**
 * ClipsGallery Component
 * Displays a grid of Twitch clips with thumbnails, metadata, and links
 * Design: Neon Gaming Elegance with hover effects and smooth transitions
 */

interface Clip {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  createdAt: string;
  url: string;
  category?: string;
}

interface ClipsGalleryProps {
  clips: Clip[];
  title?: string;
  description?: string;
}

export default function ClipsGallery({
  clips,
  title = "Clips Destacados",
  description = "Los mejores momentos de MarianaCui",
}: ClipsGalleryProps) {
  const [hoveredClip, setHoveredClip] = useState<string | null>(null);

  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">
            {title} <span className="text-primary">de MarianaCui</span>
          </h2>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>

        {clips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clips.map((clip) => (
              <a
                key={clip.id}
                href={clip.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="bg-card border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-300 h-full flex flex-col group-hover:shadow-lg group-hover:shadow-primary/20">
                  {/* Thumbnail Container */}
                  <div className="relative overflow-hidden bg-background aspect-video">
                    <img
                      src={clip.thumbnail}
                      alt={clip.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />

                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white fill-white" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-3 right-3 bg-black/70 px-2 py-1 rounded text-xs font-semibold text-white">
                      {clip.duration}
                    </div>

                    {/* Category Badge */}
                    {clip.category && (
                      <div className="absolute top-3 left-3 bg-gradient-to-r from-primary to-secondary px-3 py-1 rounded-full text-xs font-semibold text-white">
                        {clip.category}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-base mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {clip.title}
                    </h3>

                    {/* Metadata */}
                    <div className="space-y-2 mt-auto text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-primary" />
                        <span>{clip.views} vistas</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-secondary" />
                        <span>{clip.createdAt}</span>
                      </div>
                    </div>

                    {/* Watch Button */}
                    <Button
                      className="w-full mt-4 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold py-2 rounded-lg transition-all duration-300"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(clip.url, "_blank");
                      }}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Ver Clip
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </a>
            ))}
          </div>
        ) : (
          <Card className="bg-card border-border/50 p-12 text-center">
            <p className="text-muted-foreground text-lg">
              No hay clips disponibles en este momento. ¡Vuelve pronto!
            </p>
          </Card>
        )}
      </div>

      {/* Decorative line */}
      <div className="mt-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
    </section>
  );
}
