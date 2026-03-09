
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
    name: 'Plano Semanal de Treinos', 
    description: 'Modelos prontos com aquecimento, parte técnica e jogo final (Quadra e Areia).',
    imageId: 'module-implementation',
    icon: <Activity className="w-5 h-5" />,
    videoUrl: 'https://drive.google.com/file/d/1wW4LOK8_BtyhDsQchRHojtVjy9jbWfYI/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1wW4LOK8_BtyhDsQchRHojtVjy9jbWfYI',
    content: 'Organize sua semana com eficiência. Este módulo oferece cronogramas completos que equilibram carga física, técnica individual e tática coletiva.',
    chapters: [
      { id: 'intro-plano', title: 'Introdução' },
      { id: 'quadra-sem1', title: 'Quadra - Semana 1' },
      { id: 'quadra-sem2', title: 'Quadra - Semana 2' },
      { id: 'quadra-sem3', title: 'Quadra - Semana 3' },
      { id: 'quadra-sem4', title: 'Quadra - Semana 4' },
      { id: 'quadra-sem5', title: 'Quadra - Semana 5' },
      { id: 'areia-sem1', title: 'Areia - Semana 1' },
      { id: 'areia-sem2', title: 'Areia - Semana 2' },
      { id: 'areia-sem3', title: 'Areia - Semana 3' },
      { id: 'areia-sem4', title: 'Areia - Semana 4' },
      { id: 'areia-sem5', title: 'Areia - Semana 5' },
    ],
    testimonials: [
      { id: 'p1', user: 'Eduardo Lima', role: 'Técnico de Vôlei', content: 'Esse plano semanal ajudou muito a organizar meus treinos. Agora já sei exatamente o que aplicar em cada dia.', rating: 5, date: 'Há 2 dias' },
      { id: 'p2', user: 'Tatiane Ribeiro', role: 'Atleta Elite', content: 'Gostei porque já vem com aquecimento, parte técnica e jogo final. Facilita muito na hora de planejar.', rating: 5, date: 'Há 4 dias' },
      { id: 'p3', user: 'Ricardo Fernandes', role: 'Coordenador Esportivo', content: 'Uso toda semana para montar os treinos. Economiza bastante tempo.', rating: 5, date: 'Há 1 semana' }
    ]
  },
  { 
    id: 'test', 
    name: 'Guia de Correções Rápidas', 
    description: 'Erros comuns e como corrigi-los imediatamente sem perder o ritmo do treino.',
    imageId: 'module-tests',
    icon: <Flame className="w-5 h-5" />,
    videoUrl: 'https://drive.google.com/file/d/1iCbvtHOKt_iXOnHbl-Uyvw69g8A1wxfj/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1iCbvtHOKt_iXOnHbl-Uyvw69g8A1wxfj',
    content: 'O olho clínico do técnico é seu maior trunfo. Aprenda a ler os defeitos biomecânicos mais frequentes e aplique correções imediatas.',
    chapters: [
      { id: 'intro-correcoes', title: 'Introdução' },
      { id: 'corr-passe', title: 'Correções no Passe/Recepção' },
      { id: 'corr-levant', title: 'Correções no Levantamento' },
      { id: 'corr-ataque', title: 'Correções no Ataque' },
      { id: 'corr-saque', title: 'Correções no Saque' },
      { id: 'corr-bloq', title: 'Correções no Bloqueio' },
      { id: 'corr-defesa', title: 'Correções na Defesa' },
    ],
    testimonials: [
      { id: 'c1', user: 'Felipe Andrade', role: 'Atleta Pro', content: 'Bem útil no treino. Quando vejo um erro, já olho o guia e consigo corrigir na hora.', rating: 5, date: 'Há 1 dia' },
      { id: 'c2', user: 'Carla Batista', role: 'Técnica de Base', content: 'Gostei porque as correções são diretas e fáceis de explicar para os atletas.', rating: 5, date: 'Há 3 dias' },
      { id: 'c3', user: 'Rodrigo Nunes', role: 'Preparador Físico', content: 'Ajuda muito durante o treino. Dá para ajustar os erros sem parar toda a atividade.', rating: 5, date: 'Há 5 dias' }
    ]
  },
  { 
    id: 'scale', 
    name: 'Combinações Estratégicas', 
    description: 'Sequências prontas para treinos de 60 e 90 minutos com máxima eficiência.',
    imageId: 'module-scale',
    icon: <Trophy className="w-5 h-5" />,
    videoUrl: 'https://drive.google.com/file/d/17T3EK1D1N_Vb9NRy6mnf_yi7o_La6LRz/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=17T3EK1D1N_Vb9NRy6mnf_yi7o_La6LRz',
    content: 'Maximize cada segundo em quadra. Conheça as combinações de exercícios que geram a maior transferência para situações reais de jogo.',
    chapters: [
      { id: 'intro-estrategia', title: 'Introdução' },
      { id: 'seq-60min', title: 'SEQUÊNCIAS DE 60 MINUTOS' },
      { id: 'seq-90min', title: 'SEQUÊNCIAS DE 90 MINUTOS' },
    ],
    testimonials: [
      { id: 'e1', user: 'Gustavo Teixeira', role: 'Técnico de Vôlei', content: 'As sequências prontas ajudam muito quando preciso montar treino rápido.', rating: 5, date: 'Há 2 dias' },
      { id: 'e2', user: 'Aline Martins', role: 'Atleta Pro', content: 'Gostei das combinações de 60 e 90 minutos. Dá para organizar o treino inteiro.', rating: 5, date: 'Há 4 dias' },
      { id: 'e3', user: 'Paulo Henrique Duarte', role: 'Coordenador Técnico', content: 'Bem prático. Só seguir a sequência e o treino flui muito melhor.', rating: 5, date: 'Há 1 semana' }
    ]
  }
];
