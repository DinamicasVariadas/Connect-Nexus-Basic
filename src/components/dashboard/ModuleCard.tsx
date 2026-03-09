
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
      "group relative overflow-hidden transition-all duration-500 hover:scale-[1.02] glass-morphism border-white/10 hover:border-primary/50 shadow-2xl rounded-3xl",
      isCompleted && "border-primary/40 bg-primary/5"
    )}>
      {/* Top Image Area */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image 
          src={imageUrl} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0" 
          data-ai-hint="volleyball athlete training"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
        
        {/* Badge Overlay */}
        <div className="absolute top-5 left-5">
           <div className="px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2 shadow-lg">
              <Activity className="w-3 h-3 text-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Treinamento</span>
           </div>
        </div>

        {isCompleted && (
          <div className="absolute top-5 right-5 bg-primary text-white p-2 rounded-full shadow-[0_0_20px_rgba(225,29,46,0.6)] animate-in zoom-in-50 duration-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        )}
      </div>

      {/* Content Area */}
      <CardHeader className="relative z-10 pt-8 px-8">
        <CardTitle className="font-headline text-3xl font-black italic text-white group-hover:text-primary transition-colors uppercase tracking-tighter leading-[1.1]">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 px-8 pb-8">
        <p className="text-muted-foreground text-sm leading-relaxed font-medium">
          {description}
        </p>
      </CardContent>

      {/* Footer Area with Red High-Performance Button */}
      <CardFooter className="relative z-10 p-8 pt-0 mt-auto">
        <Button 
          variant={isCompleted ? "secondary" : "default"} 
          className={cn(
            "w-full h-14 rounded-2xl font-headline uppercase font-black italic tracking-wider transition-all duration-500 text-lg",
            !isCompleted 
              ? "bg-primary hover:bg-primary/90 text-white shadow-[0_8px_20px_rgba(225,29,46,0.3)] hover:shadow-[0_12px_25px_rgba(225,29,46,0.5)] hover:translate-y-[-2px]" 
              : "bg-white/5 border border-white/10 text-muted-foreground opacity-70"
          )}
          onClick={onComplete}
          disabled={isCompleted}
        >
          {isCompleted ? "Protocolo Concluído" : (
            <span className="flex items-center gap-2">
              Iniciar Treino <ChevronRight className="w-5 h-5" />
            </span>
          )}
        </Button>
      </CardFooter>
      
      {/* Subtle Glow Effect on Hover */}
      <div className="absolute -bottom-1 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-700 shadow-[0_0_15px_rgba(225,29,46,1)]" />
    </Card>
  );
}
