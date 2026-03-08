
"use client";

import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { AiSuggestion } from '@/components/dashboard/AiSuggestion';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Settings, User as UserIcon, BookOpen } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MODULES = [
  { 
    id: 'intro', 
    name: 'Introdução', 
    description: 'Entenda os fundamentos e prepare seu ambiente para o sucesso.',
    imageId: 'module-intro'
  },
  { 
    id: 'strat', 
    name: 'Estratégias', 
    description: 'Aprenda as táticas avançadas para dominar o mercado com eficiência.',
    imageId: 'module-strategies'
  },
  { 
    id: 'impl', 
    name: 'Implementação', 
    description: 'Coloque a mão na massa e construa sua solução passo a passo.',
    imageId: 'module-implementation'
  },
  { 
    id: 'test', 
    name: 'Testes', 
    description: 'Garanta a qualidade e a performance com metodologias de teste rigorosas.',
    imageId: 'module-tests'
  },
  { 
    id: 'scale', 
    name: 'Escala', 
    description: 'Aprenda como expandir seus horizontes e crescer sem limites.',
    imageId: 'module-scale'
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
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="w-12 h-12 bg-primary rounded-full" />
          <p className="text-muted-foreground font-headline">Carregando sua jornada...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Discord-like Sidebar (Visible on desktop) */}
      <aside className="hidden md:flex w-20 flex-col items-center py-6 bg-card border-r border-white/5 space-y-4">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
          <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <div className="flex-1 space-y-4 w-full flex flex-col items-center">
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl hover:bg-primary/20 hover:text-primary transition-all">
            <BookOpen className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl hover:bg-primary/20 hover:text-primary transition-all">
            <UserIcon className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl hover:bg-primary/20 hover:text-primary transition-all">
            <Settings className="w-6 h-6" />
          </Button>
        </div>
        <Button variant="ghost" size="icon" onClick={logout} className="w-12 h-12 rounded-2xl hover:bg-destructive/20 hover:text-destructive transition-all">
          <LogOut className="w-6 h-6" />
        </Button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="h-20 flex items-center justify-between px-6 md:px-12 glass-morphism sticky top-0 z-30">
          <div>
            <h2 className="text-2xl font-bold font-headline">Painel ConnectNexus</h2>
            <p className="text-xs text-muted-foreground">Olá, {user.email?.split('@')[0]} 👋</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <AiSuggestion completedModules={completedModules} />
            </div>
            <Button variant="outline" className="md:hidden" size="icon" onClick={logout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
          <div className="sm:hidden mb-8">
            <AiSuggestion completedModules={completedModules} />
          </div>

          <div className="mb-10">
            <h3 className="text-4xl font-extrabold mb-4 font-headline tracking-tight">Sua Jornada</h3>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(235,50,50,0.5)]" 
                style={{ width: `${(completedModules.length / MODULES.length) * 100}%` }} 
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Você concluiu {completedModules.length} de {MODULES.length} módulos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MODULES.map((module, index) => {
              const placeholder = PlaceHolderImages.find(img => img.id === module.imageId);
              return (
                <div key={module.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 100}ms` }}>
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
      </main>
    </div>
  );
}
