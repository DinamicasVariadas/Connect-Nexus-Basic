
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { MODULES } from '@/lib/modules-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  CheckCircle2, 
  Play, 
  Activity, 
  ChevronRight, 
  Star,
  Circle
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useEffect, useMemo } from 'react';

export default function ModuleDetailPage() {
  const { moduleId } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { completedModules, markAsComplete, loading: progressLoading } = useProgress();

  const moduleIndex = useMemo(() => MODULES.findIndex(m => m.id === moduleId), [moduleId]);
  const module = MODULES[moduleIndex];
  const placeholder = PlaceHolderImages.find(img => img.id === module?.imageId);
  const isCompleted = module ? completedModules.includes(module.name) : false;

  const nextModule = MODULES[moduleIndex + 1];
  const prevModule = MODULES[moduleIndex - 1];

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/register');
    }
  }, [user, authLoading, router]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white p-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-black font-headline italic uppercase tracking-tighter text-white">Protocolo não encontrado</h1>
          <Button onClick={() => router.push('/dashboard')} variant="outline" className="rounded-xl border-primary/50 text-primary">Voltar ao Painel</Button>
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

  const progressPercent = Math.round((completedModules.length / MODULES.length) * 100);

  return (
    <div className="min-h-screen bg-background text-white flex flex-col selection:bg-primary/30 relative">
      {/* Glow Atmosférico */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[160px] pointer-events-none z-0" />

      {/* Header Estilo Stream */}
      <nav className="z-50 px-8 py-6 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/dashboard')}
            className="group text-[10px] font-black uppercase tracking-widest hover:text-primary transition-all p-0 flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Voltar
          </Button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end hidden sm:flex">
             <span className="text-[10px] font-black uppercase text-white tracking-widest">{user?.email}</span>
             <span className="text-[8px] font-bold text-primary uppercase tracking-widest">Atleta Pro</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-black">
             {user?.email?.charAt(0).toUpperCase()}
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col lg:flex-row p-6 md:p-10 gap-10 max-w-[1600px] mx-auto w-full">
        
        {/* Lado Esquerdo: Player e Conteúdo */}
        <div className="flex-grow flex flex-col gap-8 lg:w-3/4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Área de Mídia */}
          <div className="relative aspect-video w-full rounded-[32px] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
            <Image 
              src={placeholder?.imageUrl || "https://placehold.co/1200x800/262323/white?text=Training"} 
              alt={module.name} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
               <div className="flex flex-col items-center gap-4 text-center">
                 <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.6)] group-hover:scale-110 transition-transform">
                   <Play className="w-10 h-10 fill-white ml-2" />
                 </div>
                 <h2 className="text-4xl font-black font-headline italic uppercase tracking-tighter drop-shadow-lg">Assistir Aula</h2>
               </div>
            </div>
          </div>

          {/* Info e Descrição */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-card rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <Activity className="text-primary w-8 h-8" />
                 </div>
                 <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{module.id.toUpperCase()}</span>
                    <h1 className="text-3xl font-black font-headline italic uppercase tracking-tighter leading-tight text-white">{module.name}</h1>
                 </div>
              </div>
              <div className="flex items-center gap-1 text-primary">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>

            <div className="text-muted-foreground text-lg leading-relaxed font-medium max-w-4xl border-l-2 border-primary/20 pl-6">
               {module.content}
            </div>

            {/* Ações Inferiores */}
            <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5">
              <Button 
                onClick={() => markAsComplete(module.name)}
                disabled={isCompleted}
                className={cn(
                  "h-14 px-10 rounded-2xl font-headline uppercase font-black italic text-lg transition-all duration-500",
                  isCompleted 
                    ? "bg-green-600/20 text-green-500 border border-green-500/30" 
                    : "bg-primary hover:bg-primary/90 text-white shadow-[0_8px_32px_rgba(225,29,46,0.4)]"
                )}
              >
                {isCompleted ? (
                  <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> Protocolo Validado</span>
                ) : (
                  <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> Concluir Aula</span>
                )}
              </Button>

              <div className="flex items-center gap-3">
                <Button 
                  variant="secondary" 
                  disabled={!prevModule}
                  onClick={() => router.push(`/modules/${prevModule?.id}`)}
                  className="h-14 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic hover:bg-white/10 disabled:opacity-30"
                >
                  <ChevronLeft className="w-5 h-5 mr-1" /> Anterior
                </Button>
                <Button 
                  variant="secondary"
                  disabled={!nextModule}
                  onClick={() => router.push(`/modules/${nextModule?.id}`)}
                  className="h-14 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic hover:bg-white/10 disabled:opacity-30"
                >
                  Próximo <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Lado Direito: Timeline de Aulas */}
        <div className="lg:w-1/4 animate-in fade-in slide-in-from-right-4 duration-700">
           <div className="glass-morphism p-8 rounded-[32px] border border-white/5 sticky top-10 flex flex-col gap-8 h-fit">
              <div className="flex items-center gap-4">
                 <div className="relative w-14 h-14 rounded-full border-2 border-primary/20 flex items-center justify-center font-headline font-black text-primary">
                    <span className="text-sm">{progressPercent}%</span>
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="28" cy="28" r="26" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        className="text-primary"
                        strokeDasharray={163.36}
                        strokeDashoffset={163.36 - (163.36 * progressPercent) / 100}
                      />
                    </svg>
                 </div>
                 <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">Cronograma</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">ConnectNexus Academy</p>
                 </div>
              </div>

              <div className="relative flex flex-col gap-6">
                {/* Linha vertical da timeline */}
                <div className="absolute left-[13px] top-2 bottom-2 w-px bg-white/10" />

                {MODULES.map((m, idx) => {
                  const isCurrent = m.id === moduleId;
                  const isMCompleted = completedModules.includes(m.name);
                  
                  return (
                    <div 
                      key={m.id} 
                      onClick={() => router.push(`/modules/${m.id}`)}
                      className={cn(
                        "relative flex items-center justify-between gap-4 group cursor-pointer transition-all",
                        isCurrent ? "scale-[1.02]" : "hover:translate-x-1"
                      )}
                    >
                      <div className="flex items-center gap-4 flex-grow min-w-0">
                        <div className={cn(
                          "relative z-10 w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-500",
                          isMCompleted ? "bg-primary border-primary" : (isCurrent ? "bg-background border-primary shadow-[0_0_15px_rgba(225,29,46,0.6)]" : "bg-background border-white/20")
                        )}>
                           {isMCompleted ? (
                             <CheckCircle2 className="w-4 h-4 text-white" />
                           ) : (
                             <div className={cn("w-1.5 h-1.5 rounded-full", isCurrent ? "bg-primary animate-pulse" : "bg-white/20")} />
                           )}
                        </div>
                        <span className={cn(
                          "text-[11px] font-black uppercase italic tracking-tighter truncate leading-tight transition-colors",
                          isCurrent ? "text-primary" : "text-white/60 group-hover:text-white"
                        )}>
                          {m.name}
                        </span>
                      </div>
                      <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-white/20 group-hover:text-primary transition-colors">
                         <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4">
                 <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                 </div>
                 <div>
                    <p className="text-[10px] font-black uppercase text-white tracking-widest">Conclusão</p>
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">Validar Certificação</p>
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
