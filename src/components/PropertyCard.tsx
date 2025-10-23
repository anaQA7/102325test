"use client";

import { Heart, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface PropertyCardProps {
  id?: string;
  title?: string;
  location?: string;
  price?: number;
  rating?: number;
  reviews?: number;
  images?: string[];
  host?: string;
  isSuperhost?: boolean;
}

export default function PropertyCard({
  id = "1",
  title = "Luxury Beachfront Villa",
  location = "Malibu, California",
  price = 450,
  rating = 4.95,
  reviews = 128,
  images = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  ],
  host = "Sarah",
  isSuperhost = true,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Card className="group cursor-pointer border-0 shadow-none bg-white overflow-hidden">
      {/* Image Carousel */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        <img
          src={images[currentImageIndex]}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 p-2 rounded-full hover:scale-110 transition-transform"
        >
          <Heart
            className={`h-5 w-5 ${
              isFavorite ? "fill-rose-500 text-rose-500" : "fill-white/80 text-white stroke-2"
            }`}
          />
        </button>

        {/* Superhost Badge */}
        {isSuperhost && (
          <Badge className="absolute top-3 left-3 bg-white text-gray-900 font-semibold">
            Superhost
          </Badge>
        )}

        {/* Image Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
              className={`h-1.5 rounded-full transition-all ${
                index === currentImageIndex
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/60 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 line-clamp-1">{title}</h3>
            <p className="text-sm text-gray-600">{location}</p>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <Star className="h-4 w-4 fill-gray-900 text-gray-900" />
            <span className="text-sm font-semibold">{rating}</span>
            <span className="text-sm text-gray-600">({reviews})</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-600">Hosted by {host}</p>
        
        <div className="pt-1">
          <span className="font-semibold text-gray-900">${price}</span>
          <span className="text-gray-600"> night</span>
        </div>
      </div>
    </Card>
  );
}