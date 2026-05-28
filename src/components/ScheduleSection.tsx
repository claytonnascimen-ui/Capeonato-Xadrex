/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Award, User, Target } from 'lucide-react';

export default function ScheduleSection() {
  const [activeTab, setActiveTab] = useState<'sabado' | 'domingo'>('sabado');

  const scheduleSabado = [
    {
      time: '09h00 - 09h45',
      title: 'Credenciamento e Presença',
      desc: 'Confirmação presencial obrigatória de todos os atletas pré-inscritos na Praça de Eventos para confecção e emparceiramento da primeira rodada.',
      type: 'agenda',
    },
    {
      time: '09h45 - 10h00',
      title: 'Abertura Oficial e Congresso Técnico',
      desc: 'Abertura solene com presença da diretoria do Shopping Tatuapé e Arbitragem Oficial explicativa das regras locais e condutas éticas.',
      type: 'special',
    },
    {
      time: '10h00 - 11h30',
      title: '1ª Rodada (Sistema Suíço)',
      desc: 'Início oficial dos confrontos no tabuleiro. Ritmo de jogo de 15 minutos + 5 segundos de incremento por lance (ou 20 minutos ko).',
      type: 'round',
    },
    {
      time: '11h45 - 13h15',
      title: '2ª Rodada',
      desc: 'Segunda rodada com novos emparceiramentos definidos eletronicamente de acordo com os resultados da rodada inicial.',
      type: 'round',
    },
    {
      time: '13h15 - 14h30',
      title: 'Intervalo para Almoço',
      desc: 'Tempo livre para alimentação. Recomendamos a variada praça de alimentação do Shopping Metrô Tatuapé no mesmo piso.',
      type: 'break',
    },
    {
      time: '14h35 - 15h15',
      title: 'Palestra Magnífica: Preparação e Táticas de Alta Performance',
      desc: 'Palestra gratuita na praça de eventos ministrada por um Grande Mestre (GM) convidado aberto ao público geral do shopping.',
      type: 'special',
    },
    {
      time: '15h30 - 17h00',
      title: '3ª Rodada',
      desc: 'Retomada dos tabuleiros competitivos. Rodada crucial definindo os líderes do primeiro dia de campeonato.',
      type: 'round',
    },
    {
      time: '17h15 - 18h45',
      title: '4ª Rodada',
      desc: 'Última rodada do sábado. Tensão acumulada e definição das posições preliminares para os embates decisivos do domingo.',
      type: 'round',
    },
  ];

  const scheduleDomingo = [
    {
      time: '10h00 - 10h15',
      title: 'Boas-vindas e Chamada dos Líderes',
      desc: 'Recepção dos competidores e anúncios rápidos da organização oficial.',
      type: 'agenda',
    },
    {
      time: '10h30 - 12h00',
      title: '5ª Rodada (Penúltima)',
      desc: 'Penúltima rodada. Cada ponto passa a valer o título da categoria. Enfrentamentos no topo e foco absoluto.',
      type: 'round',
    },
    {
      time: '12h15 - 13h45',
      title: '6ª Rodada (Grande Decisão)',
      desc: 'Rodada final do campeonato! Os tabuleiros mais altos disputam as primeiras colocações sob os olhos da plateia.',
      type: 'round',
    },
    {
      time: '13h45 - 14h45',
      title: 'Intervalo de Alimentação',
      desc: 'Intervalo técnico para arbitragem homologar as planilhas, somar critérios de desempate e preparar a premiação.',
      type: 'break',
    },
    {
      time: '14h50 - 15h30',
      title: 'Simultânea Gigante com o Mestre',
      desc: 'Apresentação especial onde o Grande Mestre joga contra 20 competidores locais em simultâneo. Imperdível para visitantes!',
      type: 'special',
    },
    {
      time: '15h45 - 16h45',
      title: 'Cerimônia de Premiação e Encerramento',
      desc: 'Entrega oficial de medalhas para as categorias Sub-18, Feminino, Sênior e entrega de troféus e prêmios em dinheiro ao Campeão Absoluto.',
      type: 'special',
    },
  ];

  const activeSchedule = activeTab === 'sabado' ? scheduleSabado : scheduleDomingo;

  return (
    <div id="cronograma" className="space-y-8">
      {/* Tab Selectors */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setActiveTab('sabado')}
          className={`relative px-6 py-3.5 rounded-xl font-display font-black text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${
            activeTab === 'sabado'
              ? 'bg-emerald-400 text-indigo-950 shadow-lg shadow-emerald-400/20'
              : 'bg-indigo-950 border border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          Dia 1: Sábado (13/06)
        </button>
        <button
          onClick={() => setActiveTab('domingo')}
          className={`relative px-6 py-3.5 rounded-xl font-display font-black text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${
            activeTab === 'domingo'
              ? 'bg-emerald-400 text-indigo-950 shadow-lg shadow-emerald-400/20'
              : 'bg-indigo-950 border border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          Dia 2: Domingo (14/06)
        </button>
      </div>

      {/* Timeline visual content */}
      <div className="max-w-3xl mx-auto relative border-l-2 border-white/10 pl-6 sm:pl-8 space-y-6">
        {activeSchedule.map((item, index) => {
          // Choose marker icon based on type
          let markerElement = (
            <div className="absolute -left-[35px] top-1.5 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-900 transition-colors" />
          );
          
          if (item.type === 'round') {
            markerElement = (
              <div className="absolute -left-[41px] top-1.5 w-7 h-7 rounded-full bg-amber-400 text-[#0c0d21] border-2 border-amber-400 flex items-center justify-center text-xs font-black shadow-lg shadow-amber-400/10">
                ♔
              </div>
            );
          } else if (item.type === 'special') {
            markerElement = (
              <div className="absolute -left-[41px] top-1.5 w-7 h-7 rounded-full bg-indigo-950 border-2 border-indigo-400 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/10">
                <Award className="w-3.5 h-3.5" />
              </div>
            );
          } else if (item.type === 'agenda') {
            markerElement = (
              <div className="absolute -left-[41px] top-1.5 w-7 h-7 rounded-full bg-emerald-400 text-[#0c0d21] border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-400/10">
                <Clock className="w-3.5 h-3.5" />
              </div>
            );
          } else if (item.type === 'break') {
            markerElement = (
              <div className="absolute -left-[41px] top-1.5 w-7 h-7 rounded-full bg-indigo-950 border border-white/10 flex items-center justify-center text-slate-400 text-xs font-bold">
                ☕
              </div>
            );
          }

          return (
            <motion.div
              layoutId={`schedule-${activeTab}-${index}`}
              key={index}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative bg-indigo-900/10 border border-white/10 p-5 rounded-2xl hover:bg-indigo-900/20 transition-all duration-300 group"
            >
              {markerElement}
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-indigo-950 px-2.5 py-1 rounded-lg border border-white/10 font-bold">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    {item.time}
                  </span>
                  
                  {item.type === 'round' && (
                    <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 bg-amber-400/10 text-amber-400 rounded-md font-bold border border-amber-400/20">
                      Pontuável
                    </span>
                  )}
                  {item.type === 'special' && (
                    <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 bg-indigo-400/10 text-indigo-400 rounded-md font-bold border border-indigo-400/20">
                      Especial
                    </span>
                  )}
                </div>
              </div>

              <h4 className="text-lg font-display font-black text-white uppercase group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h4>
              <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
