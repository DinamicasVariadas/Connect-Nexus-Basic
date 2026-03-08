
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
import { ChevronLeft } from 'lucide-react';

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
    <div className="min-h-screen flex items-center justify-center p-4 discord-gradient">
      <div className="w-full max-w-md">
        <Card className="glass-morphism border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              Recuperar Senha
            </CardTitle>
            <CardDescription>Insira seu e-mail para receber as instruções.</CardDescription>
          </CardHeader>
          <CardContent>
            {!sent ? (
              <form onSubmit={handleRecovery} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="seu@email.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background/50 border-white/10"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-11" disabled={loading}>
                  {loading ? "Enviando..." : "Enviar Instruções"}
                </Button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <p className="text-sm text-muted-foreground">Um e-mail de recuperação foi enviado para <b>{email}</b>. Siga as instruções no e-mail.</p>
                <Button variant="outline" className="w-full" onClick={() => setSent(false)}>Tentar outro e-mail</Button>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors">
              <ChevronLeft className="w-4 h-4" /> Voltar para o Login
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
