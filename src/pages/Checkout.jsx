import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const entries = Object.values(cart);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!entries.length) {
      alert('Cart is empty.');
      navigate('/');
      return;
    }
    if (!form.name || !form.email || !form.address) {
      alert('Please fill Name, Email, and Address.');
      return;
    }
    alert('Order placed successfully!');
    clearCart();
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="space-y-3 border rounded p-4">
          <div>
            <label className="block text-sm">Name</label>
            <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-2 py-2" />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input name="email" value={form.email} onChange={handleChange} type="email" className="w-full border rounded px-2 py-2" />
          </div>
          <div>
            <label className="block text-sm">Address</label>
            <input name="address" value={form.address} onChange={handleChange} className="w-full border rounded px-2 py-2" />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm">City</label>
              <input name="city" value={form.city} onChange={handleChange} className="w-full border rounded px-2 py-2" />
            </div>
            <div className="w-32">
              <label className="block text-sm">ZIP</label>
              <input name="zip" value={form.zip} onChange={handleChange} className="w-full border rounded px-2 py-2" />
            </div>
          </div>
          <button type="submit" className="py-2 px-4 bg-blue-600 text-white rounded">Place Order</button>
        </form>

        <div className="border rounded p-4">
          <h3 className="font-semibold">Order Summary</h3>
          {entries.length === 0 ? (
            <div className="py-6">No items in cart</div>
          ) : (
            <div className="space-y-3 mt-3">
              {entries.map(e => (
                <div key={e.product.id} className="flex items-center gap-3">
                  <img src={e.product.image} alt="" className="w-12 h-12 object-contain" />
                  <div className="flex-1 text-sm">{e.product.title} x {e.qty}</div>
                  <div className="font-medium">${(e.product.price * e.qty).toFixed(2)}</div>
                </div>
              ))}
              <div className="mt-3 font-bold">Total: ${totalPrice.toFixed(2)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
