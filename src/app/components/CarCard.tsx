import React from 'react';
import { Link } from 'react-router';
import { FaWhatsapp } from 'react-icons/fa';
import { Car } from '../data/cars';

interface CarCardProps {
  car: Car;
  isCompareSelected?: boolean;
  canSelectCompare?: boolean;
  onToggleCompare?: (carId: string) => void;
  actionMode?: 'default' | 'compareOnly' | 'none';
}

export default function CarCard({
  car,
  isCompareSelected = false,
  canSelectCompare = true,
  onToggleCompare,
  actionMode = 'default'
}: CarCardProps) {
  const whatsappNumber = '6281297000660';
  const whatsappMessage = `Halo, saya tertarik dengan ${car.name}`;
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-border">
      <Link to={`/cars/${car.id}`}>
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-contain p-2 hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            {car.categoryLabel || car.category}
          </span>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(car.id)}
              disabled={!isCompareSelected && !canSelectCompare}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                isCompareSelected
                  ? 'bg-primary text-white'
                  : canSelectCompare
                    ? 'bg-muted text-foreground hover:bg-primary/10'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {isCompareSelected ? 'Dipilih' : 'Bandingkan'}
            </button>
          )}
        </div>

        <Link to={`/cars/${car.id}`}>
          <h3 className="text-xl font-semibold text-foreground mb-2 hover:text-primary transition-colors">
            {car.name}
          </h3>
        </Link>

        <p className="text-2xl font-bold text-primary mb-4">{car.price}</p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-muted-foreground">
          <div>
            <div className="font-medium text-foreground">Mesin</div>
            <div>{car.specs.engine}</div>
          </div>
          <div>
            <div className="font-medium text-foreground">Transmisi</div>
            <div>{car.specs.transmission}</div>
          </div>
        </div>

        {actionMode === 'default' && (
          <div className="flex gap-2">
            <Link
              to={`/cars/${car.id}`}
              className="flex-1 px-4 py-2.5 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors text-center font-medium"
            >
              Lihat Detail
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium flex items-center gap-2"
            >
              <FaWhatsapp className="w-5 h-5" />
            </a>
          </div>
        )}
        {actionMode === 'compareOnly' && onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            disabled={!isCompareSelected && !canSelectCompare}
            className={`w-full px-4 py-2.5 rounded-lg text-center font-medium transition-colors ${
              isCompareSelected
                ? 'bg-primary text-white'
                : canSelectCompare
                  ? 'bg-secondary text-white hover:bg-secondary/90'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            {isCompareSelected ? 'Hapus dari Perbandingan' : 'Bandingkan'}
          </button>
        )}
      </div>
    </div>
  );
}
