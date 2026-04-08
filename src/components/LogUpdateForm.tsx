import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { X, MapPin, Info, CheckCircle2, Truck, Package, Clock, Camera, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface LogUpdateFormProps {
  order: Order;
  onClose: () => void;
  onUpdate: (resi: string, status: OrderStatus, location: string, description: string, image?: string) => void;
}

const statusOptions: { status: OrderStatus; label: string; icon: any; color: string; defaultDesc: string }[] = [
  { status: 'Picked Up', label: 'Pick Up', icon: Package, color: 'text-blue-600', defaultDesc: 'Kurir telah mengambil paket dari pengirim' },
  { status: 'At Drop Point', label: 'Tiba di Drop Point', icon: MapPin, color: 'text-indigo-600', defaultDesc: 'Paket telah tiba di Drop Point' },
  { status: 'In Transit', label: 'Dalam Transit', icon: Truck, color: 'text-amber-600', defaultDesc: 'Paket sedang dalam perjalanan menuju kota tujuan' },
  { status: 'Arrived at Gateway', label: 'Tiba di Gateway', icon: MapPin, color: 'text-purple-600', defaultDesc: 'Paket telah tiba di pusat sortir kota tujuan' },
  { status: 'Out for Delivery', label: 'Kurir Menuju Alamat', icon: Truck, color: 'text-orange-600', defaultDesc: 'Kurir sedang menuju ke alamat Anda' },
  { status: 'Delivered', label: 'Diterima', icon: CheckCircle2, color: 'text-emerald-600', defaultDesc: 'Paket telah diterima oleh' },
  { status: 'Failed', label: 'Gagal Kirim', icon: Info, color: 'text-red-600', defaultDesc: 'Paket gagal dikirim (Alamat tidak ditemukan/Rumah kosong)' },
];

export default function LogUpdateForm({ order, onClose, onUpdate }: LogUpdateFormProps) {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(order.currentStatus);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | undefined>();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStatusSelect = (status: OrderStatus, defaultDesc: string) => {
    setSelectedStatus(status);
    let desc = defaultDesc;
    if (status === 'Delivered') {
      desc = `Paket telah diterima oleh [${order.receiverName}]`;
    } else if (status === 'Out for Delivery') {
      desc = `Kurir sedang menuju ke alamat Anda`;
    } else if (status === 'Picked Up') {
      desc = `Kurir telah mengambil paket dari pengirim`;
    } else if (status === 'At Drop Point') {
      desc = `Paket telah tiba di Drop Point [${order.senderCity}]`;
    } else if (status === 'Arrived at Gateway') {
      desc = `Paket telah tiba di Gateway [${order.receiverCity}]`;
    }
    
    if (status === 'At Drop Point') {
      setLocation(`DP ${order.senderCity}`);
    } else if (status === 'Arrived at Gateway') {
      setLocation(`Gateway ${order.receiverCity}`);
    } else if (status === 'Out for Delivery') {
      setLocation(order.receiverDistrict);
    } else if (status === 'Picked Up') {
      setLocation(order.senderDistrict);
    } else if (status === 'Delivered') {
      setLocation(order.receiverAddress);
    }
    setDescription(desc);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="font-black text-slate-800">Update Status Pengiriman</h3>
            <p className="text-xs text-blue-600 font-bold">{order.resi}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            {statusOptions.map((opt) => (
              <button
                key={opt.status}
                onClick={() => handleStatusSelect(opt.status, opt.defaultDesc)}
                className={cn(
                  "p-3 rounded-2xl border-2 text-left transition-all flex items-center gap-3",
                  selectedStatus === opt.status 
                    ? "border-blue-500 bg-blue-50" 
                    : "border-slate-100 hover:border-slate-200"
                )}
              >
                <div className={cn("p-2 rounded-xl bg-white shadow-sm", opt.color)}>
                  <opt.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lokasi Saat Ini</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Contoh: DC Jakarta, Drop Point Bandung"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                />
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Keterangan Log</label>
              <textarea
                placeholder="Masukkan detail proses pengiriman..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium resize-none"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Foto Bukti (Opsional)</label>
              <div className="flex items-center gap-4">
                {!image ? (
                  <label className="flex-1 flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-slate-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group">
                    <div className="p-3 rounded-full bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
                      <Camera className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 group-hover:text-blue-600">Ambil Foto / Upload</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                ) : (
                  <div className="relative flex-1 rounded-2xl overflow-hidden border border-slate-200 group">
                    <img src={image} alt="Bukti" className="w-full h-40 object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3">
                      <label className="p-2 bg-white rounded-full text-slate-800 cursor-pointer hover:scale-110 transition-all">
                        <Camera className="w-4 h-4" />
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                      <button 
                        onClick={() => setImage(undefined)}
                        className="p-2 bg-white rounded-full text-red-600 hover:scale-110 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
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
            onClick={() => onUpdate(order.resi, selectedStatus, location, description, image)}
            disabled={!location || !description}
            className="flex-[2] py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:shadow-none"
          >
            Simpan Update
          </button>
        </div>
      </motion.div>
    </div>
  );
}
