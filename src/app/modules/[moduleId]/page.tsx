
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { MODULES } from '@/lib/modules-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ChevronLeft, CheckCircle2, Play, ScrollText, ArrowRight, LayoutDashboard } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

export default function ModuleDetailPage() {
  const { moduleId } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { completedModules, markAsComplete, loading: progressLoading } = useProgress();

  const module = MODULES.find(m => m.id === moduleId);
  const placeholder = PlaceHolderImages.find(img => img.id === module?.imageId);
  const isCompleted = module ? completedModules.includes(module.name) : false;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/register');
    }
  }, [user, authLoading, router]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <div className="text-center">
          <h1 className="text-4xl font-black font-headline italic uppercase">Módulo não encontrado</h1>
          <Button onClick={() => router.push('/dashboard')} className="mt-6">Voltar ao Painel</Button>
        </div>
      </div>
    );
  }

  if (authLoading || progressLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-1 bg-primary animate-pulse rounded-full" />
      </div>
    );
  }

  const otherModules = MODULES.filter(m => m.id !== moduleId);

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[150px] pointer-events-none z-0" />

      {/* Header / Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-6">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/dashboard')}
          className="text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" /> Painel
        </Button>
        <div className="h-6 w-px bg-white/10" />
        <h1 className="text-lg font-black font-headline italic uppercase tracking-tighter">
          Connect<span className="text-primary">Nexus</span>
        </h1>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col pt-28 px-8 md:px-16 max-w-7xl mx-auto w-full pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (2/3) */}
          <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="relative h-[400px] w-full rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
              <Image 
                src={placeholder?.imageUrl || "https://placehold.co/1200x800/262323/white?text=Training"} 
                alt={module.name} 
                fill 
                className="object-cover grayscale-[0.2]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary rounded-2xl shadow-lg">
                    {module.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">Protocolo Ativo</span>
                </div>
                <h2 className="text-6xl font-black font-headline italic uppercase tracking-tighter leading-none mb-4">{module.name}</h2>
              </div>
            </div>

            <div className="glass-morphism p-10 rounded-[40px] border border-white/5 space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <ScrollText className="w-6 h-6" />
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Conteúdo do Módulo</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                {module.content}
              </p>
              
              <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row gap-6">
                <Button 
                  onClick={() => markAsComplete(module.name)}
                  disabled={isCompleted}
                  className={cn(
                    "h-16 px-10 rounded-2xl font-headline uppercase font-black italic text-xl transition-all duration-500",
                    isCompleted 
                      ? "bg-green-600/20 text-green-500 border border-green-500/30 cursor-default" 
                      : "bg-primary hover:bg-primary/90 text-white shadow-[0_10px_30px_rgba(225,29,46,0.3)] hover:scale-[1.02]"
                  )}
                >
                  {isCompleted ? (
                    <span className="flex items-center gap-2"><CheckCircle2 className="w-6 h-6" /> Treino Concluído</span>
                  ) : (
                    <span className="flex items-center gap-2"><Play className="w-6 h-6" /> Finalizar Protocolo</span>
                  )}
                </Button>
                
                {!isCompleted && (
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold self-center">
                    Marque como concluído para atualizar seu <span className="text-primary">Nexus Score</span>.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Modules (1/3) */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
            <div className="flex items-center gap-2 mb-2">
              <LayoutDashboard className="w-4 h-4 text-primary" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Continuar Jornada</h4>
            </div>
            
            <div className="space-y-4">
              {otherModules.map((m) => {
                const isMCompleted = completedModules.includes(m.name);
                const mPlaceholder = PlaceHolderImages.find(img => img.id === m.imageId);
                
                return (
                  <div 
                    key={m.id} 
                    onClick={() => router.push(`/modules/${m.id}`)}
                    className="group cursor-pointer glass-morphism p-4 rounded-3xl border border-white/5 hover:border-primary/40 transition-all duration-500 flex items-center gap-4"
                  >
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                      <Image 
                        src={mPlaceholder?.imageUrl || "https://placehold.co/200x200/262323/white?text=Module"} 
                        alt={m.name} 
                        fill 
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                    <div className="flex-grow overflow-hidden">
                      <h5 className="text-xs font-black uppercase italic tracking-tighter text-white truncate group-hover:text-primary transition-colors">
                        {m.name}
                      </h5>
                      <div className="flex items-center gap-2 mt-1">
                        {isMCompleted ? (
                          <span className="text-[8px] font-bold text-green-500 uppercase flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Concluído
                          </span>
                        ) : (
                          <span className="text-[8px] font-bold text-muted-foreground uppercase flex items-center gap-1">
                            Aguardando <ArrowRight className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-8 rounded-[30px] bg-primary/5 border border-primary/20 mt-10">
              <h4 className="text-lg font-black font-headline italic uppercase text-white mb-2">Treinamento Personalizado</h4>
              <p className="text-xs text-muted-foreground font-medium mb-6">Siga a ordem sugerida pela nossa IA para maximizar sua evolução tática.</p>
              <Button 
                variant="outline" 
                onClick={() => router.push('/dashboard')}
                className="w-full border-white/10 rounded-xl hover:bg-primary hover:border-primary transition-all font-bold uppercase tracking-widest text-[10px]"
              >
                Voltar ao Dashboard
              </Button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
