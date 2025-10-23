import PropertyCard from "./PropertyCard";

const mockProperties = [
  {
    id: "1",
    title: "Luxury Beachfront Villa",
    location: "Malibu, California",
    price: 450,
    rating: 4.95,
    reviews: 128,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    host: "Sarah",
    isSuperhost: true,
  },
  {
    id: "2",
    title: "Modern Mountain Cabin",
    location: "Aspen, Colorado",
    price: 320,
    rating: 4.89,
    reviews: 94,
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
    ],
    host: "Michael",
    isSuperhost: true,
  },
  {
    id: "3",
    title: "Downtown Loft Apartment",
    location: "New York, New York",
    price: 280,
    rating: 4.92,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    ],
    host: "Emma",
    isSuperhost: false,
  },
  {
    id: "4",
    title: "Cozy Countryside Cottage",
    location: "Cotswolds, England",
    price: 195,
    rating: 4.88,
    reviews: 73,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    host: "Oliver",
    isSuperhost: true,
  },
  {
    id: "5",
    title: "Tropical Beach House",
    location: "Tulum, Mexico",
    price: 380,
    rating: 4.97,
    reviews: 201,
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    ],
    host: "Sofia",
    isSuperhost: true,
  },
  {
    id: "6",
    title: "Historic Castle Suite",
    location: "Edinburgh, Scotland",
    price: 520,
    rating: 4.91,
    reviews: 87,
    images: [
      "https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    ],
    host: "James",
    isSuperhost: false,
  },
  {
    id: "7",
    title: "Lakeside Retreat",
    location: "Lake Tahoe, Nevada",
    price: 410,
    rating: 4.94,
    reviews: 142,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80",
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
    ],
    host: "Ava",
    isSuperhost: true,
  },
  {
    id: "8",
    title: "Urban Penthouse",
    location: "Miami, Florida",
    price: 550,
    rating: 4.96,
    reviews: 189,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    ],
    host: "Lucas",
    isSuperhost: true,
  },
];

export default function PropertyGrid() {
  return (
    <div className="container px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockProperties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </div>
  );
}