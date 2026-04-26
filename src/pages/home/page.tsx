import { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Header />
      <HeroBanner />
      <Filters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <ProductGrid
        selectedCategory={selectedCategory}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        sortBy={sortBy}
      />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}