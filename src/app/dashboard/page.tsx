"use client";

import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { AiSuggestion } from '@/components/dashboard/AiSuggestion';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Settings, User as UserIcon, Zap, Target, Trophy, Activity, Flame } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MODULES = [
  { 
    id: 'intro', 
    name: 'Fundamentos Elite', 
    description: 'A base técnica necessária para alcançar a alta performance no esporte.',
    imageId: 'module-intro',
    icon: <Zap className="w-5 h-5" />
  },
  { 
    id: 'strat', 
    name: 'Tática de Jogo', 
    description: 'Estratégias avançadas e leitura de cenário para dominar seus adversários.',
    imageId: 'module-strategies',
    icon: <Target className="w-5 h-5" />
  },
  { 
    id: 'impl', 
    name: 'Execução Técnica', 
    description: 'Treinamento prático focado na precisão e consistência dos movimentos.',
    imageId: 'module-implementation',
    icon: <Activity className="w-5 h-5" />
  },
  { 
    id: 'test', 
    name: 'Análise de Dados', 
    description: 'Monitore seu progresso com métricas reais de desempenho e biomecânica.',
    imageId: 'module-tests',
    icon: <Flame className="w-5 h-5" />
  },
  { 
    id: 'scale', 
    name: 'Performance Pro', 
    description: 'Como elevar seu nível para o profissionalismo e manter a constância.',
    imageId: 'module-scale',
    icon: <Trophy className="w-5 h-5" />
  }
];

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { completedModules, markAsComplete, loading: progressLoading } = useProgress();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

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
    <div className="min-h-screen flex bg-background tactical-line">
      {/* Sidebar Premium */}
      <aside className="hidden md:flex w-24 flex-col items-center py-8 bg-black/60 border-r border-white/5 backdrop-blur-md sticky h-screen top-0 z-40">
        <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(225,29,46,0.4)] mb-8">
          <Activity className="text-white w-8 h-8" />
        </div>
        <div className="flex-1 space-y-6 w-full flex flex-col items-center">
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <LayoutDashboard className="w-7 h-7 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <Target className="w-7 h-7 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <UserIcon className="w-7 h-7 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group">
            <Settings className="w-7 h-7 group-hover:scale-110 transition-transform" />
          </Button>
        </div>
        <Button variant="ghost" size="icon" onClick={logout} className="w-14 h-14 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all">
          <LogOut className="w-7 h-7" />
        </Button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <header className="h-24 flex items-center justify-between px-8 md:px-16 glass-morphism sticky top-0 z-30 border-b border-white/5">
          <div className="flex flex-col">
            <h2 className="text-3xl font-extrabold font-headline tracking-tighter text-white">Central de Performance</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Online: {user.email?.split('@')[0]}</p>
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

        <div className="p-8 md:p-16 max-w-7xl mx-auto w-full">
          {/* Mobile AI Suggestion */}
          <div className="lg:hidden mb-8">
            <AiSuggestion completedModules={completedModules} />
          </div>

          {/* Progress Section */}
          <div className="mb-16 relative">
            <div className="flex items-end justify-between mb-4">
              <div>
                <h3 className="text-5xl font-black font-headline tracking-tighter italic text-white leading-none">Minha Evolução</h3>
                <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mt-2">Nível Pro em Desenvolvimento</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black font-headline text-primary">{Math.round((completedModules.length / MODULES.length) * 100)}%</span>
                <p className="text-[10px] text-muted-foreground uppercase font-bold">Concluído</p>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full accent-gradient rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(225,29,46,0.6)]" 
                style={{ width: `${(completedModules.length / MODULES.length) * 100}%` }} 
              />
            </div>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        <footer className="mt-auto py-8 px-16 border-t border-white/5 bg-black/20 text-center md:text-left">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">ConnectNexus &copy; 2024 • Tecnologia & Performance Esportiva</p>
        </footer>
      </main>
    </div>
  );
}
