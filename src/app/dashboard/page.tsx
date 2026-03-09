
"use client";

import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { AiSuggestion } from '@/components/dashboard/AiSuggestion';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Settings, User as UserIcon, Zap, Target, Activity, Trophy, Flame, Waves } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Particles from '@/components/ui/particles';

const MODULES = [
  { 
    id: 'intro', 
    name: '+70 Dinâmicas de Vôlei', 
    description: 'O guia definitivo com mais de 70 dinâmicas práticas para transformar seus treinos e elevar o desempenho da sua equipe.',
    imageId: 'module-intro',
    icon: <Zap className="w-5 h-5" />
  },
  { 
    id: 'strat', 
    name: '40 Dinâmicas de vôlei de areia', 
    description: 'Domine as areias com 40 dinâmicas exclusivas focadas em técnica, condicionamento e estratégia para o vôlei de praia profissional.',
    imageId: 'module-strategies',
    icon: <Waves className="w-5 h-5" />
  },
  { 
    id: 'impl', 
    name: 'Execução Técnica Elite', 
    description: 'Treinamento prático focado na precisão biomecânica do saque, manchete e ataque profissional.',
    imageId: 'module-implementation',
    icon: <Activity className="w-5 h-5" />
  },
  { 
    id: 'test', 
    name: 'Análise de Performance', 
    description: 'Monitore o progresso técnico com métricas reais de desempenho e análise de scout profissional.',
    imageId: 'module-tests',
    icon: <Flame className="w-5 h-5" />
  },
  { 
    id: 'scale', 
    name: 'Vôlei Pro Experience', 
    description: 'Como elevar sua mentalidade para o profissionalismo e manter a constância em alto nível.',
    imageId: 'module-scale',
    icon: <Trophy className="w-5 h-5" />
  }
];

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { completedModules, markAsComplete, loading: progressLoading } = useProgress();
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/register');
    }
  }, [user, authLoading, router]);

  const handleLogout = async () => {
    setIsExiting(true);
    setTimeout(async () => {
      await logout();
    }, 2000);
  };

  if (authLoading || progressLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-1 w-16 bg-primary animate-pulse rounded-full" />
          <p className="text-muted-foreground font-headline animate-pulse">Sincronizando Performance...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-x-hidden">
      {/* Floating Particles Background */}
      <Particles
        className="fixed inset-0 z-0 pointer-events-none"
        quantity={100}
        ease={80}
        size={0.6}
        color="#E11D2E"
        vx={0.1}
        vy={0.1}
      />

      {isExiting && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in duration-500">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(225,29,46,0.5)] animate-bounce">
              <Activity className="text-white w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-5xl font-black font-headline italic uppercase tracking-tighter text-white">Até Logo!</h2>
              <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs font-bold">Sua performance foi salva com sucesso.</p>
            </div>
            <div className="w-12 h-1 bg-primary/20 rounded-full overflow-hidden mt-4">
              <div className="h-full bg-primary animate-progress-fast" />
            </div>
          </div>
        </div>
      )}

      {/* Top Premium Navigation Bar - Centralized with Text Logo Only */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-6 animate-in slide-in-from-top-4 duration-700">
        <div className="flex items-center">
          <h1 className="text-xl font-black font-headline italic uppercase tracking-tighter text-white">
            Connect<span className="text-primary">Nexus</span>
          </h1>
        </div>
        
        <div className="h-6 w-px bg-white/10" />

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <LayoutDashboard className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <UserIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
        </div>

        <div className="h-6 w-px bg-white/10" />

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleLogout} 
          className="w-10 h-10 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all"
          title="Sair"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col min-h-screen pt-24">
        <header className="h-24 flex items-center justify-between px-8 md:px-16 mb-8">
          <div className="flex flex-col">
            <h2 className="text-3xl font-extrabold font-headline tracking-tighter text-white uppercase italic">Central de Treinamento</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Atleta: {user.email?.split('@')[0]}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:block">
              <AiSuggestion completedModules={completedModules} />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-primary/30 p-0.5">
               <div className="w-full h-full rounded-full bg-card flex items-center justify-center text-primary font-bold">
                  {user.email?.charAt(0).toUpperCase()}
               </div>
            </div>
          </div>
        </header>

        <div className="px-8 md:px-16 max-w-7xl mx-auto w-full pb-16">
          <div className="lg:hidden mb-8">
            <AiSuggestion completedModules={completedModules} />
          </div>

          <div className="mb-16 relative bg-card/20 p-8 rounded-3xl border border-white/5 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h3 className="text-5xl font-black font-headline tracking-tighter italic text-white leading-none uppercase">Minha Evolução</h3>
                <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mt-2">Nível Pro em Desenvolvimento</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-5xl font-black font-headline text-primary">{Math.round((completedModules.length / MODULES.length) * 100)}%</span>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Protocolos Concluídos</p>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full accent-gradient rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(225,29,46,0.6)]" 
                style={{ width: `${(completedModules.length / MODULES.length) * 100}%` }} 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MODULES.map((module, index) => {
              const placeholder = PlaceHolderImages.find(img => img.id === module.imageId);
              return (
                <div key={module.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${index * 150}ms` }}>
                  <ModuleCard 
                    title={module.name}
                    description={module.description}
                    imageUrl={placeholder?.imageUrl || "https://placehold.co/600x400/262323/white?text=Module"}
                    isCompleted={completedModules.includes(module.name)}
                    onComplete={() => markAsComplete(module.name)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <footer className="mt-auto py-8 px-16 border-t border-white/5 bg-black/40 text-center md:text-left backdrop-blur-md">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">ConnectNexus &copy; 2024 • Tecnologia & Performance Esportiva</p>
        </footer>
      </main>
    </div>
  );
}
