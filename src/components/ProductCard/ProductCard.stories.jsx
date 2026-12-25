import { ProductCard } from './ProductCard';

export default {
  title: 'Components/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  argTypes: {
    rating: {
      control: { type: 'range', min: 1, max: 5, step: 0.1 },
    },
    inStock: {
      control: 'boolean',
    },
    featured: {
      control: 'boolean',
    },
    onAddToCart: { action: 'added-to-cart' },
  },
};

export const Default = {
  args: {
    title: 'Wireless Headphones',
    category: 'Audio',
    price: 79.99,
    rating: 4.8,
    imageUrl: '/images/headphones.svg',
    inStock: true,
    featured: false,
  },
};

export const Featured = {
  args: {
    title: 'Smart Watch Pro',
    category: 'Wearables',
    price: 199.99,
    rating: 4.9,
    badge: 'Featured',
    imageUrl: '/images/watch.svg',
    inStock: true,
    featured: true,
  },
};

export const OnSale = {
  args: {
    title: 'Mechanical Keyboard',
    category: 'Accessories',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    badge: '30% OFF',
    imageUrl: '/images/keyboard.svg',
    inStock: true,
    featured: false,
  },
};

export const OutOfStock = {
  args: {
    title: 'Wireless Headphones',
    category: 'Audio',
    price: 79.99,
    rating: 4.8,
    badge: 'Sold Out',
    imageUrl: '/images/headphones.svg',
    inStock: false,
    featured: false,
  },
};
