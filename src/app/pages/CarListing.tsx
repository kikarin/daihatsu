import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router';
import { Filter } from 'lucide-react';
import CarCard from '../components/CarCard';
import { cars, CarCategory, vehicleCategories, getCategoryLabel } from '../data/cars';

const categories: (CarCategory | 'All')[] = ['All', ...vehicleCategories.map((item) => item.value)];

export default function CarListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as CarCategory | null;
  const minPriceParam = searchParams.get('minPrice');
  const maxPriceParam = searchParams.get('maxPrice');
  const compareParam = searchParams.get('compare');

  const [selectedCategory, setSelectedCategory] = useState<CarCategory | 'All'>(
    categoryParam || 'All'
  );
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name');
  const [minPrice, setMinPrice] = useState(minPriceParam || '');
  const [maxPrice, setMaxPrice] = useState(maxPriceParam || '');
  const [compareIds, setCompareIds] = useState<string[]>(
    compareParam ? compareParam.split(',').filter(Boolean).slice(0, 3) : []
  );

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
    setMinPrice(minPriceParam || '');
    setMaxPrice(maxPriceParam || '');
    setCompareIds(compareParam ? compareParam.split(',').filter(Boolean).slice(0, 3) : []);
  }, [categoryParam, minPriceParam, maxPriceParam, compareParam]);

  const minPriceNumber = Number(minPrice) || 0;
  const maxPriceNumber = Number(maxPrice) || 0;

  const filteredCars = cars.filter((car) => {
    const categoryMatched = selectedCategory === 'All' ? true : car.category === selectedCategory;
    const minMatched = minPriceNumber > 0 ? car.priceNumeric >= minPriceNumber : true;
    const maxMatched = maxPriceNumber > 0 ? car.priceNumeric <= maxPriceNumber : true;
    return categoryMatched && minMatched && maxMatched;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price-low') return a.priceNumeric - b.priceNumeric;
    if (sortBy === 'price-high') return b.priceNumeric - a.priceNumeric;
    return 0;
  });

  const updateSearchParams = (
    category: CarCategory | 'All',
    nextMinPrice: string,
    nextMaxPrice: string,
    nextCompareIds: string[]
  ) => {
    const nextParams: Record<string, string> = {};
    if (category !== 'All') nextParams.category = category;
    if (nextMinPrice) nextParams.minPrice = nextMinPrice;
    if (nextMaxPrice) nextParams.maxPrice = nextMaxPrice;
    if (nextCompareIds.length > 0) nextParams.compare = nextCompareIds.join(',');
    setSearchParams(nextParams);
  };

  const handleCategoryChange = (category: CarCategory | 'All') => {
    setSelectedCategory(category);
    updateSearchParams(category, minPrice, maxPrice, compareIds);
  };

  const handlePriceChange = (field: 'min' | 'max', value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    const nextMinPrice = field === 'min' ? numericValue : minPrice;
    const nextMaxPrice = field === 'max' ? numericValue : maxPrice;

    setMinPrice(nextMinPrice);
    setMaxPrice(nextMaxPrice);
    updateSearchParams(selectedCategory, nextMinPrice, nextMaxPrice, compareIds);
  };

  const handleToggleCompare = (carId: string) => {
    let nextCompareIds: string[] = [];
    if (compareIds.includes(carId)) {
      nextCompareIds = compareIds.filter((id) => id !== carId);
    } else {
      if (compareIds.length >= 3) return;
      nextCompareIds = [...compareIds, carId];
    }
    setCompareIds(nextCompareIds);
    updateSearchParams(selectedCategory, minPrice, maxPrice, nextCompareIds);
  };

  const selectedCarsForCompare = compareIds
    .map((id) => cars.find((car) => car.id === id))
    .filter((car): car is (typeof cars)[number] => Boolean(car));

  return (
    <div className="min-h-screen bg-muted pt-20 lg:pt-24">
      <div className="bg-secondary text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Semua Mobil Daihatsu</h1>
          <p className="text-lg text-gray-200">
            Temukan mobil impian Anda dari koleksi lengkap kami
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8 items-start">
          <aside className="bg-white rounded-xl shadow-sm border border-border p-4 lg:p-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-foreground">Filter</span>
            </div>

            <div className="mb-5">
              <div className="text-sm font-medium text-foreground mb-2">Kategori</div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary text-white'
                        : 'bg-muted text-foreground hover:bg-primary/10'
                    }`}
                  >
                    {category === 'All' ? 'Semua' : getCategoryLabel(category)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <div className="text-sm font-medium text-foreground mb-2">Harga</div>
              <div className="space-y-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={minPrice}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  placeholder="Harga min"
                  className="w-full px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  value={maxPrice}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  placeholder="Harga max"
                  className="w-full px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label htmlFor="sort" className="text-sm font-medium text-foreground mb-2 block">
                Urutkan
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="name">Nama</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
              </select>
            </div>
          </aside>

          <div>
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{sortedCars.length}</span>{' '}
                {sortedCars.length === 1 ? 'car' : 'cars'}
                {selectedCategory !== 'All' && (
                  <span> di kategori <span className="font-semibold text-foreground">{getCategoryLabel(selectedCategory)}</span></span>
                )}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border p-4 lg:p-6 mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div>
                  <h3 className="font-semibold text-foreground">Bandingkan Mobil</h3>
                  <p className="text-sm text-muted-foreground">
                    Pilih hingga 3 mobil untuk dibandingkan ({selectedCarsForCompare.length}/3)
                  </p>
                </div>
                <div className="lg:ml-auto flex items-center gap-2">
                  <Link
                    to={selectedCarsForCompare.length > 0 ? `/cars/compare?ids=${compareIds.join(',')}` : '#'}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCarsForCompare.length > 0
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-muted text-muted-foreground pointer-events-none'
                    }`}
                  >
                    Buka Halaman Compare
                  </Link>
                </div>
              </div>
              {selectedCarsForCompare.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedCarsForCompare.map((car) => (
                    <span
                      key={car.id}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {car.name}
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(car.id)}
                        className="font-semibold"
                      >
                        x
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {sortedCars.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🚗</div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">No cars found</h3>
                <p className="text-muted-foreground mb-6">
                  Try selecting a different category
                </p>
                <button
                  onClick={() => handleCategoryChange('All')}
                  className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  View All Cars
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {sortedCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onToggleCompare={handleToggleCompare}
                    isCompareSelected={compareIds.includes(car.id)}
                    canSelectCompare={compareIds.includes(car.id) || compareIds.length < 3}
                    actionMode="compareOnly"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
