"use client";

import { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft, Activity } from 'lucide-react';
import Particles from '@/components/ui/particles';

export default function RecoveryPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  const handleRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
      toast({
        title: "E-mail enviado",
        description: "Verifique sua caixa de entrada para redefinir a senha.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: error.message || "Ocorreu um erro ao enviar o e-mail.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background tactical-line overflow-hidden">
      {/* Background Particles Layer */}
      <Particles
        className="absolute inset-0 z-0 pointer-events-none"
        quantity={80}
        ease={70}
        size={0.6}
        color="#FF2D2D"
      />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
             <div className="inline-flex items-center justify-center w-14 h-14 bg-primary rounded-xl mb-4">
              <Activity className="text-white w-7 h-7" />
            </div>
            <h1 className="text-3xl font-black text-white font-headline tracking-tighter italic uppercase">
              Recuperação <span className="text-primary">Nexus</span>
            </h1>
          </div>

          <Card className="glass-morphism border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-700 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl font-black italic uppercase">
                Recuperar Senha
              </CardTitle>
              <CardDescription className="font-medium">Insira seu e-mail para receber as instruções táticas.</CardDescription>
            </CardHeader>
            <CardContent>
              {!sent ? (
                <form onSubmit={handleRecovery} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">E-mail de Performance</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="seu@email.com" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-black/40 border-white/5 focus:border-primary/50 h-12 rounded-xl"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-xl font-headline uppercase font-black italic shadow-[0_10px_20px_rgba(225,29,46,0.2)]" disabled={loading}>
                    {loading ? "Enviando Protocolo..." : "Enviar Instruções"}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-4 space-y-4 animate-in fade-in zoom-in-95">
                  <p className="text-sm text-muted-foreground">Um e-mail de recuperação foi enviado para <b>{email}</b>. Siga as instruções para retomar seu acesso.</p>
                  <Button variant="outline" className="w-full border-white/10 rounded-xl" onClick={() => setSent(false)}>Tentar outro e-mail</Button>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Link href="/login" className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors font-bold uppercase tracking-widest">
                <ChevronLeft className="w-4 h-4" /> Voltar para o Login
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
