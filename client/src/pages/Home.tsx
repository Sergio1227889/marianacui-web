import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ExternalLink, Twitch, Instagram, Twitter, Heart, Users, Target, ChevronDown, Gamepad2, Mic2, MessageCircle, Sparkles, Trophy, Music } from "lucide-react";
import { useState } from "react";
import StreamerHighlights from "@/components/StreamerHighlights";

/**
 * Design Philosophy: Neon Gaming Elegance
 * - Dark background (#0a0e27) with neon accents (pink #ff006e, purple #8338ec, blue #3a86ff)
 * - Asymmetric layout with hero banner and content sections
 * - Poppins typography for modern gaming aesthetic
 * - Interactive accordion components for expandable content
 * - Smooth animations and hover effects with neon glow
 */

interface StreamCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  subcategories: {
    title: string;
    description: string;
    details: string[];
  }[];
}

// Sample clips data - In production, this would be fetched from Twitch API
const sampleClips = [
  {
    id: "clip-1",
    title: "Matando a mi propio hermanito en Fortnite",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "0:30",
    views: "92",
    createdAt: "Hace 1 ano",
    url: "https://www.twitch.tv/marianacui/clip/FunnyFortniteMoment",
    category: "Fortnite",
  },
  {
    id: "clip-2",
    title: "ASMR Relajante - Sonidos de Lluvia",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "45:20",
    views: "156",
    createdAt: "Hace 3 meses",
    url: "https://www.twitch.tv/marianacui/clip/ASMRRainyDay",
    category: "ASMR",
  },
  {
    id: "clip-3",
    title: "Conversacion Epica con la Comunidad",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "1:15",
    views: "234",
    createdAt: "Hace 2 semanas",
    url: "https://www.twitch.tv/marianacui/clip/CommunityChat",
    category: "Just Chatting",
  },
  {
    id: "clip-4",
    title: "Victoria Epica en Fortnite - Top 1",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "2:45",
    views: "512",
    createdAt: "Hace 5 dias",
    url: "https://www.twitch.tv/marianacui/clip/EpicFortnitVictory",
    category: "Fortnite",
  },
  {
    id: "clip-5",
    title: "ASMR Whisper - Historias Relajantes",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "30:15",
    views: "189",
    createdAt: "Hace 1 semana",
    url: "https://www.twitch.tv/marianacui/clip/ASMRWhisperStories",
    category: "ASMR",
  },
  {
    id: "clip-6",
    title: "Reaccion a Videos Virales - Hilarious",
    thumbnail: "https://static-cdn.jtvnw.net/previews-ttv/live_user_marianacui-320x180.jpg",
    duration: "12:30",
    views: "423",
    createdAt: "Hace 4 dias",
    url: "https://www.twitch.tv/marianacui/clip/ViralVideoReaction",
    category: "Just Chatting",
  },
];

