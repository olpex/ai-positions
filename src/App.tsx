/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ArrowRight, 
  Info, 
  TrendingUp, 
  AlertTriangle,
  X,
  Plus,
  Zap,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { sectors, newProfessions, softSkills, type ProfessionInfo } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SectorDetails = ({ sector, onClose }: { sector: ProfessionInfo; onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        className="relative w-full max-w-2xl bg-white border-2 border-slate-900 shadow-[20px_20px_0px_0px_rgba(15,23,42,0.1)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b-2 border-slate-900 p-6 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black uppercase tracking-tighter">{sector.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
          <section className="border-l-4 border-slate-900 pl-6 py-2">
            <p className="text-lg text-slate-700 leading-relaxed font-serif italic">
              {sector.description}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Ключові ролі</h3>
              <ul className="space-y-2">
                {sector.keyRoles.map((role) => (
                  <li key={role} className="flex items-center gap-2 text-slate-700 text-sm font-bold uppercase tracking-tight">
                    <span className="w-1.5 h-1.5 bg-slate-900" />
                    {role}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Показники впливу</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1">
                    <span>Автоматизація</span>
                    <span>{sector.automationLevel}%</span>
                  </div>
                  <div className="h-4 border border-slate-900 bg-slate-100 p-0.5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${sector.automationLevel}%` }}
                      className="h-full bg-slate-900"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1">
                    <span>Посилення</span>
                    <span>{sector.augmentationLevel}%</span>
                  </div>
                  <div className="h-4 border border-slate-900 bg-slate-100 p-0.5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${sector.augmentationLevel}%` }}
                      className="h-full bg-slate-900 opacity-50"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Практичне використання</h3>
            <div className="grid gap-2">
              {sector.applications.map((app) => (
                <div key={app} className="p-3 border border-slate-200 text-sm text-slate-700 bg-slate-50">
                  {app}
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<ProfessionInfo | null>(null);

  const filteredSectors = useMemo(() => {
    return sectors.filter(s => 
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.keyRoles.some(role => role.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm]);

  const getTagStyle = (id: string) => {
    switch(id) {
      case 'it': return 'bg-accent-blue text-accent-blue-text';
      case 'creative': return 'bg-accent-purple text-accent-purple-text';
      case 'medical': return 'bg-accent-red text-accent-red-text';
      case 'finance': return 'bg-accent-emerald text-accent-emerald-text';
      case 'legal': return 'bg-slate-100 text-slate-700';
      case 'service': return 'bg-accent-amber text-accent-amber-text';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen p-8 flex flex-col gap-10 max-w-[1440px] mx-auto">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-slate-900 pb-6 gap-6">
        <div className="space-y-1">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-slate-500">Дослідження ринку праці 2024</p>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">
            Штучний Інтелект <br /> Використання ШІ
          </h1>
        </div>
        <div className="md:text-right">
          <p className="text-sm md:text-lg italic font-serif leading-snug max-w-md text-slate-600">
            «ШІ не замінить вас. Вас замінить людина, яка вміє використовувати ШІ»
          </p>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Main Section */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Search Bar - Integrated in flow */}
          <div className="flex items-center border-2 border-slate-900 bg-white p-1">
            <div className="px-4 text-slate-400">
              <Search size={20} />
            </div>
            <input 
              type="text"
              placeholder="ПОШУК СФЕРИ ЧИ ПРОФЕСІЇ..."
              className="flex-1 py-3 text-xs md:text-sm font-bold uppercase tracking-widest bg-transparent focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sectors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSectors.map((sector, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={sector.id}
                  onClick={() => setSelectedSector(sector)}
                  className="geometric-card cursor-pointer group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h2 className="text-lg font-black uppercase tracking-tighter leading-tight group-hover:text-slate-600 transition-colors">
                        {String(index + 1).padStart(2, '0')}. {sector.title}
                      </h2>
                      <span className={cn("label-tag", getTagStyle(sector.id))}>
                        {sector.automationLevel > 50 ? 'ВИСОКИЙ' : 'ПОМІРНИЙ'} ВПЛИВ
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 line-clamp-3">
                      {sector.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {sector.keyRoles.map(role => (
                      <span key={role} className="sub-tag">
                        {role}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredSectors.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-300">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Нічого не знайдено</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-8">
          
          {/* New Professions section */}
          <section className="bg-slate-900 text-white p-8 flex-1 border border-slate-900 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-8 pb-4 border-b border-slate-800 flex items-center gap-2">
              <Zap size={14} className="text-blue-400" /> Нові Професії 2024
            </h3>
            <ul className="space-y-8">
              {newProfessions.map((prof, idx) => (
                <li key={idx}>
                  <p className="font-bold text-xl leading-tight uppercase tracking-tighter mb-1">{prof.title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">{prof.description}</p>
                </li>
              ))}
            </ul>
            
            <div className="mt-12 pt-8 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Зміна навичок</h3>
              <div className="space-y-4">
                {softSkills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500"></div>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-300">{skill}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Forecast section */}
          <section className="bg-slate-200 p-8 border border-slate-300">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-3 text-slate-500">Прогноз 2025</h3>
            <p className="text-sm font-bold leading-tight uppercase tracking-tight text-slate-800">
              Перехід від ручного виконання рутини до системного управління алгоритмами.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-500">STATUS: ACTIVE</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map(i => <div key={i} className="w-4 h-1 bg-slate-900 odd:opacity-20" />)}
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Footer */}
      <footer className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-[0.4em] text-slate-400 pt-10 border-t border-slate-200 gap-4 text-center">
        <span>Ukrainian AI Research Initiative</span>
        <span>© 2024 Сфера Використання ШІ</span>
        <span>Report No. 882-AI-2024</span>
      </footer>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSector && (
          <SectorDetails 
            sector={selectedSector} 
            onClose={() => setSelectedSector(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
