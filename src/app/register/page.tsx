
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
import Particles from '@/components/ui/particles';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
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
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro no registro",
        description: error.message || "Ocorreu um erro ao criar sua conta.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Particles Layer with movement */}
      <Particles
        className="absolute inset-0 z-0 pointer-events-none"
        quantity={120}
        ease={80}
        size={0.7}
        color="#E11D2E"
        vx={0.15}
        vy={0.15}
      />

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center animate-in slide-in-from-top-4 duration-500">
            <h1 className="text-5xl font-black text-white font-headline italic uppercase tracking-tighter leading-none">
              Connect<span className="text-primary">Nexus</span>
            </h1>
            <p className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold mt-3">Novo Recrutamento</p>
          </div>
          
          <Card className="glass-morphism border-white/10 animate-in fade-in zoom-in-95 duration-700 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <CardHeader>
              <CardTitle className="text-2xl font-black italic uppercase text-white">Crie sua conta</CardTitle>
              <CardDescription className="font-medium text-muted-foreground/80">Inicie sua jornada para a performance pro.</CardDescription>
            </CardHeader>
            <CardContent>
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
                    className="bg-black/60 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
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
                    className="bg-black/60 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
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
                    className="bg-black/60 border-white/5 focus:border-primary/50 h-12 rounded-xl text-white placeholder:text-white/20"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-2xl font-headline uppercase font-black italic text-lg shadow-[0_10px_20px_rgba(225,29,46,0.3)] transition-all hover:translate-y-[-2px] text-white" disabled={loading}>
                  {loading ? "Criando conta..." : "Registrar Agora"}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 text-xs text-center border-t border-white/5 mt-4 pt-6">
              <div className="text-muted-foreground font-medium">
                Já tem uma conta? <Link href="/login" className="text-primary hover:underline font-black uppercase italic ml-1">Faça Login</Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
