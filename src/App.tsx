import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  Truck, 
  Warehouse, 
  User, 
  Plus, 
  Scan, 
  ChevronRight, 
  Bell,
  LogOut,
  History,
  Calculator,
  Search as SearchIcon,
  CheckCircle2,
  MapPin,
  Users,
  UserCheck,
  Phone,
  Globe,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, OrderStatus, TrackingLog } from './types';
import OrderForm from './components/OrderForm';
import AWBLabel from './components/AWBLabel';
import TrackingTimeline from './components/TrackingTimeline';
import LogUpdateForm from './components/LogUpdateForm';
import PublicLanding from './components/PublicLanding';
import BillingUpdateForm from './components/BillingUpdateForm';
import { cn } from './lib/utils';

type ViewRole = 'Customer' | 'Sender' | 'Courier' | 'SenderData' | 'ReceiverData' | 'BillingData';

export default function App() {
  const [role, setRole] = useState<ViewRole>('Customer');
  const [isPublic, setIsPublic] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchResi, setSearchResi] = useState('');
  const [courierSearch, setCourierSearch] = useState('');
  const [billingSearch, setBillingSearch] = useState('');
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [updatingOrder, setUpdatingOrder] = useState<Order | null>(null);
  const [updatingBilling, setUpdatingBilling] = useState<Order | null>(null);

  // Mock initial data
  useEffect(() => {
    const mockOrder: Order = {
      id: '1',
      resi: 'JP1234567890',
      senderName: 'Budi Santoso',
      senderPhone: '08123456789',
      senderAddress: 'Jl. Merdeka No. 10',
      senderProvince: 'Jawa Barat',
      senderCity: 'Bandung',
      senderDistrict: 'Sumur Bandung',
      senderVillage: 'Braga',
      senderPostalCode: '40111',
      receiverName: 'Andi Wijaya',
      receiverPhone: '08987654321',
      receiverAddress: 'Jl. Thamrin No. 5',
      receiverProvince: 'DKI Jakarta',
      receiverCity: 'Jakarta Pusat',
      receiverDistrict: 'Gambir',
      receiverVillage: 'Gambir',
      receiverPostalCode: '10110',
      weight: 2.5,
      reffNo: 'REFF-00350',
      koli: 333,
      pricePerKg: 10000,
      totalShipping: 25000,
      paymentMethod: 'Cash',
      paymentStatus: 'Lunas',
      billingNotes: 'Pembayaran tunai saat pick up',
      currentStatus: 'Delivered',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      logs: [
        {
          id: 'l1',
          orderId: '1',
          status: 'Pending',
          location: 'Bandung',
          description: 'Order telah dibuat',
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
          updatedBy: 'Sistem',
        },
        {
          id: 'l2',
          orderId: '1',
          status: 'Picked Up',
          location: 'Bandung',
          description: 'Kurir telah mengambil paket dari pengirim',
          timestamp: new Date(Date.now() - 86400000 * 1.8).toISOString(),
          updatedBy: 'Kurir Budi',
        },
        {
          id: 'l3',
          orderId: '1',
          status: 'At Drop Point',
          location: 'DP Bandung Kota',
          description: 'Paket telah tiba di Drop Point Bandung',
          timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString(),
          updatedBy: 'Admin DP',
        },
        {
          id: 'l4',
          orderId: '1',
          status: 'In Transit',
          location: 'Transit Center Bandung',
          description: 'Paket berangkat dari Transit Center Bandung menuju Jakarta',
          timestamp: new Date(Date.now() - 86400000 * 1.2).toISOString(),
          updatedBy: 'Admin Hub',
        },
        {
          id: 'l5',
          orderId: '1',
          status: 'Arrived at Gateway',
          location: 'Gateway Jakarta',
          description: 'Paket telah tiba di Gateway Jakarta',
          timestamp: new Date(Date.now() - 86400000 * 0.8).toISOString(),
          updatedBy: 'Admin Gateway',
        },
        {
          id: 'l6',
          orderId: '1',
          status: 'Out for Delivery',
          location: 'DP Jakarta Pusat',
          description: 'Paket sedang dibawa oleh kurir [Budi] menuju alamat Anda',
          timestamp: new Date(Date.now() - 86400000 * 0.2).toISOString(),
          updatedBy: 'Kurir Budi',
        },
        {
          id: 'l7',
          orderId: '1',
          status: 'Delivered',
          location: 'Jakarta Pusat',
          description: 'Paket telah diterima oleh [Andi]',
          timestamp: new Date(Date.now() - 86400000 * 0.1).toISOString(),
          updatedBy: 'Kurir Budi',
        }
      ],
      podReceiverName: 'Andi Wijaya',
      podPhoto: 'https://picsum.photos/seed/package/400/300',
      podSignature: 'https://picsum.photos/seed/sig/200/100'
    };
    setOrders([mockOrder]);
  }, []);

  const addOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setActiveOrder(newOrder);
    addNotification(`Order baru dibuat: ${newOrder.resi}`);
  };

  const updateStatus = (resi: string, status: OrderStatus, location: string, description: string, image?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.resi === resi) {
        const newLog: TrackingLog = {
          id: Math.random().toString(36).substr(2, 9),
          orderId: o.id,
          status,
          location,
          description,
          timestamp: new Date().toISOString(),
          updatedBy: role === 'Courier' ? 'Kurir Sprinter' : 'Staff Gudang',
          image,
        };
        const updatedOrder = {
          ...o,
          currentStatus: status,
          logs: [...o.logs, newLog]
        };
        if (activeOrder?.resi === resi) setActiveOrder(updatedOrder);
        addNotification(`Update Status ${resi}: ${status}`);
        return updatedOrder;
      }
      return o;
    }));
  };

  const updateBilling = (resi: string, paymentStatus: 'Lunas' | 'Tagihan', billingNotes: string) => {
    setOrders(prev => prev.map(o => {
      if (o.resi === resi) {
        const updatedOrder = { ...o, paymentStatus, billingNotes };
        if (activeOrder?.resi === resi) setActiveOrder(updatedOrder);
        addNotification(`Update Pembayaran ${resi}: ${paymentStatus}`);
        return updatedOrder;
      }
      return o;
    }));
  };

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev].slice(0, 5));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(o => o.resi.toLowerCase() === searchResi.toLowerCase());
    setActiveOrder(found || null);
    if (!found) alert('Resi tidak ditemukan');
  };

  if (isPublic) {
    return (
      <div className="relative">
        <PublicLanding orders={orders} />
        <button 
          onClick={() => setIsPublic(false)}
          className="fixed bottom-4 left-4 z-[100] bg-white/10 hover:bg-white/20 text-white/20 hover:text-white/50 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all backdrop-blur-sm border border-white/5"
        >
          Admin Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 bottom-0 w-20 md:w-64 bg-white border-r border-slate-200 z-50 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Package className="w-6 h-6" />
          </div>
          <span className="hidden md:block font-black text-xl tracking-tighter italic text-blue-600">LOGITRACK</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          {[
            { id: 'Sender', icon: Plus, label: 'Buat Order' },
            { id: 'SenderData', icon: Users, label: 'Data Pengirim' },
            { id: 'ReceiverData', icon: UserCheck, label: 'Data Penerima' },
            { id: 'BillingData', icon: CreditCard, label: 'Data Tagihan' },
            { id: 'Courier', icon: Truck, label: 'Kurir App' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setRole(item.id as ViewRole);
                setActiveOrder(null);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                role === item.id 
                  ? "bg-blue-50 text-blue-600 font-bold" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              )}
            >
              <item.icon className={cn("w-5 h-5", role === item.id ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600")} />
              <span className="hidden md:block">{item.label}</span>
            </button>
          ))}
          <button
            onClick={() => setIsPublic(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all group"
          >
            <Globe className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
            <span className="hidden md:block">Landing Page</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="hidden md:flex items-center gap-3 p-3 rounded-xl bg-slate-50">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
              <User className="w-4 h-4 text-slate-500" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold truncate">Admin LogiTrack</p>
              <p className="text-[10px] text-slate-400 truncate">info@natusi.co.id</p>
            </div>
            <LogOut className="w-4 h-4 text-slate-400 cursor-pointer hover:text-red-500" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-20 md:ml-64 p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {role === 'Customer' && 'Lacak Pengiriman'}
              {role === 'Sender' && 'Buat Pengiriman Baru'}
              {role === 'SenderData' && 'Database Pengirim'}
              {role === 'ReceiverData' && 'Database Penerima'}
              {role === 'BillingData' && 'Manajemen Tagihan'}
              {role === 'Courier' && 'Tugas Kurir'}
            </h1>
            <p className="text-slate-500 text-sm">Sistem Logistik Terpadu LogiTrack</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-blue-600 transition-colors">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full" />
                )}
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {role === 'Customer' && (
            <motion.div 
              key="customer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <form onSubmit={handleSearch} className="relative mb-12">
                <input
                  type="text"
                  placeholder="Masukkan Nomor Resi (Contoh: JP1234567890)"
                  className="w-full pl-14 pr-32 py-5 rounded-2xl bg-white border-2 border-slate-200 focus:border-blue-500 outline-none shadow-xl shadow-slate-200/50 text-lg font-bold transition-all"
                  value={searchResi}
                  onChange={e => setSearchResi(e.target.value)}
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                <button 
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all"
                >
                  Lacak
                </button>
              </form>

              {activeOrder ? (
                <div className="space-y-6">
                  <button 
                    onClick={() => setActiveOrder(null)}
                    className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" /> Kembali ke Pencarian
                  </button>
                  <TrackingTimeline order={activeOrder} />
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <History className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Belum ada data pelacakan</h3>
                  <p className="text-slate-500 max-w-xs mx-auto mt-2">Silakan masukkan nomor resi Anda untuk melihat status pengiriman terkini.</p>
                </div>
              )}
            </motion.div>
          )}

          {role === 'SenderData' && (
            <motion.div 
              key="sender-data"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                  <h3 className="text-xl font-black text-slate-800">Database Pengirim</h3>
                  <p className="text-sm text-slate-500">Daftar pelanggan yang pernah melakukan pengiriman</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Nama</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">No. HP</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Alamat Terakhir</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Kota</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {Array.from(new Set(orders.map(o => o.senderPhone))).map(phone => {
                        const sender = orders.find(o => o.senderPhone === phone);
                        if (!sender) return null;
                        return (
                          <tr key={phone} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 font-bold text-slate-800">{sender.senderName}</td>
                            <td className="px-6 py-4 text-sm text-slate-600 flex items-center gap-2">
                              <Phone className="w-3 h-3 text-blue-500" /> {sender.senderPhone}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">{sender.senderAddress}</td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded uppercase">{sender.senderCity}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {role === 'ReceiverData' && (
            <motion.div 
              key="receiver-data"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                  <h3 className="text-xl font-black text-slate-800">Database Penerima</h3>
                  <p className="text-sm text-slate-500">Daftar tujuan pengiriman paket</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Nama</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">No. HP</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Alamat</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Kota</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {Array.from(new Set(orders.map(o => o.receiverPhone))).map(phone => {
                        const receiver = orders.find(o => o.receiverPhone === phone);
                        if (!receiver) return null;
                        return (
                          <tr key={phone} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 font-bold text-slate-800">{receiver.receiverName}</td>
                            <td className="px-6 py-4 text-sm text-slate-600 flex items-center gap-2">
                              <Phone className="w-3 h-3 text-red-500" /> {receiver.receiverPhone}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">{receiver.receiverAddress}</td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-1 bg-red-50 text-red-600 text-[10px] font-black rounded uppercase">{receiver.receiverCity}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {role === 'BillingData' && (
            <motion.div 
              key="billing-data"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto space-y-6"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-800">Manajemen Tagihan</h3>
                    <p className="text-sm text-slate-500">Pantau status pembayaran dan riwayat tagihan pelanggan</p>
                  </div>
                  <div className="relative w-full md:w-72">
                    <input
                      type="text"
                      placeholder="Cari Resi atau Nama..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm font-bold transition-all"
                      value={billingSearch}
                      onChange={e => setBillingSearch(e.target.value)}
                    />
                    <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/30">
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Resi & Tanggal</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Pengirim / Penerima</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Total Biaya</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Metode</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Catatan Pembayaran</th>
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {orders.filter(o => 
                        o.resi.toLowerCase().includes(billingSearch.toLowerCase()) || 
                        o.senderName.toLowerCase().includes(billingSearch.toLowerCase()) ||
                        o.receiverName.toLowerCase().includes(billingSearch.toLowerCase())
                      ).map(o => (
                        <tr key={o.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-4">
                            <p className="font-black text-blue-600 text-sm">{o.resi}</p>
                            <p className="text-[10px] text-slate-400 font-bold">{o.createdAt.split('T')[0]}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-xs font-bold text-slate-700">DARI: {o.senderName}</p>
                            <p className="text-xs font-bold text-slate-500">KE: {o.receiverName}</p>
                          </td>
                          <td className="px-6 py-4 font-black text-slate-800 text-sm">
                            Rp {o.totalShipping.toLocaleString('id-ID')}
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider",
                              o.paymentMethod === 'Cash' ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
                            )}>
                              {o.paymentMethod}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider",
                              o.paymentStatus === 'Lunas' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                            )}>
                              {o.paymentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 max-w-xs">
                            <p className="text-xs text-slate-500 italic line-clamp-2">
                              {o.billingNotes || '-'}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => setUpdatingBilling(o)}
                              className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                              title="Update Pembayaran"
                            >
                              <CreditCard className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {role === 'Sender' && (
            <motion.div 
              key="sender"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-2">
                <OrderForm onSubmit={addOrder} />
              </div>
              <div className="lg:col-span-1">
                {activeOrder ? (
                  <div className="sticky top-8 space-y-6">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600" /> Resi Terbit
                    </h3>
                    <AWBLabel order={activeOrder} />
                    <button 
                      onClick={() => window.print()}
                      className="w-full py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-all"
                    >
                      Cetak Label
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-100 rounded-2xl p-8 text-center border-2 border-dashed border-slate-200 h-full flex flex-col items-center justify-center">
                    <Package className="w-12 h-12 text-slate-300 mb-4" />
                    <p className="text-sm font-medium text-slate-400">Isi formulir untuk menerbitkan resi otomatis</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {role === 'Courier' && (
            <motion.div 
              key="courier"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-black text-slate-800">Manajemen Pengiriman</h3>
                    <p className="text-sm text-slate-500">Update status dan log perjalanan paket</p>
                  </div>
                  <div className="relative w-full md:w-72">
                    <input
                      type="text"
                      placeholder="Cari Nomor Resi..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm font-bold transition-all"
                      value={courierSearch}
                      onChange={e => setCourierSearch(e.target.value)}
                    />
                    <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>

                <div className="space-y-4">
                  {orders.filter(o => 
                    (o.resi.toLowerCase().includes(courierSearch.toLowerCase()) || 
                     o.receiverName.toLowerCase().includes(courierSearch.toLowerCase())) &&
                    (o.currentStatus !== 'Delivered' || courierSearch.length > 0)
                  ).length > 0 ? (
                    orders.filter(o => 
                      (o.resi.toLowerCase().includes(courierSearch.toLowerCase()) || 
                       o.receiverName.toLowerCase().includes(courierSearch.toLowerCase())) &&
                      (o.currentStatus !== 'Delivered' || courierSearch.length > 0)
                    ).map(o => (
                      <div key={o.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-200 transition-all group">
                        <div className="flex gap-4 items-start">
                          <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg",
                            o.currentStatus === 'Delivered' ? 'bg-emerald-500' : 'bg-blue-600'
                          )}>
                            {o.currentStatus === 'Delivered' ? <CheckCircle2 className="w-6 h-6" /> : <Package className="w-6 h-6" />}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black px-2 py-0.5 bg-slate-100 text-slate-600 rounded uppercase tracking-wider">{o.serviceType}</span>
                              <p className="text-xs font-bold text-blue-600">{o.resi}</p>
                            </div>
                            <p className="font-black text-slate-800 text-lg">{o.receiverName}</p>
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {o.receiverAddress}, {o.receiverCity}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right hidden md:block mr-2">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status Terakhir</p>
                            <p className="text-sm font-bold text-slate-700">{o.currentStatus}</p>
                          </div>
                          <button 
                            onClick={() => setUpdatingOrder(o)}
                            className="flex-1 md:flex-none px-6 py-3 bg-slate-900 text-white text-sm font-black rounded-xl hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                          >
                            <History className="w-4 h-4" /> Update Log
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 p-12 rounded-3xl border-2 border-dashed border-slate-200 text-center">
                      <Package className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                      <p className="text-slate-400 font-bold">Tidak ada pesanan yang ditemukan</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {updatingOrder && (
        <LogUpdateForm 
          order={updatingOrder}
          onClose={() => setUpdatingOrder(null)}
          onUpdate={(resi, status, location, description, image) => {
            updateStatus(resi, status, location, description, image);
            setUpdatingOrder(null);
          }}
        />
      )}

      {updatingBilling && (
        <BillingUpdateForm 
          order={updatingBilling}
          onClose={() => setUpdatingBilling(null)}
          onUpdate={(resi, paymentStatus, billingNotes) => {
            updateBilling(resi, paymentStatus, billingNotes);
            setUpdatingBilling(null);
          }}
        />
      )}

      {/* Floating Notifications */}
      <div className="fixed bottom-6 right-6 z-[100] space-y-2 pointer-events-none">
        {notifications.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-3 border border-white/10"
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            {msg}
          </motion.div>
        ))}
      </div>

    </div>
  );
}
