export type CarCategory = 'MPV' | 'SUV' | 'Hatchback' | 'Commercial';

export interface CarCompareSpec {
  key: string;
  label: string;
  value: string;
  group: 'performance' | 'comfort' | 'capacity' | 'safety';
}

export interface Car {
  id: string;
  name: string;
  category: CarCategory;
  categoryLabel?: string;
  price: string;
  priceNumeric: number;
  image: string;
  images?: string[];
  media360?: {
    exterior: string[];
    interior: string[];
  };
  description: string;
  features: string[];
  compareSpecs?: CarCompareSpec[];
  detailedSpecs?: {
    dimensions?: Array<{ label: string; value: string }>;
    chassis?: Array<{ label: string; value: string }>;
    engineDetails?: Array<{ label: string; value: string }>;
  };
  specs: {
    engine: string;
    transmission: string;
    seats: string;
    fuel: string;
    power: string;
  };
}

export const categoryOrder: CarCategory[] = ['Hatchback', 'Commercial', 'MPV', 'SUV'];

export const getCategoryLabel = (category: CarCategory) =>
  category === 'Commercial' ? 'Komersial' : category;

export const vehicleCategories = categoryOrder.map((category) => ({
  value: category,
  label: getCategoryLabel(category),
  path: `/cars?category=${category}`
}));

const buildCompareSpecs = (car: Car): CarCompareSpec[] => [
  { key: 'engine', label: 'Mesin', value: car.specs.engine, group: 'performance' },
  { key: 'transmission', label: 'Transmisi', value: car.specs.transmission, group: 'performance' },
  { key: 'power', label: 'Daya', value: car.specs.power, group: 'performance' },
  { key: 'seats', label: 'Kapasitas Kursi', value: car.specs.seats, group: 'capacity' },
  { key: 'fuel', label: 'Bahan Bakar', value: car.specs.fuel, group: 'comfort' }
];

