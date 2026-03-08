
"use client";

import { useState, useEffect } from 'react';
import { aiSuggestNextModule, AISuggestNextModuleOutput } from '@/ai/flows/ai-suggest-next-module-flow';
import { Sparkles, Loader2 } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

export function AiSuggestion({ completedModules }: { completedModules: string[] }) {
  const [suggestion, setSuggestion] = useState<AISuggestNextModuleOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const getSuggestion = async () => {
    setLoading(true);
    try {
      const result = await aiSuggestNextModule({ completedModuleNames: completedModules });
      setSuggestion(result);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!suggestion && !loading) {
    return (
      <Button 
        onClick={getSuggestion} 
        variant="outline" 
        className="group border-accent/30 hover:border-accent hover:bg-accent/10 transition-all"
      >
        <Sparkles className="mr-2 h-4 w-4 text-accent group-hover:animate-pulse" />
        Sugerir Próximo Passo
      </Button>
    );
  }

  return (
    <div className="mt-4">
      {loading ? (
        <div className="flex items-center space-x-2 text-muted-foreground animate-pulse">
          <Loader2 className="animate-spin h-4 w-4" />
          <span>Analisando seu progresso...</span>
        </div>
      ) : (
        <Alert className="bg-accent/10 border-accent/20">
          <Sparkles className="h-4 w-4 text-accent" />
          <AlertTitle className="text-accent font-headline">Recomendação IA</AlertTitle>
          <AlertDescription className="text-sm mt-1">
            <span className="font-semibold">Próximo Módulo: {suggestion?.suggestedModuleName}</span>
            <p className="mt-1 text-muted-foreground">{suggestion?.reason}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
