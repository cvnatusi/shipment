import React, { useState } from 'react';
import { Order } from '../types';
import { X, CreditCard, CheckCircle2, FileText, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface BillingUpdateFormProps {
  order: Order;
  onClose: () => void;
  onUpdate: (resi: string, paymentStatus: 'Lunas' | 'Tagihan', billingNotes: string) => void;
}

export default function BillingUpdateForm({ order, onClose, onUpdate }: BillingUpdateFormProps) {
  const [paymentStatus, setPaymentStatus] = useState<'Lunas' | 'Tagihan'>(order.paymentStatus || 'Tagihan');
  const [billingNotes, setBillingNotes] = useState(order.billingNotes || '');

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="font-black text-slate-800">Update Status Pembayaran</h3>
            <p className="text-xs text-blue-600 font-bold">{order.resi} - {order.receiverName}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status Pembayaran</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentStatus('Tagihan')}
                className={cn(
                  "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                  paymentStatus === 'Tagihan' 
                    ? "border-amber-500 bg-amber-50 text-amber-700" 
                    : "border-slate-100 hover:border-slate-200 text-slate-500"
                )}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-sm font-bold">Tagihan</span>
              </button>
              <button
                onClick={() => setPaymentStatus('Lunas')}
                className={cn(
                  "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                  paymentStatus === 'Lunas' 
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                    : "border-slate-100 hover:border-slate-200 text-slate-500"
                )}
              >
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-sm font-bold">Lunas</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-3 h-3" /> Catatan Pembayaran / Riwayat Tagihan
            </label>
            <textarea
              placeholder="Masukkan detail pembayaran (misal: DP 50%, Pelunasan, dll)..."
              rows={5}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium resize-none bg-slate-50 focus:bg-white transition-all"
              value={billingNotes}
              onChange={e => setBillingNotes(e.target.value)}
            />
            <p className="text-[10px] text-slate-400 italic">
              * Gunakan area ini untuk mencatat jika ada proses pembayaran bertahap.
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Total Tagihan</span>
              <span className="text-lg font-black text-blue-700">Rp {order.totalShipping.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-200 transition-all"
          >
            Batal
          </button>
          <button 
            onClick={() => onUpdate(order.resi, paymentStatus, billingNotes)}
            className="flex-[2] py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Simpan Perubahan
          </button>
        </div>
      </motion.div>
    </div>
  );
}
