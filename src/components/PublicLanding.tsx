import React, { useState } from 'react';
import { Search, Package, MapPin, Truck, CheckCircle2, Clock, Info, ChevronRight, Phone, Mail, Globe, Facebook, Instagram, Twitter } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface PublicLandingProps {
  orders: Order[];
}

export default function PublicLanding({ orders }: PublicLandingProps) {
  const [searchResi, setSearchResi] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      const order = orders.find(o => o.resi.toLowerCase() === searchResi.toLowerCase());
      setFoundOrder(order || null);
      setIsSearching(false);
      if (!order) {
        alert('Nomor Resi tidak ditemukan');
      }
    }, 800);
  };

  const maskName = (name: string) => {
    if (!name) return '';
    if (name.length <= 2) return name;
    return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
  };

  const formatDateTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toISOString().split('T')[0],
      time: date.toTimeString().split(' ')[0]
    };
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Package className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-2xl font-black text-blue-600 tracking-tighter italic">APM</h1>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Logistics</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['BERANDA', 'TENTANG KAMI', 'CEK RESI', 'KARIR', 'KONTAK'].map((item) => (
              <button 
                key={item} 
                className={cn(
                  "text-xs font-black tracking-widest hover:text-blue-600 transition-colors",
                  item === 'CEK RESI' ? "text-blue-600" : "text-slate-800"
                )}
              >
                {item}
              </button>
            ))}
          </nav>

          <button className="md:hidden p-2">
            <Search className="w-6 h-6 text-slate-600" />
          </button>
        </div>
      </header>

      {/* Hero / Search Section */}
      {!foundOrder && (
        <section className="py-20 bg-slate-50 border-b border-slate-100">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Lacak Kiriman Anda</h2>
            <p className="text-slate-500 mb-10 text-lg">Masukkan nomor resi untuk mengetahui status pengiriman paket secara real-time.</p>
            
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Masukkan Nomor Resi (Contoh: JP1234567890)"
                className="w-full pl-14 pr-36 py-6 rounded-2xl bg-white border-2 border-slate-200 focus:border-blue-600 outline-none shadow-2xl shadow-blue-900/5 text-xl font-bold transition-all"
                value={searchResi}
                onChange={e => setSearchResi(e.target.value)}
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
              <button 
                type="submit"
                disabled={isSearching}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-black transition-all disabled:opacity-50"
              >
                {isSearching ? 'MENCARI...' : 'CEK RESI'}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Tracking Result Section (Dark Theme) */}
      <AnimatePresence>
        {foundOrder && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#1a1c1e] py-12 min-h-[calc(100vh-80px)]"
          >
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex justify-between items-center mb-8">
                <button 
                  onClick={() => setFoundOrder(null)}
                  className="text-slate-400 hover:text-white flex items-center gap-2 font-bold transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" /> Kembali ke Pencarian
                </button>
                <div className="flex gap-4">
                  <button className="px-4 py-2 bg-blue-600 text-white text-xs font-black rounded uppercase tracking-widest">Cetak Resi</button>
                </div>
              </div>

              {/* Pengiriman Header */}
              <div className="bg-[#2d5a88] px-4 py-2 text-white font-bold text-sm mb-0.5">
                Pengiriman
              </div>
              
              {/* Main Info Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-white text-xs">
                  <thead>
                    <tr className="bg-[#26282b]">
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">No. AWB</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">No. Reff</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Tanggal Pengiriman</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Asal</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Tujuan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.resi}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.reffNo || '-'}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.createdAt.split('T')[0]}</td>
                      <td className="border border-slate-700 p-3 font-medium uppercase">{foundOrder.senderCity} ({foundOrder.senderPostalCode})</td>
                      <td className="border border-slate-700 p-3 font-medium uppercase">{foundOrder.receiverCity} ({foundOrder.receiverPostalCode})</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Service Info Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-white text-xs">
                  <thead>
                    <tr className="bg-[#26282b]">
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Servis</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Tipe</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Koli</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Berat</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Harga</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-700 p-3 font-medium">LTL</td>
                      <td className="border border-slate-700 p-3 font-medium">PAKET</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.koli || 1}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.weight.toFixed(2)} KG</td>
                      <td className="border border-slate-700 p-3 font-medium text-blue-400 font-bold">Rp {foundOrder.totalShipping.toLocaleString('id-ID')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Sender/Receiver Table */}
              <div className="overflow-x-auto mb-10">
                <table className="w-full border-collapse text-white text-xs">
                  <thead>
                    <tr className="bg-[#26282b]">
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider w-1/2">Pengirim</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider w-1/2">Penerima</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-700 p-3 font-medium">{maskName(foundOrder.senderName)}</td>
                      <td className="border border-slate-700 p-3 font-medium">{maskName(foundOrder.receiverName)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Status Penerima Header */}
              <div className="bg-[#2d5a88] px-4 py-2 text-white font-bold text-sm mb-0.5">
                Status Penerima
              </div>

              {/* Delivery Status Table */}
              <div className="overflow-x-auto mb-12">
                <table className="w-full border-collapse text-white text-xs">
                  <thead>
                    <tr className="bg-[#26282b]">
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Status Pengiriman</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Nama Penerima</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Tanggal Diterima</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Waktu Diterima</th>
                      <th className="border border-slate-700 p-3 text-left font-bold uppercase tracking-wider">Perantara Penerima</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-700 p-3 font-bold text-emerald-400">{foundOrder.currentStatus === 'Delivered' ? 'TERKIRIM' : foundOrder.currentStatus.toUpperCase()}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.podReceiverName || '-'}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.currentStatus === 'Delivered' ? formatDateTime(foundOrder.logs[foundOrder.logs.length-1].timestamp).date : '-'}</td>
                      <td className="border border-slate-700 p-3 font-medium">{foundOrder.currentStatus === 'Delivered' ? formatDateTime(foundOrder.logs[foundOrder.logs.length-1].timestamp).time : '-'}</td>
                      <td className="border border-slate-700 p-3 font-medium uppercase">{foundOrder.currentStatus === 'Delivered' ? 'KARYAWAN' : '-'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Riwayat Pengiriman */}
              <div className="text-center mb-10">
                <h3 className="text-white text-xl font-bold">Riwayat Pengiriman</h3>
              </div>

              {/* Progress Stepper */}
              <div className="relative flex w-full mb-20 px-4">
                {[
                  { label: 'DITERIMA CABANG', status: ['Picked Up', 'At Drop Point'] },
                  { label: 'SEDANG PROSES', status: ['In Transit'] },
                  { label: 'PROSES PENGIRIMAN', status: ['Arrived at Gateway', 'Out for Delivery'] },
                  { label: 'SAMPAI DITUJUAN', status: ['Delivered'] }
                ].map((step, i, arr) => {
                  const isCompleted = foundOrder.logs.some(l => step.status.includes(l.status));
                  
                  // Find last completed index manually for compatibility
                  let lastCompletedIndex = -1;
                  for (let j = arr.length - 1; j >= 0; j--) {
                    if (foundOrder.logs.some(l => arr[j].status.includes(l.status))) {
                      lastCompletedIndex = j;
                      break;
                    }
                  }
                  const isLastCompleted = i === lastCompletedIndex;
                  
                  return (
                    <div key={i} className="flex-1 relative">
                      <div className={cn(
                        "h-2 w-full transition-colors duration-500",
                        isCompleted ? "bg-emerald-500" : "bg-slate-700",
                        i === 0 ? "rounded-l-full" : "",
                        i === arr.length - 1 ? "rounded-r-full" : ""
                      )} />
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-center w-full">
                        <p className={cn(
                          "text-[10px] font-black tracking-widest",
                          isCompleted ? "text-emerald-400" : "text-slate-500"
                        )}>
                          {step.label}
                        </p>
                      </div>
                      {isLastCompleted && (
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg shadow-emerald-500/50 animate-pulse" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Detailed Logs (Optional but good for UX) */}
              <div className="max-w-3xl mx-auto space-y-4">
                {[...foundOrder.logs].reverse().map((log, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-24 text-right pt-1">
                      <p className="text-[10px] font-bold text-slate-500">{formatDateTime(log.timestamp).date}</p>
                      <p className="text-[10px] font-bold text-slate-400">{formatDateTime(log.timestamp).time}</p>
                    </div>
                    <div className="relative pb-6">
                      <div className="absolute left-0 top-2 bottom-0 w-px bg-slate-700" />
                      <div className={cn(
                        "absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-[#1a1c1e]",
                        i === 0 ? "bg-emerald-500" : "bg-slate-600"
                      )} />
                    </div>
                    <div className="flex-1 pb-6">
                      <p className={cn(
                        "text-sm font-bold",
                        i === 0 ? "text-white" : "text-slate-400"
                      )}>
                        {log.description}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{log.location}</p>
                      {log.image && (
                        <div className="mt-3 rounded-xl overflow-hidden border border-slate-700 max-w-xs">
                          <img 
                            src={log.image} 
                            alt="Bukti Log" 
                            className="w-full h-auto object-cover cursor-pointer hover:scale-105 transition-all"
                            onClick={() => window.open(log.image, '_blank')}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <Package className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter italic">APM LOGISTICS</h1>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">Solusi logistik terpercaya untuk pengiriman domestik dan internasional dengan jangkauan terluas di Indonesia.</p>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
              <Instagram className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Layanan</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-white cursor-pointer">Express Delivery</li>
              <li className="hover:text-white cursor-pointer">Cargo Service</li>
              <li className="hover:text-white cursor-pointer">Warehouse Solutions</li>
              <li className="hover:text-white cursor-pointer">Supply Chain</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Perusahaan</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-white cursor-pointer">Tentang Kami</li>
              <li className="hover:text-white cursor-pointer">Karir</li>
              <li className="hover:text-white cursor-pointer">Berita</li>
              <li className="hover:text-white cursor-pointer">Kontak</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> 1500-123</li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4" /> info@apm-logistics.com</li>
              <li className="flex items-center gap-3"><Globe className="w-4 h-4" /> www.apm-logistics.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
          © 2026 APM LOGISTICS. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
