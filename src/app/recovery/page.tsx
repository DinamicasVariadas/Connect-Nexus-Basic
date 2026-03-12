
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
import { ChevronLeft, Activity, MailCheck, HelpCircle } from 'lucide-react';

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
        title: "Protocolo de Recuperação Enviado",
        description: "Verifique sua caixa de entrada para redefinir o acesso.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Falha na Recuperação",
        description: "E-mail não identificado no sistema Nexus.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Luz ambiente central sutil */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-12 text-center animate-in slide-in-from-top-4 duration-1000">
           <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl border border-primary/20 mb-6 shadow-[0_0_20px_rgba(225,29,46,0.2)]">
              <Activity className="w-8 h-8 text-primary" />
           </div>
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-5xl font-black text-white font-headline tracking-tighter italic uppercase leading-none">
              Connect<span className="text-primary">Nexus</span>
            </h1>
            <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded-sm italic uppercase tracking-[0.2em] border border-primary/30">Basic</span>
          </div>
          <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] font-bold mt-3">Recuperação de Protocolo</p>
        </div>

        <Card className="glass-morphism border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-700 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-black italic uppercase tracking-tight text-white">
              Recuperar Senha
            </CardTitle>
            <CardDescription className="font-medium text-muted-foreground/80 italic">Insira seu e-mail de performance para redefinir o acesso.</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            {!sent ? (
              <form onSubmit={handleRecovery} className="space-y-5">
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
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-14 rounded-2xl font-headline uppercase font-black italic text-lg shadow-[0_10px_30px_rgba(225,29,46,0.3)] transition-all hover:translate-y-[-2px] text-white" disabled={loading}>
                  {loading ? "Sincronizando..." : "Enviar Instruções"}
                </Button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-6 animate-in fade-in zoom-in-95">
                <div className="flex justify-center">
                   <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <MailCheck className="w-8 h-8 text-green-500" />
                   </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white font-black uppercase italic tracking-tight">Instruções Enviadas!</p>
                  <p className="text-xs text-muted-foreground font-medium">Verifique o e-mail <b className="text-primary">{email}</b> para concluir a redefinição.</p>
                </div>
                <Button variant="ghost" className="w-full hover:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground" onClick={() => setSent(false)}>Tentar outro e-mail</Button>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-6 border-t border-white/5 mt-4 pt-6 pb-8">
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
            
            <Link href="/login" className="text-[10px] text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors font-black uppercase tracking-[0.2em]">
              <ChevronLeft className="w-4 h-4" /> Voltar para o Login
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
