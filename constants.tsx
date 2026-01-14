
import React from 'react';
import { Product } from './types';

export const BRAND_INFO = {
  name: "Cyber Bit Byte",
  website: "cyberbitbyte.com",
  tagline: "Delivering innovative software solutions and IT Services.",
  location: "Dhaka, Bangladesh",
  phone: "+8801617440880",
  email: "cyberbitbyte@gmail.com",
  social: {
    facebook: "https://facebook.com/cyberbitbyte",
    youtube: "https://youtube.com/@cyberbitbyte",
    linkedin: "https://linkedin.com/company/cyberbitbyte"
  }
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Razer Blade 16 (2024)',
    category: 'Laptops',
    price: 3299.99,
    description: 'Ultimate power for gaming and creative work. Features NVIDIA GeForce RTX 4090 and 14th Gen Intel Core i9.',
    specs: ['32GB RAM', '2TB SSD', 'RTX 4090', 'OLED T9 Display'],
    imageUrl: 'https://images.unsplash.com/photo-1544111862-4726fe833ec5?q=80&w=800&auto=format&fit=crop',
    stock: 5,
    rating: 4.9,
  },
  {
    id: '2',
    name: 'ASUS ROG Swift OLED PG27AQDM',
    category: 'Monitors',
    price: 899.00,
    description: '27-inch 1440p OLED gaming monitor with 240Hz refresh rate and ultra-fast 0.03ms response time.',
    specs: ['240Hz', '0.03ms GTG', '99% DCI-P3', 'G-SYNC Compatible'],
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
    stock: 12,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Logitech G Pro X Superlight 2',
    category: 'Peripherals',
    price: 159.99,
    description: 'The world’s favorite pro gaming mouse, refined. Now lighter, faster, and more precise than ever.',
    specs: ['60g weight', 'HERO 2 Sensor', '95h Battery Life', 'Lightforce Switches'],
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop',
    stock: 25,
    rating: 4.9,
  },
  {
    id: '4',
    name: 'NVIDIA GeForce RTX 4080 Super',
    category: 'Components',
    price: 999.99,
    description: 'High-performance graphics card for extreme 4K gaming and AI workflows.',
    specs: ['16GB GDDR6X', 'DLSS 3.5', 'Ray Tracing', 'Triple Fan Design'],
    imageUrl: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    stock: 8,
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Keychron Q1 Max Wireless',
    category: 'Peripherals',
    price: 219.00,
    description: 'Custom mechanical keyboard with aluminum body, hot-swappable switches, and triple-mode connectivity.',
    specs: ['75% Layout', 'Gasket Mount', 'OSA PBT Keycaps', 'South-facing RGB'],
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop',
    stock: 15,
    rating: 4.6,
  },
  {
    id: '6',
    name: 'AMD Ryzen 9 7950X3D',
    category: 'Components',
    price: 649.00,
    description: 'The ultimate gaming processor with AMD 3D V-Cache technology.',
    specs: ['16 Cores', '32 Threads', '128MB L3 Cache', 'AM5 Socket'],
    imageUrl: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    stock: 10,
    rating: 4.9,
  },
  {
    id: '7',
    name: 'Samsung 990 Pro 2TB',
    category: 'Storage',
    price: 189.99,
    description: 'Industry-leading NVMe Gen4 SSD for extreme loading speeds and data management.',
    specs: ['7450 MB/s Read', '6900 MB/s Write', 'Heatsink Included', 'V-NAND Tech'],
    imageUrl: 'https://images.unsplash.com/photo-1597872200370-496de215a55d?q=80&w=800&auto=format&fit=crop',
    stock: 30,
    rating: 4.9,
  },
  {
    id: '8',
    name: 'Corsair Vengeance RGB 64GB',
    category: 'Components',
    price: 249.99,
    description: 'High-performance DDR5 memory optimized for Intel motherboards with dynamic RGB lighting.',
    specs: ['DDR5 6000MHz', 'CL30 Latency', 'iCUE Compatible', 'Intel XMP 3.0'],
    imageUrl: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=800&auto=format&fit=crop',
    stock: 20,
    rating: 4.8,
  },
];

export const CATEGORIES = ['All', 'Laptops', 'Components', 'Peripherals', 'Monitors', 'Storage'];

export const Icons = {
  Cart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  ),
  ChevronLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
  ),
  // Fixed Star icon component to allow standard React props (like 'key') by using React.SVGProps
  Star: ({ filled, ...props }: { filled?: boolean } & React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={filled ? "text-yellow-400" : "text-slate-400"}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
  ),
  Facebook: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Youtube: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  ),
};
