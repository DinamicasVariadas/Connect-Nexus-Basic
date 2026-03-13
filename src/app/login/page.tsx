
"use client";

import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ShieldCheck, Activity, Github, HelpCircle } from 'lucide-react';
import { initiateGitHubSignIn } from '@/firebase/non-blocking-login';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isWelcomeBack, setIsWelcomeBack] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsWelcomeBack(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro de Autenticação",
        description: "Credenciais inválidas para o sistema de alta performance.",
      });
      setLoading(false);
    }
  };

  const handleGitHubLogin = () => {
    if (auth) {
      initiateGitHubSignIn(auth);
    }
  };

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center p-6 overflow-hidden">
      {isWelcomeBack && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in duration-500">
          <div className="flex flex-col items-center gap-6 text-center px-6">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.6)] animate-bounce">
              <Activity className="text-white w-10 h-10" />
            </div>
            <div className="space-y-3">
              <h2 className="text-5xl md:text-6xl font-black font-headline italic uppercase tracking-tighter text-white">Bem-vindo de Volta!</h2>
              <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs md:text-sm font-bold">Sincronizando seus protocolos de treinamento.</p>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-12 text-center animate-in slide-in-from-top-8 duration-1000">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-6xl font-black text-white font-headline italic uppercase tracking-tighter leading-none">
              Connect<span className="text-primary">Nexus</span>
            </h1>
            <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded-sm italic uppercase tracking-[0.2em] border border-primary/30 mt-2">Basic</span>
          </div>
          <p className="text-muted-foreground font-bold uppercase tracking-[0.4em] text-[10px] mt-3">Elite Training Platform</p>
        </div>
        
        <Card className="glass-morphism border-white/10 animate-in fade-in zoom-in-95 duration-700 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-black italic uppercase tracking-tight text-white">Login de Atleta</CardTitle>
            <CardDescription className="font-medium text-muted-foreground/80">Acesse seus protocolos e métricas de desempenho.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">E-mail de Performance</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="atleta@pro.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Senha Segura</Label>
                  <Link href="/recovery" className="text-[10px] text-primary hover:underline font-bold uppercase tracking-wider">Recuperar Acesso</Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-2xl font-headline uppercase font-black italic text-lg shadow-[0_10px_20px_rgba(225,29,46,0.3)] transition-all hover:translate-y-[-2px] text-white" disabled={loading}>
                {loading ? "Sincronizando..." : "Acessar Sistema"}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full bg-white/10" />
              </div>
              <div className="relative flex justify-center text-[8px] uppercase font-black italic tracking-widest">
                <span className="bg-card px-3 text-muted-foreground/60">Ou conecte-se via GitHub</span>
              </div>
            </div>

            <Button 
              type="button" 
              variant="outline" 
              onClick={handleGitHubLogin}
              className="w-full h-12 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-white font-black uppercase italic tracking-widest flex items-center justify-center gap-3"
            >
              <Github className="w-5 h-5" /> Entrar com GitHub
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-xs text-center border-t border-white/5 mt-4 pt-6">
            <div className="space-y-4 w-full">
              <div className="text-center space-y-1.5 px-4">
                <div className="flex items-center justify-center gap-2 text-muted-foreground/60">
                  <HelpCircle className="w-3 h-3 text-primary/50" />
                  <p className="text-[9px] uppercase font-bold tracking-widest italic">Dúvidas ou dificuldades?</p>
                </div>
                <a 
                  href="mailto:dinamicasvariadas@gmail.com" 
                  className="block text-[10px] text-primary hover:text-primary/80 transition-colors font-black italic uppercase tracking-tighter"
                >
                  dinamicasvariadas@gmail.com
                </a>
              </div>
              
              <Separator className="bg-white/5" />
              
              <div className="flex flex-col gap-2">
                <div className="text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2 justify-center">
                  <ShieldCheck className="w-3 h-3 text-primary" /> Sistema Protegido v2.4
                </div>
                <div className="text-muted-foreground font-medium">
                  Novo no ConnectNexus? <Link href="/register" className="text-primary hover:underline font-black uppercase italic ml-1">Junte-se ao Time</Link>
                </div>
              </div>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
