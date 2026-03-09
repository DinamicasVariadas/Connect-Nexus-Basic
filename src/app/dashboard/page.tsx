
"use client";

import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { AiSuggestion } from '@/components/dashboard/AiSuggestion';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Settings, User as UserIcon, Zap, Target, Activity } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MODULES } from '@/lib/modules-data';

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { completedModules = [], loading: progressLoading } = useProgress();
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
          <div className="w-16 h-1 bg-primary animate-pulse rounded-full" />
          <p className="text-muted-foreground font-headline animate-pulse">Sincronizando Performance...</p>
        </div>
      </div>
    );
  }

  const totalModulesCount = MODULES.length;
  const completedCount = completedModules.length;
  const progressPercentage = totalModulesCount > 0 ? Math.round((completedCount / totalModulesCount) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-x-hidden">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none z-0" />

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

      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-6 animate-in slide-in-from-top-4 duration-700">
        <div className="flex items-center">
          <h1 className="text-xl font-black font-headline italic uppercase tracking-tighter text-white">
            Connect<span className="text-primary">Nexus</span>
          </h1>
        </div>
        
        <div className="h-6 w-px bg-white/10" />

        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group"
            title="Central de Treinamento"
          >
            <LayoutDashboard className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group"
            title="Metas de Performance"
          >
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group"
            title="Perfil do Atleta"
          >
            <UserIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all group"
            title="Configurações"
          >
            <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
        </div>

        <div className="h-6 w-px bg-white/10" />

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleLogout} 
          className="w-10 h-10 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all"
          title="Sair do Sistema"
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

          <div className="mb-16 relative glass-morphism p-8 rounded-3xl border border-white/5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h3 className="text-5xl font-black font-headline tracking-tighter italic text-white leading-none uppercase">Minha Evolução</h3>
                <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mt-2">Nível Pro em Desenvolvimento</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-5xl font-black font-headline text-primary">{progressPercentage}%</span>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Protocolos Concluídos</p>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full accent-gradient rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(225,29,46,0.6)]" 
                style={{ width: `${progressPercentage}%` }} 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MODULES.map((module, index) => {
              const placeholder = PlaceHolderImages.find(img => img.id === module.imageId);
              return (
                <div key={module.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${index * 150}ms` }}>
                  <ModuleCard 
                    id={module.id}
                    title={module.name}
                    description={module.description}
                    imageUrl={placeholder?.imageUrl || "https://placehold.co/600x400/262323/white?text=Module"}
                    isCompleted={completedModules.includes(module.id)}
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
