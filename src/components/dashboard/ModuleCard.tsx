
"use client";

import Image from 'next/image';
import { CheckCircle2, Circle } from 'lucide-react';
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
      "overflow-hidden transition-all duration-300 hover:scale-[1.02] glass-morphism",
      isCompleted ? "border-primary/50" : "border-border"
    )}>
      <div className="relative h-48 w-full group">
        <Image 
          src={imageUrl} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
          data-ai-hint="technology learning"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        {isCompleted && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground p-1 rounded-full shadow-lg animate-in zoom-in-0 duration-300">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        )}
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <Button 
          variant={isCompleted ? "secondary" : "default"} 
          className={cn("w-full transition-all", !isCompleted && "bg-primary hover:bg-primary/90")}
          onClick={onComplete}
          disabled={isCompleted}
        >
          {isCompleted ? "Concluído" : "Marcar como Concluído"}
        </Button>
      </CardFooter>
    </Card>
  );
}
