import React, { useState } from 'react';
import { Flame, Beaker, Calculator, CheckCircle, XCircle, Award, Play, AlertCircle } from 'lucide-react';

const EthanolCombustionLab = () => {
  const [stage, setStage] = useState('intro');
  const [ethanolMass, setEthanolMass] = useState('');
  const [burning, setBurning] = useState(false);
  const [burnComplete, setBurnComplete] = useState(false);
  const [observations, setObservations] = useState({ flame: false, heat: false, vapor: false, co2: false });
  const [studentAnswers, setStudentAnswers] = useState({ mr_etanol: '', mol_etanol: '', mol_H2O: '', mass_H2O: '' });
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState({});
  const [experimentTime, setExperimentTime] = useState(0);

  const correctAnswers = ethanolMass ? {
    mr_etanol: 46,
    mol_etanol: parseFloat((ethanolMass / 46).toFixed(2)),
    mol_H2O: parseFloat((ethanolMass / 46 * 3).toFixed(2)),
    mass_H2O: parseFloat((ethanolMass / 46 * 3 * 18).toFixed(2))
  } : {};

  const checkAnswer = (field, value) => {
    const numValue = parseFloat(value);
    const correct = correctAnswers[field];
    if (Math.abs(numValue - correct) <= correct * 0.02) {
      setFeedback(prev => ({ ...prev, [field]: 'correct' }));
      setScore(prev => prev + 25);
      return true;
    }
    setFeedback(prev => ({ ...prev, [field]: 'wrong' }));
    return false;
  };

  const handleBurn = () => {
    setBurning(true);
    setExperimentTime(0);
    const timer = setInterval(() => {
      setExperimentTime(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setBurning(false);
          setBurnComplete(true);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const allObservationsChecked = Object.values(observations).every(v => v);
  const allAnswersCorrect = Object.keys(correctAnswers).every(key => feedback[key] === 'correct');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">🧪 Virtual Lab: Pembakaran Etanol</h1>
            <p className="text-gray-600">Praktikum Dulu, Hitung Kemudian!</p>
            {stage !== 'intro' && (
              <div className="mt-4 inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-2 rounded-full font-bold">
                <Award className="inline w-5 h-5 mr-2" />Skor: {score}/100
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">Persamaan Reaksi</h2>
            <div className="text-center text-xl font-mono text-gray-700">C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(g)</div>
          </div>

          {stage === 'intro' && (
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-300">
                <h3 className="text-xl font-bold mb-3">📋 Tujuan Percobaan</h3>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Melakukan pembakaran etanol langsung dengan penyulutan</li>
                  <li>Mengamati produk yang dihasilkan</li>
                  <li>Menghitung massa air menggunakan stoikiometri</li>
                </ol>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-300">
                <h3 className="text-xl font-bold mb-3"><Beaker className="inline w-6 h-6 mr-2" />Persiapan</h3>
                <label className="block font-semibold mb-2">Massa etanol (gram):</label>
                <input type="number" value={ethanolMass} onChange={(e) => setEthanolMass(e.target.value)} placeholder="209" className="w-full px-4 py-3 border-2 rounded-lg mb-4" />
                <button onClick={() => { if(ethanolMass > 0) { setStage('setup'); setScore(0); setFeedback({}); setBurnComplete(false); setObservations({ flame: false, heat: false, vapor: false, co2: false }); }}} disabled={!ethanolMass} className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-bold disabled:opacity-50">
                  <Play className="inline w-5 h-5 mr-2" />Mulai Praktikum
                </button>
              </div>
            </div>
          )}

          {(stage === 'setup' || stage === 'experiment') && (
            <div className="space-y-6">
              <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-300">
                <h3 className="text-2xl font-bold mb-3"><Flame className="inline w-7 h-7 mr-2 text-orange-600" />Tahap 1: Pembakaran Langsung</h3>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold mb-2">Prosedur:</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Tuangkan {ethanolMass} gram etanol ke dalam cawan penguapan</li>
                    <li>Nyalakan korek api</li>
                    <li>Dekatkan api ke permukaan etanol</li>
                    <li>Etanol akan langsung terbakar dengan nyala api biru</li>
                  </ol>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-300">
                  <h3 className="text-lg font-bold mb-4 text-center">🔥 Ruang Pembakaran</h3>
                  
                  <div className="relative h-96 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-lg mb-4 overflow-hidden border-2 border-gray-400 p-4">
                    {/* Ambient lighting dari api biru */}
                    {burning && experimentTime > 15 && (
                      <div className="absolute inset-0 bg-gradient-radial from-blue-700 via-transparent to-transparent opacity-30 animate-pulse"></div>
                    )}
                    
                    {/* Meja lab */}
                    <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-b from-amber-900 to-black border-t-2 border-amber-800"></div>
                    
                    <div className="flex flex-col items-center justify-end h-full relative pb-6">
                      {/* Label massa sebelum terbakar */}
                      {!burning && !burnComplete && (
                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-blue-100 border-2 border-blue-400 rounded-lg px-4 py-2 text-sm font-bold text-blue-900 animate-pulse z-50">
                          💧 ETANOL {ethanolMass}g
                        </div>
                      )}
                      
                      {/* CAWAN PENGUAPAN TRANSPARAN DENGAN ETANOL */}
                      <div className="relative z-10" style={{marginBottom: '-10px'}}>
                        <svg width="280" height="120" viewBox="0 0 280 120" className="drop-shadow-2xl">
                          <defs>
                            {/* Gradient untuk cawan transparan */}
                            <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15"/>
                              <stop offset="50%" stopColor="#e0e0e0" stopOpacity="0.1"/>
                              <stop offset="100%" stopColor="#c0c0c0" stopOpacity="0.08"/>
                            </linearGradient>
                            
                            {/* Gradient untuk etanol */}
                            <radialGradient id="ethanolGradient" cx="50%" cy="40%">
                              <stop offset="0%" stopColor="#fef9e7" />
                              <stop offset="40%" stopColor="#fef3c7" />
                              <stop offset="70%" stopColor="#fde68a" />
                              <stop offset="100%" stopColor="#fcd34d" />
                            </radialGradient>
                          </defs>
                          
                          {/* ETANOL CAIR - Render dulu agar di belakang cawan */}
                          <ellipse cx="140" 
                                   cy={burning ? 60 + (experimentTime * 0.3) : 60} 
                                   rx={burning ? 105 - (experimentTime * 0.2) : 105} 
                                   ry={burning ? 30 - (experimentTime * 0.15) : 30}
                                   fill="url(#ethanolGradient)" 
                                   opacity="0.92"
                                   stroke={burning && experimentTime > 15 ? '#f59e0b' : '#fbbf24'}
                                   strokeWidth="1"/>
                          
                          {/* Highlight pada etanol */}
                          <ellipse cx="110" 
                                   cy={burning ? 58 + (experimentTime * 0.3) : 58} 
                                   rx="40" ry="12" 
                                   fill="white" 
                                   opacity="0.4"/>
                          <ellipse cx="165" 
                                   cy={burning ? 62 + (experimentTime * 0.3) : 62} 
                                   rx="30" ry="10" 
                                   fill="white" 
                                   opacity="0.3"/>
                          
                          {/* Gelembung dalam etanol saat mendidih */}
                          {burning && experimentTime > 25 && (
                            <>
                              <circle cx="100" cy={60 + (experimentTime * 0.3)} r="3" fill="white" opacity="0.65" className="animate-bounce"/>
                              <circle cx="140" cy={58 + (experimentTime * 0.3)} r="3.5" fill="white" opacity="0.75" className="animate-bounce" style={{animationDelay: '0.2s'}}/>
                              <circle cx="180" cy={61 + (experimentTime * 0.3)} r="2.5" fill="white" opacity="0.6" className="animate-bounce" style={{animationDelay: '0.4s'}}/>
                              <circle cx="120" cy={62 + (experimentTime * 0.3)} r="3" fill="white" opacity="0.7" className="animate-bounce" style={{animationDelay: '0.1s'}}/>
                              <circle cx="160" cy={59 + (experimentTime * 0.3)} r="2.5" fill="white" opacity="0.65" className="animate-bounce" style={{animationDelay: '0.3s'}}/>
                            </>
                          )}
                          
                          {/* CAWAN PENGUAPAN TRANSPARAN - Full body */}
                          
                          {/* Rim atas - elips */}
                          <ellipse cx="140" cy="50" rx="115" ry="36" 
                                   fill="none" 
                                   stroke="#d8d8d8" 
                                   strokeWidth="2.5"
                                   opacity="0.6"/>
                          
                          {/* Highlight rim atas */}
                          <ellipse cx="140" cy="50" rx="115" ry="36" 
                                   fill="none" 
                                   stroke="white" 
                                   strokeWidth="1.5" 
                                   opacity="0.5"/>
                          
                          {/* Dinding kiri cawan */}
                          <path d="M 25 50 Q 27 65 40 80 Q 70 100 140 102" 
                                fill="none"
                                stroke="#c8c8c8" 
                                strokeWidth="2.5"
                                opacity="0.4"/>
                          
                          {/* Highlight dinding kiri */}
                          <path d="M 27 52 Q 29 66 42 81 Q 72 99 140 101" 
                                fill="none"
                                stroke="white" 
                                strokeWidth="1.2"
                                opacity="0.35"/>
                          
                          {/* Dinding kanan cawan */}
                          <path d="M 255 50 Q 253 65 240 80 Q 210 100 140 102" 
                                fill="none"
                                stroke="#c8c8c8" 
                                strokeWidth="2.5"
                                opacity="0.4"/>
                          
                          {/* Highlight dinding kanan */}
                          <path d="M 253 52 Q 251 66 238 81 Q 208 99 140 101" 
                                fill="none"
                                stroke="white" 
                                strokeWidth="1.2"
                                opacity="0.35"/>
                          
                          {/* Area dalam cawan - gradient transparan */}
                          <ellipse cx="140" cy="55" rx="110" ry="33" 
                                   fill="url(#glassGradient)" 
                                   opacity="0.25"/>
                          
                          {/* Base/bottom cawan */}
                          <ellipse cx="140" cy="102" rx="95" ry="28" 
                                   fill="none"
                                   stroke="#d0d0d0" 
                                   strokeWidth="2"
                                   opacity="0.5"/>
                          
                          {/* Highlight bottom */}
                          <ellipse cx="140" cy="102" rx="93" ry="26" 
                                   fill="none"
                                   stroke="white" 
                                   strokeWidth="1"
                                   opacity="0.4"/>
                          
                          {/* Base ring kecil */}
                          <ellipse cx="140" cy="110" rx="30" ry="7" 
                                   fill="#e8e8e8" 
                                   stroke="#c8c8c8" 
                                   strokeWidth="1"
                                   opacity="0.6"/>
                          
                          {/* Refleksi cahaya di rim */}
                          <ellipse cx="140" cy="50" rx="113" ry="35" 
                                   fill="none" 
                                   stroke="white" 
                                   strokeWidth="0.8" 
                                   opacity="0.6"/>
                        </svg>
                        
                        {/* Display massa etanol */}
                        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 text-center font-bold text-lg z-20 px-3 py-1 rounded-lg"
                             style={{
                               color: burning && experimentTime > 15 ? '#92400e' : '#78350f',
                               backgroundColor: burning && experimentTime > 15 ? 'rgba(254, 243, 199, 0.7)' : 'rgba(254, 249, 231, 0.6)',
                               border: '2px solid',
                               borderColor: burning && experimentTime > 15 ? '#f59e0b' : '#fbbf24'
                             }}>
                          {burning ? `${(ethanolMass * (1 - experimentTime/100)).toFixed(1)}g` : `${ethanolMass}g`}
                        </div>
                      </div>
                      
                      {/* Korek api sebelum menyulut */}
                      {!burning && !burnComplete && (
                        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50">
                          <div style={{transform: 'rotate(-25deg)'}}>
                            {/* Batang korek kayu */}
                            <div className="relative w-3 h-28 rounded-full" style={{
                              background: 'linear-gradient(90deg, #7a5c3d 0%, #9d8266 40%, #b89968 50%, #9d8266 60%, #7a5c3d 100%)',
                              boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.4), 2px 0 5px rgba(0,0,0,0.25)'
                            }}>
                              <div className="absolute top-12 left-0 right-0 h-px bg-amber-950 opacity-25"></div>
                              <div className="absolute top-18 left-0 right-0 h-px bg-amber-950 opacity-30"></div>
                              <div className="absolute top-24 left-0 right-0 h-px bg-amber-950 opacity-25"></div>
                            </div>
                            
                            {/* Kepala korek (fosfor merah) */}
                            <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 w-6 h-7 rounded-t-full" style={{
                              background: 'radial-gradient(circle at 35% 30%, #ef4444 0%, #dc2626 30%, #991b1b 60%, #7f1d1d 80%, #450a0a 100%)',
                              border: '2.5px solid #450a0a',
                              boxShadow: '0 4px 8px rgba(0,0,0,0.5), inset 1.5px 1.5px 3px rgba(255,100,100,0.3)'
                            }}>
                              <div className="absolute top-1.5 left-2 w-2.5 h-3 bg-red-400 rounded-full opacity-40 blur-sm"></div>
                            </div>
                          </div>
                          
                          {/* Instruksi */}
                          <div className="absolute -right-44 top-10 bg-gradient-to-r from-orange-500 via-red-500 to-red-600 text-white px-6 py-3 rounded-xl shadow-2xl font-bold animate-bounce border-2 border-red-800">
                            <div className="flex items-center gap-2">
                              <Flame className="w-6 h-6 animate-pulse"/>
                              <span className="text-base">KLIK SULUT!</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* FASE 1: Penyulutan (3-10%) */}
                      {burning && experimentTime > 3 && experimentTime <= 10 && (
                        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50">
                          <div style={{transform: 'rotate(-25deg)'}}>
                            <div className="relative w-3 h-28 rounded-full" style={{
                              background: 'linear-gradient(90deg, #7a5c3d 0%, #9d8266 50%, #7a5c3d 100%)'
                            }}></div>
                            <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 w-6 h-7 rounded-t-full" style={{
                              background: 'radial-gradient(circle, #ef4444 0%, #dc2626 40%, #991b1b 70%, #450a0a 100%)',
                              border: '2.5px solid #450a0a'
                            }}></div>
                            
                            {/* Api korek orange/kuning */}
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                              <div className="absolute inset-0 w-12 h-14 bg-gradient-radial from-orange-400 via-yellow-400 to-transparent opacity-75 blur-lg animate-pulse" style={{animationDuration: '0.3s'}}></div>
                              
                              <div className="relative w-10 h-12">
                                <div className="absolute inset-0 opacity-95 rounded-full blur-sm animate-pulse" 
                                     style={{
                                       background: 'linear-gradient(to top, #dc2626 0%, #f97316 25%, #fb923c 50%, #fbbf24 75%, #fef08a 100%)',
                                       animationDuration: '0.3s',
                                       clipPath: 'polygon(50% 0%, 30% 20%, 20% 40%, 18% 60%, 25% 80%, 50% 100%, 75% 80%, 82% 60%, 80% 40%, 70% 20%)'
                                     }}></div>
                                <div className="absolute inset-0 rounded-full animate-pulse" 
                                     style={{
                                       background: 'linear-gradient(to top, #f97316 0%, #fb923c 30%, #fbbf24 60%, #fef08a 100%)',
                                       animationDuration: '0.25s',
                                       clipPath: 'polygon(50% 5%, 35% 25%, 30% 50%, 35% 75%, 50% 95%, 65% 75%, 70% 50%, 65% 25%)'
                                     }}></div>
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-8 rounded-full opacity-85 animate-pulse" 
                                     style={{
                                       background: 'linear-gradient(to top, #fbbf24 0%, #fef08a 50%, #ffffff 100%)',
                                       animationDuration: '0.2s'
                                     }}></div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Percikan api */}
                          <div className="absolute top-32 left-4">
                            <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" style={{boxShadow: '0 0 12px rgba(251, 146, 60, 1)'}}></div>
                          </div>
                          <div className="absolute top-34 left-3 animate-pulse" style={{animationDelay: '0.15s'}}>
                            <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full" style={{boxShadow: '0 0 10px rgba(250, 204, 21, 1)'}}></div>
                          </div>
                          
                          <div className="absolute -right-40 top-12 bg-yellow-400 text-gray-900 px-5 py-2.5 rounded-xl shadow-xl font-bold text-sm animate-pulse border-2 border-yellow-600">
                            ⚡ MENYULUT...
                          </div>
                        </div>
                      )}
                      
                      {/* FASE 2: Api mulai menyala (10-15%) */}
                      {burning && experimentTime > 10 && experimentTime <= 15 && (
                        <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2 z-30">
                          <div className="relative">
                            <div className="absolute inset-0 w-40 h-40 bg-gradient-radial from-blue-400 via-cyan-300 to-transparent opacity-55 blur-3xl animate-pulse" style={{animationDuration: '0.5s'}}></div>
                            
                            <div className="relative w-20 h-24">
                              <div className="absolute inset-0 opacity-85 rounded-full blur-md animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 30%, #60a5fa 60%, #7dd3fc 85%, #e0f2fe 100%)',
                                     animationDuration: '0.45s',
                                     clipPath: 'polygon(50% 0%, 30% 25%, 20% 50%, 25% 75%, 50% 100%, 75% 75%, 80% 50%, 70% 25%)'
                                   }}></div>
                              <div className="absolute inset-0 rounded-full animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 40%, #7dd3fc 70%, #ffffff 100%)',
                                     animationDuration: '0.35s',
                                     clipPath: 'polygon(50% 5%, 35% 30%, 32% 55%, 40% 80%, 50% 95%, 60% 80%, 68% 55%, 65% 30%)'
                                   }}></div>
                              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-10 h-14 rounded-full opacity-80 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #60a5fa 0%, #7dd3fc 40%, #e0f2fe 80%, #ffffff 100%)',
                                     animationDuration: '0.3s'
                                   }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* FASE 3: API ETANOL BIRU SUPER REALISTIS (>15%) */}
                      {burning && experimentTime > 15 && (
                        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-30" style={{width: '280px', height: '140px'}}>
                          {/* CAHAYA DASAR SUPER INTENS */}
                          <div className="absolute inset-0 bg-gradient-radial from-blue-500 via-cyan-400 to-transparent opacity-50 blur-3xl animate-pulse" style={{animationDuration: '0.8s'}}></div>
                          <div className="absolute inset-0 bg-gradient-radial from-cyan-400 via-blue-300 to-transparent opacity-40 blur-2xl animate-pulse" style={{animationDuration: '1s', animationDelay: '0.4s'}}></div>
                          
                          {/* Base glow di permukaan */}
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-12 bg-gradient-radial from-blue-400 via-cyan-300 to-transparent opacity-65 blur-xl animate-pulse" style={{animationDuration: '0.7s'}}></div>
                          
                          {/* DANCING BLUE FLAMES - Multi-layered realistic flames */}
                          <div className="absolute inset-0 flex items-end justify-center">
                            
                            {/* API UTAMA TENGAH - Tallest and brightest */}
                            <div className="relative" style={{width: '80px', height: '100px', margin: '0 -8px'}}>
                              {/* Outer glow */}
                              <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-blue-400 to-transparent rounded-full opacity-65 blur-xl animate-pulse" style={{animationDuration: '0.6s'}}></div>
                              
                              {/* Main flame body */}
                              <div className="absolute inset-0 rounded-full opacity-95 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #1e3a8a 0%, #2563eb 15%, #3b82f6 35%, #60a5fa 55%, #7dd3fc 75%, #a5f3fc 90%, #ffffff 100%)',
                                     animationDuration: '0.5s',
                                     clipPath: 'polygon(50% 0%, 40% 8%, 32% 20%, 26% 35%, 22% 50%, 20% 65%, 25% 80%, 35% 92%, 50% 100%, 65% 92%, 75% 80%, 80% 65%, 78% 50%, 74% 35%, 68% 20%, 60% 8%)',
                                     filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.9))'
                                   }}></div>
                              
                              {/* Inner bright core */}
                              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-14 h-20 rounded-full opacity-90 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 25%, #7dd3fc 50%, #a5f3fc 75%, #ffffff 100%)',
                                     animationDuration: '0.4s',
                                     clipPath: 'polygon(50% 0%, 38% 15%, 30% 35%, 28% 55%, 32% 75%, 50% 100%, 68% 75%, 72% 55%, 70% 35%, 62% 15%)'
                                   }}></div>
                              
                              {/* Tip kuning emas */}
                              {experimentTime > 28 && (
                                <>
                                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-t from-yellow-400 via-orange-300 to-transparent rounded-full opacity-80 blur-lg animate-pulse" style={{animationDuration: '0.8s'}}></div>
                                  <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-8 h-10 rounded-full opacity-90 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #fb923c 0%, #fbbf24 40%, #fde047 70%, #fef9c3 100%)',
                                         animationDuration: '0.7s',
                                         clipPath: 'polygon(50% 0%, 35% 30%, 30% 60%, 50% 100%, 70% 60%, 65% 30%)'
                                       }}></div>
                                </>
                              )}
                            </div>
                            
                            {/* API KIRI-TENGAH */}
                            <div className="relative" style={{width: '58px', height: '75px', margin: '0 -10px'}}>
                              <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-blue-400 to-transparent rounded-full opacity-60 blur-lg animate-pulse" style={{animationDuration: '0.55s', animationDelay: '0.1s'}}></div>
                              <div className="absolute inset-0 rounded-full opacity-92 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #1e3a8a 0%, #2563eb 20%, #3b82f6 40%, #60a5fa 60%, #7dd3fc 80%, #e0f2fe 100%)',
                                     animationDuration: '0.52s',
                                     clipPath: 'polygon(50% 0%, 35% 15%, 25% 35%, 22% 55%, 26% 75%, 40% 92%, 50% 100%, 70% 85%, 75% 65%, 72% 45%, 65% 25%)',
                                     filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.8))'
                                   }}></div>
                              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-10 h-14 rounded-full opacity-85 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 40%, #7dd3fc 70%, #ffffff 100%)',
                                     animationDuration: '0.42s',
                                     clipPath: 'polygon(50% 0%, 35% 25%, 30% 55%, 40% 85%, 50% 100%, 65% 80%, 70% 50%)'
                                   }}></div>
                              {experimentTime > 32 && (
                                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-7 h-8 bg-gradient-to-t from-yellow-400 to-orange-200 rounded-full opacity-70 blur-md animate-pulse" style={{animationDuration: '0.75s'}}></div>
                              )}
                            </div>
                            
                            {/* API KANAN-TENGAH */}
                            <div className="relative" style={{width: '58px', height: '75px', margin: '0 -10px'}}>
                              <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-blue-400 to-transparent rounded-full opacity-60 blur-lg animate-pulse" style={{animationDuration: '0.57s', animationDelay: '0.2s'}}></div>
                              <div className="absolute inset-0 rounded-full opacity-92 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #1e3a8a 0%, #2563eb 20%, #3b82f6 40%, #60a5fa 60%, #7dd3fc 80%, #e0f2fe 100%)',
                                     animationDuration: '0.54s',
                                     clipPath: 'polygon(50% 0%, 35% 25%, 28% 45%, 25% 65%, 30% 85%, 50% 100%, 60% 92%, 74% 75%, 78% 55%, 75% 35%, 65% 15%)',
                                     filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.8))'
                                   }}></div>
                              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-10 h-14 rounded-full opacity-85 animate-pulse" 
                                   style={{
                                     background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 40%, #7dd3fc 70%, #ffffff 100%)',
                                     animationDuration: '0.45s',
                                     clipPath: 'polygon(50% 0%, 30% 50%, 35% 80%, 50% 100%, 60% 85%, 65% 55%, 70% 25%)'
                                   }}></div>
                              {experimentTime > 32 && (
                                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-7 h-8 bg-gradient-to-t from-yellow-400 to-orange-200 rounded-full opacity-70 blur-md animate-pulse" style={{animationDuration: '0.8s'}}></div>
                              )}
                            </div>
                            
                            {/* API KECIL TEPI */}
                            {experimentTime > 22 && (
                              <>
                                {/* Kiri */}
                                <div className="absolute bottom-0 left-8" style={{width: '38px', height: '52px'}}>
                                  <div className="absolute inset-0 rounded-full opacity-88 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 30%, #60a5fa 60%, #7dd3fc 85%, #e0f2fe 100%)',
                                         animationDuration: '0.62s',
                                         animationDelay: '0.3s',
                                         clipPath: 'polygon(50% 0%, 30% 20%, 25% 45%, 28% 70%, 50% 100%, 72% 70%, 75% 45%, 70% 20%)',
                                         filter: 'drop-shadow(0 0 12px rgba(59, 130, 246, 0.7))'
                                       }}></div>
                                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-10 rounded-full opacity-80 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 50%, #e0f2fe 100%)',
                                         animationDuration: '0.5s'
                                       }}></div>
                                </div>
                                
                                <div className="absolute bottom-0 left-20" style={{width: '30px', height: '40px'}}>
                                  <div className="absolute inset-0 rounded-full opacity-82 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 40%, #60a5fa 75%, #e0f2fe 100%)',
                                         animationDuration: '0.68s',
                                         animationDelay: '0.4s',
                                         clipPath: 'polygon(50% 0%, 30% 30%, 28% 60%, 50% 100%, 72% 60%, 70% 30%)',
                                         filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))'
                                       }}></div>
                                </div>
                                
                                {/* Kanan */}
                                <div className="absolute bottom-0 right-8" style={{width: '38px', height: '52px'}}>
                                  <div className="absolute inset-0 rounded-full opacity-88 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 30%, #60a5fa 60%, #7dd3fc 85%, #e0f2fe 100%)',
                                         animationDuration: '0.65s',
                                         animationDelay: '0.25s',
                                         clipPath: 'polygon(50% 0%, 30% 20%, 25% 45%, 28% 70%, 50% 100%, 72% 70%, 75% 45%, 70% 20%)',
                                         filter: 'drop-shadow(0 0 12px rgba(59, 130, 246, 0.7))'
                                       }}></div>
                                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-10 rounded-full opacity-80 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #3b82f6 0%, #60a5fa 50%, #e0f2fe 100%)',
                                         animationDuration: '0.52s'
                                       }}></div>
                                </div>
                                
                                <div className="absolute bottom-0 right-20" style={{width: '30px', height: '40px'}}>
                                  <div className="absolute inset-0 rounded-full opacity-82 animate-pulse" 
                                       style={{
                                         background: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 40%, #60a5fa 75%, #e0f2fe 100%)',
                                         animationDuration: '0.7s',
                                         animationDelay: '0.35s',
                                         clipPath: 'polygon(50% 0%, 30% 30%, 28% 60%, 50% 100%, 72% 60%, 70% 30%)',
                                         filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))'
                                       }}></div>
                                </div>
                              </>
                            )}
                          </div>
                          
                          {/* Partikel berkilauan */}
                          {experimentTime > 35 && (
                            <>
                              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-100 rounded-full opacity-85 animate-ping" style={{animationDuration: '1.5s'}}></div>
                              <div className="absolute top-15 left-1/3 w-1.5 h-1.5 bg-cyan-100 rounded-full opacity-75 animate-ping" style={{animationDelay: '0.5s', animationDuration: '1.8s'}}></div>
                              <div className="absolute top-15 right-1/3 w-1.5 h-1.5 bg-cyan-100 rounded-full opacity-75 animate-ping" style={{animationDelay: '1s', animationDuration: '2s'}}></div>
                              <div className="absolute top-8 left-2/5 w-1.5 h-1.5 bg-white rounded-full opacity-70 animate-ping" style={{animationDelay: '0.3s', animationDuration: '1.6s'}}></div>
                              <div className="absolute top-8 right-2/5 w-1.5 h-1.5 bg-white rounded-full opacity-70 animate-ping" style={{animationDelay: '0.7s', animationDuration: '1.7s'}}></div>
                            </>
                          )}
                          
                          {/* Refleksi biru di rim cawan */}
                          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-60 h-8 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-40 blur-lg animate-pulse" style={{animationDuration: '0.9s'}}></div>
                        </div>
                      )}
                      
                      {/* Asap dan uap */}
                      {burning && experimentTime > 20 && (
                        <>
                          <div className="absolute -top-24 left-1/2 transform -translate-x-1/2 opacity-30 w-36 h-44 bg-gradient-to-t from-gray-400 via-gray-300 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDuration: '2.5s'}}></div>
                          <div className="absolute -top-20 left-1/3 opacity-20 w-28 h-36 bg-gradient-to-t from-gray-400 via-gray-200 to-transparent rounded-full blur-2xl animate-pulse" style={{animationDelay: '0.8s', animationDuration: '2.8s'}}></div>
                          <div className="absolute -top-20 right-1/3 opacity-20 w-28 h-36 bg-gradient-to-t from-gray-400 via-gray-200 to-transparent rounded-full blur-2xl animate-pulse" style={{animationDelay: '1.5s', animationDuration: '3s'}}></div>
                        </>
                      )}
                      
                      {/* Emoji produk */}
                      {burning && experimentTime > 45 && (
                        <>
                          <div className="absolute top-10 right-12 text-4xl animate-bounce" style={{animationDuration: '2s'}}>💨</div>
                          <div className="absolute top-16 left-12 text-4xl animate-bounce" style={{animationDelay: '0.5s', animationDuration: '2.2s'}}>💧</div>
                          <div className="absolute top-8 right-24 text-3xl animate-bounce" style={{animationDelay: '0.3s', animationDuration: '2.1s'}}>💨</div>
                          <div className="absolute top-18 left-24 text-3xl animate-bounce" style={{animationDelay: '0.7s', animationDuration: '2.3s'}}>💧</div>
                        </>
                      )}
                    </div>
                    
                    {/* Indicator suhu */}
                    {burning && (
                      <div className="absolute top-4 right-4 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-xl p-4 shadow-2xl border-2 border-red-400">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="text-2xl">🌡️</div>
                          <div className="text-xs font-bold text-gray-700">Suhu</div>
                        </div>
                        <div className="text-3xl font-bold text-red-600 text-center mb-2">{(25 + experimentTime * 3).toFixed(0)}°C</div>
                        <div className="w-20 h-2.5 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                          <div className="h-full bg-gradient-to-r from-blue-400 via-yellow-400 to-red-600 rounded-full transition-all" style={{width: `${Math.min(experimentTime, 100)}%`}}></div>
                        </div>
                      </div>
                    )}
                    
                    {/* Completion overlay */}
                    {burnComplete && (
                      <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center rounded-lg backdrop-blur-md">
                        <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl p-10 text-center shadow-2xl border-4 border-green-500">
                          <CheckCircle className="w-28 h-28 text-green-500 mx-auto mb-5 animate-bounce"/>
                          <h4 className="text-4xl font-bold text-gray-800 mb-3">Pembakaran Selesai!</h4>
                          <p className="text-gray-600 text-xl mb-2">Etanol telah terbakar sempurna</p>
                          <p className="text-base text-blue-600 font-bold mt-2">dengan nyala api biru khas! ✨🔥</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {!burnComplete && !burning && (
                    <button onClick={handleBurn} className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-red-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:shadow-2xl transform hover:scale-105 transition-all border-2 border-red-800">
                      <Flame className="w-7 h-7 animate-pulse"/>SULUT ETANOL SEKARANG!
                    </button>
                  )}
                  {burnComplete && (
                    <button onClick={() => setStage('observation')} className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all border-2 border-purple-700">
                      Lanjut ke Observasi →
                    </button>
                  )}
                </div>
                
                <div className="space-y-4">
                  <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-300">
                    <h3 className="font-bold mb-3 flex items-center gap-2 text-lg">
                      <AlertCircle className="w-6 h-6 text-yellow-600"/>Keselamatan Kerja
                    </h3>
                    <ul className="text-sm space-y-2">
                      <li>⚠️ Gunakan cawan penguapan kaca/porselen</li>
                      <li>⚠️ Pastikan ventilasi baik</li>
                      <li>⚠️ Jaga jarak aman dari api</li>
                      <li>⚠️ Siapkan alat pemadam api</li>
                      <li>⚠️ Gunakan sarung tangan tahan panas</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-300">
                    <h3 className="font-bold mb-3 text-lg">💡 Fakta Menarik</h3>
                    <p className="text-sm mb-2">Etanol (C₂H₅OH) terbakar dengan <span className="font-bold text-blue-600 text-base">NYALA API BIRU</span> yang sangat khas!</p>
                    <p className="text-sm mb-2">🔵 Warna biru = pembakaran sempurna</p>
                    <p className="text-sm mb-2">💛 Tip kuning = suhu sangat tinggi</p>
                    <p className="text-sm">✨ Sedikit jelaga & efisiensi tinggi</p>
                  </div>
                  {burning && (
                    <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-xl p-6 border-2 border-blue-500 shadow-xl">
                      <h3 className="font-bold mb-3 text-blue-700 flex items-center gap-2 text-lg">
                        <Flame className="w-6 h-6 animate-pulse"/>Sedang Terbakar!
                      </h3>
                      <div className="w-full bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-full h-4 mb-3 overflow-hidden border-2 border-blue-300">
                        <div className="bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 h-full rounded-full transition-all animate-pulse" style={{width: `${experimentTime}%`}}></div>
                      </div>
                      <p className="text-base font-bold text-center text-blue-800">{experimentTime}% - Api Biru Berkobar 🔥</p>
                      <p className="text-xs text-center text-blue-600 mt-2">Pembakaran berlangsung dengan sempurna...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {stage === 'observation' && (
            <div className="space-y-6">
              <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-300">
                <h3 className="text-2xl font-bold mb-4">👁️ Tahap 2: Observasi</h3>
                <p className="mb-4">Centang pengamatan yang kamu lihat saat pembakaran:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {key: 'flame', title: '🔥 Nyala Api Biru', desc: 'Api berwarna biru khas'},
                    {key: 'heat', title: '🌡️ Panas', desc: 'Reaksi eksotermik'},
                    {key: 'vapor', title: '💧 Uap Air', desc: 'Terbentuk H₂O'},
                    {key: 'co2', title: '💨 Gas CO₂', desc: 'Karbon dioksida'}
                  ].map(item => (
                    <div key={item.key} onClick={() => setObservations(prev => ({...prev, [item.key]: !prev[item.key]}))} className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${observations[item.key] ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}`}>
                      <div className="flex gap-3">
                        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${observations[item.key] ? 'border-green-500 bg-green-500' : 'border-gray-400'}`}>
                          {observations[item.key] && <CheckCircle className="w-5 h-5 text-white"/>}
                        </div>
                        <div><h4 className="font-bold">{item.title}</h4><p className="text-sm text-gray-600">{item.desc}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
                {allObservationsChecked && (
                  <div className="mt-4 bg-green-100 border-2 border-green-500 rounded-lg p-4 text-center animate-pulse">
                    <p className="font-bold text-green-800">✅ Observasi Lengkap!</p>
                  </div>
                )}
                <button onClick={() => setStage('calculate')} disabled={!allObservationsChecked} className="w-full mt-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg font-bold disabled:opacity-50 hover:shadow-lg transform hover:scale-105 transition-all">
                  Lanjut Perhitungan →
                </button>
              </div>
            </div>
          )}

          {stage === 'calculate' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-300">
                <h3 className="text-xl font-bold mb-4"><Calculator className="inline w-6 h-6 mr-2"/>Tahap 3: Perhitungan Stoikiometri</h3>
                {[
                  {field: 'mr_etanol', label: '1️⃣ Mr C₂H₅OH', hint: 'Mr = 2(12) + 6(1) + 16', dep: null},
                  {field: 'mol_etanol', label: '2️⃣ mol C₂H₅OH', hint: 'mol = massa / Mr', dep: 'mr_etanol'},
                  {field: 'mol_H2O', label: '3️⃣ mol H₂O', hint: 'Perbandingan koefisien 1:3', dep: 'mol_etanol'},
                  {field: 'mass_H2O', label: '4️⃣ massa H₂O (gram)', hint: 'massa = mol × Mr (Mr H₂O = 18)', dep: 'mol_H2O'}
                ].map(q => (
                  <div key={q.field} className={`bg-white rounded-lg p-4 mb-4 border-2 transition-all ${q.dep && feedback[q.dep] !== 'correct' ? 'opacity-50' : 'hover:shadow-md'}`}>
                    <div className="flex justify-between mb-2">
                      <label className="font-semibold">{q.label}</label>
                      {feedback[q.field] === 'correct' && <CheckCircle className="w-6 h-6 text-green-500"/>}
                      {feedback[q.field] === 'wrong' && <XCircle className="w-6 h-6 text-red-500"/>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{q.hint}</p>
                    <div className="flex gap-2">
                      <input type="number" step="0.01" value={studentAnswers[q.field]} onChange={(e) => setStudentAnswers({...studentAnswers, [q.field]: e.target.value})} className="flex-1 px-3 py-2 border-2 rounded-lg focus:border-purple-500 focus:outline-none" disabled={(q.dep && feedback[q.dep] !== 'correct') || feedback[q.field] === 'correct'} placeholder="Masukkan jawaban"/>
                      <button onClick={() => checkAnswer(q.field, studentAnswers[q.field])} disabled={(q.dep && feedback[q.dep] !== 'correct') || feedback[q.field] === 'correct'} className="bg-purple-500 text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-50 hover:bg-purple-600 transition-all">
                        Cek
                      </button>
                    </div>
                    {feedback[q.field] === 'wrong' && <p className="text-red-600 text-sm mt-2 font-semibold">❌ Jawaban salah, coba lagi!</p>}
                    {feedback[q.field] === 'correct' && <p className="text-green-600 text-sm mt-2 font-semibold">✅ Benar! (+25 poin)</p>}
                  </div>
                ))}
                {allAnswersCorrect && (
                  <button onClick={() => setStage('result')} className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all">
                    Lihat Hasil Akhir 🎉
                  </button>
                )}
              </div>
              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-300">
                <h3 className="font-bold mb-3">📊 Data Referensi</h3>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="font-semibold mb-2">Massa Atom Relatif (Ar):</p>
                  <ul className="text-sm space-y-1">
                    <li>• C (Karbon) = 12</li>
                    <li>• H (Hidrogen) = 1</li>
                    <li>• O (Oksigen) = 16</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold mb-2">Massa Molekul Relatif (Mr):</p>
                  <ul className="text-sm space-y-1">
                    <li>• H₂O = 18</li>
                    <li>• CO₂ = 44</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {stage === 'result' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl p-8 text-center shadow-2xl">
                <h2 className="text-3xl font-bold mb-4">🎉 Selamat! Praktikum Berhasil!</h2>
                <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-4">
                  <p className="text-lg mb-2">Massa H₂O yang Terbentuk:</p>
                  <p className="text-6xl font-bold mb-2">{correctAnswers.mass_H2O}</p>
                  <p className="text-3xl">gram</p>
                </div>
                <div className="flex justify-center items-center gap-3 text-2xl">
                  <Award className="w-10 h-10"/>
                  <span className="font-bold">Skor Akhir: {score}/100</span>
                </div>
                {score === 100 && (
                  <p className="mt-4 text-xl font-semibold animate-pulse">⭐ Sempurna! ⭐</p>
                )}
              </div>
              <div className="bg-white rounded-xl p-6 border-2 border-gray-300">
                <h3 className="font-bold text-lg mb-3">📝 Kesimpulan:</h3>
                <p className="text-gray-700 mb-2">
                  Dari pembakaran <span className="font-bold">{ethanolMass} gram</span> etanol (C₂H₅OH) dalam cawan penguapan, dihasilkan <span className="font-bold">{correctAnswers.mass_H2O} gram</span> air (H₂O) sesuai dengan perhitungan stoikiometri berdasarkan persamaan reaksi.
                </p>
                <p className="text-gray-700 mb-2">
                  Reaksi pembakaran etanol merupakan reaksi eksotermik yang menghasilkan panas, cahaya (nyala api biru), CO₂, dan H₂O.
                </p>
                <p className="text-gray-700">
                  <span className="font-bold text-blue-600">Nyala api biru</span> menunjukkan pembakaran sempurna dengan efisiensi tinggi dan sedikit jelaga.
                </p>
              </div>
              <button onClick={() => {setStage('intro'); setEthanolMass(''); setStudentAnswers({mr_etanol: '', mol_etanol: '', mol_H2O: '', mass_H2O: ''}); setFeedback({}); setScore(0); setBurning(false); setBurnComplete(false); setExperimentTime(0);}} className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all">
                🔄 Ulangi Praktikum
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EthanolCombustionLab;