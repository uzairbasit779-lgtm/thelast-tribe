export const RESTAURANT = {
  name: 'TLT',
  fullName: 'TLT — The Last Tribe',
  tagline: 'Authentic Afghan Cuisine in the Heart of Islamabad',
  phone: '(051) 877 5559',
  phoneHref: 'tel:+92518775559',
  address: 'Level 5, The Olympus, Markaz, F-11 Markaz, Islamabad',
  hours: 'Open daily · Closes 11 pm',
  rating: 4.8,
  reviewCount: 11499,
};

export interface Dish {
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
}

export const SIGNATURE_DISHES: Dish[] = [
  {
    name: 'Kabuli Pulao With Lamb',
    description:
      'Slow-cooked lamb over saffron-kissed rice, sweet raisins and julienned carrots — the crown jewel of Afghan cooking.',
    price: 1650,
    image:
      'https://images.pexels.com/photos/36949137/pexels-photo-36949137.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Most Loved',
  },
  {
    name: 'Beef Seekh Kabab',
    description:
      'Hand-minced beef seasoned with green chilli and coriander, flame-grilled over charcoal until smoky and tender.',
    price: 950,
    image:
      'https://images.pexels.com/photos/36169141/pexels-photo-36169141.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Popular',
  },
  {
    name: 'Raan With Kabuli Pulao',
    description:
      'A whole leg of lamb, marinated overnight and roasted until it falls off the bone. Made for sharing.',
    price: 4200,
    image:
      'https://images.pexels.com/photos/36984986/pexels-photo-36984986.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Feast',
  },
  {
    name: 'Chicken Namkeen Tikka',
    description:
      'Simple and honest — chicken rubbed with salt and mountain herbs, finished over open coals.',
    price: 850,
    image:
      'https://images.pexels.com/photos/29173114/pexels-photo-29173114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Popular',
  },
  {
    name: 'Mutton Afghani Karhai',
    description:
      'Mutton tossed in its own juices with tomatoes, garlic and wild coriander, cooked in a traditional karhai.',
    price: 2400,
    image:
      'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Chef Special',
  },
  {
    name: 'Lamb Stew',
    description:
      'A warming stew of lamb, chickpeas and hand-pulled noodles — comfort from the highlands.',
    price: 1450,
    image:
      'https://images.pexels.com/photos/9609846/pexels-photo-9609846.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const FULL_MENU: { name: string; price: number; popular?: boolean }[] = [
  { name: 'Kabuli Pulao With Lamb', price: 1650, popular: true },
  { name: 'Beef Seekh Kabab', price: 950, popular: true },
  { name: 'Raan With Kabuli Pulao', price: 4200, popular: true },
  { name: 'Chicken Namkeen Tikka', price: 850, popular: true },
  { name: 'Mutton Afghani Karhai', price: 2400, popular: true },
  { name: 'Ribs With Kabuli Pulao', price: 2800, popular: true },
  { name: 'Chicken Malai Boti', price: 950, popular: true },
  { name: 'Plain Kabuli Pulao', price: 550, popular: true },
  { name: 'Mutton Rosh', price: 2600 },
  { name: 'Mutton Ribs', price: 2900 },
  { name: 'Mutton Karahi with Ginger Garnish', price: 2500 },
  { name: 'Assorted Meat Dishes', price: 3800 },
  { name: 'Lamb Stew', price: 1450 },
  { name: 'Raita', price: 250 },
];

export const GALLERY = [
  'https://images.pexels.com/photos/36949137/pexels-photo-36949137.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/38843568/pexels-photo-38843568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/32986473/pexels-photo-32986473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/8707683/pexels-photo-8707683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/12688961/pexels-photo-12688961.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

export const REVIEWS = [
  {
    name: 'Ahmed R.',
    rating: 5,
    text: 'The Kabuli Pulao with lamb is unlike anything else in Islamabad. Tender, fragrant, generous. The staff treat you like family.',
  },
  {
    name: 'Sarah K.',
    rating: 5,
    text: 'We booked for my father\u2019s birthday — the Raan was the centerpiece of the night. Beautiful ambiance on the 5th floor with a view of F-11.',
  },
  {
    name: 'Bilal M.',
    rating: 5,
    text: 'Finally a place that does Afghan food justice. The seekh kababs have that proper charcoal smoke. Reservations fill up fast on weekends!',
  },
  {
    name: 'Fatima Z.',
    rating: 4,
    text: 'Mutton Afghani Karhai was rich and authentic. Service was quick despite the rush. Will definitely come back with the whole family.',
  },
];

export const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
];
