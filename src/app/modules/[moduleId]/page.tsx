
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
  Layers,
  Circle
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useEffect, useMemo, useState } from 'react';

export default function ModuleDetailPage() {
  const { moduleId } = useParams() as { moduleId: string };
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { 
    moduleProgressData, 
    toggleChapterCompletion, 
    markModuleAsComplete, 
    loading: progressLoading 
  } = useProgress();
  
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const moduleIndex = useMemo(() => MODULES.findIndex(m => m.id === moduleId), [moduleId]);
  const module = MODULES[moduleIndex];
  const placeholder = PlaceHolderImages.find(img => img.id === module?.imageId);
  
  const progress = moduleProgressData[moduleId] || { completedChapters: [], status: 'not_started' };
  const isChapterCompleted = (chapterId: string) => progress.completedChapters.includes(chapterId);
  const isModuleCompleted = progress.status === 'completed';

  // Encontrar o índice do capítulo atual
  const currentChapterIndex = useMemo(() => {
    if (!module || !activeChapterId) return 0;
    return module.chapters.findIndex(c => c.id === activeChapterId);
  }, [module, activeChapterId]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/register');
    }
    if (module && !activeChapterId && module.chapters.length > 0) {
      setActiveChapterId(module.chapters[0].id);
    }
  }, [user, authLoading, router, module, activeChapterId]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white p-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-black font-headline italic uppercase tracking-tighter text-white">Protocolo não encontrado</h1>
          <Button onClick={() => router.push('/dashboard')} variant="outline" className="rounded-xl border-primary/50 text-primary font-headline italic uppercase">Voltar ao Painel</Button>
        </div>
      </div>
    );
  }

  if (authLoading || progressLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-1 bg-primary animate-pulse rounded-full" />
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Sincronizando Nexus...</p>
        </div>
      </div>
    );
  }

  const progressPercent = module.chapters.length > 0 
    ? Math.round((progress.completedChapters.length / module.chapters.length) * 100)
    : 0;

  const handlePrevChapter = () => {
    if (currentChapterIndex > 0) {
      setActiveChapterId(module.chapters[currentChapterIndex - 1].id);
    }
  };

  const handleNextChapter = () => {
    if (currentChapterIndex < module.chapters.length - 1) {
      setActiveChapterId(module.chapters[currentChapterIndex + 1].id);
    }
  };

  const handleToggleChapter = () => {
    if (activeChapterId) {
      toggleChapterCompletion(moduleId, activeChapterId);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col selection:bg-primary/30 relative">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[160px] pointer-events-none z-0" />

      <nav className="z-50 px-8 py-6 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/dashboard')}
            className="group text-[10px] font-black uppercase tracking-widest hover:text-primary transition-all p-0 flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Voltar ao Painel
          </Button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end hidden sm:flex">
             <span className="text-[10px] font-black uppercase text-white tracking-widest">{user?.email?.split('@')[0]}</span>
             <span className="text-[8px] font-bold text-primary uppercase tracking-widest italic">Performance Elite</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-black">
             {user?.email?.charAt(0).toUpperCase()}
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col lg:flex-row p-6 md:p-10 gap-10 max-w-[1600px] mx-auto w-full">
        
        <div className="flex-grow flex flex-col gap-8 lg:w-3/4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          <div className="relative aspect-video w-full rounded-[32px] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer bg-black/40">
            <Image 
              src={placeholder?.imageUrl || "https://placehold.co/1200x800/262323/white?text=Training"} 
              alt={module.name} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
              priority
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
               <div className="flex flex-col items-center gap-4 text-center">
                 <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.6)] group-hover:scale-110 transition-transform">
                   <Play className="w-10 h-10 fill-white ml-2" />
                 </div>
                 <h2 className="text-4xl font-black font-headline italic uppercase tracking-tighter drop-shadow-lg text-white">Assistir Aula</h2>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-card rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <Activity className="text-primary w-8 h-8" />
                 </div>
                 <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Protocolo: {module.id.toUpperCase()}</span>
                    <h1 className="text-3xl font-black font-headline italic uppercase tracking-tighter leading-tight text-white">{module.name}</h1>
                 </div>
              </div>
              <div className="flex items-center gap-1 text-primary">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>

            <div className="text-muted-foreground text-lg leading-relaxed font-medium max-w-4xl border-l-2 border-primary/20 pl-6">
               <div className="mb-4 text-white font-black italic uppercase tracking-tight flex items-center gap-2">
                 Capítulo {currentChapterIndex + 1}: {module.chapters[currentChapterIndex]?.title}
                 {activeChapterId && isChapterCompleted(activeChapterId) && (
                   <CheckCircle2 className="w-5 h-5 text-green-500" />
                 )}
               </div>
               {module.content}
            </div>

            <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5">
              <Button 
                onClick={handleToggleChapter}
                className={cn(
                  "h-14 px-10 rounded-2xl font-headline uppercase font-black italic text-lg transition-all duration-500",
                  activeChapterId && isChapterCompleted(activeChapterId)
                    ? "bg-green-600/20 text-green-500 border border-green-500/30 hover:bg-green-600/30" 
                    : "bg-primary hover:bg-primary/90 text-white shadow-[0_8px_32px_rgba(225,29,46,0.4)]"
                )}
              >
                {activeChapterId && isChapterCompleted(activeChapterId) ? (
                  <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> Capítulo Concluído</span>
                ) : (
                  <span className="flex items-center gap-3"><Circle className="w-5 h-5" /> Concluir Capítulo</span>
                )}
              </Button>

              <div className="flex items-center gap-3">
                <Button 
                  variant="secondary" 
                  disabled={currentChapterIndex === 0}
                  onClick={handlePrevChapter}
                  className="h-14 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic hover:bg-white/10 disabled:opacity-30 disabled:grayscale"
                >
                  <ChevronLeft className="w-5 h-5 mr-1" /> Anterior
                </Button>
                <Button 
                  variant="secondary"
                  disabled={currentChapterIndex === module.chapters.length - 1}
                  onClick={handleNextChapter}
                  className="h-14 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic hover:bg-white/10 disabled:opacity-30 disabled:grayscale"
                >
                  Próximo <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-[350px] shrink-0 animate-in fade-in slide-in-from-right-4 duration-700">
           <div className="glass-morphism p-8 rounded-[40px] border border-white/5 sticky top-10 flex flex-col gap-10">
              <div className="flex items-center gap-5">
                 <div className="relative w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center font-headline font-black">
                    <span className="text-xl text-primary drop-shadow-[0_0_8px_rgba(225,29,46,0.6)]">{progressPercent}%</span>
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="32" cy="32" r="30" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="3" 
                        className="text-primary"
                        strokeDasharray={188.4}
                        strokeDashoffset={188.4 - (188.4 * progressPercent) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                 </div>
                 <div>
                    <h3 className="text-sm font-black uppercase tracking-[0.1em] text-white leading-none">Cronograma</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.05em] mt-1">ConnectNexus Academy</p>
                 </div>
              </div>

              <div className="relative flex flex-col gap-8 pb-4">
                <div className="absolute left-[13px] top-4 bottom-4 w-[2px] bg-white/5" />

                {module.chapters.map((chapter) => {
                  const isCurrent = chapter.id === activeChapterId;
                  const isCompleted = isChapterCompleted(chapter.id);
                  
                  return (
                    <div 
                      key={chapter.id} 
                      onClick={() => setActiveChapterId(chapter.id)}
                      className={cn(
                        "relative flex items-center justify-between gap-4 group cursor-pointer transition-all",
                        isCurrent && "scale-[1.05]"
                      )}
                    >
                      <div className="flex items-center gap-5 flex-grow min-w-0">
                        <div className={cn(
                          "relative z-10 w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-500",
                          isCurrent 
                            ? "bg-background border-primary shadow-[0_0_20px_rgba(225,29,46,0.8)]" 
                            : isCompleted 
                              ? "bg-green-600/20 border-green-500"
                              : "bg-black/60 border-white/10 group-hover:border-white/30"
                        )}>
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className={cn("w-2 h-2 rounded-full", isCurrent ? "bg-primary animate-pulse shadow-[0_0_10px_#E11D2E]" : "bg-white/20")} />
                          )}
                        </div>
                        <span className={cn(
                          "text-[12px] font-black uppercase italic tracking-tighter truncate leading-tight transition-all duration-300",
                          isCurrent ? "text-primary translate-x-1" : isCompleted ? "text-white/80" : "text-white/40 group-hover:text-white/80"
                        )}>
                          {chapter.title}
                        </span>
                      </div>
                      <div className={cn(
                        "w-7 h-7 rounded-xl flex items-center justify-center transition-all",
                        isCurrent ? "bg-primary/10 text-primary" : "bg-white/5 text-white/10 group-hover:bg-white/10"
                      )}>
                         <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/5">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-4 flex items-center gap-2">
                  <Layers className="w-3 h-3" /> Outros Protocolos
                </p>
                <div className="flex flex-col gap-2">
                  {MODULES.filter(m => m.id !== moduleId).map(other => (
                    <Button
                      key={other.id}
                      variant="ghost"
                      onClick={() => router.push(`/modules/${other.id}`)}
                      className="justify-start h-10 px-4 rounded-xl text-[10px] font-bold uppercase tracking-tight text-white/40 hover:text-white hover:bg-white/5"
                    >
                      {other.name}
                    </Button>
                  ))}
                </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
