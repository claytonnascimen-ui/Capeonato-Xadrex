/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Train, Car, Navigation, ChevronRight, Compass } from 'lucide-react';

export default function LocationSection() {
  return (
    <div id="localizacao" className="bg-indigo-900/15 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left column: Text details */}
        <div className="p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 uppercase tracking-widest">
              <MapPin className="w-3.5 h-3.5" />
              Localização Privilegiada
            </span>
            <h3 className="text-2xl font-display font-black text-white leading-tight uppercase tracking-tight">
              Shopping Metrô Tatuapé
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Disparado um dos eixos mais movimentados e acessíveis da Zona Leste de São Paulo, o complexo do Shopping Tatuapé sedia o nosso campeonato na sua imensa, iluminada e climatizada <strong className="text-amber-400 font-bold">Praça de Eventos Principal (Piso Tatuapé)</strong>.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-400/10 text-emerald-400 rounded-lg mt-0.5 border border-emerald-400/25">
                <Train className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white uppercase tracking-wider">Acesso Direto via Metrô e Trem</h5>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Conexão direta integrada pelos corredores subterrâneos com a <strong>Estação Tatuapé do Metrô (Linha 3-Vermelha)</strong> e trens da CPTM (Linhas 11-Coral e 12-Safira). Não pegue trânsito!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-400/10 text-amber-500 rounded-lg mt-0.5 border border-amber-400/20">
                <Car className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white uppercase tracking-wider">Carro & Estacionamento Coberto</h5>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Pistas amplas de acesso pelas importantes vias Radial Leste e Avenida Salim Farah Maluf, contando com estacionamento rotativo com segurança privada 24 horas no complexo.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-2.5">
            <a
              href="https://maps.google.com/?q=Shopping+Metro+Tatuape"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-950 hover:bg-slate-800 text-xs font-bold text-slate-200 uppercase tracking-widest rounded-lg border border-white/10 transition"
            >
              <Navigation className="w-3.5 h-3.5 text-amber-400" />
              Abrir no Google Maps
            </a>
            <div className="px-3.5 py-2.5 bg-[#0c0d21] text-[11px] text-slate-350 rounded-lg border border-white/5 flex items-center gap-1.5 font-medium">
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              Endereço: Av. Radial Leste, s/n - Tatuapé, São Paulo - SP
            </div>
          </div>
        </div>

        {/* Right column: Graphic Floor plan simulation & Metro Connection */}
        <div className="relative bg-[#0c0d21] p-6 sm:p-8 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 min-h-[300px]">
          {/* Aesthetic grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#34d399_1px,transparent_1px),linear-gradient(to_bottom,#34d399_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-5 pointer-events-none" />

          <div className="relative max-w-sm mx-auto w-full border border-white/10 rounded-xl p-5 bg-indigo-950/40 space-y-4 shadow-xl">
            <span className="block text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">
              Guia Rápido de Acesso do Complexo
            </span>
            
            <div className="space-y-3">
              <div className="p-3 bg-[#0c0d21] rounded-lg border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span className="text-xs font-bold text-slate-300 font-mono">PISO METRÔ</span>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Linha 3 Vermelha</span>
              </div>
              <div className="pl-4 border-l-2 border-dashed border-emerald-400/40 py-1">
                <ChevronRight className="w-4 h-4 text-emerald-400/50 rotate-90 ml-1.5" />
              </div>
              <div className="p-3 bg-[#0c0d21] rounded-lg border border-emerald-400/40 flex items-center justify-between ring-2 ring-emerald-400/10">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-white font-mono uppercase">PISO TATUAPÉ</span>
                </div>
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-wide">PRAÇA DE EVENTOS</span>
              </div>
              <div className="pl-4 border-l-2 border-dashed border-white/15 py-1">
                <ChevronRight className="w-4 h-4 text-slate-650 rotate-90 ml-1.5" />
              </div>
              <div className="p-3 bg-[#0c0d21] rounded-lg border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="text-xs font-bold text-slate-400 font-mono">PISO SUPERIOR</span>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Praça de Alimentação</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-400/5 rounded-lg border border-emerald-400/15 text-[10px] text-slate-300 leading-relaxed text-center font-medium">
              💡 <strong>Dica do Árbitro:</strong> Ao sair do corredor da catraca do metrô Tatuapé, vire à <strong>esquerda</strong> direto para as portas do Shopping Metrô Tatuapé. O torneio estará montado bem no centro do Piso Tatuapé!
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
