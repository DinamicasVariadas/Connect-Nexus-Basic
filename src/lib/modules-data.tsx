
import { Zap, Waves, Activity, Flame, Trophy } from 'lucide-react';
import React from 'react';

export interface Chapter {
  id: string;
  title: string;
}

export interface Testimonial {
  id: string;
  user: string;
  role: string;
  content: string;
  rating: number;
  date: string;
}

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  imageId: string;
  icon: React.ReactNode;
  content: string;
  chapters: Chapter[];
  videoUrl?: string;
  downloadUrl?: string;
  testimonials?: Testimonial[];
}

export const MODULES: ModuleData[] = [
  { 
    id: 'intro', 
    name: '+70 Dinâmicas de Vôlei', 
    description: 'O guia definitivo com mais de 70 dinâmicas práticas para transformar seus treinos e elevar o desempenho da sua equipe.',
    imageId: 'module-intro',
    icon: <Zap className="w-5 h-5" />,
    videoUrl: 'https://drive.google.com/file/d/1E99ThbMHgrS0g7okaOMdTE7lLP6nGdid/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1E99ThbMHgrS0g7okaOMdTE7lLP6nGdid',
    content: 'Neste módulo, você aprenderá as fundamentações táticas e dinâmicas de grupo que compõem o arsenal de um técnico de elite. Focaremos em exercícios de aquecimento técnico, transição rápida e sistemas defensivos complexos.',
    chapters: [
      { id: 'introducao', title: 'Introdução' },
      { id: 'aquecimento', title: 'Dinâmicas de Aquecimento' },
      { id: 'saque', title: 'Dinâmicas de Saque' },
      { id: 'passe', title: 'Dinâmicas de Recepção/Passe' },
      { id: 'levantamento', title: 'Dinâmicas de Levantamento' },
      { id: 'ataque', title: 'Dinâmicas de Ataque' },
      { id: 'bloqueio', title: 'Dinâmicas de Bloqueio' },
      { id: 'defesa', title: 'Dinâmicas de Defesa' },
    ],
    testimonials: [
      { id: '1', user: 'Marcos Silva', role: 'Atleta Pro', content: 'Material muito bom. Já usei algumas dinâmicas no treino e funcionaram bem.', rating: 5, date: 'Há 1 dia' },
      { id: '2', user: 'Juliana Ferreira', role: 'Coordenadora Técnica', content: 'Gostei bastante. As dinâmicas deixam o treino mais dinâmico.', rating: 5, date: 'Há 3 dias' },
      { id: '3', user: 'Lucas Martins', role: 'Técnico de Vôlei', content: 'Simples e direto. Fácil de aplicar na quadra.', rating: 5, date: 'Há 5 dias' }
    ]
  },
  { 
    id: 'strat', 
    name: '40 Dinâmicas de vôlei de areia', 
    description: 'Domine as areias com 40 dinâmicas exclusivas focadas em técnica, condicionamento e estratégia para o vôlei de praia profissional.',
    imageId: 'module-strategies',
    icon: <Waves className="w-5 h-5" />,
    videoUrl: 'https://drive.google.com/file/d/1NpoKTnCdGXp_5hwlSLvJRC7Fryvr9Bit/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1NpoKTnCdGXp_5hwlSLvJRC7Fryvr9Bit',
    content: 'O vôlei de praia exige uma biomecânica específica. Aqui exploramos as 40 variações de ataque e defesa exclusivas para duplas na areia.',
    chapters: [
      { id: 'introducao-areia', title: 'Introdução' },
      { id: 'aquecimento-areia', title: 'Dinâmicas de Aquecimento' },
      { id: 'passe-areia', title: 'Dinâmicas de Recepção/Passe' },
      { id: 'levantamento-areia', title: 'Dinâmicas de Levantamento' },
      { id: 'ataque-areia', title: 'Dinâmicas de Ataque' },
      { id: 'defesa-areia', title: 'Dinâmicas de Defesa' },
      { id: 'situacao-jogo-areia', title: 'Dinâmicas de Situação de Jogo' },
    ],
    testimonials: [
      { id: 'v1', user: 'Carlos Mendes', role: 'Atleta de Areia', content: 'Material muito bom. Já apliquei algumas dinâmicas no treino de vôlei de areia e funcionaram bem.', rating: 5, date: 'Há 2 dias' },
      { id: 'v2', user: 'Patrícia Alves', role: 'Coordenadora de Praia', content: 'Gostei bastante. As atividades são simples e fáceis de aplicar na areia.', rating: 5, date: 'Há 4 dias' },
      { id: 'v3', user: 'Diego Santos', role: 'Técnico de Duplas', content: 'Bem prático. Abro antes do treino e já tenho dinâmica pronta.', rating: 5, date: 'Há 1 semana' }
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
      { id: 'biomecanica-saque', title: 'Biomecânica do Saque Viagem' },
      { id: 'explosao-ataque', title: 'Treino de Explosão e Salto' },
      { id: 'precisao-manchete', title: 'Precisão de Impacto na Manchete' },
      { id: 'controle-bola', title: 'Controle de Bola em Alta Velocidade' },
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
      { id: 'coleta-dados', title: 'Coleta de Dados e Scout' },
      { id: 'interpretacao-scout', title: 'Como Interpretar o Scout de Jogo' },
      { id: 'ajuste-tatico-dados', title: 'Ajuste Tático Baseado em Números' },
      { id: 'video-analise', title: 'Análise de Vídeo e Performance' },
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
      { id: 'mindset-elite', title: 'Mindset de Atleta de Elite' },
      { id: 'resiliencia-em-jogo', title: 'Gestão de Crise e Resiliência' },
      { id: 'lideranca-capitao', title: 'Liderança e Gestão de Equipe' },
      { id: 'preparacao-pos-jogo', title: 'Preparação Invisível e Recuperação' },
    ]
  }
];
