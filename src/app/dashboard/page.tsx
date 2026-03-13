"use client";

import { useAuth } from '@/context/auth-context';
import { useProgress } from '@/hooks/use-progress';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { Button } from '@/components/ui/button';
import { 
  LogOut, 
  Zap, 
  Gift,
  Activity,
  Mail,
  User as UserIcon,
  Crown,
  Lock,
  ExternalLink,
  HelpCircle
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MODULES } from '@/lib/modules-data';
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
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { completedModules = [], moduleProgressData = {}, loading: progressLoading } = useProgress();
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleLogout = async () => {
    setIsExiting(true);
    setTimeout(async () => {
      await logout();
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const { progressPercentage } = useMemo(() => {
    const totalChapters = MODULES.reduce((acc, m) => acc + (m.chapters?.length || 0), 0);
    const completedChaptersCount = Object.values(moduleProgressData).reduce(
      (acc, p) => acc + (p.completedChapters?.length || 0), 
      0
    );
    const percentage = totalChapters > 0 ? Math.round((completedChaptersCount / totalChapters) * 100) : 0;
    return { progressPercentage: percentage };
  }, [moduleProgressData]);

  const imageMap = useMemo(() => {
    return PlaceHolderImages.reduce((acc, img) => {
      acc[img.id] = img.imageUrl;
      return acc;
    }, {} as Record<string, string>);
  }, []);

  const { mainModules, bonusModules } = useMemo(() => {
    return {
      mainModules: MODULES.slice(0, 2),
      bonusModules: MODULES.slice(2)
    };
  }, []);

  const isModuleLocked = (moduleId: string) => {
    return moduleId !== 'intro';
  };

  if (authLoading || progressLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-1 bg-primary animate-pulse rounded-full" />
          <p className="text-muted-foreground font-headline animate-pulse uppercase tracking-widest text-xs">Sincronizando Nexus...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-x-hidden">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none z-0" />

      {isExiting && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in duration-300">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(225,29,46,0.5)] animate-bounce">
              <Activity className="text-white w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-5xl font-black font-headline italic uppercase tracking-tighter text-white">Até Logo!</h2>
              <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs font-bold">Sua performance foi salva com sucesso.</p>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4 animate-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-2 mr-2">
          <h1 className="text-xl font-black font-headline italic uppercase tracking-tighter text-white">
            Connect<span className="text-primary">Nexus</span>
          </h1>
          <span className="bg-primary/10 text-primary text-[8px] font-black px-1.5 py-0.5 rounded-sm italic uppercase tracking-widest border border-primary/20">Basic</span>
        </div>
        
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => scrollToSection('elite-modules')}
            className="rounded-xl hover:bg-primary/10 hover:text-primary font-headline uppercase font-black italic text-[10px] px-3 h-9"
          >
            ELITE
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => scrollToSection('bonus-content')}
            className="rounded-xl hover:bg-primary/10 hover:text-primary font-headline uppercase font-black italic text-[10px] px-3 h-9"
          >
            BÔNUS
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => scrollToSection('support-section')}
            className="rounded-xl hover:bg-primary/10 hover:text-primary font-headline uppercase font-black italic text-[10px] px-3 h-9"
          >
            SUPORTE
          </Button>
        </div>

        <div className="h-6 w-px bg-white/10 mx-2" />

        <Button variant="ghost" size="icon" onClick={handleLogout} className="w-10 h-10 rounded-xl hover:bg-destructive/10 hover:text-destructive" title="Sair do Sistema">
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 p-0.5 cursor-pointer hover:border-primary transition-colors group">
                   <div className="w-full h-full rounded-full bg-card flex items-center justify-center text-primary font-bold group-hover:scale-105 transition-transform">
                      {user.email?.charAt(0).toUpperCase()}
                   </div>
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
                  <span className="font-black uppercase italic text-xs tracking-widest">Sair do Sistema</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="px-8 md:px-16 max-w-7xl mx-auto w-full pb-16">
          <div className="mb-16 relative glass-morphism p-8 rounded-3xl border border-white/5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h3 className="text-5xl font-black font-headline tracking-tighter italic text-white leading-none uppercase">Minha Evolução</h3>
                <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mt-2">Nível Pro em Desenvolvimento</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-5xl font-black font-headline text-primary">{progressPercentage}%</span>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Capítulos Concluídos</p>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full accent-gradient rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(225,29,46,0.6)]" 
                style={{ width: `${progressPercentage}%` }} 
              />
            </div>
          </div>

          <div className="mb-12 scroll-mt-32" id="elite-modules">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="text-primary w-6 h-6" />
              <h3 className="text-2xl font-black font-headline italic uppercase tracking-tighter text-white">Módulos de Elite</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {mainModules.map((module, index) => (
                <div key={module.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${index * 50}ms` }}>
                  <ModuleCard 
                    id={module.id}
                    title={module.name}
                    description={module.description}
                    imageUrl={imageMap[module.imageId] || "https://placehold.co/600x400/262323/white?text=Module"}
                    isCompleted={completedModules.includes(module.id)}
                    priority={index < 2}
                    isLocked={isModuleLocked(module.id)}
                    onLockedClick={() => setShowPremiumModal(true)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-white/5 scroll-mt-32" id="bonus-content">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Gift className="text-primary w-6 h-6" />
                <h3 className="text-2xl font-black font-headline italic uppercase tracking-tighter text-white">Conteúdos Bônus</h3>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                <Crown className="w-3 h-3 text-primary" />
                <span className="text-[8px] font-black uppercase text-primary tracking-widest italic">Acesso Restrito</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {bonusModules.map((module, index) => (
                <div key={module.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${(index + 2) * 50}ms` }}>
                  <ModuleCard 
                    id={module.id}
                    title={module.name}
                    description={module.description}
                    imageUrl={imageMap[module.imageId] || "https://placehold.co/600x400/262323/white?text=Module"}
                    isCompleted={completedModules.includes(module.id)}
                    isLocked={isModuleLocked(module.id)}
                    onLockedClick={() => setShowPremiumModal(true)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Optimized and Resized Support Section */}
          <div id="support-section" className="mt-16 animate-in fade-in duration-1000 scroll-mt-32">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded-full border border-primary flex items-center justify-center">
                <HelpCircle className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="text-xl font-black font-headline italic uppercase tracking-tighter text-white">Suporte ao Atleta</h3>
            </div>

            <div className="relative overflow-hidden bg-card/40 border border-white/5 rounded-[40px] p-6 md:p-10 shadow-2xl group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] -z-10 group-hover:bg-primary/10 transition-colors duration-700" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
                <div className="relative shrink-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-[28px] border border-primary/20 flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.15)] group-hover:border-primary/40 transition-all duration-500">
                    <Mail className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                  </div>
                </div>

                <div className="space-y-6 flex-grow">
                  <div className="space-y-2">
                    <h4 className="text-2xl md:text-4xl font-black font-headline italic uppercase tracking-tighter text-white leading-none">
                      Dúvidas ou Dificuldades?
                    </h4>
                    <p className="text-muted-foreground text-xs md:text-sm font-medium italic max-w-xl">
                      Nossa equipe técnica <span className="text-white">ConnectNexus PREMIUM</span> está pronta para ajudar você a manter sua performance máxima.
                    </p>
                  </div>

                  <a 
                    href="mailto:dinamicasvariadas@gmail.com"
                    className="group/mail-box flex flex-col gap-1.5 p-4 md:p-6 bg-black/60 border border-white/10 rounded-2xl hover:border-primary/50 transition-all w-full md:max-w-md shadow-inner"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">E-mail de Performance</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover/mail-box:text-primary transition-colors" />
                    </div>
                    <span className="text-lg md:text-xl font-black font-headline italic uppercase tracking-tighter text-white group-hover/mail-box:text-primary transition-colors truncate">
                      dinamicasvariadas@gmail.com
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-auto py-8 px-16 border-t border-white/5 bg-black/40 text-center md:text-left backdrop-blur-md">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">ConnectNexus &copy; 2024 • Tecnologia & Performance Esportiva</p>
        </footer>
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
    </div>
  );
}
