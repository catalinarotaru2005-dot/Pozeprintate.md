
import React, { useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Upload, X, Calendar as CalendarIcon, Info, CheckCircle2, Trash2 } from 'lucide-react';
import { DeliveryType, DELIVERY_COSTS, Order, OrderStatus } from '../types';
import { PRICE_PER_PHOTO, MIN_PHOTOS } from '../constants';

const OrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const productTypeParam = searchParams.get('type') || '10x15';

  const [productType, setProductType] = useState<'10x15' | 'Polaroid'>(productTypeParam as any);
  const [photos, setPhotos] = useState<{ id: string, url: string, file: File }[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    deliveryType: DeliveryType.OFFICE,
    deliveryDate: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        url: URL.createObjectURL(file),
        file
      }));
      setPhotos(prev => [...prev, ...newFiles]);
    }
  };

  const removePhoto = (id: string) => {
    setPhotos(prev => {
      const filtered = prev.filter(p => p.id !== id);
      const removed = prev.find(p => p.id === id);
      if (removed) URL.revokeObjectURL(removed.url);
      return filtered;
    });
  };

  const totalPhotosCost = photos.length * PRICE_PER_PHOTO;
  const deliveryCost = DELIVERY_COSTS[formData.deliveryType];
  const totalCost = totalPhotosCost + deliveryCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (photos.length < MIN_PHOTOS) {
      alert(`Trebuie să încărcați minim ${MIN_PHOTOS} poze. Momentan aveți ${photos.length}.`);
      return;
    }

    if (!formData.deliveryDate) {
      alert("Vă rugăm să alegeți data livrării.");
      return;
    }

    setIsSubmitting(true);

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      customerName: formData.name,
      phone: formData.phone,
      city: formData.city,
      address: formData.address,
      productType,
      photoCount: photos.length,
      photoUrls: photos.map(p => p.url),
      deliveryType: formData.deliveryType,
      deliveryDate: formData.deliveryDate,
      totalCost,
      status: OrderStatus.PENDING,
      createdAt: new Date().toISOString()
    };

    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    localStorage.setItem('orders', JSON.stringify([...existingOrders, newOrder]));

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = new Date(e.target.value);
    if (date.getDay() === 0) {
      alert("Duminica nu efectuăm livrări. Vă rugăm să alegeți o altă zi (Luni - Sâmbătă).");
      setFormData({ ...formData, deliveryDate: '' });
    } else {
      setFormData({ ...formData, deliveryDate: e.target.value });
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center animate-in zoom-in duration-500">
        <div className="bg-purple-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-black text-white mb-4">Comandă Plasată!</h1>
        <p className="text-xl text-gray-400 mb-8">
          Vă mulțumim pentru încredere. Veți fi contactat în curând pe numărul {formData.phone} pentru confirmare.
        </p>
        <button
          onClick={() => window.location.href = '#/'}
          className="bg-white text-black px-10 py-4 rounded-2xl font-bold hover:bg-purple-600 hover:text-white transition-all"
        >
          Înapoi la prima pagină
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white mb-2">Finalizează Comanda</h1>
        <p className="text-gray-400">Încărcă pozele și completează datele de livrare</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Step 1: Product & Photos */}
          <div className="bg-[#111] p-6 md:p-8 rounded-3xl border border-white/5 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-sm mr-3">1</span>
              Produs și Fotografii
            </h2>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
              <button
                onClick={() => setProductType('10x15')}
                className={`flex-1 py-4 rounded-xl font-bold border-2 transition-all ${productType === '10x15' ? 'border-purple-600 bg-purple-600/10 text-white' : 'border-white/5 text-gray-500 hover:border-white/20'}`}
              >
                Poze Clasic 10x15
              </button>
              <button
                onClick={() => setProductType('Polaroid')}
                className={`flex-1 py-4 rounded-xl font-bold border-2 transition-all ${productType === 'Polaroid' ? 'border-purple-600 bg-purple-600/10 text-white' : 'border-white/5 text-gray-500 hover:border-white/20'}`}
              >
                Stil Polaroid
              </button>
            </div>

            <div className="mb-8">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-3xl p-10 text-center hover:border-purple-500/50 hover:bg-purple-600/5 transition-all cursor-pointer group"
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4 group-hover:text-purple-500 transition-colors" />
                <p className="text-white font-bold text-lg mb-1">Apasă pentru a încărca pozele</p>
                <p className="text-gray-500 text-sm">Poți selecta mai multe imagini deodată</p>
              </div>
            </div>

            {photos.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold">Poze încărcate ({photos.length})</h3>
                  <button 
                    onClick={() => setPhotos([])}
                    className="text-red-400 text-sm hover:underline flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Șterge tot
                  </button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative aspect-square group">
                      <img
                        src={photo.url}
                        alt="Preview"
                        className="w-full h-full object-cover rounded-xl border border-white/10"
                      />
                      <button
                        onClick={() => removePhoto(photo.id)}
                        className="absolute -top-2 -right-2 bg-red-600 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {photos.length > 0 && photos.length < MIN_PHOTOS && (
              <div className="mt-6 flex items-center space-x-3 bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-2xl text-yellow-500 text-sm">
                <Info className="w-5 h-5 flex-shrink-0" />
                <p>Mai ai nevoie de încă <strong>{MIN_PHOTOS - photos.length}</strong> poze pentru a putea plasa comanda (minim 30).</p>
              </div>
            )}
          </div>

          {/* Step 2: Customer Info */}
          <div className="bg-[#111] p-6 md:p-8 rounded-3xl border border-white/5 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-sm mr-3">2</span>
              Date de Livrare
            </h2>
            
            <form id="order-form" onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Nume și Prenume</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Ion Popescu"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Număr Telefon</label>
                <input
                  required
                  type="tel"
                  placeholder="Ex: 068XXXXXX"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Oraș / Sat</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Chișinău"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Adresă Completă</label>
                <input
                  required
                  type="text"
                  placeholder="Strada, nr. bloc, nr. ap sau Oficiu NovaPost"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              
              <div className="md:col-span-2 space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Metoda de Livrare (NovaPost)</label>
                <div className="grid sm:grid-cols-3 gap-4">
                  {Object.entries(DELIVERY_COSTS).map(([type, cost]) => (
                    <div 
                      key={type}
                      onClick={() => setFormData({...formData, deliveryType: type as DeliveryType})}
                      className={`cursor-pointer border-2 p-4 rounded-xl transition-all ${formData.deliveryType === type ? 'border-purple-600 bg-purple-600/10' : 'border-white/5 hover:border-white/20'}`}
                    >
                      <p className="text-white font-bold text-sm mb-1">{type}</p>
                      <p className="text-purple-400 font-black">{cost} MDL</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-gray-400 text-sm uppercase font-bold">Data Livrării</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    required
                    type="date"
                    min={today}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    value={formData.deliveryDate}
                    onChange={handleDateChange}
                  />
                </div>
                <p className="text-xs text-gray-500">Livrările se fac de Luni până Sâmbătă. Duminica este zi liberă.</p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#111] p-8 rounded-3xl border border-white/5 shadow-xl sticky top-24">
            <h2 className="text-2xl font-bold text-white mb-8">Sumar Comandă</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Tip Produs:</span>
                <span className="text-white font-bold">{productType === '10x15' ? 'Clasic 10x15' : 'Stil Polaroid'}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Număr poze:</span>
                <span className="text-white font-bold">{photos.length}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Cost poze:</span>
                <span className="text-white font-bold">{totalPhotosCost} MDL</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Livrare:</span>
                <span className="text-white font-bold">{deliveryCost} MDL</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Plată:</span>
                <span className="text-purple-400 font-bold">Ramburs (la curier)</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="text-white font-bold text-lg">Total de plată:</span>
                <div className="text-right">
                  <span className="text-3xl font-black text-purple-500">{totalCost} MDL</span>
                </div>
              </div>
            </div>

            <button
              form="order-form"
              disabled={isSubmitting || photos.length < MIN_PHOTOS}
              className={`w-full py-5 rounded-2xl font-black text-xl transition-all shadow-xl ${isSubmitting || photos.length < MIN_PHOTOS ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/20 hover:scale-[1.02]'}`}
            >
              {isSubmitting ? 'Se procesează...' : 'PLASEAZĂ COMANDA'}
            </button>
            
            <p className="mt-4 text-center text-xs text-gray-600">
              Prin plasarea comenzii, sunteți de acord cu Termenii și Condițiile noastre.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
