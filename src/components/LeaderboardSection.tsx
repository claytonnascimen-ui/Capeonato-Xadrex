/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Filter, Trophy, Award, TrendingUp, RefreshCw } from 'lucide-react';
import { Participant } from '../types';

interface LeaderboardSectionProps {
  participants: Participant[];
}

export default function LeaderboardSection({ participants }: LeaderboardSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('todos');

  // Preset seed players representing active registrants to make the tournament look exciting!
  const presetCompetitors: Participant[] = [
    {
      id: 'TATU-215501',
      name: 'FM Enzo Ribeiro',
      email: 'enzo.ribeiro@fide.com',
      phone: '(11) 98765-1234',
      category: 'Absolute',
      fideId: '2105432',
      rating: 2240,
      badgeEarned: true,
      registrationDate: '15/05/2026',
    },
    {
      id: 'TATU-423591',
      name: 'Beatriz Costa',
      email: 'beatriz.c@gmail.com',
      phone: '(11) 98123-5544',
      category: 'Feminino',
      fideId: '2154388',
      rating: 1980,
      badgeEarned: true,
      registrationDate: '18/05/2026',
    },
    {
      id: 'TATU-118490',
      name: 'Carlos Eduardo G. Silva',
      email: 'carlos.edu@outlook.com',
      phone: '(11) 97755-3311',
      category: 'Absolute',
      fideId: '2129033',
      rating: 1940,
      badgeEarned: false,
      registrationDate: '20/05/2026',
    },
    {
      id: 'TATU-849312',
      name: 'Dr. Francisco Silva (Ceará)',
      email: 'francisco.silva@uol.com',
      phone: '(11) 96122-8877',
      category: 'Sênior (60+)',
      fideId: '2101144',
      rating: 1820,
      badgeEarned: true,
      registrationDate: '22/05/2026',
    },
    {
      id: 'TATU-512039',
      name: 'Letícia Souza Lima',
      email: 'leticia.souza@fpx.com.br',
      phone: '(11) 91122-4433',
      category: 'Feminino',
      fideId: '2111843',
      rating: 1710,
      badgeEarned: false,
      registrationDate: '24/05/2026',
    },
    {
      id: 'TATU-902341',
      name: 'Thiago Mendes Neto',
      email: 'thiago.m@mendes.adv.br',
      phone: '(11) 99544-7788',
      category: 'Sub-18',
      fideId: '2159042',
      rating: 1680,
      badgeEarned: true,
      registrationDate: '25/05/2026',
    },
    {
      id: 'TATU-332156',
      name: 'Henrique J. Santos',
      email: 'henrique.santos@gmail.com',
      phone: '(11) 98855-3344',
      category: 'Sub-18',
      fideId: undefined,
      rating: 1510,
      badgeEarned: false,
      registrationDate: '26/05/2026',
    },
    {
      id: 'TATU-654921',
      name: 'Mariana Drummond',
      email: 'mariana.drummond@ig.com.br',
      phone: '(11) 99182-1133',
      category: 'Feminino',
      fideId: undefined,
      rating: undefined,
      badgeEarned: true,
      registrationDate: '28/05/2026',
    },
  ];

  // Combine both arrays (local storage registered players + preseeded ones)
  // Prevent duplicate IDs if any local players use same mocked IDs
  const combinedCompetitors = [...participants, ...presetCompetitors].filter(
    (item, index, self) => self.findIndex((p) => p.id === item.id) === index
  );

  // Sorting: Prioritize by Rating descending, then FIDE ID presence, then dynamic insertion order
  const sortedCompetitors = [...combinedCompetitors].sort((a, b) => {
    const ratingA = a.rating || 0;
    const ratingB = b.rating || 0;
    return ratingB - ratingA;
  });

  // Filter based on search term and selected category
  const filteredCompetitors = sortedCompetitors.filter((competitor) => {
    const matchesSearch = competitor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          competitor.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedFilter === 'todos') {
      return matchesSearch;
    }
    return matchesSearch && competitor.category === selectedFilter;
  });

  return (
    <div id="participantes-tab" className="bg-indigo-900/15 border border-white/10 rounded-2xl p-6 backdrop-blur-md space-y-6">
      
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar enxadrista por nome ou ID..."
            className="w-full bg-[#0c0d21] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none transition-all font-medium"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto justify-start md:justify-end py-1">
          <button
            onClick={() => setSelectedFilter('todos')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              selectedFilter === 'todos'
                ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                : 'bg-[#0c0d21] text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            Todos ({sortedCompetitors.length})
          </button>
          <button
            onClick={() => setSelectedFilter('Absolute')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              selectedFilter === 'Absolute'
                ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                : 'bg-[#0c0d21] text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            Absoluto
          </button>
          <button
            onClick={() => setSelectedFilter('Sub-18')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              selectedFilter === 'Sub-18'
                ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                : 'bg-[#0c0d21] text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            Sub-18
          </button>
          <button
            onClick={() => setSelectedFilter('Feminino')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              selectedFilter === 'Feminino'
                ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                : 'bg-[#0c0d21] text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            Feminino
          </button>
          <button
            onClick={() => setSelectedFilter('Sênior (60+)')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              selectedFilter === 'Sênior (60+)'
                ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                : 'bg-[#0c0d21] text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            Sênior (60+)
          </button>
        </div>
      </div>

      {/* Leaderboard Table Grid */}
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0c0d21]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-indigo-950/60 text-emerald-400 text-[10px] font-mono uppercase tracking-widest border-b border-white/10">
              <th className="py-4 px-4 text-center w-12 font-bold">Nº Seeding</th>
              <th className="py-4 px-4 font-bold">Nome Completo / Categoria</th>
              <th className="py-4 px-4 text-center font-bold">FIDE Rating</th>
              <th className="py-4 px-4 text-center font-bold">ID FIDE</th>
              <th className="py-4 px-4 text-center font-bold">Selo tático</th>
              <th className="py-4 px-4 text-right font-bold">Data Reg.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs font-medium">
            {filteredCompetitors.length > 0 ? (
              filteredCompetitors.map((competitor, idx) => {
                const globalIndex = sortedCompetitors.findIndex((c) => c.id === competitor.id) + 1;
                
                return (
                  <tr key={competitor.id} className="hover:bg-indigo-950/40 transition-colors">
                    {/* Seeding Rank Position */}
                    <td className="py-3.5 px-4 text-center font-mono font-semibold">
                      {globalIndex === 1 ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 bg-amber-400 text-slate-950 rounded-full font-black text-[10px] shadow-sm shadow-amber-500/20">
                          1
                        </span>
                      ) : globalIndex === 2 ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 bg-slate-200 text-slate-950 rounded-full font-black text-[10px]">
                          2
                        </span>
                      ) : globalIndex === 3 ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 bg-amber-700 text-slate-100 rounded-full font-bold text-[10px]">
                          3
                        </span>
                      ) : (
                        <span className="text-slate-500 font-mono text-center block">{globalIndex}</span>
                      )}
                    </td>

                    {/* Competitor Name and Category badge */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white flex items-center gap-1.5 text-sm">
                        {competitor.name}
                        {participants.some((p) => p.id === competitor.id) && (
                          <span className="text-[8px] bg-emerald-400/20 text-emerald-400 font-black px-2 py-0.5 rounded border border-emerald-400/30 uppercase tracking-widest">
                            Você
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 font-semibold flex items-center gap-2">
                        <span>Categoria:</span>
                        <span className="text-slate-300">
                          {competitor.category === 'Absolute' ? 'Absoluto' : competitor.category}
                        </span>
                      </div>
                    </td>

                    {/* FIDE Rating */}
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-amber-400">
                      {competitor.rating ? (
                        <div className="flex items-center justify-center gap-1 text-amber-400">
                          <TrendingUp className="w-3.5 h-3.5" />
                          {competitor.rating}
                        </div>
                      ) : (
                        <span className="text-slate-600 font-bold">-</span>
                      )}
                    </td>

                    {/* FIDE Register ID */}
                    <td className="py-3.5 px-4 text-center font-mono text-slate-400">
                      {competitor.fideId ? competitor.fideId : <span className="text-slate-700 font-semibold text-[10px]">Não Filiado</span>}
                    </td>

                    {/* Grandmaster Badge indicator */}
                    <td className="py-3.5 px-4 text-center">
                      {competitor.badgeEarned ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 text-[9px] font-black border border-emerald-400/30 font-mono uppercase tracking-wider">
                          <Award className="w-3 h-3 text-emerald-400" />
                          Grão-Mestre
                        </span>
                      ) : (
                        <span className="text-slate-600 font-mono text-[10px]">-</span>
                      )}
                    </td>

                    {/* Registrated Date */}
                    <td className="py-3.5 px-4 text-right font-mono text-slate-500">
                      {competitor.registrationDate}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500 font-semibold">
                  Nenhum enxadrista encontrado com este filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-[11px] text-slate-400 flex justify-between items-center px-1 font-semibold uppercase tracking-wider">
        <span>Mostrando {filteredCompetitors.length} de {combinedCompetitors.length} inscritos preliminares.</span>
        <span>⚡ Atualizado automaticamente via localStorage</span>
      </div>

    </div>
  );
}
