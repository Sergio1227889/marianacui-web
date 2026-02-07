import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, Twitch, Instagram, Twitter, Heart, Users, Target } from "lucide-react";

/**
 * Design Philosophy: Neon Gaming Elegance
 * - Dark background (#0a0e27) with neon accents (pink #ff006e, purple #8338ec, blue #3a86ff)
 * - Asymmetric layout with hero banner and content sections
 * - Poppins typography for modern gaming aesthetic
 * - Smooth animations and hover effects with neon glow
 */

export default function Home() {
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

      {/* Content Categories Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Contenido <span className="text-primary">Principal</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Just Chatting */}
            <Card className="bg-card border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="text-5xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors">💬</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Just Chatting</h3>
                <p className="text-muted-foreground text-sm">
                  Conversaciones auténticas, entretenimiento casual y momentos especiales con la comunidad.
                </p>
              </div>
            </Card>

            {/* Fortnite */}
            <Card className="bg-card border-border/50 overflow-hidden hover:border-blue-400/50 transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-blue-400/20 to-secondary/20 flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-secondary opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="text-5xl font-bold text-blue-400/30 group-hover:text-blue-400/50 transition-colors">🎮</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Fortnite</h3>
                <p className="text-muted-foreground text-sm">
                  Gameplay intenso, estrategia y competencia en uno de los juegos más populares.
                </p>
              </div>
            </Card>

            {/* ASMR */}
            <Card className="bg-card border-border/50 overflow-hidden hover:border-secondary/50 transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="text-5xl font-bold text-secondary/30 group-hover:text-secondary/50 transition-colors">🎧</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">ASMR</h3>
                <p className="text-muted-foreground text-sm">
                  Contenido relajante con sonidos cautivadores para descansar y desconectarse.
                </p>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30" />
      </section>

      {/* Gaming Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-primary to-secondary rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/iIb9omfGIo39UAf2seoP6b/sandbox/jYjUVijznG5TgXvvsNFok0-img-3_1770429390000_na1fn_bWFyaWFuYWN1aV9nYW1pbmdfc2VjdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaUliOW9tZkdJbzM5VUFmMnNlb1A2Yi9zYW5kYm94L2pZalVWaWp6bkc1VGdYdnZzTkZvazAtaW1nLTNfMTc3MDQyOTM5MDAwMF9uYTFmbl9iV0Z5YVdGdVlXTjFhVjluWVcxcGJtZGZjMlZqZEdsdmJnLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=F-WPdbQk0EqlonUpB8nu0t1WKeTia7YTXzFteYJYtPFJnGjxLBYtO6NCTJ3kbYmFHI7XY7~LrzTkDjeYEBm84Xq9r07OBhISYXbTc7P20TvNSw8Pemp8~2Phz3SpRBiFQc~MDV9hnaxjT359gHoplv-bsS9cnQEpIAfwpYGlO4Q79v35KObApi1RXvjFWLNgh0Ay~U7QQw-V42Ih5iAThJHefIJJw8wYXzPjDmX2yig2vrBnYRLSHFPEDf7TKWrBi~6pCnAHAY39tslY4vacc1UyZevkzXPQjlXoqT~4i8Mh1RTIkiggn0S3IQnzBYIVMqXpm1jnUTWKffP0-WbLdA__"
                alt="Fortnite Gaming"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10"
              />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">
                Experiencia <span className="text-blue-400">Gaming</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                En los streams de Fortnite, MarianaCui demuestra habilidades competitivas y estrategia de juego. Cada partida es una oportunidad para conectar con la comunidad y compartir momentos emocionantes de victoria y aprendizaje.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Gameplay competitivo y estratégico
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Interacción constante con el chat
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Momentos de tensión y diversión
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30" />
      </section>

      {/* ASMR Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Relajación <span className="text-secondary">ASMR</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                El contenido ASMR de MarianaCui ofrece un escape perfecto del estrés cotidiano. Con sonidos cautivadores y una atmósfera tranquila, estos streams son ideales para relajarse, meditar o simplemente desconectarse.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Sonidos relajantes y cautivadores
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Ambiente tranquilo y acogedor
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Perfecto para dormir o meditar
                </li>
              </ul>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-blue-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/iIb9omfGIo39UAf2seoP6b/sandbox/jYjUVijznG5TgXvvsNFok0-img-4_1770429389000_na1fn_bWFyaWFuYWN1aV9hc21yX3NlY3Rpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaUliOW9tZkdJbzM5VUFmMnNlb1A2Yi9zYW5kYm94L2pZalVWaWp6bkc1VGdYdnZzTkZvazAtaW1nLTRfMTc3MDQyOTM4OTAwMF9uYTFmbl9iV0Z5YVdGdVlXTjFhVjloYzIxeVgzTmxZM1JwYjI0LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=olYDrrbPFMDWeXTh~-UL1MbAdnn~ndxz0XQpvMelB8kuIAVXJrpCLSyiYICERN-A91MlH7hNSvIHMx1boDZ0OrZAAfH7Tft5GhdN2vdhvhpwwZmIRx4qW~BcfV8GMdmS1YRfbjIuNcvPl5lUmbk-5YOx-Pb9~FfYBUUT29zN9BhwwHsXIhUhp8Lk4GqCM3HOzppXwQinkBsk5TZc-X5F1hb~q~00DMfizARJm6nE1vy6FhYRVcYjhDM1sYc~byUmGbSAbUTBY5r5o5UuM35BetsDGnFqoGnBzRhBWSiLtsAa~YuIhipl~apDPwMgXLrnfxXQFgfhMqjqXeC56f0W~g__"
                alt="ASMR Setup"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-30" />
      </section>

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
