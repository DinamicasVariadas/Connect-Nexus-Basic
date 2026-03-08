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
import { Activity, ShieldCheck } from 'lucide-react';
import Particles from '@/components/ui/particles';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro de Autenticação",
        description: "Credenciais inválidas para o sistema de alta performance.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background tactical-line overflow-hidden">
      {/* Background Particles Layer - Absolute Positioning */}
      <Particles
        className="absolute inset-0 z-0 pointer-events-none"
        quantity={80}
        ease={70}
        size={0.6}
        color="#FF2D2D"
      />
      
      {/* Subtle Background Decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Main Content Layer - Relative Z-10 */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center animate-in slide-in-from-top-8 duration-700">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl shadow-[0_0_30px_rgba(225,29,46,0.4)] mb-6 transform -rotate-3">
              <Activity className="text-white w-12 h-12" />
            </div>
            <h1 className="text-5xl font-black text-white font-headline tracking-tighter italic uppercase">
              Connect<span className="text-primary">Nexus</span>
            </h1>
            <p className="text-muted-foreground font-bold uppercase tracking-[0.3em] text-[10px] mt-2">Elite Training Platform</p>
          </div>
          
          <Card className="glass-morphism border-white/10 animate-in fade-in zoom-in-95 duration-700 rounded-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-black italic uppercase tracking-tight">Login de Atleta</CardTitle>
              <CardDescription className="font-medium text-muted-foreground">Acesse seus protocolos e métricas de desempenho.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">E-mail de Performance</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="ex: atleta@pro.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl"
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
                    className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-xl font-headline uppercase font-black italic text-lg shadow-[0_10px_20px_rgba(225,29,46,0.25)] transition-all hover:translate-y-[-2px]" disabled={loading}>
                  {loading ? "Sincronizando..." : "Acessar Sistema"}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 text-xs text-center border-t border-white/5 mt-4 pt-6">
              <div className="text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2 justify-center">
                <ShieldCheck className="w-3 h-3 text-primary" /> Sistema Protegido v2.4
              </div>
              <div className="text-muted-foreground">
                Novo no ConnectNexus? <Link href="/register" className="text-primary hover:underline font-black uppercase italic">Junte-se ao Time</Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
