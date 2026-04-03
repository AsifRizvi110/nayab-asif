
import { Product, Testimonial, Sale, Purchase } from './types';

export const WHATSAPP_NUMBER = "+923333120502";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Aura Premium Timepiece",
    description: "Classic elegance meets modern precision.",
    fullDescription: "The Aura Premium Timepiece is crafted from surgical-grade stainless steel with a scratch-resistant sapphire crystal. It features a reliable automatic movement and a minimalist dial that transitions perfectly from boardroom to evening events.",
    price: 249.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    featured: true,
    stock: 12
  },
  {
    id: "2",
    name: "Sonic Pro Noise Cancelling",
    description: "Immersive sound in every environment.",
    fullDescription: "Experience audio like never before. The Sonic Pro features advanced active noise cancellation, 40-hour battery life, and spatial audio support. Lightweight design with memory foam ear cushions for all-day comfort.",
    price: 329.00,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
    featured: true,
    stock: 8
  },
  {
    id: "3",
    name: "Lumiere Smart Lamp",
    description: "Minimalist lighting for the modern home.",
    fullDescription: "Control your ambiance with a touch. The Lumiere Smart Lamp offers 16 million colors, adjustable warmth, and seamless integration with your smart home ecosystem. Its sleek brushed aluminum finish complements any desk.",
    price: 89.50,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop",
    featured: true,
    stock: 25
  },
  {
    id: "4",
    name: "Executive Leather Satchel",
    description: "Handcrafted from top-grain Italian leather.",
    fullDescription: "A timeless companion for the professional. This satchel features a padded 16-inch laptop compartment, antique brass hardware, and a reinforced shoulder strap. Gets better with age.",
    price: 185.00,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=1000&auto=format&fit=crop",
    featured: false,
    stock: 5
  },
  {
    id: "5",
    name: "Nova Wireless Charging Pad",
    description: "Fast charging in a sleek, fabric finish.",
    fullDescription: "Declutter your workspace. The Nova pad supports 15W fast charging for all Qi-enabled devices. Features intelligent temperature control and a non-slip weighted base.",
    price: 45.00,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?q=80&w=1000&auto=format&fit=crop",
    featured: false,
    stock: 42
  },
  {
    id: "6",
    name: "Zenith Essential Fragrance",
    description: "A scent of cedarwood and fresh bergamot.",
    fullDescription: "A sophisticated fragrance designed for those who appreciate subtle complexity. Long-lasting notes of earthy cedar combined with a bright citrus finish.",
    price: 75.00,
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop",
    featured: true,
    stock: 18
  }
];

export const MOCK_SALES: Sale[] = [
  { id: 'S1', productId: '1', productName: 'Aura Premium Timepiece', amount: 249.99, date: '2024-05-15', customerName: 'John Doe' },
  { id: 'S2', productId: '2', productName: 'Sonic Pro Headphones', amount: 329.00, date: '2024-05-14', customerName: 'Alice Smith' },
  { id: 'S3', productId: '1', productName: 'Aura Premium Timepiece', amount: 249.99, date: '2024-05-14', customerName: 'Bob Wilson' },
];

export const MOCK_PURCHASES: Purchase[] = [
  { id: 'P1', vendor: 'TechSupply Co', item: 'Nova Charging Coils', cost: 1200.00, date: '2024-05-10', status: 'Received' },
  { id: 'P2', vendor: 'Global Leather', item: 'Grade A Cowhide', cost: 3500.00, date: '2024-05-12', status: 'Pending' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Architect",
    content: "The quality of the Aura watch exceeded my expectations. It feels much more expensive than it actually is. Shipping was incredibly fast!",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Product Designer",
    content: "I've tried many smart lamps, but the Lumiere is on another level. The build quality is solid and the app integration is flawless.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Freelance Photographer",
    content: "The Sonic Pro headphones have become my go-to for editing. The sound profile is balanced and the noise cancellation is eerie.",
    avatar: "https://i.pravatar.cc/150?u=elena"
  }
];
