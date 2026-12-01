import React, { useState, useEffect } from 'react';
import {
  Settings,
  Zap,
  Wrench,
  Sliders,
  CheckCircle2,
  Sun,
  CloudRain,
  Plus,
  Minus,
  Check,
  Lightbulb,
  ClipboardCheck,
  Copy,
  AlertTriangle,
  AlertCircle,
  Sparkles,
  Trophy,
  History,
  ChevronDown,
  ChevronUp,
  Calendar
} from 'lucide-react';

// Dati iniziali dei componenti della bici con ultima manutenzione effettuata
const INITIAL_COMPONENTS = [
  {
    id: 'fork',
    name: 'Forcella Fox 36 Factory',
    wear: 84,
    currentValue: 42,
    maxValue: 50,
    unit: 'ore effettive',
    stepOnRide: 4,
    metric: '42 / 50 ore effettive',
    factor: '+25% usura stimata per fango & discesa',
    costRisk: 'Service foderi: ~60€ (evita danno steli da 350€)',
    lastMaintenanceDate: '12 Ott 2026',
    lastMaintenanceDetail: 'Service 50h: cambio olio foderi e parapolveri SKF'
  },
  {
    id: 'chain',
    name: 'Catena SRAM GX Eagle',
    wear: 72,
    currentValue: 1080,
    maxValue: 1500,
    unit: 'km pesati',
    stepOnRide: 150,
    metric: '1.080 / 1.500 km pesati',
    factor: 'Allungamento stimato 0.65% (soglia 0.75%)',
    costRisk: 'Sostituzione catena: 35€ (salva pacco pignoni da 180€)',
    lastMaintenanceDate: '28 Set 2026',
    lastMaintenanceDetail: 'Sostituzione catena nuova + sgrassaggio pignoni'
  },
  {
    id: 'brakes',
    name: 'Pastiglie Freno Ant. (Sinterizzate)',
    wear: 45,
    currentValue: 11200,
    maxValue: 25000,
    unit: 'm D-',
    stepOnRide: 1750,
    metric: '11.200 / 25.000 m D-',
    factor: 'Consumo normale su terreno misto',
    costRisk: 'Cambio pastiglie: 22€',
    lastMaintenanceDate: '04 Nov 2026',
    lastMaintenanceDetail: 'Pastiglie Galfer Viola + pulizia pistoncini pinza'
  },
  {
    id: 'shock',
    name: 'Ammortizzatore Fox Float X2',
    wear: 30,
    currentValue: 30,
    maxValue: 100,
    unit: 'ore effettive',
    stepOnRide: 7,
    metric: '30 / 100 ore effettive',
    factor: 'Revisionato 2 mesi fa',
    costRisk: 'Service completo: 130€',
    lastMaintenanceDate: '19 Set 2026',
    lastMaintenanceDetail: 'Revisione completa idraulica e tenute aria'
  }
];

// Storico cronologico delle manutenzioni
const INITIAL_MAINTENANCE_HISTORY = [
  {
    id: 'm1',
    date: '04 Nov 2026',
    componentName: 'Pastiglie Freno Ant.',
    detail: 'Pastiglie Galfer Viola + pulizia pistoncini pinza'
  },
  {
    id: 'm2',
    date: '12 Ott 2026',
    componentName: 'Forcella Fox 36 Factory',
    detail: 'Service 50h: cambio olio foderi e parapolveri SKF'
  },
  {
    id: 'm3',
    date: '28 Set 2026',
    componentName: 'Catena SRAM GX Eagle',
    detail: 'Sostituzione catena nuova + sgrassaggio pignoni'
  },
  {
    id: 'm4',
    date: '19 Set 2026',
    componentName: 'Ammortizzatore Fox Float X2',
    detail: 'Revisione completa idraulica e tenute aria'
  }
];