const streamCategories: StreamCategory[] = [
  {
    id: "just-chatting",
    title: "Just Chatting",
    icon: <MessageCircle className="w-6 h-6" />,
    color: "from-primary to-secondary",
    description: "Conversaciones auténticas y entretenimiento casual",
    subcategories: [
      {
        title: "Conversaciones Casuales",
        description: "Charlas relajadas sobre temas variados",
        details: [
          "Temas de actualidad y tendencias",
          "Historias personales y anécdotas",
          "Interacción directa con el chat",
          "Reacciones a videos virales",
        ],
      },
      {
        title: "Eventos Especiales",
        description: "Momentos únicos y celebraciones",
        details: [
          "Cumpleaños y aniversarios del canal",
          "Colaboraciones con otros streamers",
          "Retos y desafíos comunitarios",
          "Q&A (Preguntas y Respuestas)",
        ],
      },
      {
        title: "Entretenimiento Interactivo",
        description: "Actividades que involucran a la comunidad",
        details: [
          "Juegos de trivia y acertijos",
          "Votaciones comunitarias",
          "Sorteos y giveaways",
          "Juegos de mesa virtuales",
        ],
      },
    ],
  },
  {
    id: "fortnite",
    title: "Fortnite",
    icon: <Gamepad2 className="w-6 h-6" />,
    color: "from-blue-400 to-secondary",
    description: "Gameplay intenso y competencia estratégica",
    subcategories: [
      {
        title: "Modo Batalla Real",
        description: "Partidas competitivas en Battle Royale",
        details: [
          "Estrategia de posicionamiento",
          "Construcción y combate avanzado",
          "Búsqueda de victorias",
          "Análisis de jugadas",
        ],
      },
      {
        title: "Desafíos y Objetivos",
        description: "Completar misiones y retos especiales",
        details: [
          "Desafíos semanales del pase de batalla",
          "Misiones de temporada",
          "Logros y medallas especiales",
          "Eventos limitados de Fortnite",
        ],
      },
      {
        title: "Entrenamientos",
        description: "Mejora de habilidades y técnicas",
        details: [
          "Práctica de construcción rápida",
          "Mejora de puntería y sensibilidad",
          "Análisis de replays",
          "Consejos para nuevos jugadores",
        ],
      },
      {
        title: "Modo Creativo",
        description: "Mapas personalizados y modos especiales",
        details: [
          "Exploración de mapas creativos",
          "Juegos personalizados de la comunidad",
          "Parkour y desafíos de habilidad",
          "Modos de juego alternativos",
        ],
      },
    ],
  },
  {
    id: "asmr",
    title: "ASMR",
    icon: <Mic2 className="w-6 h-6" />,
    color: "from-secondary to-primary",
    description: "Contenido relajante para descansar y meditar",
    subcategories: [
      {
        title: "Sonidos Relajantes",
        description: "Sonidos naturales y ambientales",
        details: [
          "Sonidos de lluvia y tormentas",
          "Naturaleza y animales",
          "Agua y cascadas",
          "Viento y brisa suave",
        ],
      },
      {
        title: "Whispering & Talking",
        description: "Susurros y conversación tranquila",
        details: [
          "Susurros relajantes",
          "Historias contadas suavemente",
          "Meditación guiada",
          "Afirmaciones positivas",
        ],
      },
      {
        title: "Sonidos Táctiles",
        description: "Sonidos de texturas y materiales",
        details: [
          "Tapping en diferentes superficies",
          "Sonidos de papel y cartón",
          "Texturas suaves y crochet",
          "Sonidos de objetos cotidianos",
        ],
      },
      {
        title: "Sesiones de Sueño",
        description: "Contenido especial para dormir",
        details: [
          "Sesiones largas sin interrupciones",
          "Música relajante de fondo",
          "Ambientes tranquilos",
          "Duración optimizada para descanso",
        ],
      },
    ],
  },
];