export const cars: Car[] = [
  {
    id: 'xenia',
    name: 'ALL NEW XENIA',
    category: 'MPV',
    price: 'Rp233.650.000',
    priceNumeric: 233650000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/360degview/exterior360/XENIA01/Xenia_Icy_White/Xenia_Icy_White_01.png',
    categoryLabel: getCategoryLabel('MPV'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/360degview/exterior360/XENIA01/Xenia_Icy_White/Xenia_Icy_White_01.png',
      'https://medias.astra-daihatsu.id/sys-master-media/h3a/h8a/8804612800542/Xenia_1_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/he8/h8a/8804612866078/Xenia_2_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hf9/h8d/8804612931614/Xenia_3_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h50/h8e/8804612964382/Xenia_4_besar.png?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'MPV keluarga modern dengan kabin lega, desain sporty, dan efisiensi tinggi.',
    features: [
      'Disc Ventilated Front Brake',
      'Mac Pherson Strut',
      'Electronic Fuel Injection',
      'Ground Clearance 195 mm',
      'Wheelbase 2750 mm'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4395' },
        { label: 'Lowest Distance / Ground Clearance', value: '195' },
        { label: 'Distance Tread (Front / Front)', value: '1515' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2750' },
        { label: 'Overall Width / Width', value: '1730' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '3636' },
        { label: 'Front Brake / Front Brake', value: 'Disc, Ventilated' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1276' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '0,895' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5545' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut' },
        { label: 'Ukuran Ban', value: '185/65 R15' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '1NR VE, DOHC Dual VVT-i' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1329' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '12.4/4200' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: '1NR VE / 1329 cc',
      transmission: 'MT',
      seats: '7 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '12.4/4200'
    },
    compareSpecs: []
  },
  {
    id: 'sigra',
    name: 'NEW ASTRA DAIHATSU SIGRA',
    category: 'MPV',
    price: 'Rp143.400.000',
    priceNumeric: 143400000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h08/h05/8802686566430',
    categoryLabel: getCategoryLabel('MPV'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/h08/h05/8802686566430',
      'https://medias.astra-daihatsu.id/sys-master-media/h38/h68/8802687385630?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/he1/h67/8802687352862?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h4a/h6b/8802687451166?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hdf/h6a/8802687418398?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h47/h6e/8802687516702?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'MPV kompak ekonomis dengan kabin nyaman dan konsumsi BBM efisien untuk keluarga.',
    features: [
      'Ventilated Disc Brake',
      'Mac Pherson Strut',
      'Electronic Fuel Injection',
      'Ground Clearance 180 mm',
      'Wheelbase 2525 mm'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4110' },
        { label: 'Lowest Distance / Ground Clearance', value: '180' },
        { label: 'Distance Tread (Front / Front)', value: '1480' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2525' },
        { label: 'Overall Width / Width', value: '1655' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '3.417' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc Brake' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.250' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '0.865' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.545' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut' },
        { label: 'Ukuran Ban', value: '175/65 R14' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '1KR-VE, DOHC VVT-i' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '998' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '9.1/4400' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: '1KR-VE / 998 cc',
      transmission: 'MT',
      seats: '7 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '9.1/4400'
    },
    compareSpecs: []
  },
  {
    id: 'luxio',
    name: 'NEW LUXIO',
    category: 'MPV',
    price: 'Rp244.250.000',
    priceNumeric: 244250000,
    image: 'https://imgcdn.oto.com/large/gallery/exterior/7/65/daihatsu-luxio-front-angle-high-view-661232.jpg',
    categoryLabel: getCategoryLabel('MPV'),
    images: [
      'https://imgcdn.oto.com/large/gallery/exterior/7/65/daihatsu-luxio-front-angle-high-view-661232.jpg',
      'https://medias.astra-daihatsu.id/sys-master-media/ha7/h5e/8857616056350/Luxio%201.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/he8/h5a/8857616187422/Luxio%202.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hd9/h54/8857616318494/Luxio%203.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h1a/h51/8857616449566/Luxio%204.png?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'MPV boxy yang lapang, cocok untuk keluarga besar dan mobilitas harian.',
    features: [
      'Ventilated Disc with Booster',
      'Mac Pherson Strut + Stabilizer',
      'Electronic Fuel Injection',
      'Wheelbase 2650 mm',
      'Ban 195/65 R15'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4215' },
        { label: 'Lowest Distance / Ground Clearance', value: '180' },
        { label: 'Distance Tread (Front / Front)', value: '1440' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2650' },
        { label: 'Overall Width / Width', value: '1710' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '3.769' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc with Booster' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.376' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '1.000' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.125' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut dengan Per Keong & Stabilizer' },
        { label: 'Ukuran Ban', value: '195/65 R15' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '3SZ-VE, DOHC VVT-i, berpendingin air' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1495' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '13.7/4400' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: '3SZ-VE / 1495 cc',
      transmission: 'MT',
      seats: '8 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '13.7/4400'
    },
    compareSpecs: []
  },
  {
    id: 'rocky-hybrid',
    name: 'ROCKY HYBRID',
    category: 'SUV',
    price: 'Rp299.850.000',
    priceNumeric: 299850000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/hcf/h28/8849270931486',
    categoryLabel: getCategoryLabel('SUV'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/hcf/h28/8849270931486',
      'https://medias.astra-daihatsu.id/sys-master-media/hc6/h47/8849274241054?f=webp&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h72/h44/8849274339358?f=webp&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h70/h47/8849274273822?f=webp&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hc9/h44/8849274306590?f=webp&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'SUV hybrid modern dengan efisiensi tinggi, fitur canggih, dan desain stylish.',
    features: [
      'Smart Hybrid',
      'Ventilated Disc Front Brake',
      'Mac Pherson Strut, Torsion Bar',
      'Electronic Fuel Injection',
      'Alloy Wheel Silver Painted'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '3995' },
        { label: 'Lowest Distance / Ground Clearance', value: '185' },
        { label: 'Distance Tread (Front / Front)', value: '-' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2525' },
        { label: 'Overall Width / Width', value: '1695' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'AT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '2591' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '-' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '-' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, leading-trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '4222' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut, Torsion Bar' },
        { label: 'Ukuran Ban', value: '195/65R16 Alloy wheel Silver Painted' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: 'WA-VEX' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1198' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '-' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: 'WA-VEX / 1198 cc',
      transmission: 'AT',
      seats: '5 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '-'
    },
    compareSpecs: []
  },
  {
    id: 'rocky',
    name: 'NEW ROCKY',
    category: 'SUV',
    price: 'Rp231.700.000',
    priceNumeric: 231700000,
    image: 'https://daihatsu-palopo.com/wp-content/uploads/2024/02/rocky.jpg',
    categoryLabel: getCategoryLabel('SUV'),
    images: [
      'https://daihatsu-palopo.com/wp-content/uploads/2024/02/rocky.jpg',
      'https://medias.astra-daihatsu.id/sys-master-media/hbe/h2b/8853687664670/Kabin%20Penumpang%20New%20rocky%2014.23.41.jpg?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/he6/h32/8853687894046/Kaca%20Sunvisor%20New%20Rocky.jpg?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h8c/h35/8853687926814/Laci%20Dashboard%20New%20rocky.jpg?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h70/h87/8853688221726/Power%20Mode%20Kemudi%20rocky.jpg?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h2e/h8e/8853688418334/Transmisi%20New%20rocky.jpg?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'SUV kompak dengan desain agresif, kabin modern, dan handling nyaman untuk harian.',
    features: [
      'Power Mode Steering',
      'Ventilated Disc Front Brake',
      'Mac Pherson Strut',
      'Electronic Fuel Injection',
      'Alloy Wheel 205/65R16'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4030' },
        { label: 'Lowest Distance / Ground Clearance', value: '200' },
        { label: 'Distance Tread (Front / Front)', value: '1475' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2525' },
        { label: 'Overall Width / Width', value: '1710' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '3636' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1276' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '0,639583333333333' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5462' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut' },
        { label: 'Ukuran Ban', value: '205/65R16 Alloy' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: 'WA-VE' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1198' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '11.5/4500' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: 'WA-VE / 1198 cc',
      transmission: 'MT',
      seats: '5 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '11.5/4500'
    },
    compareSpecs: []
  },
  {
    id: 'terios',
    name: 'NEW TERIOS',
    category: 'SUV',
    price: 'Rp250.550.000',
    priceNumeric: 250550000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h1e/h54/8815981625374',
    categoryLabel: getCategoryLabel('SUV'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/h1e/h54/8815981625374',
      'https://medias.astra-daihatsu.id/sys-master-media/ha5/hb8/8815953641502?f=webp&s=400',
      'https://medias.astra-daihatsu.id/sys-master-media/hfc/hb8/8815953674270?f=webp&s=400',
      'https://medias.astra-daihatsu.id/sys-master-media/h14/hc2/8836042194974/Terios_3_large.png?f=webp&s=400',
      'https://medias.astra-daihatsu.id/sys-master-media/hca/hc2/8815953936414?f=webp&s=400'
    ],
    media360: { exterior: [], interior: [] },
    description: 'SUV keluarga tangguh dengan ground clearance tinggi dan performa mesin responsif.',
    features: [
      'Ventilated Disc Brake',
      'Rear Drum Brake Leading & Trailing',
      'McPherson Strut + Stabilizer',
      'Electronic Fuel Injection',
      'Ban 215/65 R16'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4455' },
        { label: 'Lowest Distance / Ground Clearance', value: '220' },
        { label: 'Distance Tread (Front / Front)', value: '1445' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2685' },
        { label: 'Overall Width / Width', value: '1695' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '4.059' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc Brake' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.376' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '1.000' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum Brake, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.571' },
        { label: 'Front Suspension / Front Suspension', value: 'McPherson Strut dengan Per Keong dan Stabilizer' },
        { label: 'Ukuran Ban', value: '215/65 R16' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '2 NR - VE Euro IV DOHC Dual VVT-i' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1496' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '13.9/4200' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: '2 NR-VE / 1496 cc',
      transmission: 'MT',
      seats: '7 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '13.9/4200'
    },
    compareSpecs: []
  },
  {
    id: 'ayla',
    name: 'ALL NEW AYLA',
    category: 'Hatchback',
    price: 'Rp142.000.000',
    priceNumeric: 142000000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h78/h1b/8821606187038/4.png',
    categoryLabel: getCategoryLabel('Hatchback'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/h78/h1b/8821606187038/4.png',
      'https://medias.astra-daihatsu.id/sys-master-media/h17/hc1/8811592319006?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hd8/ha8/8811601100830/Ayla_2_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h2f/ha9/8811601133598/Ayla_3_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h86/ha9/8811601166366/Ayla_4_besar.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hdd/ha9/8811601199134/Ayla_5_besar.png?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'Hatchback kompak modern dengan efisiensi tinggi dan kabin nyaman untuk penggunaan harian.',
    features: [
      'Ventilated Disc Brake',
      'MacPherson Strut with Coil Spring',
      'EFI',
      'Ground Clearance 160 mm',
      'Ban 155/80 R13'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '3760' },
        { label: 'Lowest Distance / Ground Clearance', value: '160' },
        { label: 'Distance Tread (Front / Front)', value: '1485' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2525' },
        { label: 'Overall Width / Width', value: '1665' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '1.958' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc Brake' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '0.921' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '0.732' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '3.636' },
        { label: 'Front Suspension / Front Suspension', value: 'MacPherson Strut with Coil Spring' },
        { label: 'Ukuran Ban', value: '155/80 R13' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '1 KR-VE, DOHC VVT-i' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '998' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '89/4400' },
        { label: 'Sistem Bahan Bakar', value: 'EFI' }
      ]
    },
    specs: {
      engine: '1 KR-VE / 998 cc',
      transmission: 'MT',
      seats: '5 Seats',
      fuel: 'EFI',
      power: '89/4400'
    },
    compareSpecs: []
  },
  {
    id: 'sirion',
    name: 'ALL NEW SIRION',
    category: 'Hatchback',
    price: 'Rp236.350.000',
    priceNumeric: 236350000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h32/h37/8802025504798',
    categoryLabel: getCategoryLabel('Hatchback'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/h32/h37/8802025504798',
      'https://medias.astra-daihatsu.id/sys-master-media/h5f/h04/8801644118046?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hc7/h07/8801644019742?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h06/h07/8801644085278?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h5d/h07/8801644052510?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'Hatchback premium berdesain sporty dengan fitur modern dan kenyamanan kabin optimal.',
    features: [
      'Ventilated Disc Brake with Booster',
      'Mac Pherson Struts with Coil Spring & Stabilizer',
      'Electronic Fuel Injection',
      'Ground Clearance 150 mm',
      'Ban 185/55 R15'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '3895' },
        { label: 'Lowest Distance / Ground Clearance', value: '150' },
        { label: 'Distance Tread (Front / Front)', value: '2500' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2500' },
        { label: 'Overall Width / Width', value: '1735' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'AT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '2.800 - 0.425' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc Brake with Booster' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '0' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '2.800 - 0.425' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.105' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Struts with Coil Spring & Stabilizer' },
        { label: 'Ukuran Ban', value: '185/55 R15' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: '1NR-VE, DOHC Dual VVT-i' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1329' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '12.2/4200' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: '1NR-VE / 1329 cc',
      transmission: 'AT',
      seats: '5 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '12.2/4200'
    },
    compareSpecs: []
  },
  {
    id: 'granmax-pu',
    name: 'GRANMAX PICK UP',
    category: 'Commercial',
    price: 'Rp167.050.000',
    priceNumeric: 167050000,
    image: 'https://daihatsubatamkepri.com/wp-content/uploads/2019/05/granmax-pickup.jpg',
    categoryLabel: getCategoryLabel('Commercial'),
    images: [
      'https://daihatsubatamkepri.com/wp-content/uploads/2019/05/granmax-pickup.jpg',
      'https://medias.astra-daihatsu.id/sys-master-media/h76/h49/8796436725790?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hb5/h48/8796436791326?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h89/h59/8857750798366/GM%20PU%203.png?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'Kendaraan niaga pick-up andal untuk angkutan bisnis dengan bak luas dan mesin efisien.',
    features: [
      'Ventilated Disc dengan Booster',
      'Mac Pherson Strut dengan Per Keong',
      'Electronic Fuel Injection',
      'Wheelbase 2650 mm',
      'Ban 175 R13C'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4195' },
        { label: 'Lowest Distance / Ground Clearance', value: '175' },
        { label: 'Distance Tread (Front / Front)', value: '1460' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2650' },
        { label: 'Overall Width / Width', value: '1665' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '4.059' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc dengan Booster' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.457' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '1.000' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.125' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut dengan Per Keong' },
        { label: 'Ukuran Ban', value: '175 R13C' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: 'K3-DE, DOHC' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1298' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '115/4400' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: 'K3-DE / 1298 cc',
      transmission: 'Manual',
      seats: '3 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '115/4400'
    },
    compareSpecs: []
  },
  {
    id: 'granmax-blindvan',
    name: 'GRANMAX BLINDVAN',
    category: 'Commercial',
    price: 'Rp180.400.000',
    priceNumeric: 180400000,
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h08/h71/8821605761054/2.png',
    categoryLabel: getCategoryLabel('Commercial'),
    images: [
      'https://medias.astra-daihatsu.id/sys-master-media/h08/h71/8821605761054/2.png',
      'https://medias.astra-daihatsu.id/sys-master-media/h6a/ha8/8796890169374?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h98/h64/8857752109086/GM%20BV%202.png?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/hde/h80/8857752993822/GM%20BV%203.png?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'Blindvan komersial serbaguna dengan ruang kargo lega dan operasional harian efisien.',
    features: [
      'Ventilated Disc dengan Booster',
      'Mac Pherson Strut dengan Per Keong',
      'Electronic Fuel Injection',
      'Wheelbase 2650 mm',
      'Ban 165 R13C'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4045' },
        { label: 'Lowest Distance / Ground Clearance', value: '165' },
        { label: 'Distance Tread (Front / Front)', value: '1460' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2650' },
        { label: 'Overall Width / Width', value: '1665' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '4.059' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc dengan Booster' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.457' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '1.000' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.125' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut dengan Per Keong' },
        { label: 'Ukuran Ban', value: '165 R13C' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: 'K3-DE, DOHC' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1298' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '115/4400' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: 'K3-DE / 1298 cc',
      transmission: 'Manual',
      seats: '2 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '115/4400'
    },
    compareSpecs: []
  },
  {
    id: 'granmax-mb',
    name: 'GRANMAX MINI BUS',
    category: 'MPV',
    price: 'Rp212.750.000',
    priceNumeric: 212750000,
    image: 'https://dsoodysseusstprod.blob.core.windows.net/strapi-media/assets/sys_master_media_h7e_h37_8817993613342_Grandmax_2a732fb8b5.jpg',
    categoryLabel: getCategoryLabel('MPV'),
    images: [
      'https://dsoodysseusstprod.blob.core.windows.net/strapi-media/assets/sys_master_media_h7e_h37_8817993613342_Grandmax_2a732fb8b5.jpg',
      'https://medias.astra-daihatsu.id/sys-master-media/h46/h50/8796436529182?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h85/h4f/8796436594718?f=png&s=800',
      'https://medias.astra-daihatsu.id/sys-master-media/h74/h4c/8796436660254?f=png&s=800'
    ],
    media360: { exterior: [], interior: [] },
    description: 'MPV serbaguna dengan kabin lega dan performa handal untuk kebutuhan keluarga maupun usaha.',
    features: [
      'Ventilated Disc dengan Booster',
      'Mac Pherson Strut',
      'Electronic Fuel Injection',
      'Wheelbase 2650 mm',
      'Ban 165 R13C'
    ],
    detailedSpecs: {
      dimensions: [
        { label: 'Overall Length / Length', value: '4045' },
        { label: 'Lowest Distance / Ground Clearance', value: '165' },
        { label: 'Distance Tread (Front / Front)', value: '1460' },
        { label: 'Wheel Axle Distance / Wheelbase', value: '2650' },
        { label: 'Overall Width / Width', value: '1665' }
      ],
      chassis: [
        { label: 'Transmission / Transmission Type', value: 'MT' },
        { label: 'Gear Comparison / Gear Ratio 1st', value: '4.059' },
        { label: 'Front Brake / Front Brake', value: 'Ventilated Disc dengan Booster' },
        { label: 'Gear Comparison / Gear Ratio 3rd', value: '1.457' },
        { label: 'Comparison Dental / Gear Ratio 4th', value: '1.000' },
        { label: 'Rear Brake / Rear Brake', value: 'Drum, Leading & Trailing' },
        { label: 'Comparison Of Final Gear / Gear Ratio Final', value: '5.125' },
        { label: 'Front Suspension / Front Suspension', value: 'Mac Pherson Strut dengan Per Keong' },
        { label: 'Ukuran Ban', value: '165 R13C' }
      ],
      engineDetails: [
        { label: 'Tipe Mesin', value: 'K3-DE, DOHC' },
        { label: 'Fill Cylinder / Displacement(Cc)', value: '1298' },
        { label: 'Torsi Maksimum(Kgm / Rpm)', value: '115/4400' },
        { label: 'Sistem Bahan Bakar', value: 'Electronic Fuel Injection' }
      ]
    },
    specs: {
      engine: 'K3-DE / 1298 cc',
      transmission: 'Manual',
      seats: '8 Seats',
      fuel: 'Electronic Fuel Injection',
      power: '115/4400'
    },
    compareSpecs: []
  }
];

cars.forEach((car) => {
  if (!car.compareSpecs || car.compareSpecs.length === 0) {
    car.compareSpecs = buildCompareSpecs(car);
  }
});

export const getCar = (id: string) => cars.find(car => car.id === id);

export const getCarsByCategory = (category: CarCategory) =>
  cars.filter(car => car.category === category);

export const getRelatedCars = (currentCarId: string, category: CarCategory, limit = 3) =>
  cars.filter(car => car.category === category && car.id !== currentCarId).slice(0, limit);
