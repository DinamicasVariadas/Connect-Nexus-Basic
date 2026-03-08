"use client";

import Image from 'next/image';
import { CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ModuleCardProps {
  title: string;
  description: string;
  imageUrl: string;
  isCompleted: boolean;
  onComplete: () => void;
}

export function ModuleCard({ title, description, imageUrl, isCompleted, onComplete }: ModuleCardProps) {
  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-500 hover:scale-[1.03] glass-morphism border-white/10 hover:border-primary/50",
      isCompleted && "border-primary/40 bg-primary/5"
    )}>
      <div className="relative h-56 w-full overflow-hidden">
        <Image 
          src={imageUrl} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0" 
          data-ai-hint="athlete training"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Overlay Decoration */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
           <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
              <Activity className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Treinamento</span>
           </div>
        </div>

        {isCompleted && (
          <div className="absolute top-4 right-4 bg-primary text-white p-1.5 rounded-full shadow-[0_0_15px_rgba(225,29,46,0.6)] animate-in zoom-in-50 duration-500">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        )}
      </div>

      <CardHeader className="relative z-10">
        <CardTitle className="font-headline text-2xl font-black italic text-white group-hover:text-primary transition-colors uppercase tracking-tighter">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10">
        <p className="text-muted-foreground text-sm leading-relaxed font-medium">
          {description}
        </p>
      </CardContent>

      <CardFooter className="relative z-10 pt-4 border-t border-white/5">
        <Button 
          variant={isCompleted ? "secondary" : "default"} 
          className={cn(
            "w-full h-12 font-headline uppercase font-black italic tracking-wider transition-all duration-300",
            !isCompleted ? "bg-primary hover:bg-primary/90 text-white shadow-[0_4px_15px_rgba(225,29,46,0.3)]" : "bg-white/5 border border-white/10 text-muted-foreground"
          )}
          onClick={onComplete}
          disabled={isCompleted}
        >
          {isCompleted ? "Protocolo Concluído" : (
            <span className="flex items-center gap-2">
              Iniciar Treino <ChevronRight className="w-4 h-4" />
            </span>
          )}
        </Button>
      </CardFooter>
      
      {/* Decorative Line on Hover */}
      <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-500 shadow-[0_0_10px_rgba(225,29,46,0.8)]" />
    </Card>
  );
}
