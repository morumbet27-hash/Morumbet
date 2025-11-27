import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trophy, Star, TrendingUp, Shield, Wallet, Menu, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">Morumbet27</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="text-foreground hover:text-primary transition-colors">Ao Vivo</a>
            <a href="#" className="hover:text-primary transition-colors">Esportes</a>
            <a href="#" className="hover:text-primary transition-colors">Cassino</a>
            <a href="#" className="hover:text-primary transition-colors">Promoções</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex">Login</Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Criar Conta
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-background z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium uppercase tracking-wider">
                <Star className="w-3 h-3" />
                <span>A melhor plataforma do Brasil</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Sua sorte joga <span className="text-primary">em casa</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                As melhores odds, pagamentos rápidos via PIX e suporte 24h. Cadastre-se agora e ganhe bônus de boas-vindas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-base font-semibold h-12 px-8">
                  Apostar Agora
                </Button>
                <Button size="lg" variant="outline" className="text-base h-12 px-8">
                  Ver Odds
                </Button>
              </div>
            </div>
            
            {/* Live Match Card Preview */}
            <div className="flex-1 w-full max-w-md">
              <Card className="border-border/50 bg-card/50 backdrop-blur shadow-2xl">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-red-500 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/> AO VIVO • 67'
                    </span>
                    <span className="text-xs text-muted-foreground">Brasileirão Série A</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-zinc-800 rounded-full mb-2 mx-auto flex items-center justify-center font-bold">SPFC</div>
                      <span className="font-bold">São Paulo</span>
                    </div>
                    <div className="text-3xl font-bold text-primary">2 - 1</div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-zinc-800 rounded-full mb-2 mx-auto flex items-center justify-center font-bold">FLA</div>
                      <span className="font-bold">Flamengo</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" className="flex flex-col h-auto py-2 gap-1 hover:border-primary hover:bg-primary/5">
                      <span className="text-xs text-muted-foreground">Casa</span>
                      <span className="font-bold">1.85</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-auto py-2 gap-1 hover:border-primary hover:bg-primary/5">
                      <span className="text-xs text-muted-foreground">Empate</span>
                      <span className="font-bold">3.20</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-auto py-2 gap-1 hover:border-primary hover:bg-primary/5">
                      <span className="text-xs text-muted-foreground">Fora</span>
                      <span className="font-bold">4.50</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-zinc-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Wallet className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Saque Rápido via PIX</h3>
              <p className="text-muted-foreground">Receba seus ganhos em segundos direto na sua conta bancária.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">100% Seguro</h3>
              <p className="text-muted-foreground">Plataforma licenciada e auditada com criptografia de ponta.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Melhores Odds</h3>
              <p className="text-muted-foreground">Cotações competitivas para você maximizar seus lucros.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-border py-8 bg-zinc-950">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 Morumbet27. Todos os direitos reservados.</p>
          <p className="mt-2">Jogue com responsabilidade. Proibido para menores de 18 anos.</p>
        </div>
      </footer>
    </div>
  );
}