// Configurazioni preimpostate 1-Tap (Asciutto, Bagnato, Gara)
const INITIAL_PRESETS = {
  dry: {
    label: 'Asciutto / Park',
    frontPsi: 1.55,
    rearPsi: 1.75,
    forkPsi: '86 PSI',
    forkRebound: '8 click da chiuso',
    forkComp: '4 click da chiuso',
    shockPsi: '195 PSI',
    shockRebound: '6 click da chiuso',
    notes: 'Setup ottimale per sponde veloci e fondi compatti (es. Fai della Paganella).'
  },
  wet: {
    label: 'Bagnato / Fango',
    frontPsi: 1.35,
    rearPsi: 1.55,
    forkPsi: '82 PSI',
    forkRebound: '10 click da chiuso (+veloce)',
    forkComp: '2 click da chiuso (+morbida)',
    shockPsi: '188 PSI',
    shockRebound: '8 click da chiuso',
    notes: 'Pressioni ridotte per grip su radici bagnate e compressione aperta.'
  },
  race: {
    label: 'Setup Gara / Race Day',
    frontPsi: 1.65,
    rearPsi: 1.85,
    forkPsi: '92 PSI',
    forkRebound: '7 click da chiuso (+controllo)',
    forkComp: '6 click da chiuso (+sostegno)',
    shockPsi: '205 PSI',
    shockRebound: '5 click da chiuso',
    notes: 'Assetto sostenuto per alte velocità, impatti forti su pietraie e protezione cerchi.'
  }
};

