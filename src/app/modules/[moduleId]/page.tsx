
import { MODULES } from '@/lib/modules-data';
import { ModuleDetailContent } from '@/components/modules/ModuleDetailContent';

/**
 * Esta função é necessária para o output: 'export' do Next.js
 * Ela define quais caminhos devem ser gerados estaticamente durante o build.
 * Como este é um Server Component (sem 'use client'), o Next.js permite o uso desta função.
 */
export async function generateStaticParams() {
  return MODULES.map((module) => ({
    moduleId: module.id,
  }));
}

export default function ModuleDetailPage() {
  // Renderiza o conteúdo do cliente que contém toda a lógica interativa e de autenticação.
  return <ModuleDetailContent />;
}
