import phone1 from '../assets/phone1.png';
import phone2 from '../assets/phone2.png';
import phone3 from '../assets/phone3.png';
// import phone4 from '../assets/phone4.png';
import phone5 from '../assets/phone5.png';
import phone6 from '../assets/phone6.png';
import watch1 from '../assets/watch1.png';
import watch2 from '../assets/watch2.png';
import watch3 from '../assets/watch3.png';
import watch4 from '../assets/watch4.png';
import watch5 from '../assets/watch5.png';
import watch6 from '../assets/watch6.png';
import watch7 from '../assets/watch7.png';
import watch8 from '../assets/watch8.png';

import pc1 from '../assets/pc1.png';
import pc2 from '../assets/pc2.png';
import pc3 from '../assets/pc3.png';
import pc4 from '../assets/pc4.png';


import air3 from '../assets/air3.png';
import air4 from '../assets/air4.png';
import air5 from '../assets/air5.png';
import air6 from '../assets/airpods1.png';
import air7 from '../assets/airpods3.png';





// import headphone1 from '../assets/airpods2.png';
// import pc1 from '../assets/pc1.png';

const products = [
  {
    id: 1,
    name: 'iPhone 14 Pro',
    category: 'Phones',
    image: phone1,
    price: '$1209',
    info: 'Built-in memory - 256 GB',
    info2: '6.1-inch Super Retina XDR display'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro Max',
    category: 'Phones',
    image: phone2,
    price: '$1209',
    info: 'Built-in memory - 256 GB',
    info2: '6.1-inch Super Retina XDR display'
  },
  {
    id: 3,
    name: 'iPhone 15 Pro',
    category: 'Phones',
    image: phone3,
    price: '$399',
    info: 'Screen diagonal - 6.1',
    info2: 'Built-in memory - 256 GB'
  },
  {
    id: 4,
    name: 'iPhone 14 Pro',
    category: 'Phones',
    image: phone1,
    price: '$1349',
    info: 'Screen diagonal - 6.1',
    info2: 'Built-in memory - 128 GB'
  },
  {
    id: 5,
    name: 'iPhone 16',
    category: 'Phones',
    image: phone5,
    price: '$789',
    info: 'Built-in memory - 128 GB',
    info2: '6.1-inch Super Retina XDR display'
  },
  {
    id: 6,
    name: 'iPhone 16e',
    category: 'Phones',
    image: phone6,
    price: '$1209',
    info: 'Built-in memory - 128 GB',
    info2: '6.1-inch Super Retina XDR display'
  },
  {
    id: 7,
    name: 'iPhone 16e',
    category: 'Phones',
    image: phone2,
    price: '$1209',
    info: 'Built-in memory - 128 GB',
    info2: '6.3-inch Super Retina XDR display'
  },
  {
    id: 8,
    name: 'iPhone 16',
    category: 'Phones',
    image: phone3,
    price: '$209',
    info: 'Built-in memory - 256 GB',
    info2: '6.1-inch Super Retina XDR display'
  },

  // watchs
  {
    id: 9, name: 'Apple Watch Series 10,', category: 'Watches', image: watch1, price: '$299',
    info: 'Cellular 49 mm', info2: 'Aluminum case'
  },
  {
    id: 10, name: 'Apple Watch Ultra', category: 'Watches', image: watch2, price: '$1290',
    info: 'Cellular 49 mm', info2: 'Aluminum case'
  },
  {
    id: 11, name: 'Apple Watch SE', category: 'Watches', image: watch3, price: '$495',
    info: ' aluminum', info2: 'silicone '
  },
  {
    id: 12, name: 'Apple Watch SE', category: 'Watches', image: watch4, price: '$299',
    info: 'Retina display', info2: 'Aluminum case'
  },
  {
    id: 13, name: 'Apple Watch Series 3', category: 'Watches', image: watch5, price: '$299',
    info: 'Retina display', info2: 'Aluminum case'
  },
  {
    id: 14, name: 'Apple Watch Series 9', category: 'Watches', image: watch7, price: '$1290',
    info: 'Cellular 49 mm', info2: 'Aluminum case'
  },
  {
    id: 15, name: 'Apple Watch SE', category: 'Watches', image: watch8, price: '$495',
    info: ' aluminum', info2: 'silicone '
  },
  {
    id: 16, name: 'Apple Watch Ultra 3', category: 'Watches', image: watch4, price: '$2199',
    info: 'Retina display', info2: 'Aluminum case'
  },
  {
    id: 17, name: 'Apple Watch Ultra 2', category: 'Watches', image: watch5, price: '$210',
    info: 'Retina display', info2: 'Aluminum case'
  },
  // Computers
  {
    id: 18, name: 'MacBook Air M1', category: 'Computers', image: pc1, price: '$999',
    info: '13.3" Retina display', info2: '8-core CPU, 7-core GPU'
  },
  {
    id: 19, name: 'MacBook Pro M2', category: 'Computers', image: pc2, price: '$1299',
    info: '14-inch Liquid Retina XDR', info2: 'Apple M2 Pro chip'
  },
  {
    id: 20, name: 'MacBook Air M1', category: 'Computers', image: pc3, price: '$999',
    info: '13.3" Retina display', info2: '8-core CPU, 7-core GPU'
  },
  {
    id: 21, name: 'MacBook Pro M2', category: 'Computers', image: pc4, price: '$1299',
    info: '14-inch Liquid Retina XDR', info2: 'Apple M2 Pro chip'
  },
  // Headphones
  {
    id: 22,
    name: "AirPods Pro",
    category: "Headphones",
    image: air3,
    price: "$300",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
  {
    id: 25,
    name: "AirPods Pro",
    category: "Headphones",
    image: air6,
    price: "$249",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
  {
    id: 24,
    name: "AirPods Pro",
    category: "Headphones",
    image: air5,
    price: "$249",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
  {
    id: 25,
    name: "AirPods Pro",
    category: "Headphones",
    image: air6,
    price: "$249",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
  {
    id: 26,
    name: "AirPods Pro",
    category: "Headphones",
    image: air7,
    price: "$249",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
  {
    id: 27,
    name: "AirPods Pro",
    category: "Headphones",
    image: air6,
    price: "$249",
    info: "Adaptive Transparency, H2 chip",
    info2: "Bluetooth 5.3, IPX4 water resistance",
  },
];

export default products;
