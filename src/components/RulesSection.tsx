/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Shield, BookOpen, Clock, Users, ArrowUpRight, HelpCircle } from 'lucide-react';

export default function RulesSection() {
  const [activeTab, setActiveTab] = useState<'geral' | 'ritmo' | 'desempate'>('geral');

  return (
    <div id="regulamento-secao" className="bg-indigo-900/15 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Navigation Sidebar */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => setActiveTab('geral')}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-xs uppercase tracking-wider font-black transition cursor-pointer ${
              activeTab === 'geral'
                ? 'bg-emerald-400 text-indigo-950 shadow-lg shadow-emerald-400/20'
                : 'text-slate-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/50 border border-white/5'
            }`}
          >
            <BookOpen className="w-4.5 h-4.5" />
            Regras Gerais
          </button>
          <button
            onClick={() => setActiveTab('ritmo')}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-xs uppercase tracking-wider font-black transition cursor-pointer ${
              activeTab === 'ritmo'
                ? 'bg-emerald-400 text-indigo-950 shadow-lg shadow-emerald-400/20'
                : 'text-slate-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/50 border border-white/5'
            }`}
          >
            <Clock className="w-4.5 h-4.5" />
            Tempo de Jogo
          </button>
          <button
            onClick={() => setActiveTab('desempate')}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-xs uppercase tracking-wider font-black transition cursor-pointer ${
              activeTab === 'desempate'
                ? 'bg-emerald-400 text-indigo-950 shadow-lg shadow-emerald-400/20'
                : 'text-slate-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/50 border border-white/5'
            }`}
          >
            <Shield className="w-4.5 h-4.5" />
            Desempates
          </button>
        </div>

        {/* Content Panel */}
        <div className="md:col-span-2 bg-[#0c0d21] rounded-2xl p-6 border border-white/10 min-h-[250px] flex flex-col justify-between">
          <div>
            {activeTab === 'geral' && (
              <div className="space-y-4">
                <h4 className="text-sm font-display font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-emerald-400 rounded-full" />
                  Regulamento Geral (FIDE / CBX)
                </h4>
                <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  <p>
                    • <strong>Sistema de Jogo:</strong> O torneio será disputado sobre o <strong>Sistema Suíço em 6 Rodadas</strong> computadas por emparceiramento de software homologado.
                  </p>
                  <p>
                    • <strong>Tabuleiro & Peças:</strong> Toda infraestrutura de jogo (mesas de torneio, feltros, tabuleiros, peças profissionais e relógios digitais homologados FIDE) é fornecida pela equipe organizadora. O jogador não precisa trazer material.
                  </p>
                  <p>
                    • <strong>Conduta dos Atletas:</strong> Não é permitido portar celulares ou smartwatches ligados em mãos na área de competição. As condutas antiéticas serão reguladas pelas leis vigentes da FIDE em seu livro absoluto de regras.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'ritmo' && (
              <div className="space-y-4">
                <h4 className="text-sm font-display font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-emerald-400 rounded-full" />
                  Tempo de Reflexão e Relógio Digital
                </h4>
                <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  <p>
                    • <strong>Cadência Rápida Oficial:</strong> Cada partida é disputada no ritmo rápido internacional com controle eletrônico: 
                    <strong className="text-amber-400 block mt-1 text-base font-black uppercase">15 Minutos iniciais + 5 Segundos de Incremento</strong> 
                    por lance dado para cada um dos enxadristas.
                  </p>
                  <p>
                    • <strong>W.O. Tolerância:</strong> O tempo limite para tolerância de ausência na mesa de torneio após anunciado o início oficial da rodada pela arbitragem de tabuleiro será de <strong>15 minutos</strong>.
                  </p>
                  <p>
                    • <strong>Acionamento do Relógio:</strong> O uso do relógio digital profissional deve ser acionado estritamente com a mesma mão que o competidor utilizou para manipular e movimentar sua peça no tabuleiro.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'desempate' && (
              <div className="space-y-4">
                <h4 className="text-sm font-display font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-emerald-400 rounded-full" />
                  Critérios Técnicos de Desempate
                </h4>
                <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  <p>
                    Para definição oficial dos vencedores e classificação de premiações em caso de empate de pontuação de matches (pontos absolutos), serão adotados na sequência os seguintes critérios de desempate gerados pelo emparceiramento:
                  </p>
                  <ul className="list-disc leading-loose pl-5 space-y-1 font-medium">
                    <li>Confronto Direto (Resultado individual do confronto).</li>
                    <li>Buchholz Corrigido (Corte do pior resultado dos oponentes).</li>
                    <li>Buchholz Totais (Soma absoluta dos pontos dos adversários).</li>
                    <li>Sonneborn-Berger (Soma dos enquadramentos).</li>
                    <li>Maior número de vitórias com as peças pretas.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/5 text-[11px] text-slate-400 flex items-center gap-1.5 leading-relaxed font-medium">
            <span className="text-amber-400">★</span> Dúvidas complexas podem ser sanadas diretamente com a mesa de arbitragem liderada por Árbitros filiados à Federação Paulista de Xadrez (FPX) no dia oficial.
          </div>

        </div>
      </div>
    </div>
  );
}
