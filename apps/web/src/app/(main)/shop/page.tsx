"use client";
import Image from "next/image";
import ImagePreviewModal from "@/components/ImagePreviewModal";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Eternal Embrace Ring",
    brand: "by Lusture & Co.",
    price: 330,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
  {
    id: 2,
    name: "Harmonic Serenity Ring",
    brand: "by Aurora Jewels",
    price: 325,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
  {
    id: 3,
    name: "Starlit Voyage Ring",
    brand: "by Gilded Grace",
    price: 300,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
  {
    id: 4,
    name: "Eternal Embrace Ring",
    brand: "by Lusture & Co.",
    price: 330,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
  {
    id: 5,
    name: "Harmonic Serenity Ring",
    brand: "by Aurora Jewels",
    price: 325,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
  {
    id: 8,
    name: "Starlit Voyage Ring",
    brand: "by Gilded Grace",
    price: 300,
    image: "https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg",
  },
];

export default function ShopPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl md:text-5xl font-serif">Best Selling</h1>
        <button className="text-sm text-gray-600 hover:text-black transition">Shop all</button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedImage(product.image)}>
            {/* Card */}
            <div className="relative bg-gray-50 rounded-xl p-6 transition-shadow duration-300 group-hover:shadow-lg">
              {/* Image */}
              <div className="flex items-center justify-center h-52">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={220}
                  height={220}
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Info */}
            <div className="mt-4">
              <h3 className="text-sm font-medium group-hover:text-[#c9a24d] transition">{product.name}</h3>
              <p className="text-xs text-gray-500">{product.brand}</p>
              <p className="mt-2 font-semibold text-sm">${product.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
      <ImagePreviewModal open={!!selectedImage} image={selectedImage || ""} alt="Product preview" onClose={() => setSelectedImage(null)} />
    </div>
  );
}
