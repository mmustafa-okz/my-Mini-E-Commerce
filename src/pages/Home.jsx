import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../Context/CartContext';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('all');
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([
      fetch('https://fakestoreapi.com/products').then(r => r.json()),
      fetch('https://fakestoreapi.com/products/categories').then(r => r.json())
    ])
      .then(([prod, cats]) => {
        if (!mounted) return;
        setProducts(prod);
        setCategories(cats);
        const highest = Math.ceil(Math.max(...prod.map(p => p.price)));
        setMaxPrice(highest);
        setFiltered(prod);
      })
      .finally(() => setLoading(false));
    return () => (mounted = false);
  }, []);

  useEffect(() => {
    let f = products.filter(p => p.price <= Number(maxPrice));
    if (search.trim()) f = f.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') f = f.filter(p => p.category === category);
    setFiltered(f);
  }, [maxPrice, search, category, products]);

  return (
    <div className="home-container">
      <div className="filter-bar">
        <div className="search-category">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="search-input"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="price-filter">
          <label>Max price: ${maxPrice}</label>
          <input
            type="range"
            min="0"
            max={products.length ? Math.ceil(Math.max(...products.map(p => p.price))) : 1000}
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="product-grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}
