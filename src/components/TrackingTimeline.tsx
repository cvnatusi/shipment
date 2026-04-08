import React from 'react';
import { CheckCircle2, Circle, Clock, Truck, Home, Package, MapPin } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { formatDate } from '../lib/utils';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface TrackingTimelineProps {
  order: Order;
}

const statusIcons: Record<OrderStatus, React.ReactNode> = {
  'Pending': <Clock className="w-5 h-5" />,
  'Picked Up': <Package className="w-5 h-5" />,
  'At Drop Point': <MapPin className="w-5 h-5" />,
  'In Transit': <Truck className="w-5 h-5" />,
  'Arrived at Gateway': <MapPin className="w-5 h-5" />,
  'Out for Delivery': <Truck className="w-5 h-5" />,
  'Delivered': <CheckCircle2 className="w-5 h-5" />,
  'Failed': <Circle className="w-5 h-5" />,
};

const statusColors: Record<OrderStatus, string> = {
  'Pending': 'bg-slate-400',
  'Picked Up': 'bg-blue-500',
  'At Drop Point': 'bg-indigo-500',
  'In Transit': 'bg-amber-500',
  'Arrived at Gateway': 'bg-purple-500',
  'Out for Delivery': 'bg-orange-500',
  'Delivered': 'bg-emerald-500',
  'Failed': 'bg-red-500',
};

export default function TrackingTimeline({ order }: TrackingTimelineProps) {
  const sortedLogs = [...order.logs].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getStatusEmoji = (status: OrderStatus) => {
    switch (status) {
      case 'Pending': return '📝';
      case 'Picked Up': return '📦';
      case 'At Drop Point': return '🏢';
      case 'In Transit': return '🚚';
      case 'Arrived at Gateway': return '🏙️';
      case 'Out for Delivery': return '🛵';
      case 'Delivered': return '✅';
      case 'Failed': return '❌';
      default: return '📍';
    }
  };

  const formatLogTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day} ${month}, ${hours}:${minutes}`;
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Nomor Resi</p>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{order.resi}</h2>
          </div>
          <div className={cn(
            "px-6 py-2 rounded-xl text-white text-sm font-black shadow-lg uppercase tracking-wider",
            statusColors[order.currentStatus]
          )}>
            {order.currentStatus}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-slate-100">
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest w-32">Waktu</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Keterangan Log</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sortedLogs.map((log, index) => (
                <motion.tr 
                  key={log.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td className="py-5 pr-4 align-top">
                    <p className="text-sm font-bold text-slate-700 whitespace-nowrap">
                      {formatLogTime(log.timestamp)}
                    </p>
                  </td>
                  <td className="py-5 align-top">
                    <div className="flex items-start gap-3">
                      <span className="text-xl mt-[-2px]">{getStatusEmoji(log.status)}</span>
                      <div>
                        <p className={cn(
                          "text-sm font-bold leading-relaxed",
                          index === 0 ? "text-slate-900" : "text-slate-600"
                        )}>
                          {log.description}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-wider">
                          {log.location} • Update by {log.updatedBy}
                        </p>
                        {log.image && (
                          <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 max-w-xs">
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
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {order.currentStatus === 'Delivered' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl"
        >
          <h3 className="text-emerald-900 font-bold flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5" /> Bukti Penerimaan (POD)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-video bg-white rounded-lg border border-emerald-200 flex items-center justify-center overflow-hidden">
              {order.podPhoto ? (
                <img src={order.podPhoto} alt="POD" className="w-full h-full object-cover" />
              ) : (
                <div className="text-emerald-300 text-center p-4">
                  <Home className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p className="text-xs">Foto Rumah/Paket</p>
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Penerima</p>
                <p className="text-lg font-bold text-emerald-900">{order.podReceiverName || order.receiverName}</p>
              </div>
              <div className="h-24 bg-white rounded-lg border border-emerald-200 p-2 relative">
                <p className="absolute top-1 left-2 text-[10px] text-emerald-400 font-bold uppercase">Tanda Tangan Digital</p>
                {order.podSignature ? (
                   <img src={order.podSignature} alt="Signature" className="w-full h-full object-contain" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center opacity-10">
                    <div className="w-3/4 h-0.5 bg-emerald-900 rotate-12" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
