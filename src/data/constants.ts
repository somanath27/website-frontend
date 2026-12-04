export const BUSINESS_INFO = {
  name: 'Saraswati Enterprises',
  phone: '094392 63319',
  phoneRaw: '9439263319',
  whatsapp: '09439263319',
  whatsappRaw: '919439263319',
  email: 'saraswatienterprises.ro@gmail.com',
  website: 'https://saraswatienterprises.net.in',
  city: 'Soro',
  district: 'Balasore',
  state: 'Odisha',
  country: 'India',
};

export const SERVICE_AREAS = [
  { id: 'soro', name: 'Soro', type: 'city' },
  { id: 'balasore', name: 'Balasore', type: 'district' },
  {
    id: 'nearby-villages',
    name: 'Nearby Villages & Rural Areas',
    type: 'region',
  },
];

export const BRANDS = {
  'water-purifiers': ['KENT', 'Livpure', 'Kenstar'],
  'kitchen-chimneys': ['Hindware'],
};

export const SERVICES = [
  {
    id: 'ro-installation',
    name: 'RO Installation',
    description: 'Professional installation and setup of water purifiers',
    category: 'ro',
  },
  {
    id: 'ro-repair',
    name: 'RO Repair',
    description:
      'Troubleshooting and repair assistance for water purifier issues',
    category: 'ro',
  },
  {
    id: 'filter-replacement',
    name: 'Filter Replacement',
    description: 'Replacement of filters and relevant components',
    category: 'ro',
  },
  {
    id: 'ro-maintenance',
    name: 'Regular Maintenance',
    description: 'Maintenance, cleaning and performance checks',
    category: 'ro',
  },
  {
    id: 'chimney-installation',
    name: 'Chimney Installation',
    description: 'Professional kitchen chimney installation and setup',
    category: 'chimney',
  },
  {
    id: 'chimney-cleaning',
    name: 'Chimney Cleaning',
    description: 'Professional cleaning and maintenance',
    category: 'chimney',
  },
  {
    id: 'chimney-repair',
    name: 'Chimney Repair',
    description: 'Repair and troubleshooting services',
    category: 'chimney',
  },
];

export const LANDING_PAGES = {
  RO_SERVICE: '/ro-service-soro',
  WATER_PURIFIERS: '/water-purifiers-soro',
  KITCHEN_CHIMNEYS: '/kitchen-chimneys-soro',
  RO_INSTALLATION: '/ro-installation-soro',
};
