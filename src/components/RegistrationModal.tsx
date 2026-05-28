/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Check, CreditCard, Sparkles, Printer, Share2, Award, QrCode } from 'lucide-react';
import { Participant } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  badgeEarned: boolean;
  onRegisterSuccess: (newParticipant: Participant) => void;
}

export default function RegistrationModal({
  isOpen,
  onClose,
  badgeEarned,
  onRegisterSuccess,
}: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Absolute' as Participant['category'],
    fideId: '',
    rating: '',
  });

  const [registeredTicket, setRegisteredTicket] = useState<Participant | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    setSubmitting(true);

    // Simulate database insertion with a realistic latency
    setTimeout(() => {
      const generatedId = 'TATU-' + Math.floor(100000 + Math.random() * 900000);
      const newParticipant: Participant = {
        id: generatedId,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        category: formData.category,
        fideId: formData.fideId ? formData.fideId : undefined,
        rating: formData.rating ? parseInt(formData.rating, 10) : undefined,
        badgeEarned,
        registrationDate: new Date().toLocaleDateString('pt-BR'),
      };

      // Call success callback
      onRegisterSuccess(newParticipant);
      setRegisteredTicket(newParticipant);
      setSubmitting(false);
    }, 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleResetModal = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      category: 'Absolute',
      fideId: '',
      rating: '',
    });
    setRegisteredTicket(null);
    onClose();
  };
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleResetModal}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl bg-indigo-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#0c0d21]/60">
          <div>
            <h3 className="text-xl font-display font-black text-white flex items-center gap-2 uppercase tracking-tight">
              <Trophy className="w-5 h-5 text-emerald-400" />
              {registeredTicket ? 'Inscrição Confirmada!' : 'Inscrição do Campeonato'}
            </h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold">
              {registeredTicket 
                ? 'Seu passaporte de competidor está gerado.' 
                : 'Preencha o formulário oficial de participação gratuita.'}
            </p>
          </div>
          <button
            onClick={handleResetModal}
            className="p-1 px-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 style-scrollbar">
          {!registeredTicket ? (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Badge highlight if they solved the puzzle */}
              {badgeEarned && (
                <div className="p-4 bg-emerald-400/10 border border-emerald-400/20 rounded-xl flex items-center justify-between gap-3 text-sm text-emerald-400">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-400 font-bold" />
                    <span className="font-semibold"><strong>Selo Grão-Mestre Ativo:</strong> Seu ticket trará o selo de campeão tático do desafio!</span>
                  </div>
                  <span className="text-xs bg-emerald-400 text-indigo-950 px-2.5 py-1 rounded-full font-black tracking-widest uppercase">CONQUISTADO</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1 md:col-span-2">
                  <label htmlFor="name" className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    Nome Completo *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome oficial para o emparceiramento"
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    E-mail *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="exemplo@email.com"
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    WhatsApp / Celular *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    Categoria Escolhida *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-bold"
                  >
                    <option value="Absolute">Absoluto (Aberto a todos)</option>
                    <option value="Sub-18">Sub-18 (Juvenil)</option>
                    <option value="Feminino">Feminino (Exclusivo)</option>
                    <option value="Sênior (60+)">Sênior (60 anos ou mais)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fideId" className="block text-xs font-black text-slate-300 flex items-center gap-1 uppercase tracking-wider">
                    ID FIDE ou CBX <span className="text-slate-500 font-bold select-none">(Opcional)</span>
                  </label>
                  <input
                    id="fideId"
                    name="fideId"
                    type="text"
                    value={formData.fideId}
                    onChange={handleInputChange}
                    placeholder="Ex: 2154382"
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rating" className="block text-xs font-black text-slate-300 flex items-center gap-1 uppercase tracking-wider">
                    Rating FIDE/CBX <span className="text-slate-500 font-bold select-none">(Opcional)</span>
                  </label>
                  <input
                    id="rating"
                    name="rating"
                    type="number"
                    value={formData.rating}
                    onChange={handleInputChange}
                    placeholder="Ex: 1750"
                    className="w-full bg-[#0c0d21] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition font-medium"
                  />
                </div>
              </div>

              {/* Tournament declaration text */}
              <div className="p-4.5 bg-[#0c0d21] rounded-xl text-slate-400 text-[11px] leading-relaxed border border-white/5 font-medium">
                ⚠️ <strong>DECLARAÇÃO:</strong> Ao submeter minha inscrição gratuita, declaro estar ciente de que as vagas são limitadas ao espaço disponível e deverei me apresentar para o credenciamento presencial no Shopping Tatuapé dia 13/06 das 09h00 às 09h45 para confirmar o emparceiramento da 1ª rodada.
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetModal}
                  className="px-5 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-xs transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-emerald-400 hover:bg-emerald-300 text-indigo-950 font-black px-6 py-3 rounded-xl inline-flex items-center gap-2 text-xs uppercase tracking-widest transition shadow-lg shadow-emerald-400/10 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-indigo-950 border-t-transparent rounded-full animate-spin" />
                      Registrando...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 text-indigo-950 stroke-[3]" />
                      Finalizar Inscrição Grátis
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Ticket / Pass Generation Success Screen */
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-400/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/30">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-xl font-display font-black uppercase text-white tracking-tight">Inscrição Confirmada!</h4>
                <p className="text-sm text-slate-300 max-w-sm mx-auto font-medium leading-relaxed">
                  Parabéns, seu cadastro está ativo. Apresente este passaporte digital ou impresso para o credenciamento no dia do evento.
                </p>
              </div>

              {/* Ticket Graphic Card */}
              <div 
                id="printable-ticket"
                className="relative bg-gradient-to-br from-indigo-950 to-[#0c0d21] border border-white/10 rounded-2xl overflow-hidden shadow-2xl py-6 px-6 max-w-[480px] mx-auto flex flex-col justify-between"
              >
                {/* Gold geometric highlights */}
                <div className="absolute -right-12 -top-12 w-28 h-28 bg-emerald-400/10 rounded-full blur-2xl" />
                <div className="absolute -left-12 -bottom-12 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl" />

                <div className="flex justify-between items-start border-b border-dashed border-white/20 pb-4 mb-4">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#0c0d21] bg-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase">
                      Passaporte Oficial
                    </span>
                    <h5 className="text-base font-display font-black text-white mt-1.5 uppercase tracking-tight">I Open de Xadrez</h5>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-bold uppercase tracking-wider">
                      <CreditCard className="w-3 h-3 text-emerald-400" />
                      Shopping Metrô Tatuapé
                    </p>
                  </div>
                  {registeredTicket.badgeEarned && (
                    <div className="flex flex-col items-center">
                      <div className="bg-emerald-400 text-indigo-950 p-1.5 rounded-lg flex items-center justify-center shadow">
                        <Award className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <span className="text-[7.5px] font-mono font-black text-emerald-450 mt-1 uppercase tracking-widest">Puzzle Master</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-left mb-5 font-semibold">
                  <div>
                    <span className="block text-[9px] text-[#34d399]/75 uppercase tracking-wider font-mono">Nome do Enxadrista</span>
                    <span className="text-xs text-white block truncate">{registeredTicket.name}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-[#34d399]/75 uppercase tracking-wider font-mono">Código de Inscrição</span>
                    <span className="text-xs font-mono font-bold text-amber-400 block">{registeredTicket.id}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-[#34d399]/75 uppercase tracking-wider font-mono">Categoria</span>
                    <span className="text-xs text-white block">
                      {registeredTicket.category === 'Absolute' ? 'Absoluto' : registeredTicket.category}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-[#34d399]/75 uppercase tracking-wider font-mono font-bold">Rating FIDE / CBX</span>
                    <span className="text-xs text-amber-405 block">
                      {registeredTicket.rating ? `${registeredTicket.rating} FIDE` : 'Sem Rating'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="space-y-1 font-semibold">
                    <span className="block text-[8px] text-[#34d399]/75 uppercase tracking-wider font-mono">Data do Evento</span>
                    <span className="text-[11px] text-slate-250 block">13 e 14 de Junho, 2026</span>
                    <span className="text-[9px] text-slate-400 block">Credenciamento: 09h00 às 09h45</span>
                  </div>
                  {/* Decorative QR Code */}
                  <div className="bg-white p-1 rounded border border-white/5">
                    <QrCode className="w-10 h-10 text-slate-950" />
                  </div>
                </div>
              </div>

              {/* Actions below ticket */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-900 border border-white/10 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-widest transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir
                </button>
                <button
                  onClick={handleResetModal}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 text-indigo-950 font-black text-xs uppercase tracking-widest hover:bg-emerald-350 transition cursor-pointer"
                >
                  Fechar Janela
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