export default function App() {
  // Navigazione a 3 tab ('wear' | 'setup' | 'beta')
  const [currentTab, setCurrentTab] = useState('wear');

  // Stato Tab 1: Usura Smart & Sync Strava
  const [rideCount, setRideCount] = useState(14);
  const [lastRideNote, setLastRideNote] = useState(
    'Paganella Trail (28 km • 1.350m D- • Fango)'
  );
  const [components, setComponents] = useState(INITIAL_COMPONENTS);
  const [maintenanceHistory, setMaintenanceHistory] = useState(
    INITIAL_MAINTENANCE_HISTORY
  );
  const [showHistory, setShowHistory] = useState(false);

  // Stato Tab 2: Setup 1-Tap
  const [activePreset, setActivePreset] = useState('dry');
  const [presets, setPresets] = useState(INITIAL_PRESETS);

  // Stato Tab 3: Attiva Bici (Form Validazione & Log Team)
  const [leadName, setLeadName] = useState('');
  const [leadBike, setLeadBike] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadPay, setLeadPay] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [leads, setLeads] = useState([]);
  const [showAdminLog, setShowAdminLog] = useState(false);

  // Stato Notifica Toast
  const [toastMsg, setToastMsg] = useState(null);

  // Funzione helper per mostrare notifiche temporanee
  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  // Caricamento lead salvati in localStorage all'avvio
  useEffect(() => {
    try {
      const saved = localStorage.getItem('gear_oracle_leads');
      if (saved) {
        setLeads(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Errore lettura localStorage:', e);
    }
  }, []);

  // Simulazione importazione uscita Strava con impatto meteo/dislivello
  const handleSimulateStravaRide = () => {
    setRideCount((prev) => prev + 1);
    setLastRideNote('Uscita Enduro Pioggia (32 km • 1.500m D- • Fango)');
    setComponents((prev) =>
      prev.map((c) => {
        const nextValue = Math.min(c.maxValue, c.currentValue + c.stepOnRide);
        const nextWear = Math.min(100, Math.round((nextValue / c.maxValue) * 100));
        const formattedCurr = nextValue.toLocaleString('it-IT');
        const formattedMax = c.maxValue.toLocaleString('it-IT');

        return {
          ...c,
          currentValue: nextValue,
          wear: nextWear,
          metric: `${formattedCurr} / ${formattedMax} ${c.unit}`
        };
      })
    );
    triggerToast('⚡ Uscita Strava importata: usura aggiornata (+fango)!');
    if (currentTab !== 'wear') {
      setCurrentTab('wear');
    }
  };

  // Azzeramento singolo componente 1-Tap con aggiornamento ultima manutenzione e storico
  const handleResetMaintenance = (id) => {
    const todayFormatted = '01 Dic 2026';
    const targetComp = components.find((c) => c.id === id);
    if (!targetComp) return;

    const newDetail = 'Reset e controllo completo registrato da app';

    setComponents((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              currentValue: 0,
              wear: 0,
              metric: `0 / ${c.maxValue.toLocaleString('it-IT')} ${c.unit} (Appena revisionato)`,
              factor: 'Manutenzione registrata oggi con 1 click',
              lastMaintenanceDate: todayFormatted,
              lastMaintenanceDetail: newDetail
            }
          : c
      )
    );

    setMaintenanceHistory((prev) => [
      {
        id: `m-${Date.now()}`,
        date: todayFormatted,
        componentName: targetComp.name,
        detail: newDetail
      },
      ...prev
    ]);

    triggerToast(`✅ ${targetComp.name} revisionata (${todayFormatted})!`);
  };

  // Cambio preset Asciutto/Bagnato/Gara
  const handleSelectPreset = (key) => {
    setActivePreset(key);
    triggerToast(`🎛️ Setup "${presets[key].label}" caricato!`);
  };

  // Regolazione fine pressione gomma anteriore (+/- 0.05 bar)
  const handleAdjustFrontPsi = (delta) => {
    setPresets((prev) => {
      const currentVal = prev[activePreset].frontPsi;
      const nextVal = Math.round(Math.max(1.0, Math.min(2.5, currentVal + delta)) * 100) / 100;
      return {
        ...prev,
        [activePreset]: {
          ...prev[activePreset],
          frontPsi: nextVal
        }
      };
    });
  };

  // Regolazione fine pressione gomma posteriore (+/- 0.05 bar)
  const handleAdjustRearPsi = (delta) => {
    setPresets((prev) => {
      const currentVal = prev[activePreset].rearPsi;
      const nextVal = Math.round(Math.max(1.2, Math.min(2.8, currentVal + delta)) * 100) / 100;
      return {
        ...prev,
        [activePreset]: {
          ...prev[activePreset],
          rearPsi: nextVal
        }
      };
    });
  };

  // Invio form di validazione Beta
  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadContact.trim()) return;

    const newEntry = {
      date: new Date().toLocaleString('it-IT'),
      name: leadName.trim(),
      bike: leadBike.trim() || 'Non specificata',
      contact: leadContact.trim(),
      willingToPay: leadPay
    };

    const updatedLeads = [...leads, newEntry];
    setLeads(updatedLeads);
    try {
      localStorage.setItem('gear_oracle_leads', JSON.stringify(updatedLeads));
    } catch (err) {
      console.error('Errore salvataggio localStorage:', err);
    }

    setIsSubmitted(true);
    setLeadName('');
    setLeadBike('');
    setLeadContact('');
    setLeadPay(false);
    triggerToast('🎉 Richiesta inviata! Sei in lista per la Beta.');
  };

  // Copia log segnali negli appunti
  const handleCopyLeads = () => {
    const text = leads
      .map(
        (l, i) =>
          `${i + 1}. ${l.name} | Bici: ${l.bike} | Contatto: ${l.contact} | Piano Pro 3.99€: ${
            l.willingToPay ? 'SÌ' : 'NO'
          } (${l.date})`
      )
      .join('\n');
    navigator.clipboard?.writeText(text || 'Nessun dato raccolto');
    triggerToast('📋 Dati copiati negli appunti!');
  };

  const activeSetupData = presets[activePreset];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-0 sm:p-4 text-slate-900 font-sans">
      {/* Frame stile smartphone centrato */}
      <div className="w-full max-w-md bg-slate-50 min-h-screen sm:min-h-[820px] sm:max-h-[850px] sm:rounded-[2.5rem] sm:border-[8px] sm:border-slate-800 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* 1. Header Scuro */}
        <header className="bg-slate-900 text-white px-5 pt-6 pb-4 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                Beta MVP
              </span>
              <span className="text-xs text-slate-400">Strava Sync Attivo</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
              <Settings className="w-5 h-5 text-emerald-400" />
              Gear Oracle
            </h1>
          </div>

          <button
            onClick={handleSimulateStravaRide}
            className="bg-orange-500 hover:bg-orange-600 active:scale-95 transition text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-current" />
            Simula Uscita
          </button>
        </header>

        {/* 2. Sub-bar bici selezionata e contatore uscite */}
        <div className="bg-slate-800 text-slate-200 px-5 py-2.5 text-xs flex items-center justify-between border-b border-slate-700 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white">Santa Cruz Bronson (Enduro)</span>
          </div>
          <span className="text-slate-400 font-mono">{rideCount} uscite sync</span>
        </div>

        {/* Contenuto Scrollabile */}
        <main className="flex-1 overflow-y-auto p-4 pb-24">
          
          {/* TAB 1: USURA SMART */}
          {currentTab === 'wear' && (
            <div>
              {/* Banner ultima attività importata */}
              <div className="bg-slate-900 text-white rounded-2xl p-3.5 mb-4 flex items-center justify-between shadow-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    Ultima attività importata
                  </p>
                  <p className="text-xs font-semibold mt-0.5">{lastRideNote}</p>
                </div>
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <div className="flex items-center justify-between mb-2.5 px-1">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Stato Componenti Pesato
                </h2>
                <span className="text-[11px] text-slate-400">Algoritmo Meteo + Dislivello</span>
              </div>

              {/* Lista dei 4 componenti */}
              {components.map((c) => {
                const isDanger = c.wear >= 80;
                const isWarn = c.wear >= 60 && c.wear < 80;

                const barColor = isDanger
                  ? 'bg-red-500'
                  : isWarn
                  ? 'bg-amber-500'
                  : 'bg-emerald-500';

                const badgeColor = isDanger
                  ? 'bg-red-100 text-red-700'
                  : isWarn
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-emerald-100 text-emerald-700';

                const statusText = isDanger
                  ? 'INTERVENTO URGENTE'
                  : isWarn
                  ? 'CONTROLLARE PRESTO'
                  : 'OTTIMO STATO';

                return (
                  <div
                    key={c.id}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 mb-3"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}
                        >
                          {isDanger ? (
                            <AlertCircle className="w-3 h-3" />
                          ) : isWarn ? (
                            <AlertTriangle className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          {statusText}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm mt-1">{c.name}</h3>
                      </div>
                      <span
                        className={`font-mono font-extrabold text-base ${
                          isDanger ? 'text-red-600' : 'text-slate-700'
                        }`}
                      >
                        {c.wear}%
                      </span>
                    </div>

                    {/* Barra di avanzamento */}
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden my-2.5">
                      <div
                        className={`${barColor} h-full rounded-full transition-all duration-500`}
                        style={{ width: `${c.wear}%` }}
                      />
                    </div>

                    {/* Dettagli metriche e rischio economico */}
                    <div className="text-xs text-slate-600 space-y-1.5">
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-800">{c.metric}</span>
                      </div>
                      <p className="text-[11px] text-slate-500">{c.factor}</p>

                      {/* Indicatore Ultima Manutenzione Fatta */}
                      <div className="bg-indigo-50/80 border border-indigo-100 rounded-lg px-2.5 py-1.5 flex items-start gap-2">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <div className="text-[11px] leading-snug">
                          <span className="font-bold text-indigo-950">
                            Ultima man.: {c.lastMaintenanceDate}
                          </span>
                          <span className="text-indigo-800 block">{c.lastMaintenanceDetail}</span>
                        </div>
                      </div>

                      <p className="text-[11px] font-medium text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{c.costRisk}</span>
                      </p>
                    </div>

                    {/* Pulsante Reset 1-Tap */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => handleResetMaintenance(c.id)}
                        className="text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 active:scale-95 transition px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Ho fatto manutenzione (Reset)
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Storico Espandibile Ultime Manutenzioni */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mt-4">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <History className="w-4 h-4 text-slate-600" />
                    <span className="text-xs font-extrabold text-slate-800">
                      Storico Manutenzioni ({maintenanceHistory.length})
                    </span>
                  </div>
                  {showHistory ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {showHistory && (
                  <div className="px-4 pb-3.5 pt-1 border-t border-slate-100 space-y-2.5">
                    {maintenanceHistory.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-2 text-xs pt-2 border-t border-slate-100 first:border-t-0 first:pt-1"
                      >
                        <div>
                          <p className="font-bold text-slate-800">{item.componentName}</p>
                          <p className="text-[11px] text-slate-500">{item.detail}</p>
                        </div>
                        <span className="text-[10px] font-mono font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded shrink-0">
                          {item.date}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: SETUP 1-TAP */}
          {currentTab === 'setup' && (
            <div>
              <div className="mb-3">
                <h2 className="text-base font-extrabold text-slate-900">Cruscotto Setup Rapido</h2>
                <p className="text-xs text-slate-500">
                  Zero fogli Excel o note sparse: cambia assetto in 1 tap prima di scendere.
                </p>
              </div>

              {/* Selettore rapido 3 pulsanti (Asciutto, Bagnato, Gara) */}
              <div className="grid grid-cols-3 gap-1.5 bg-slate-200/80 p-1 rounded-xl mb-4">
                <button
                  onClick={() => handleSelectPreset('dry')}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                    activePreset === 'dry'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Asciutto</span>
                </button>
                <button
                  onClick={() => handleSelectPreset('wet')}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                    activePreset === 'wet'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <CloudRain className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                  <span>Bagnato</span>
                </button>
                <button
                  onClick={() => handleSelectPreset('race')}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                    activePreset === 'race'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Trophy
                    className={`w-3.5 h-3.5 shrink-0 ${
                      activePreset === 'race' ? 'text-slate-950' : 'text-amber-600'
                    }`}
                  />
                  <span>Gara</span>
                </button>
              </div>

              {/* Banner Preset Attivo */}
              {activePreset === 'race' && (
                <div className="bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2.5 mb-3 flex items-center gap-2.5">
                  <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                  <div className="text-xs">
                    <span className="font-extrabold text-amber-950 block">
                      Modalità Race Day Attiva
                    </span>
                    <span className="text-[11px] text-amber-900">
                      Supporto extra a metà corsa e protezione anti-stallonamento.
                    </span>
                  </div>
                </div>
              )}

              {/* Card Pressione Gomme */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                  Pressione Gomme (Tubeless)
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <span className="text-[11px] text-slate-500 block">Anteriore</span>
                    <span className="text-lg font-black text-slate-900 block my-1">
                      {activeSetupData.frontPsi.toFixed(2)} bar
                    </span>
                    <div className="flex justify-center gap-2 mt-1">
                      <button
                        onClick={() => handleAdjustFrontPsi(-0.05)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        aria-label="Riduci pressione anteriore"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleAdjustFrontPsi(0.05)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        aria-label="Aumenta pressione anteriore"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <span className="text-[11px] text-slate-500 block">Posteriore</span>
                    <span className="text-lg font-black text-slate-900 block my-1">
                      {activeSetupData.rearPsi.toFixed(2)} bar
                    </span>
                    <div className="flex justify-center gap-2 mt-1">
                      <button
                        onClick={() => handleAdjustRearPsi(-0.05)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        aria-label="Riduci pressione posteriore"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleAdjustRearPsi(0.05)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        aria-label="Aumenta pressione posteriore"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Sospensioni */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                  Sospensioni (Click & PSI)
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                    <div>
                      <span className="font-bold text-slate-800 block">Forcella Fox 36</span>
                      <span className="text-slate-500 text-[11px]">
                        Ritorno: {activeSetupData.forkRebound} • Comp: {activeSetupData.forkComp}
                      </span>
                    </div>
                    <span className="font-mono font-extrabold bg-slate-900 text-white px-2.5 py-1 rounded-lg">
                      {activeSetupData.forkPsi}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-800 block">Ammortizzatore X2</span>
                      <span className="text-slate-500 text-[11px]">
                        Ritorno: {activeSetupData.shockRebound}
                      </span>
                    </div>
                    <span className="font-mono font-extrabold bg-slate-900 text-white px-2.5 py-1 rounded-lg">
                      {activeSetupData.shockPsi}
                    </span>
                  </div>
                </div>
              </div>

              {/* Box verde nota rapida */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900">
                <strong>Nota rapida:</strong> {activeSetupData.notes}
              </div>
            </div>
          )}

          {/* TAB 3: ATTIVA BICI (Validation Signal Capture) */}
          {currentTab === 'beta' && (
            <div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                  Accesso Anticipato
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 mt-2">
                  Collega la tua vera bici
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Stiamo attivando i primi 20 profili reali collegati a Strava/Garmin per la stagione MTB. Inserisci i tuoi dati per ricevere il report d'usura gratuito della tua bici.
                </p>

                {isSubmitted ? (
                  <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-2">
                    <p className="text-sm font-bold text-emerald-900">
                      ✅ Profilo prenotato con successo!
                    </p>
                    <p className="text-xs text-emerald-700">
                      Ti contatteremo a breve per collegare il tuo account Strava e importare i componenti.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-2 text-xs font-bold underline text-emerald-800 cursor-pointer"
                    >
                      Registra un'altra bici
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="mt-4 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nome o Nickname *
                      </label>
                      <input
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Es. Marco R."
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Modello Bici principale
                      </label>
                      <input
                        type="text"
                        value={leadBike}
                        onChange={(e) => setLeadBike(e.target.value)}
                        placeholder="Es. Trek Slash / Specialized Stumpjumper"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email o Link Profilo Strava *
                      </label>
                      <input
                        type="text"
                        required
                        value={leadContact}
                        onChange={(e) => setLeadContact(e.target.value)}
                        placeholder="nome@email.it oppure strava.com/athletes/..."
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200 cursor-pointer mt-2">
                      <input
                        type="checkbox"
                        checked={leadPay}
                        onChange={(e) => setLeadPay(e.target.checked)}
                        className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-[11px] text-slate-700 leading-snug">
                        <strong>Interesse Piano Pro (3,99€/mese):</strong> Spunta se saresti disposto a pagare per sync automatico illimitato, storico multi-bici e alert sospensioni avanzati.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 active:scale-[0.98] transition text-white font-bold text-xs py-3 rounded-xl shadow-md mt-2 cursor-pointer"
                    >
                      Richiedi Attivazione Gratuita
                    </button>
                  </form>
                )}
              </div>

              {/* Sezione Nascosta Log Segnali per Team UniTN */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowAdminLog(!showAdminLog)}
                  className="text-[11px] text-slate-400 hover:text-slate-600 underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  Modalità Team UniTN: Log Segnali Raccolti ({leads.length})
                </button>

                {showAdminLog && (
                  <div className="mt-3 bg-slate-900 text-slate-200 p-3.5 rounded-xl text-left text-[11px]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-emerald-400">
                        Segnali salvati su questo dispositivo: {leads.length}
                      </span>
                      <button
                        onClick={handleCopyLeads}
                        className="bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        Copia tutto
                      </button>
                    </div>

                    {leads.length === 0 ? (
                      <p className="text-slate-400">Nessun ciclista registrato finora.</p>
                    ) : (
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {leads.map((l, i) => (
                          <div key={i} className="border-t border-slate-800 py-1.5">
                            <strong>
                              {i + 1}. {l.name}
                            </strong>{' '}
                            ({l.bike})
                            <br />
                            Contatto: {l.contact} |{' '}
                            <span
                              className={
                                l.willingToPay ? 'text-emerald-400 font-bold' : 'text-slate-400'
                              }
                            >
                              Pro 3,99€: {l.willingToPay ? 'SÌ' : 'NO'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Toast Notification */}
        {toastMsg && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-xl border border-slate-700 z-50 whitespace-nowrap">
            {toastMsg}
          </div>
        )}

        {/* 3. Barra di navigazione inferiore */}
        <nav className="bg-white border-t border-slate-200 px-2 py-2 flex justify-around items-center shrink-0 absolute bottom-0 w-full">
          <button
            onClick={() => setCurrentTab('wear')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
              currentTab === 'wear'
                ? 'text-emerald-600 font-bold'
                : 'text-slate-400 hover:text-slate-600 font-medium'
            }`}
          >
            <Wrench className="w-5 h-5" />
            <span className="text-[11px]">Usura Smart</span>
          </button>

          <button
            onClick={() => setCurrentTab('setup')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
              currentTab === 'setup'
                ? 'text-emerald-600 font-bold'
                : 'text-slate-400 hover:text-slate-600 font-medium'
            }`}
          >
            <Sliders className="w-5 h-5" />
            <span className="text-[11px]">Setup 1-Tap</span>
          </button>

          <button
            onClick={() => setCurrentTab('beta')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
              currentTab === 'beta'
                ? 'text-emerald-600 font-bold'
                : 'text-slate-400 hover:text-slate-600 font-medium'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-[11px]">Attiva Bici</span>
          </button>
        </nav>
      </div>
    </div>
  );
}