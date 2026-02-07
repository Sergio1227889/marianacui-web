import { Card } from "@/components/ui/card";
import { Sparkles, Trophy, Heart, Zap, Music, Users } from "lucide-react";

/**
 * StreamerHighlights Component
 * Displays interesting facts, achievements, and highlights about the streamer
 * Design: Neon Gaming Elegance with colorful cards
 */

interface Highlight {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  stat?: string;
}

interface StreamerHighlightsProps {
  highlights: Highlight[];
  title?: string;
  description?: string;
}

export default function StreamerHighlights({
  highlights,
  title = "Sobre MarianaCui",
  description = "Conoce datos interesantes y curiosidades de la streamer",
}: StreamerHighlightsProps) {
  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">
            {title} <span className="text-primary">en Números</span>
          </h2>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight) => (
            <Card
              key={highlight.id}
              className={`bg-gradient-to-br ${highlight.color} border-0 p-6 hover:shadow-lg transition-all duration-300 group cursor-default`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors">
                  {highlight.icon}
                </div>
                {highlight.stat && (
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">
                      {highlight.stat}
                    </p>
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {highlight.title}
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {highlight.description}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Decorative line */}
      <div className="mt-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
    </section>
  );
}
