const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'public', 'demo-seed.json');
fs.mkdirSync(path.dirname(file), { recursive: true });
const demo = {
  label: 'Aurora disposable demo data',
  createdAt: new Date().toISOString(),
  products: [
    { id: 'a-bag-01', name: 'The Sienna Tote', category: 'Bags', price: 68500, oldPrice: 82000, tag: 'BESTSELLER', color: 'Cognac', stock: 12, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85' },
    { id: 'a-shoe-02', name: 'Sunday Leather Loafer', category: 'Shoes', price: 54000, oldPrice: null, tag: 'NEW ARRIVAL', color: 'Espresso', stock: 8, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85' },
    { id: 'a-bag-03', name: 'The Mini Míra', category: 'Bags', price: 47500, oldPrice: null, tag: 'JUST IN', color: 'Butter', stock: 6, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85' },
    { id: 'a-shoe-04', name: 'Sculpted City Heel', category: 'Shoes', price: 61000, oldPrice: 74000, tag: 'FEW LEFT', color: 'Burgundy', stock: 4, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85' },
    { id: 'a-bag-05', name: 'The Weekend Carryall', category: 'Bags', price: 89000, oldPrice: null, tag: 'MADE TO MOVE', color: 'Cocoa', stock: 9, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85' },
    { id: 'a-shoe-06', name: 'Soft Step Ballet Flat', category: 'Shoes', price: 38500, oldPrice: null, tag: 'CUSTOMER FAVOURITE', color: 'Black', stock: 14, image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=85' }
  ],
  orders: [{ id: 'AU-20481', customer: 'Amara O.', total: 122500, status: 'On the way', channel: 'Online', eta: '2–3 business days' }],
  accounts: [{ name: 'Amara Okafor', email: 'amara@example.com', role: 'buyer' }]
};
fs.writeFileSync(file, JSON.stringify(demo, null, 2));
console.log(`Seeded ${demo.products.length} Aurora demo products and ${demo.orders.length} sample order in public/demo-seed.json.`);
console.log('This file is disposable. Run npm run clear-demo to remove it.');
