
import React, { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';
import { Package, Phone, MapPin, Calendar, Clock, Download, ChevronRight, CheckCircle, Truck, Printer, Trash2, ExternalLink, Image as ImageIcon } from 'lucide-react';

const Admin: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  }, []);

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const deleteOrder = (orderId: string) => {
    if (window.confirm('Ești sigur că vrei să ștergi această comandă?')) {
      const updatedOrders = orders.filter(order => order.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      if (selectedOrder?.id === orderId) setSelectedOrder(null);
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'text-yellow-500 bg-yellow-500/10';
      case OrderStatus.PRINTING: return 'text-blue-500 bg-blue-500/10';
      case OrderStatus.SHIPPED: return 'text-purple-500 bg-purple-500/10';
      case OrderStatus.COMPLETED: return 'text-green-500 bg-green-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black text-white mb-2">Administrare</h1>
          <p className="text-gray-400">Gestionare comenzi pozeprintate.md</p>
        </div>
        <div className="bg-purple-600/10 border border-purple-500/20 px-4 py-2 rounded-xl text-purple-400 font-bold text-sm">
          Total Comenzi: {orders.length}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Orders List */}
        <div className="lg:col-span-1 space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
          {orders.length === 0 ? (
            <div className="text-center py-20 bg-[#111] rounded-3xl border border-white/5">
              <Package className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">Nicio comandă momentan.</p>
            </div>
          ) : (
            orders.map(order => (
              <div 
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${selectedOrder?.id === order.id ? 'bg-purple-600/10 border-purple-500/50' : 'bg-[#111] border-white/5 hover:border-white/20'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono text-gray-500">{order.id}</span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <h3 className="text-white font-bold">{order.customerName}</h3>
                <p className="text-gray-500 text-sm mb-3">{order.city}</p>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-purple-400 font-bold">{order.totalCost} MDL</span>
                  <span className="text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Details */}
        <div className="lg:col-span-2">
          {selectedOrder ? (
            <div className="bg-[#111] rounded-3xl border border-white/5 overflow-hidden animate-in fade-in slide-in-from-right-4">
              <div className="p-8 border-b border-white/5 bg-white/5 flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Detalii Comandă</h2>
                  <p className="text-gray-500 font-mono text-sm">{selectedOrder.id}</p>
                </div>
                <button 
                  onClick={() => deleteOrder(selectedOrder.id)}
                  className="p-3 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-xl transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <section>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Client</h4>
                    <div className="space-y-3">
                      <div className="flex items-center text-white">
                        <Package className="w-4 h-4 mr-3 text-purple-500" />
                        <span className="font-medium">{selectedOrder.customerName}</span>
                      </div>
                      <div className="flex items-center text-white">
                        <Phone className="w-4 h-4 mr-3 text-purple-500" />
                        <a href={`tel:${selectedOrder.phone}`} className="hover:text-purple-400">{selectedOrder.phone}</a>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Livrare</h4>
                    <div className="space-y-3">
                      <div className="flex items-start text-white">
                        <MapPin className="w-4 h-4 mr-3 text-purple-500 mt-1" />
                        <span>{selectedOrder.city}, {selectedOrder.address}</span>
                      </div>
                      <div className="flex items-center text-white">
                        <Truck className="w-4 h-4 mr-3 text-purple-500" />
                        <span>{selectedOrder.deliveryType}</span>
                      </div>
                      <div className="flex items-center text-white">
                        <Calendar className="w-4 h-4 mr-3 text-purple-500" />
                        <span>Data dorită: {selectedOrder.deliveryDate}</span>
                      </div>
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <section>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Detalii Produse</h4>
                    <div className="bg-black/40 p-5 rounded-2xl space-y-3 border border-white/5">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Produs:</span>
                        <span className="text-white font-bold">{selectedOrder.productType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Cantitate:</span>
                        <span className="text-white font-bold">{selectedOrder.photoCount} poze</span>
                      </div>
                      <div className="pt-2 border-t border-white/10 flex justify-between">
                        <span className="text-gray-400">Total de plată:</span>
                        <span className="text-purple-400 font-black text-xl">{selectedOrder.totalCost} MDL</span>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Status Comandă</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => updateStatus(selectedOrder.id, OrderStatus.PENDING)}
                        className={`flex items-center justify-center py-2 rounded-lg text-xs font-bold transition-all ${selectedOrder.status === OrderStatus.PENDING ? 'bg-yellow-500 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                      >
                        În așteptare
                      </button>
                      <button 
                        onClick={() => updateStatus(selectedOrder.id, OrderStatus.PRINTING)}
                        className={`flex items-center justify-center py-2 rounded-lg text-xs font-bold transition-all ${selectedOrder.status === OrderStatus.PRINTING ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                      >
                        Se printează
                      </button>
                      <button 
                        onClick={() => updateStatus(selectedOrder.id, OrderStatus.SHIPPED)}
                        className={`flex items-center justify-center py-2 rounded-lg text-xs font-bold transition-all ${selectedOrder.status === OrderStatus.SHIPPED ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                      >
                        Expediată
                      </button>
                      <button 
                        onClick={() => updateStatus(selectedOrder.id, OrderStatus.COMPLETED)}
                        className={`flex items-center justify-center py-2 rounded-lg text-xs font-bold transition-all ${selectedOrder.status === OrderStatus.COMPLETED ? 'bg-green-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                      >
                        Finalizată
                      </button>
                    </div>
                  </section>
                </div>
              </div>

              <div className="p-8 border-t border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Fotografii Client ({selectedOrder.photoCount})</h4>
                  <button className="text-purple-400 text-sm font-bold flex items-center hover:underline">
                    <Download className="w-4 h-4 mr-2" /> Descarcă Arhivă ZIP
                  </button>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                  {selectedOrder.photoUrls.map((url, i) => (
                    <a key={i} href={url} target="_blank" rel="noreferrer" className="aspect-square rounded-lg overflow-hidden border border-white/10 relative group block">
                      <img src={url} className="w-full h-full object-cover" alt={`Photo ${i}`} />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <ExternalLink className="w-4 h-4 text-white" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-32 bg-[#111]/30 rounded-3xl border border-dashed border-white/5">
              <ImageIcon className="w-16 h-16 text-gray-700 mb-6" />
              <p className="text-gray-500 text-lg">Selectează o comandă din stânga pentru a vedea detaliile</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
