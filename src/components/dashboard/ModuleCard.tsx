
"use client";

import Image from 'next/image';
import { Check, ChevronRight, Activity, Lock } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import React from 'react';

interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  isCompleted: boolean;
  priority?: boolean;
  isLocked?: boolean;
  onLockedClick?: () => void;
}

// React.memo to prevent unnecessary re-renders of cards in the list
export const ModuleCard = React.memo(({ id, title, description, imageUrl, isCompleted, priority = false, isLocked = false, onLockedClick }: ModuleCardProps) => {
  const router = useRouter();

  const handleAction = () => {
    if (isLocked && onLockedClick) {
      onLockedClick();
    } else {
      router.push(`/modules/${id}`);
    }
  };

  return (
    <Card className={cn(
      "group relative flex flex-col h-full overflow-hidden transition-all duration-300 hover:scale-[1.01] glass-morphism border-white/10 hover:border-primary/50 shadow-2xl rounded-3xl",
      isCompleted && "border-primary/40 bg-primary/5",
      isLocked && "grayscale-[0.5] opacity-90"
    )}>
      <div className="relative h-60 w-full overflow-hidden shrink-0">
        <Image 
          src={imageUrl} 
          alt={title} 
          fill 
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-700",
            !isLocked && "group-hover:scale-105"
          )} 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        
        <div className="absolute top-4 left-4">
           <div className="px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
              <Activity className="w-3 h-3 text-primary" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white">Treino</span>
           </div>
        </div>

        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
             <div className="w-16 h-16 rounded-3xl bg-black/80 border border-white/10 flex items-center justify-center shadow-2xl">
                <Lock className="w-8 h-8 text-primary animate-pulse" />
             </div>
          </div>
        )}

        {isCompleted && !isLocked && (
          <div className="absolute top-4 right-4 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center bg-black/60 backdrop-blur-sm shadow-[0_0_15px_rgba(225,29,46,0.4)]">
              <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_10px_rgba(34,197,94,0.6)] animate-in zoom-in duration-300">
                <Check className="w-4 h-4 text-white stroke-[3px]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <CardHeader className="relative z-10 pt-6 px-6">
        <CardTitle className={cn(
          "font-headline text-xl font-black italic text-white transition-colors uppercase tracking-tighter leading-tight",
          !isLocked && "group-hover:text-primary"
        )}>
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 px-6 pb-6 flex-grow">
        <p className="text-muted-foreground text-xs leading-relaxed font-medium line-clamp-2">
          {description}
        </p>
      </CardContent>

      <CardFooter className="relative z-10 p-6 pt-0 mt-auto">
        <Button 
          variant="default" 
          className={cn(
            "w-full h-12 rounded-xl font-headline uppercase font-black italic tracking-wider transition-all text-base",
            isLocked ? "bg-white/5 hover:bg-white/10 text-white/40 border border-white/5" : "bg-primary hover:bg-primary/90 text-white shadow-lg"
          )}
          onClick={handleAction}
        >
          <span className="flex items-center gap-2">
            {isLocked ? "Premium" : (isCompleted ? "Rever" : "Iniciar")} 
            {isLocked ? <Lock className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </span>
        </Button>
      </CardFooter>
      
      {!isLocked && (
        <div className="absolute bottom-0 left-0 h-0.5 bg-primary w-0 group-hover:w-full transition-all duration-500 shadow-[0_0_10px_rgba(225,29,46,1)]" />
      )}
    </Card>
  );
});

ModuleCard.displayName = "ModuleCard";
