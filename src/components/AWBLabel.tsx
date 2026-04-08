import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Order } from '../types';
import { formatDate } from '../lib/utils';
import { Scissors } from 'lucide-react';

interface AWBLabelProps {
  order: Order;
}

export default function AWBLabel({ order }: AWBLabelProps) {
  return (
    <div className="bg-white p-6 border-2 border-dashed border-slate-300 rounded-xl max-w-md mx-auto relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-black text-blue-600 tracking-tighter italic">LOGITRACK</h2>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Express Delivery</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-400">PAYMENT</p>
          <p className="text-lg font-black text-slate-800">{order.paymentMethod.toUpperCase()}</p>
        </div>
      </div>

      <div className="flex justify-center mb-6 p-4 bg-slate-50 rounded-lg">
        <div className="text-center">
          <QRCodeSVG value={order.resi} size={120} level="H" />
          <p className="mt-2 font-mono font-bold text-lg tracking-widest">{order.resi}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="space-y-1">
          <p className="font-bold text-slate-400 uppercase">Pengirim</p>
          <p className="font-bold text-slate-800">{order.senderName}</p>
          <p className="text-slate-600 leading-tight">
            {order.senderAddress}, {order.senderVillage}, {order.senderDistrict}, {order.senderCity}, {order.senderProvince} {order.senderPostalCode}
          </p>
          <p className="text-slate-600">{order.senderPhone}</p>
        </div>
        <div className="space-y-1">
          <p className="font-bold text-slate-400 uppercase">Penerima</p>
          <p className="font-bold text-slate-800">{order.receiverName}</p>
          <p className="text-slate-600 leading-tight">
            {order.receiverAddress}, {order.receiverVillage}, {order.receiverDistrict}, {order.receiverCity}, {order.receiverProvince} {order.receiverPostalCode}
          </p>
          <p className="text-slate-600">{order.receiverPhone}</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-4">
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Berat</p>
          <p className="font-bold text-slate-800">{order.weight} KG</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Total Biaya</p>
          <p className="font-bold text-blue-600">Rp {order.totalShipping.toLocaleString('id-ID')}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Tanggal</p>
          <p className="font-bold text-slate-800">{formatDate(order.createdAt)}</p>
        </div>
      </div>

      <div className="absolute -left-2 top-1/2 -translate-y-1/2 text-slate-300">
        <Scissors className="w-4 h-4 rotate-90" />
      </div>
    </div>
  );
}
