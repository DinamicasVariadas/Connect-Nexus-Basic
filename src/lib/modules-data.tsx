
import { Zap, Waves, Activity, Flame, Trophy } from 'lucide-react';
import React from 'react';

export interface Chapter {
  id: string;
  title: string;
}

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  imageId: string;
  icon: React.ReactNode;
  content: string;
  chapters: Chapter[];
}

export const MODULES: ModuleData[] = [
  { 
    id: 'intro', 
    name: '+70 Dinâmicas de Vôlei', 
    description: 'O guia definitivo com mais de 70 dinâmicas práticas para transformar seus treinos e elevar o desempenho da sua equipe.',
    imageId: 'module-intro',
    icon: <Zap className="w-5 h-5" />,
    content: 'Neste módulo, você aprenderá as fundamentações táticas e dinâmicas de grupo que compõem o arsenal de um técnico de elite. Focaremos em exercícios de aquecimento técnico, transição rápida e sistemas defensivos complexos.',
    chapters: [
      { id: 'introducao', title: 'Capítulo 1: Introdução' },
      { id: 'passe', title: 'Capítulo 2: Passe' },
      { id: 'ataque', title: 'Capítulo 3: Ataque' },
      { id: 'defesa', title: 'Capítulo 4: Defesa' },
      { id: 'bloqueio', title: 'Capítulo 5: Bloqueio' },
    ]
  },
  { 
    id: 'strat', 
    name: '40 Dinâmicas de vôlei de areia', 
    description: 'Domine as areias com 40 dinâmicas exclusivas focadas em técnica, condicionamento e estratégia para o vôlei de praia profissional.',
    imageId: 'module-strategies',
    icon: <Waves className="w-5 h-5" />,
    content: 'O vôlei de praia exige uma biomecânica específica. Aqui exploramos o controle de vento, a leitura de areia profunda e as 40 variações de ataque e defesa exclusivas para duplas.',
    chapters: [
      { id: 'fundamentos-areia', title: 'Capítulo 1: Fundamentos na Areia' },
      { id: 'movimentacao', title: 'Capítulo 2: Movimentação em Duplas' },
      { id: 'estrategia-vento', title: 'Capítulo 3: Estratégias de Vento' },
      { id: 'finalizacao', title: 'Capítulo 4: Finalização Pro' },
    ]
  },
  { 
    id: 'impl', 
    name: 'Execução Técnica Elite', 
    description: 'Treinamento prático focado na precisão biomecânica do saque, manchete e ataque profissional.',
    imageId: 'module-implementation',
    icon: <Activity className="w-5 h-5" />,
    content: 'A perfeição está nos detalhes. Analisaremos frame a frame a biomecânica do saque viagem e a angulação ideal da manchete para recepções de alta velocidade.',
    chapters: [
      { id: 'biomecanica', title: 'Capítulo 1: Análise Biomecânica' },
      { id: 'explosao', title: 'Capítulo 2: Treino de Explosão' },
      { id: 'precisao', title: 'Capítulo 3: Precisão de Impacto' },
    ]
  },
  { 
    id: 'test', 
    name: 'Análise de Performance', 
    description: 'Monitore o progresso técnico com métricas reais de desempenho e análise de scout profissional.',
    imageId: 'module-tests',
    icon: <Flame className="w-5 h-5" />,
    content: 'Aprenda a ler as estatísticas de scout como um profissional. Identifique padrões de jogo adversários e otimize a distribuição de levantamento da sua equipe.',
    chapters: [
      { id: 'coleta-dados', title: 'Capítulo 1: Coleta de Dados' },
      { id: 'leitura-scout', title: 'Capítulo 2: Leitura de Scout' },
      { id: 'ajuste-tatico', title: 'Capítulo 3: Ajuste Tático' },
    ]
  },
  { 
    id: 'scale', 
    name: 'Vôlei Pro Experience', 
    description: 'Como elevar sua mentalidade para o profissionalismo e manter a constância em alto nível.',
    imageId: 'module-scale',
    icon: <Trophy className="w-5 h-5" />,
    content: 'O jogo mental é 90% do sucesso no alto rendimento. Desenvolva resiliência sob pressão e estratégias de recuperação psicológica entre sets.',
    chapters: [
      { id: 'mindset', title: 'Capítulo 1: Mindset de Elite' },
      { id: 'resiliencia', title: 'Capítulo 2: Resiliência em Jogo' },
      { id: 'lideranca', title: 'Capítulo 3: Liderança e Equipe' },
    ]
  }
];
