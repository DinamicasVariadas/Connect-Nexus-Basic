
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { MODULES } from '@/lib/modules-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ChevronLeft, CheckCircle2, Play, LayoutDashboard, ArrowRight, Activity } from 'lucide-react';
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
      <div className="min-h-screen flex items-center justify-center bg-background text-white p-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-black font-headline italic uppercase tracking-tighter">Módulo não encontrado</h1>
          <Button onClick={() => router.push('/dashboard')} variant="outline" className="rounded-xl">Voltar ao Painel</Button>
        </div>
      </div>
    );
  }

  if (authLoading || progressLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-1 bg-primary animate-pulse rounded-full" />
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Carregando Protocolo...</p>
        </div>
      </div>
    );
  }

  const otherModules = MODULES.filter(m => m.id !== moduleId);

  return (
    <div className="min-h-screen bg-background text-white flex flex-col selection:bg-primary/30">
      {/* Background Glow Atmospheric */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[160px] pointer-events-none z-0" />

      {/* Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4 bg-black/40 backdrop-blur-xl border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/dashboard')}
            className="group text-[10px] font-black uppercase tracking-widest hover:text-primary transition-all p-0"
          >
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Dashboard
          </Button>
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <h1 className="text-lg font-black font-headline italic uppercase tracking-tighter hidden md:block">
            Connect<span className="text-primary">Nexus</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
            <Activity className="w-3 h-3 text-primary" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Sessão Ativa</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col pt-24 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-10">
          
          {/* Main Study Area (Left Column - 8/12) */}
          <div className="lg:col-span-8 space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            
            {/* Hero Image Section */}
            <div className="relative h-[300px] md:h-[480px] w-full rounded-[40px] overflow-hidden border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
              <Image 
                src={placeholder?.imageUrl || "https://placehold.co/1200x800/262323/white?text=Training"} 
                alt={module.name} 
                fill 
                className="object-cover grayscale-[0.2] transition-transform duration-[2000ms] hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary mb-1">Protocolo de Elite</span>
                  <h2 className="text-4xl md:text-7xl font-black font-headline italic uppercase tracking-tighter leading-[0.9] text-white drop-shadow-2xl">
                    {module.name}
                  </h2>
                </div>
              </div>
            </div>

            {/* Content & Action Section */}
            <div className="glass-morphism p-8 md:p-12 rounded-[40px] border border-white/5 space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white/90 flex items-center gap-3">
                  <div className="w-8 h-1 bg-primary rounded-full" /> Visão Geral do Treino
                </h3>
                <div className="text-muted-foreground leading-relaxed text-lg font-medium space-y-4">
                  {module.content.split('\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
              
              <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">Status do Requisito</p>
                  <p className="text-sm font-medium text-white/60">Finalize para validar suas métricas no sistema.</p>
                </div>

                <Button 
                  onClick={() => markAsComplete(module.name)}
                  disabled={isCompleted}
                  className={cn(
                    "h-16 px-12 rounded-2xl font-headline uppercase font-black italic text-xl transition-all duration-500 min-w-[260px]",
                    isCompleted 
                      ? "bg-green-600/20 text-green-500 border border-green-500/30 cursor-default" 
                      : "bg-primary hover:bg-primary/90 text-white shadow-[0_12px_32px_rgba(225,29,46,0.4)] hover:scale-105 hover:-translate-y-1"
                  )}
                >
                  {isCompleted ? (
                    <span className="flex items-center gap-3 animate-in zoom-in-95"><CheckCircle2 className="w-6 h-6" /> Protocolo Concluído</span>
                  ) : (
                    <span className="flex items-center gap-3"><Play className="w-6 h-6 fill-current" /> Finalizar Treino</span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar Area (Right Column - 4/12) */}
          <div className="lg:col-span-4 space-y-8 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            
            <div className="glass-morphism p-8 rounded-[40px] border border-white/5 h-fit sticky top-28">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xs font-black uppercase tracking-[0.4em] text-muted-foreground">Próximos Passos</h4>
                <LayoutDashboard className="w-4 h-4 text-primary/40" />
              </div>
              
              <div className="space-y-5">
                {otherModules.map((m) => {
                  const isMCompleted = completedModules.includes(m.name);
                  const mPlaceholder = PlaceHolderImages.find(img => img.id === m.imageId);
                  
                  return (
                    <div 
                      key={m.id} 
                      onClick={() => router.push(`/modules/${m.id}`)}
                      className="group cursor-pointer bg-white/5 hover:bg-white/10 p-4 rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-300 flex items-center gap-5"
                    >
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-white/5">
                        <Image 
                          src={mPlaceholder?.imageUrl || "https://placehold.co/200x200/262323/white?text=Module"} 
                          alt={m.name} 
                          fill 
                          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                      </div>
                      <div className="flex-grow overflow-hidden">
                        <h5 className="text-[11px] font-black uppercase italic tracking-tighter text-white/80 truncate group-hover:text-primary transition-colors leading-tight">
                          {m.name}
                        </h5>
                        <div className="flex items-center gap-2 mt-1">
                          {isMCompleted ? (
                            <span className="text-[8px] font-bold text-green-500 uppercase flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Validado
                            </span>
                          ) : (
                            <span className="text-[8px] font-bold text-muted-foreground uppercase flex items-center gap-1">
                              Pendente <ArrowRight className="w-2.5 h-2.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 p-6 rounded-3xl bg-primary/5 border border-primary/10 text-center">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-4">Alcance o Nível Pro</p>
                <Button 
                  variant="link" 
                  onClick={() => router.push('/dashboard')}
                  className="text-[10px] text-primary font-black uppercase italic tracking-widest p-0"
                >
                  Voltar para visão Geral
                </Button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
