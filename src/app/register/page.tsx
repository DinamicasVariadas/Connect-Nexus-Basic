
"use client";

import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Activity, Github } from 'lucide-react';
import { initiateGitHubSignIn } from '@/firebase/non-blocking-login';
import { Separator } from '@/components/ui/separator';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isWelcome, setIsWelcome] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Senhas não conferem",
        description: "Certifique-se de que as senhas são iguais.",
      });
      return;
    }
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setIsWelcome(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro no registro",
        description: error.message || "Ocorreu um erro ao criar sua conta.",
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
      {isWelcome && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in duration-500">
          <div className="flex flex-col items-center gap-6 text-center px-6">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(225,29,46,0.6)] animate-bounce">
              <Activity className="text-white w-10 h-10" />
            </div>
            <div className="space-y-3">
              <h2 className="text-5xl md:text-6xl font-black font-headline italic uppercase tracking-tighter text-white">Bem-vindo ao Time!</h2>
              <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs md:text-sm font-bold">Sua jornada rumo à performance pro começa agora.</p>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-10 text-center animate-in slide-in-from-top-4 duration-700">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-5xl font-black text-white font-headline italic uppercase tracking-tighter leading-none">
              Connect<span className="text-primary">Nexus</span>
            </h1>
            <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded-sm italic uppercase tracking-[0.2em] border border-primary/30 mt-1">Basic</span>
          </div>
          <p className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold mt-3">Novo Recrutamento</p>
        </div>
        
        <Card className="glass-morphism border-white/10 animate-in fade-in zoom-in-95 duration-700 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.8)]">
          <CardHeader>
            <CardTitle className="text-2xl font-black italic uppercase text-white">Crie sua conta</CardTitle>
            <CardDescription className="font-medium text-muted-foreground/80">Inicie sua jornada para a performance pro.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">E-mail de Cadastro</Label>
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
                <Label htmlFor="password" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Defina sua Senha</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Mínimo 6 caracteres" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Confirme sua Senha</Label>
                <Input 
                  id="confirmPassword" 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-2xl font-headline uppercase font-black italic text-lg shadow-[0_10px_20px_rgba(225,29,46,0.3)] transition-all hover:translate-y-[-2px] text-white" disabled={loading}>
                {loading ? "Sincronizando..." : "Registrar Agora"}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full bg-white/10" />
              </div>
              <div className="relative flex justify-center text-[8px] uppercase font-black italic tracking-widest">
                <span className="bg-card px-3 text-muted-foreground/60">Ou junte-se via GitHub</span>
              </div>
            </div>

            <Button 
              type="button" 
              variant="outline" 
              onClick={handleGitHubLogin}
              className="w-full h-12 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-white font-black uppercase italic tracking-widest flex items-center justify-center gap-3"
            >
              <Github className="w-5 h-5" /> Registrar com GitHub
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-xs text-center border-t border-white/5 mt-4 pt-6">
            <div className="text-muted-foreground font-medium">
              Já tem uma conta? <Link href="/login" className="text-primary hover:underline font-black uppercase italic ml-1">Faça Login</Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