export default function Home() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-lg">MC</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-blue-400 bg-clip-text text-transparent">
              MarianaCui
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.twitch.tv/marianacui"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-card rounded-lg transition-colors"
            >
              <Twitch className="w-5 h-5 text-primary" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Hero Image - 60% width */}
            <div className="lg:col-span-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-blue-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
                <img
                  src="https://private-us-east-1.manuscdn.com/sessionFile/iIb9omfGIo39UAf2seoP6b/sandbox/jYjUVijznG5TgXvvsNFok0-img-1_1770429388000_na1fn_bWFyaWFuYWN1aV9oZXJvX2Jhbm5lcg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaUliOW9tZkdJbzM5VUFmMnNlb1A2Yi9zYW5kYm94L2pZalVWaWp6bkc1VGdYdnZzTkZvazAtaW1nLTFfMTc3MDQyOTM4ODAwMF9uYTFmbl9iV0Z5YVdGdVlXTjFhVjlvWlhKdlgySmhibTVsY2cucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VK~kt~4OufswW~S9HpPUagyK39WjoMqpQYrDe0jCD3ceLPVZGGCuIJwb99eyHCJ2Vw2W3JPcX49C2Gw9CvnAR6KOmABha9lSuByS9f1H6Z0N4PPJXI-3d6bCI6cJFaJGP91Gu8vMhk2MzEo0mz6Lop4ySAHrVS6mh5BlrJNl2Rxkmr0mqqt~fL53Dl81xycc8hD7ODtMdAEEnOwqGDBM151rwktzNZPQGqHlXg66grOUf5swtdzCfczmBSiOENQKcFir3nIzPCV~jN1gFP2Qw5-Thz~kZw39KHfXZui6bofEBZM1dxzO8zii7ptEMhoJEThAL0YdfJ1EKNJRiZGm-g__"
                  alt="MarianaCui Streaming Setup"
                  className="w-full h-auto rounded-2xl shadow-2xl relative z-10"
                />
              </div>
            </div>

            {/* Info Panel - 40% width */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="text-4xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    MarianaCui
                  </span>
                </h2>
                <p className="text-muted-foreground text-sm">Streamer • Gamer • ASMR Creator</p>
              </div>

              {/* Stats Cards */}
              <div className="space-y-3">
                <Card className="bg-card border-border/50 p-4 hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Seguidores</p>
                      <p className="text-lg font-bold">3.2K</p>
                    </div>
                  </div>
                </Card>

                <Card className="bg-card border-border/50 p-4 hover:border-secondary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Suscriptores</p>
                      <p className="text-lg font-bold">9/30</p>
                    </div>
                  </div>
                </Card>

                <Card className="bg-card border-border/50 p-4 hover:border-blue-400/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Próxima Meta</p>
                      <p className="text-lg font-bold">3,300</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* CTA Button */}
              <a href="https://www.twitch.tv/marianacui" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold py-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/50">
                  <Twitch className="w-4 h-4 mr-2" />
                  Ver en Twitch
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Sobre <span className="text-primary">MarianaCui</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                MarianaCui es una streamer versátil de Twitch que crea contenido emocionante y relajante para su comunidad. Con un enfoque en la diversidad de entretenimiento, ofrece desde sesiones intensas de gaming hasta momentos tranquilos de ASMR.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Su canal es un espacio donde los espectadores pueden disfrutar de conversaciones auténticas, emoción de videojuegos y momentos de relajación total. Cada stream es una oportunidad para conectar con una comunidad apasionada y creciente.
              </p>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-blue-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/iIb9omfGIo39UAf2seoP6b/sandbox/jYjUVijznG5TgXvvsNFok0-img-2_1770429380000_na1fn_bWFyaWFuYWN1aV9hYm91dF9zZWN0aW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaUliOW9tZkdJbzM5VUFmMnNlb1A2Yi9zYW5kYm94L2pZalVWaWp6bkc1VGdYdnZzTkZvazAtaW1nLTJfMTc3MDQyOTM4MDAwMF9uYTFmbl9iV0Z5YVdGdVlXTjFhVjloWW05MWRGOXpaV04wYVc5dS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kThST5CqQS-8IjaHFrZj2K1zPv329BqL~7vuRaVQJvAsCTkOG0wWAn4TxYZvHBjyrI3Z8tR8iqiMfzHVHDK9V4OqQOgm65Jg0BnySksxJlw8QO2adAcF7G1d2Mby0TqiHEHCQqYK71FPnkPZco~-SFzZi36byzbnv9LD~N~hOWiO5qPMjxghMJ7gJ2go2W9K4kpKpBs1ylzVylbXEivLkDuz5AW71g~hKezbC7nPXNoZFqAqQ8xFGpTPOBRDANGVMuVGho1s~pLsGZ4bNIHIlcRfub6nOABYqbdO3r2hw4DEJFNXyMrvG0K9U4S2UK3sdNgjdyHwk7o3P51DXtuNxw__"
                alt="MarianaCui Portrait"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-30" />
      </section>

      {/* Content Categories with Accordion */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-4 text-center">
            Categorías de <span className="text-primary">Contenido</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Explora las diferentes categorías de streams que MarianaCui ofrece. Haz clic en cada una para ver las subcategorías y detalles específicos.
          </p>

          <div className="space-y-4">
            {streamCategories.map((category) => (
              <div key={category.id} className="group">
                <Card className="bg-card border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <button
                    onClick={() =>
                      setExpandedCategory(
                        expandedCategory === category.id ? null : category.id
                      )
                    }
                    className="w-full p-6 flex items-center justify-between hover:bg-card/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                        {category.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold">{category.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                        expandedCategory === category.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedCategory === category.id && (
                    <div className="border-t border-border/50 bg-background/50 p-6">
                      <Accordion type="single" collapsible className="w-full">
                        {category.subcategories.map((subcategory, index) => (
                          <AccordionItem
                            key={index}
                            value={`${category.id}-${index}`}
                            className="border-border/30"
                          >
                            <AccordionTrigger className="hover:text-primary transition-colors">
                              <div className="text-left">
                                <h4 className="font-semibold">
                                  {subcategory.title}
                                </h4>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {subcategory.description}
                                </p>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pt-4">
                              <ul className="space-y-2">
                                {subcategory.details.map((detail, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-3 text-muted-foreground"
                                  >
                                    <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30" />
      </section>

      {/* Streamer Highlights Section */}
      <StreamerHighlights
        highlights={[
          {
            id: "highlight-1",
            title: "Streamer Versatil",
            description: "MarianaCui domina multiples generos de entretenimiento: desde gaming competitivo hasta ASMR relajante, ofreciendo contenido diverso para todos los gustos.",
            icon: <Sparkles className="w-6 h-6 text-white" />,
            color: "from-primary via-secondary to-blue-400",
            stat: "3",
          },
          {
            id: "highlight-2",
            title: "Comunidad Activa",
            description: "Con 3.2K seguidores y una comunidad comprometida, MarianaCui ha construido un espacio acogedor donde los fans se sienten valorados y escuchados.",
            icon: <Users className="w-6 h-6 text-white" />,
            color: "from-secondary via-primary to-purple-500",
            stat: "3.2K",
          },
          {
            id: "highlight-3",
            title: "Fortnite Pro",
            description: "Demuestra habilidades competitivas en Fortnite con estrategia avanzada, construccion rapida y momentos epicos de victoria que mantienen a la audiencia al borde del asiento.",
            icon: <Gamepad2 className="w-6 h-6 text-white" />,
            color: "from-blue-400 via-cyan-400 to-primary",
            stat: "GAME",
          },
          {
            id: "highlight-4",
            title: "Maestro del ASMR",
            description: "Crea experiencias relajantes con sonidos cautivadores, susurros tranquilos e historias meditativas perfectas para descansar, dormir o simplemente desconectarse del estres.",
            icon: <Music className="w-6 h-6 text-white" />,
            color: "from-purple-500 via-pink-500 to-secondary",
            stat: "ZZZ",
          },
          {
            id: "highlight-5",
            title: "Entretenimiento Autentico",
            description: "Las transmisiones de Just Chatting de MarianaCui son conversaciones genuinas, divertidas y llenas de energia que crean conexiones reales con la comunidad.",
            icon: <MessageCircle className="w-6 h-6 text-white" />,
            color: "from-pink-500 via-rose-500 to-primary",
            stat: "CHAT",
          },
          {
            id: "highlight-6",
            title: "Contenido Consistente",
            description: "Transmisiones regulares y de calidad que demuestran dedicacion y profesionalismo. MarianaCui se compromete con su comunidad entregando entretenimiento de primer nivel.",
            icon: <Trophy className="w-6 h-6 text-white" />,
            color: "from-yellow-400 via-orange-400 to-primary",
            stat: "PRO",
          },
        ]}
        title="Datos Interesantes"
        description="Descubre que hace especial a MarianaCui como streamer"
      />

      {/* Social Links Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Sígueme en <span className="text-primary">Redes Sociales</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <a
              href="https://www.twitch.tv/marianacui"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="bg-card border-border/50 p-6 hover:border-primary/50 transition-all duration-300 text-center group-hover:shadow-lg group-hover:shadow-primary/20">
                <Twitch className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-2">Twitch</h3>
                <p className="text-sm text-muted-foreground">Ver streams en vivo</p>
              </Card>
            </a>

            <a
              href="#"
              className="group opacity-50 cursor-not-allowed"
            >
              <Card className="bg-card border-border/50 p-6 text-center">
                <Instagram className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Instagram</h3>
                <p className="text-sm text-muted-foreground">Próximamente</p>
              </Card>
            </a>

            <a
              href="#"
              className="group opacity-50 cursor-not-allowed"
            >
              <Card className="bg-card border-border/50 p-6 text-center">
                <Twitter className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Twitter/X</h3>
                <p className="text-sm text-muted-foreground">Próximamente</p>
              </Card>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-16">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-muted-foreground text-sm">
                © 2026 MarianaCui. Todos los derechos reservados.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://www.twitch.tv/marianacui"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Twitch
              </a>
              <span className="text-border">•</span>
              <p className="text-muted-foreground text-sm">
                Diseñado con ❤️ para MarianaCui
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
