import { MapPin, CalendarDays, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const DestinationCard = ({ destination }) => {
  console.log(destination);

  return (
    <div>
      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        {/* Image Section */}
        <div className="relative">
          <Image
            src={destination.imageUrl}
            alt="Bali Paradise"
            width={400}
            height={250}
            className="h-60 w-full object-cover"
          />

          {/* Rating */}
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded bg-white px-3 py-1 shadow">
            <span className="font-medium">4.5</span>
            <Star size={16} fill="black" />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <div className="mb-2 flex items-center gap-2 text-gray-500">
            <MapPin size={16} />
            <span>{destination.country}</span>
          </div>

          {/* Title + Price */}
          <div className="mb-3 flex items-start justify-between">
            <h2 className="text-2xl font-semibold">{destination.destinationName}</h2>

            <div>
              <span className="text-2xl font-bold">${destination.price}</span>
              <span className="text-sm text-gray-500">/Person</span>
            </div>
          </div>

          {/* Duration */}
          <div className="mb-4 flex items-center gap-2 text-gray-500">
            <CalendarDays size={16} />
            <span>7 Days/6 Nights</span>
          </div>

          <hr />

          {/* Button */}
          <button className="mt-4 flex items-center gap-2 text-sky-500 transition hover:text-sky-600">
            <span className="font-medium uppercase">Book Now</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
