import React from 'react';
import { Link, useSearchParams } from 'react-router';
import { cars } from '../data/cars';

export default function CarCompare() {
  const [searchParams] = useSearchParams();
  const idsParam = searchParams.get('ids') || '';
  const selectedIds = idsParam.split(',').filter(Boolean).slice(0, 3);
  const selectedCars = selectedIds
    .map((id) => cars.find((car) => car.id === id))
    .filter((car): car is (typeof cars)[number] => Boolean(car));

  const compareKeys = Array.from(
    new Set(
      selectedCars.flatMap((car) =>
        (car.compareSpecs || []).map((spec) => `${spec.key}:::${spec.label}`)
      )
    )
  );

  if (selectedCars.length === 0) {
    return (
      <div className="min-h-screen bg-muted pt-20 lg:pt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4 text-foreground">Bandingkan Mobil</h1>
          <p className="text-muted-foreground mb-8">
            Belum ada mobil terpilih. Silakan pilih dari halaman listing terlebih dahulu.
          </p>
          <Link
            to="/cars"
            className="inline-flex px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            Pilih Mobil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <h1 className="text-3xl lg:text-5xl font-bold mb-4 text-foreground">Bandingkan Mobil</h1>
        <p className="text-muted-foreground mb-8">
          Perbandingan ringkas berdasarkan data yang saat ini tersedia.
        </p>

        <div className="overflow-x-auto bg-white rounded-xl border border-border">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-semibold text-foreground">Spesifikasi</th>
                {selectedCars.map((car) => (
                  <th key={car.id} className="text-left p-4 font-semibold text-foreground">
                    <div>{car.name}</div>
                    <div className="text-sm text-primary mt-1">{car.price}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareKeys.map((entry) => {
                const [key, label] = entry.split(':::');
                return (
                  <tr key={entry} className="border-b border-border last:border-0">
                    <td className="p-4 font-medium text-foreground">{label}</td>
                    {selectedCars.map((car) => {
                      const value = car.compareSpecs?.find((item) => item.key === key)?.value || '-';
                      return (
                        <td key={`${entry}-${car.id}`} className="p-4 text-muted-foreground">
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
