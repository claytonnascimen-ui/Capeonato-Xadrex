/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, RefreshCw, Volume2, VolumeX, HelpCircle, Check, Sparkles } from 'lucide-react';

// Web Audio sound generator for retro-modern chess sounds
const playSound = (type: 'move' | 'success' | 'fail' | 'select', muted: boolean) => {
  if (muted) return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'select') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'move') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'success') {
      // Harmonic gold chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3); // C6
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'fail') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {
    console.warn('Audio not supported or blocked by user', e);
  }
};

export default function ChessPuzzle({ onSolve }: { onSolve: () => void }) {
  // Back Rank Mate (Mate do Corredor) Configuration
  // 8 Rows x 8 Columns
  // Row 0 value: index 0 (H8 is black king at index [0, 7]. A8 is static rook at [0, 0])
  const initialBoard: (string | null)[][] = [
    ['♜', null, null, null, null, null, null, '♚'], // Row 0 (Rank 8)
    ['♟', '♟', '♟', null, null, '♟', '♟', '♟'], // Row 1 (Rank 7)
    [null, null, null, null, null, null, null, null], // Row 2 (Rank 6)
    [null, null, null, null, null, null, null, null], // Row 3 (Rank 5)
    [null, null, null, null, null, null, null, null], // Row 4 (Rank 4)
    [null, null, null, null, null, null, null, null], // Row 5 (Rank 3)
    ['♙', '♙', '♙', null, null, '♙', '♙', '♙'], // Row 6 (Rank 2)
    [null, null, null, '♖', null, null, null, '♔'], // Row 7 (Rank 1) - Rook at [7, 3] (d1), King at [7, 7] (h1)
  ];

  const [board, setBoard] = useState<(string | null)[][]>(initialBoard);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [muted, setMuted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>(
    'As peças Brancas jogam e dão Xeque-Mate em 1 lance!'
  );

  const fileLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const rankLabels = ['8', '7', '6', '5', '4', '3', '2', '1'];

  const handleCellClick = (rowIndex: number, colIndex: number) => {
    if (solved) return;

    const piece = board[rowIndex][colIndex];

    // If a white piece is selected
    if (selectedCell === null) {
      if (piece && isWhitePiece(piece)) {
        setSelectedCell([rowIndex, colIndex]);
        playSound('select', muted);
        setStatusMessage(`Selecionou a Torre em ${getCellCoordinate(rowIndex, colIndex)}. Escolha a casa de destino!`);
      } else {
        setStatusMessage('Clique na sua Torre Branca (♖) na casa d1 para começar!');
      }
    } else {
      const [fromRow, fromCol] = selectedCell;

      // Clicked the same cell or another white piece
      if (fromRow === rowIndex && fromCol === colIndex) {
        setSelectedCell(null);
        return;
      }

      const clickedPiece = board[rowIndex][colIndex];
      if (clickedPiece && isWhitePiece(clickedPiece)) {
        setSelectedCell([rowIndex, colIndex]);
        playSound('select', muted);
        setStatusMessage(`Selecionou a Torre em ${getCellCoordinate(rowIndex, colIndex)}.`);
        return;
      }

      // We are trying to make a move from [fromRow, fromCol] to [rowIndex, colIndex]
      const movingPiece = board[fromRow][fromCol];

      // Solution configuration: moving White Rook at [7,3] (d1) to [0,3] (d8)
      if (fromRow === 7 && fromCol === 3 && rowIndex === 0 && colIndex === 3) {
        // Correct move!
        const newBoard = board.map((r) => [...r]);
        newBoard[fromRow][fromCol] = null;
        newBoard[rowIndex][colIndex] = '♖'; // Move Rook
        setBoard(newBoard);
        setSolved(true);
        setSelectedCell(null);
        playSound('success', muted);
        setStatusMessage('CORRETO! Xeque-Mate no Corredor! O Rei preto não pode escapar dos próprios peões.');
        onSolve();
      } else {
        // Invalid or incorrect move
        playSound('fail', muted);
        setAttempts((prev) => prev + 1);
        setSelectedCell(null);
        
        if (fromRow === 7 && fromCol === 3) {
          if (rowIndex !== 0) {
            setStatusMessage(`Ops! Mover a Torre para ${getCellCoordinate(rowIndex, colIndex)} dá xeque, mas o Rei preto pode escapar ou o lance não é mate.`);
          } else {
            setStatusMessage('Essa não é a casa correta do mate. Tente novamente!');
          }
        } else {
          setStatusMessage('Lance inválido. Tente mover sua Torre Branca de d1.');
        }
      }
    }
  };

  const isWhitePiece = (piece: string): boolean => {
    return ['♖', '♔', '♙'].includes(piece);
  };

  const getCellCoordinate = (row: number, col: number): string => {
    return `${fileLabels[col].toLowerCase()}${rankLabels[row]}`;
  };

  const resetPuzzle = () => {
    setBoard(initialBoard);
    setSelectedCell(null);
    setSolved(false);
    setShowHint(false);
    setStatusMessage('As peças Brancas jogam e dão Xeque-Mate em 1 lance!');
  };

  return (
    <div id="puzzle-box" className="bg-indigo-900/15 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-2xl">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        
        {/* Left column: Board & Labels */}
        <div className="flex-1 flex flex-col items-center">
          <div className="flex justify-between w-full max-w-[360px] mb-3 items-center">
            <h3 className="font-display font-black tracking-tight text-white flex items-center gap-2 uppercase text-sm">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              Desafio Tático Tatuapé
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setMuted((prev) => !prev)}
                className="p-1 px-2.5 bg-indigo-950 border border-white/10 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                title={muted ? 'Ativar som' : 'Desativar som'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                onClick={resetPuzzle}
                className="p-1 px-2.5 bg-indigo-950 border border-white/10 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            </div>
          </div>

          <div className="relative bg-[#0c0d21] p-4 rounded-xl border-2 border-white/10 shadow-inner">
            {/* Top Files Coordinate Labels */}
            <div className="grid grid-cols-8 gap-0.5 text-center text-[10px] text-slate-400 font-mono w-[280px] xs:w-[320px] mb-1 px-6 font-bold">
              {fileLabels.map((f) => (
                <div key={f}>{f}</div>
              ))}
            </div>

            <div className="flex">
              {/* Left Ranks Coordinate Labels */}
              <div className="flex flex-col justify-between text-[10px] text-slate-400 font-mono mr-1.5 py-4 w-4 text-right font-bold">
                {rankLabels.map((r) => (
                  <div key={r} className="h-6 xs:h-8 flex items-center justify-end">{r}</div>
                ))}
              </div>

              {/* The Chessboard */}
              <div className="grid grid-cols-8 grid-rows-8 gap-0.5 bg-indigo-950 p-2 rounded-xl border border-white/10 w-[240px] xs:w-[280px] h-[240px] xs:h-[280px]">
                {board.map((row, rowIndex) =>
                  row.map((piece, colIndex) => {
                    const isDarkSquare = (rowIndex + colIndex) % 2 === 1;
                    const isSelected = selectedCell?.[0] === rowIndex && selectedCell?.[1] === colIndex;
                    const isWinningSquare = solved && rowIndex === 0 && colIndex === 3;
                    
                    return (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                        className={`
                          relative flex items-center justify-center cursor-pointer select-none transition-all duration-150 rounded
                          ${isDarkSquare 
                            ? 'bg-[#1b2234] hover:bg-indigo-900 text-slate-100' 
                            : 'bg-[#ced7e0] hover:bg-slate-100 text-[#0c0d21]'}
                          ${isSelected ? 'ring-4 ring-emerald-400 ring-inset scale-95 z-10 shadow-xl' : ''}
                          ${isWinningSquare ? 'bg-emerald-400/20 ring-4 ring-emerald-400 ring-inset' : ''}
                        `}
                      >
                        {piece && (
                          <span 
                            className={`
                              text-2xl xs:text-3xl font-black drop-shadow-md transition-transform duration-200
                              ${isWhitePiece(piece) ? 'text-amber-400' : 'text-slate-950'}
                              ${isSelected ? 'scale-110' : ''}
                            `}
                          >
                            {piece}
                          </span>
                        )}

                        {/* Visual Assist Dot for rook moves if selected */}
                        {selectedCell?.[0] === 7 && selectedCell?.[1] === 3 && colIndex === 3 && piece === null && (
                          <div className="w-2.5 h-2.5 bg-emerald-400/80 rounded-full animate-ping pointer-events-none" />
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Right Ranks Coordinate Labels */}
              <div className="flex flex-col justify-between text-[10px] text-slate-400 font-mono ml-1.5 py-4 w-4 font-bold">
                {rankLabels.map((r) => (
                  <div key={r} className="h-6 xs:h-8 flex items-center">{r}</div>
                ))}
              </div>
            </div>

            {/* Bottom Files Coordinate Labels */}
            <div className="grid grid-cols-8 gap-0.5 text-center text-[10px] text-slate-400 font-mono w-[280px] xs:w-[320px] mt-1 px-6 font-bold">
              {fileLabels.map((f) => (
                <div key={f}>{f}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Info & Actions */}
        <div className="flex-1 w-full space-y-5">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              Bônus no Ingresso
            </span>
            <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight leading-tight">
              Desafio Temático: <span className="text-amber-400">Mate em 1</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Demonstre sua visão tática! Resolva este problema clássico de mate do corredor movendo a sua <strong className="text-amber-400 font-black">Torre Branca (♖)</strong> para a casa que sela o destino do Rei Preto (♚).
            </p>
          </div>

          <div className={`p-4 rounded-xl text-sm transition-all duration-300 border ${
            solved 
              ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-200' 
              : 'bg-indigo-950/60 border-white/10 text-slate-200'
          }`}>
            <p className="flex items-center gap-2 font-bold">
              {solved ? (
                <span className="flex items-center justify-center w-5 h-5 bg-emerald-400 text-indigo-950 rounded-full">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              ) : (
                <span className="flex items-center justify-center w-5 h-5 bg-indigo-900 text-slate-300 rounded-full text-xs font-mono font-black">
                  i
                </span>
              )}
              {statusMessage}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {!solved && (
              <button
                onClick={() => setShowHint((prev) => !prev)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-950 border border-white/10 hover:bg-slate-800 text-slate-200 transition text-xs font-bold uppercase tracking-wider rounded-lg"
              >
                <HelpCircle className="w-4 h-4" />
                {showHint ? 'Ocultar Dica' : 'Pedir Dica'}
              </button>
            )}
            {solved && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                Excelente! Cadastro ganhará o badge de Grão-Mestre!
              </div>
            )}
          </div>

          <AnimatePresence>
            {showHint && !solved && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs font-medium rounded-xl leading-relaxed"
              >
                <strong>💡 Dica de Tática:</strong> Repare que o Rei Preto (♚) na casa h8 está totalmente sufocado por sua própria parede de peões (f7, g7, h7). Se você conseguir dar um xeque na oitava fileira de modo que ele não possa interceptar ou atacar a sua peça, será xeque-mate imediato!
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
