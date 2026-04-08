import React, { useState, useEffect } from 'react';
import { Package, MapPin, User, Weight, DollarSign, CreditCard } from 'lucide-react';
import { PaymentMethod } from '../types';
import { generateResi } from '../lib/utils';
import { PROVINCES, CITIES, DISTRICTS, VILLAGES } from '../lib/locationData';

interface OrderFormProps {
  onSubmit: (order: any) => void;
}

export default function OrderForm({ onSubmit }: OrderFormProps) {
  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    senderAddress: '',
    senderProvince: '',
    senderCity: '',
    senderDistrict: '',
    senderVillage: '',
    senderPostalCode: '',
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    receiverProvince: '',
    receiverCity: '',
    receiverDistrict: '',
    receiverVillage: '',
    receiverPostalCode: '',
    weight: 1,
    koli: 1,
    reffNo: '',
    length: 10,
    width: 10,
    height: 10,
    pricePerKg: 10000,
    paymentMethod: 'Cash' as PaymentMethod,
    paymentStatus: 'Lunas' as 'Lunas' | 'Tagihan',
    billingNotes: '',
  });

  useEffect(() => {
    if (formData.paymentMethod === 'Cash') {
      setFormData(prev => ({ ...prev, paymentStatus: 'Lunas' }));
    } else {
      setFormData(prev => ({ ...prev, paymentStatus: 'Tagihan' }));
    }
  }, [formData.paymentMethod]);

  const totalShipping = formData.weight * formData.pricePerKg;

  // Helper to get ID from name for mock data lookup
  const getProvinceId = (name: string) => PROVINCES.find(p => p.name === name)?.id || '';
  const getCityId = (provinceId: string, name: string) => CITIES[provinceId]?.find(c => c.name === name)?.id || '';
  const getDistrictId = (cityId: string, name: string) => DISTRICTS[cityId]?.find(d => d.name === name)?.id || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder = {
      ...formData,
      totalShipping,
      id: Math.random().toString(36).substr(2, 9),
      resi: generateResi(),
      currentStatus: 'Pending',
      createdAt: new Date().toISOString(),
      logs: [{
        id: Math.random().toString(36).substr(2, 9),
        status: 'Pending',
        location: 'Sistem',
        description: 'Order telah dibuat',
        timestamp: new Date().toISOString(),
        updatedBy: 'Sistem',
      }],
    };
    onSubmit(newOrder);
  };

  const senderProvinceId = getProvinceId(formData.senderProvince);
  const senderCityId = getCityId(senderProvinceId, formData.senderCity);
  const senderDistrictId = getDistrictId(senderCityId, formData.senderDistrict);

  const receiverProvinceId = getProvinceId(formData.receiverProvince);
  const receiverCityId = getCityId(receiverProvinceId, formData.receiverCity);
  const receiverDistrictId = getDistrictId(receiverCityId, formData.receiverDistrict);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sender Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" /> Data Pengirim
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Nama Pengirim"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.senderName}
                onChange={e => setFormData({ ...formData, senderName: e.target.value })}
              />
              <input
                required
                placeholder="No. HP"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.senderPhone}
                onChange={e => setFormData({ ...formData, senderPhone: e.target.value })}
              />
            </div>
            <input
              required
              placeholder="Alamat (Jalan, No. Rumah, RT/RW)"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.senderAddress}
              onChange={e => setFormData({ ...formData, senderAddress: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                value={formData.senderProvince}
                onChange={e => setFormData({ ...formData, senderProvince: e.target.value, senderCity: '', senderDistrict: '', senderVillage: '' })}
              >
                <option value="">Pilih Provinsi</option>
                {PROVINCES.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
              <select
                required
                disabled={!formData.senderProvince}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.senderCity}
                onChange={e => setFormData({ ...formData, senderCity: e.target.value, senderDistrict: '', senderVillage: '' })}
              >
                <option value="">Pilih Kabupaten/Kota</option>
                {senderProvinceId && CITIES[senderProvinceId]?.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                required
                disabled={!formData.senderCity}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.senderDistrict}
                onChange={e => setFormData({ ...formData, senderDistrict: e.target.value, senderVillage: '' })}
              >
                <option value="">Pilih Kecamatan</option>
                {senderCityId && DISTRICTS[senderCityId]?.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                {!DISTRICTS[senderCityId] && formData.senderCity && <option value="Lainnya">Lainnya (Demo)</option>}
              </select>
              <select
                required
                disabled={!formData.senderDistrict}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.senderVillage}
                onChange={e => setFormData({ ...formData, senderVillage: e.target.value })}
              >
                <option value="">Pilih Desa/Kelurahan</option>
                {senderDistrictId && VILLAGES[senderDistrictId]?.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                {!VILLAGES[senderDistrictId] && formData.senderDistrict && <option value="Lainnya">Lainnya (Demo)</option>}
              </select>
            </div>
            <input
              required
              placeholder="Kode Pos"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.senderPostalCode}
              onChange={e => setFormData({ ...formData, senderPostalCode: e.target.value })}
            />
          </div>
        </div>

        {/* Receiver Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-600" /> Data Penerima
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Nama Penerima"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.receiverName}
                onChange={e => setFormData({ ...formData, receiverName: e.target.value })}
              />
              <input
                required
                placeholder="No. HP"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.receiverPhone}
                onChange={e => setFormData({ ...formData, receiverPhone: e.target.value })}
              />
            </div>
            <input
              required
              placeholder="Alamat (Jalan, No. Rumah, RT/RW)"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.receiverAddress}
              onChange={e => setFormData({ ...formData, receiverAddress: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                value={formData.receiverProvince}
                onChange={e => setFormData({ ...formData, receiverProvince: e.target.value, receiverCity: '', receiverDistrict: '', receiverVillage: '' })}
              >
                <option value="">Pilih Provinsi</option>
                {PROVINCES.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
              <select
                required
                disabled={!formData.receiverProvince}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.receiverCity}
                onChange={e => setFormData({ ...formData, receiverCity: e.target.value, receiverDistrict: '', receiverVillage: '' })}
              >
                <option value="">Pilih Kabupaten/Kota</option>
                {receiverProvinceId && CITIES[receiverProvinceId]?.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                required
                disabled={!formData.receiverCity}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.receiverDistrict}
                onChange={e => setFormData({ ...formData, receiverDistrict: e.target.value, receiverVillage: '' })}
              >
                <option value="">Pilih Kecamatan</option>
                {receiverCityId && DISTRICTS[receiverCityId]?.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                {!DISTRICTS[receiverCityId] && formData.receiverCity && <option value="Lainnya">Lainnya (Demo)</option>}
              </select>
              <select
                required
                disabled={!formData.receiverDistrict}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white disabled:bg-slate-50"
                value={formData.receiverVillage}
                onChange={e => setFormData({ ...formData, receiverVillage: e.target.value })}
              >
                <option value="">Pilih Desa/Kelurahan</option>
                {receiverDistrictId && VILLAGES[receiverDistrictId]?.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                {!VILLAGES[receiverDistrictId] && formData.receiverDistrict && <option value="Lainnya">Lainnya (Demo)</option>}
              </select>
            </div>
            <input
              required
              placeholder="Kode Pos"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.receiverPostalCode}
              onChange={e => setFormData({ ...formData, receiverPostalCode: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <Weight className="w-5 h-5 text-amber-600" /> Detail Paket
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">No. Reff (Opsional)</label>
              <input
                placeholder="REFF-00000"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.reffNo}
                onChange={e => setFormData({ ...formData, reffNo: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Koli (Jumlah Paket)</label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.koli}
                onChange={e => setFormData({ ...formData, koli: parseInt(e.target.value) || 1 })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Berat (kg)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.weight}
                onChange={e => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Harga / kg (Rp)</label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.pricePerKg}
                onChange={e => setFormData({ ...formData, pricePerKg: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Panjang (cm)</label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.length}
                onChange={e => setFormData({ ...formData, length: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Lebar (cm)</label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.width}
                onChange={e => setFormData({ ...formData, width: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 mb-1 block">Tinggi (cm)</label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.height}
                onChange={e => setFormData({ ...formData, height: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-xs text-slate-500 block">Metode Pembayaran</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  checked={formData.paymentMethod === 'Cash'}
                  onChange={() => setFormData({ ...formData, paymentMethod: 'Cash' })}
                />
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  <DollarSign className="w-4 h-4" /> Cash
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  checked={formData.paymentMethod === 'Tagihan'}
                  onChange={() => setFormData({ ...formData, paymentMethod: 'Tagihan' })}
                />
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  <CreditCard className="w-4 h-4" /> Tagihan
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-end space-y-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Total Ongkos Kirim</p>
            <p className="text-2xl font-black text-blue-600">Rp {totalShipping.toLocaleString('id-ID')}</p>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Package className="w-5 h-5" /> Buat Pesanan & Generate Resi
          </button>
        </div>
      </div>
    </form>
  );
}
