import React, { useEffect } from 'react';
import { UfvLookupSimulator } from './components/UfvLookupSimulator';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  useEffect(() => {
    document.title = 'Consulta de Strings - Matriz UFV';
  }, []);

  return (
    <ErrorBoundary fallbackTitle="Erro ao carregar a aplicação">
      <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          <ErrorBoundary fallbackTitle="Erro no Simulador de Consulta">
            <UfvLookupSimulator />
          </ErrorBoundary>
        </main>
      </div>
    </ErrorBoundary>
  );
}
