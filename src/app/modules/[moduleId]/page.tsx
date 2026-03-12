
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { MODULES, Testimonial } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  Check, 
  Activity, 
  Star,
  Layers,
  MessageSquare,
  Send,
  Download,
  LogOut,
  User as UserIcon,
  Mail,
  Lock,
  Crown,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useMemo, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Esta função é necessária para o output: 'export' do Next.js
// Ela define quais caminhos devem ser gerados estaticamente durante o build
export async function generateStaticParams() {
  return MODULES.map((module) => ({
    moduleId: module.id,
  }));
}

export default function ModuleDetailPage() {
  const { moduleId } = useParams() as { moduleId: string };
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const { toast } = useToast();
  const { 
    moduleProgressData, 
    toggleChapterCompletion, 
    loading: progressLoading 
  } = useProgress();
  
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  
  const module = useMemo(() => MODULES.find(m => m.id === moduleId), [moduleId]);
  
  // Basic Plan check: Only 'intro' is free
  const isModuleLocked = (id: string) => id !== 'intro';

  // Security Check: Redirect if accessing locked module directly via URL
  useEffect(() => {
    if (moduleId && isModuleLocked(moduleId)) {
      router.replace('/dashboard');
    }
  }, [moduleId, router]);

  // Initialize testimonials from module data or fallback to empty
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    if (module) {
      setTestimonials(module.testimonials || []);
    }
  }, [module]);
  
  const progress = useMemo(() => moduleProgressData[moduleId] || { completedChapters: [], status: 'not_started' }, [moduleProgressData, moduleId]);
  
  const isChapterCompleted = (chapterId: string) => progress.completedChapters.includes(chapterId);

  const currentChapterIndex = useMemo(() => {
    if (!module || !activeChapterId) return 0;
    return module.chapters.findIndex(c => c.id === activeChapterId);
  }, [module, activeChapterId]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
    if (module && !activeChapterId && module.chapters.length > 0) {
      setActiveChapterId(module.chapters[0].id);
    }
  }, [user, authLoading, router, module, activeChapterId]);

  const progressPercent = useMemo(() => {
    if (!module || module.chapters.length === 0) return 0;
    return Math.round((progress.completedChapters.length / module.chapters.length) * 100);
  }, [module, progress.completedChapters]);

  const handleSendFeedback = () => {
    if (!comment.trim()) {
      toast({
        variant: "destructive",
        title: "Campo Vazio",
        description: "Por favor, escreva um comentário antes de enviar."
      });
      return;
    }

    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      user: user?.email?.split('@')[0] || 'Atleta Anônimo',
      role: 'Atleta ConnectNexus',
      content: comment,
      rating: rating,
      date: 'Agora mesmo'
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setComment('');
    setRating(5);
    
    toast({
      title: "Feedback Enviado",
      description: "Sua avaliação foi adicionada ao mural de performance."
    });
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const handleOtherModuleClick = (targetId: string) => {
    if (isModuleLocked(targetId)) {
      setShowPremiumModal(true);
    } else {
      router.push(`/modules/${targetId}`);
    }
  };

  // If locked, we don't render content as the useEffect will redirect
  if (!module || isModuleLocked(moduleId)) return null;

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

  const handlePrevChapter = () => {
    if (currentChapterIndex > 0) {
      setActiveChapterId(module.chapters[currentChapterIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextChapter = () => {
    if (currentChapterIndex < module.chapters.length - 1) {
      setActiveChapterId(module.chapters[currentChapterIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col selection:bg-primary/30 relative overflow-x-hidden">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[160px] pointer-events-none z-0" />

      <nav className="z-50 px-8 py-4 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/dashboard')}
          className="group text-[10px] font-black uppercase tracking-widest hover:text-primary p-0 flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Voltar ao Painel
        </Button>
        
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-4 cursor-pointer group">
                <div className="flex flex-col items-end hidden sm:flex">
                   <span className="text-[10px] font-black uppercase text-white tracking-widest group-hover:text-primary transition-colors">{user?.email?.split('@')[0]}</span>
                   <span className="text-[8px] font-bold text-primary uppercase tracking-widest italic">Atleta Elite</span>
                </div>
                <Avatar className="w-9 h-9 border border-primary/40 group-hover:border-primary transition-colors">
                  <AvatarFallback className="bg-primary/20 text-primary font-black text-xs">
                    {user?.email?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 glass-morphism border-white/10 text-white rounded-2xl p-2" align="end">
              <DropdownMenuLabel className="flex flex-col gap-1 p-3">
                <div className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-black uppercase tracking-tighter italic">{user?.email?.split('@')[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-3 h-3" />
                  <span className="text-[10px] font-medium lowercase truncate">{user?.email}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="flex items-center gap-2 p-3 text-destructive focus:text-destructive focus:bg-destructive/10 rounded-xl cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-black uppercase italic text-xs tracking-widest">Sair do Nexus</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col lg:flex-row p-6 md:p-8 gap-8 max-w-[1600px] mx-auto w-full">
        
        <div className="flex-grow flex flex-col gap-8 lg:w-3/4 animate-in fade-in duration-500">
          {module.videoUrl && (
            <div className="w-full rounded-[32px] overflow-hidden border border-white/10 shadow-2xl bg-card/40 flex flex-col p-4 relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="w-full h-[600px] md:h-[900px] rounded-2xl overflow-hidden border border-white/5 bg-black/60 relative z-10">
                <iframe 
                  src={module.videoUrl} 
                  width="100%" 
                  height="100%" 
                  className="border-none"
                  allow="autoplay"
                ></iframe>
              </div>

              {module.downloadUrl && (
                <div className="mt-8 flex flex-col items-center gap-5 pb-4 relative z-10">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-black font-headline italic uppercase tracking-tighter text-white">Módulo de Treinamento</h2>
                    <p className="text-muted-foreground uppercase tracking-[0.3em] text-[10px] font-black italic">Material Didático Exclusivo • Download PDF</p>
                  </div>

                  <a 
                    href={module.downloadUrl} 
                    target="_blank" 
                    className="no-underline"
                  >
                    <Button 
                      className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-2xl font-headline uppercase font-black italic text-xl shadow-[0_10px_30px_rgba(225,29,46,0.4)] transition-all hover:scale-105 active:scale-95 text-white flex items-center gap-4"
                    >
                      <Download className="w-6 h-6" /> Baixar PDF de Elite
                    </Button>
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-card rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <Activity className="text-primary w-6 h-6" />
                 </div>
                 <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Módulo: {module.id.toUpperCase()}</span>
                    <h1 className="text-2xl font-black font-headline italic uppercase tracking-tighter leading-tight text-white">{module.name}</h1>
                 </div>
              </div>
            </div>

            <div className="text-muted-foreground text-base leading-relaxed font-medium bg-white/5 p-8 rounded-[32px] border border-white/5">
               <div className="mb-4 text-white font-black italic uppercase tracking-tight flex items-center gap-3 text-xl">
                 Capítulo {currentChapterIndex + 1}: {module.chapters[currentChapterIndex]?.title}
                 {activeChapterId && isChapterCompleted(activeChapterId) && (
                   <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center bg-black/40">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />
                      </div>
                   </div>
                 )}
               </div>
               {module.content}
            </div>

            <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <Button 
                onClick={() => activeChapterId && toggleChapterCompletion(moduleId, activeChapterId)}
                className={cn(
                  "h-12 px-8 rounded-xl font-headline uppercase font-black italic text-base transition-all duration-300",
                  activeChapterId && isChapterCompleted(activeChapterId)
                    ? "bg-green-600/20 text-green-500 border border-green-500/30 hover:bg-green-600/30" 
                    : "bg-primary hover:bg-primary/90 text-white shadow-lg"
                )}
              >
                {activeChapterId && isChapterCompleted(activeChapterId) ? "Capítulo Concluído" : "Marcar como Concluído"}
              </Button>

              <div className="flex items-center gap-2">
                <Button 
                  variant="secondary" 
                  disabled={currentChapterIndex === 0}
                  onClick={handlePrevChapter}
                  className="h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic"
                >
                  Anterior
                </Button>
                <Button 
                  variant="secondary"
                  disabled={currentChapterIndex === module.chapters.length - 1}
                  onClick={handleNextChapter}
                  className="h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-headline uppercase font-black italic"
                >
                  Próximo
                </Button>
              </div>
            </div>

            <div className="mt-12 space-y-8 animate-in fade-in duration-700">
               <div className="flex items-center gap-3">
                  <MessageSquare className="text-primary w-5 h-5" />
                  <h3 className="text-xl font-black font-headline italic uppercase tracking-tighter text-white">Avaliações</h3>
               </div>

               <div className="glass-morphism p-6 rounded-[24px] border border-white/10 space-y-4">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Escolha sua nota</span>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          onClick={() => setRating(star)} 
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-110 p-1"
                        >
                          <Star 
                            className={cn(
                              "w-6 h-6 transition-all", 
                              star <= (hoverRating || rating) 
                                ? "text-primary fill-primary" 
                                : "text-white/10"
                            )} 
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-bold text-primary uppercase tracking-widest">
                        {rating} Estrelas
                      </span>
                    </div>
                  </div>
                  <Textarea 
                    placeholder="Feedback do módulo..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="bg-black/40 border-white/5 focus:border-primary/50 rounded-xl min-h-[100px] text-sm text-white p-4"
                  />
                  <Button 
                    onClick={handleSendFeedback}
                    className="bg-primary hover:bg-primary/90 rounded-full px-8 h-12 font-headline uppercase font-black italic text-sm flex items-center gap-3 shadow-[0_4px_20px_rgba(225,29,46,0.3)]"
                  >
                    Enviar Feedback <Send className="w-4 h-4" />
                  </Button>
               </div>

               <div className="grid gap-4">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-5 bg-white/5 border border-white/5 rounded-[20px] flex gap-4 hover:border-primary/20 transition-all animate-in slide-in-from-top-4 duration-500">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white/40 uppercase">{t.user.charAt(0)}</div>
                    <div className="flex-grow space-y-1">
                      <div className="flex justify-between">
                        <div className="flex flex-col">
                           <span className="font-black italic uppercase text-xs text-white">{t.user}</span>
                           <span className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-tight">{t.date}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(i => <Star key={i} className={cn("w-2.5 h-2.5", i <= t.rating ? "text-primary fill-primary" : "text-white/10")} />)}
                        </div>
                      </div>
                      <p className="text-muted-foreground text-xs font-medium italic">{t.content}</p>
                    </div>
                  </div>
                ))}
               </div>
            </div>
          </div>
        </div>

        <div className="lg:w-[320px] shrink-0">
           <div className="glass-morphism p-6 rounded-[32px] border border-white/5 sticky top-24 flex flex-col gap-8">
              <div className="flex items-center gap-4">
                 <div className="relative w-12 h-12 rounded-full border-2 border-white/5 flex items-center justify-center font-headline font-black">
                    <span className="text-xs text-primary">{progressPercent}%</span>
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="24" cy="24" r="22" fill="transparent" stroke="currentColor" strokeWidth="2" className="text-primary" strokeDasharray={138.2} strokeDashoffset={138.2 - (138.2 * progressPercent) / 100} />
                    </svg>
                 </div>
                 <h3 className="text-xs font-black uppercase tracking-[0.1em] text-white">CONTEÚDOS DO MÓDULO</h3>
              </div>

              <div className="flex flex-col gap-6">
                {module.chapters.map((chapter, index) => {
                  const isCurrent = chapter.id === activeChapterId;
                  const isCompleted = isChapterCompleted(chapter.id);
                  return (
                    <div 
                      key={chapter.id} 
                      onClick={() => { setActiveChapterId(chapter.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className={cn("flex items-center gap-4 cursor-pointer group transition-all", isCurrent && "scale-[1.02]")}
                    >
                      <div className={cn(
                        "w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all", 
                        isCurrent ? "border-primary bg-primary/10" : isCompleted ? "border-primary bg-black/40 shadow-[0_0_8px_rgba(225,29,46,0.3)]" : "border-white/10"
                      )}>
                        {isCompleted ? (
                          <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-white stroke-[3px]" />
                          </div>
                        ) : (
                          <div className={cn("w-1.5 h-1.5 rounded-full", isCurrent ? "bg-primary animate-pulse" : "bg-white/20")} />
                        )}
                      </div>
                      <span className={cn("text-[11px] font-black uppercase italic tracking-tighter truncate transition-all", isCurrent ? "text-primary" : isCompleted ? "text-white/80" : "text-white/40")}>
                        {index + 1}. {chapter.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/5">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-4 flex items-center gap-2">
                  <Layers className="w-3 h-3" /> Outros Módulos
                </p>
                <div className="flex flex-col gap-1">
                  {MODULES.filter(m => m.id !== moduleId).slice(0, 3).map(other => (
                    <Button 
                      key={other.id} 
                      variant="ghost" 
                      onClick={() => handleOtherModuleClick(other.id)} 
                      className="justify-start h-8 px-3 rounded-lg text-[9px] font-bold uppercase text-white/40 hover:text-white hover:bg-white/5"
                    >
                      <span className="flex items-center gap-2">
                        {other.name} {isModuleLocked(other.id) && <Lock className="w-2.5 h-2.5" />}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
           </div>
        </div>
      </main>

      {/* Premium Lock Modal */}
      <Dialog open={showPremiumModal} onOpenChange={setShowPremiumModal}>
        <DialogContent className="glass-morphism border-white/10 rounded-[40px] p-0 max-w-lg w-[92vw] overflow-hidden animate-in fade-in zoom-in-95 duration-500">
          <div className="relative h-40 md:h-48 bg-black flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-primary/20 blur-3xl" />
             <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-primary flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.6)]">
                   <Lock className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <div className="flex items-center gap-2 px-4 py-1.5 bg-black/60 rounded-full border border-white/10 backdrop-blur-md">
                   <Crown className="w-3 h-3 text-primary" />
                   <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white italic">Protocolo Premium</span>
                </div>
             </div>
          </div>
          
          <div className="p-6 md:p-8 text-center space-y-6">
            <DialogHeader className="space-y-4">
              <DialogTitle className="text-3xl md:text-4xl font-black font-headline italic uppercase tracking-tighter text-white leading-none">
                Módulo Exclusivo
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-xs md:text-sm font-medium">
                Módulo exclusivo para o plano premium, caso queira adquirir, entre no site oficial da plataforma.
              </DialogDescription>
            </DialogHeader>
            
            <div className="pt-2 flex flex-col gap-3">
              <Button 
                onClick={() => window.open('https://ofertaconnectnexuspremium.netlify.app/', '_blank')}
                className="w-full bg-primary hover:bg-primary/90 h-14 md:h-16 rounded-2xl font-headline uppercase font-black italic text-base md:text-lg shadow-[0_10px_30px_rgba(225,29,46,0.4)] transition-all hover:scale-[1.02] active:scale-95 text-white flex items-center justify-center gap-3"
              >
                Quero ser Premium <ExternalLink className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setShowPremiumModal(false)}
                className="text-muted-foreground uppercase tracking-[0.3em] text-[10px] font-black italic hover:text-white"
              >
                Talvez mais tarde
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <footer className="py-8 px-8 border-t border-white/5 bg-black/40 text-center">
         <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">ConnectNexus &copy; 2024</p>
      </footer>
    </div>
  );
}
