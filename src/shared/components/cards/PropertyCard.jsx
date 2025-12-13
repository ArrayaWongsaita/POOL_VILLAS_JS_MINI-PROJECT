import React from "react";
import { MapPin, Home } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import { pluralize } from "@/shared/lib/utils/pluralize";

export default function PropertyCard({ data = {} }) {
  const {
    id = 1,
    name = "Property Name",
    location = "Location",
    price = 2180000,
    availableUnits = 1,
    totalUnits = 1,
    description = "No description available",
    imageUrl = `https://picsum.photos/seed/1/800/600`,
  } = data;

  return (
    <div className="group  w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover aspect-video group-hover:scale-110 transition-transform duration-300"
        />
        {availableUnits > 0 && (
          <div className="absolute top-4 right-4 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold z-10">
            {availableUnits} Unit{pluralize(availableUnits)} Available
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 text-start">
        {/* Title */}
        <h2 className="text-sx mb-3">{name}</h2>

        {/* Location */}
        <div className="flex items-center gap-2  mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{location}</span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <p className="mb-1">Starting from</p>
          <p className="text-orange-500">฿{price?.toLocaleString()}</p>
        </div>

        {/* Units */}
        <div className="flex items-center gap-2  mb-4">
          <Home className="w-5 h-5 text-orange-500" />
          <span>
            {totalUnits} Total Unit{pluralize(totalUnits)}
          </span>
        </div>

        {/* Description */}
        <p className=" text-sm mb-6 line-clamp-2">{description}</p>

        {/* Button */}
        <Button variant="outline" className="w-full bg-white">
          View Details
        </Button>
      </div>
    </div>
  );
}
