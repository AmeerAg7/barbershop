export const config = {
  barberName: 'EDI',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '972500000000',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  address: 'Replace with shop address, City',
  phone: '+972 50 000 0000',
  mapEmbedUrl: 'https://www.google.com/maps?q=Jerusalem&output=embed',
  socials: { instagram: '#', facebook: '#', tiktok: '#' },
};

export const services = [
  { name: 'Haircut', price: '$25', duration: 30, description: 'Clean modern cuts tailored to your style.' },
  { name: 'Beard Trim', price: '$15', duration: 20, description: 'Sharp beard shaping with clean lines.' },
  { name: 'Hair & Beard Package', price: '$35', duration: 50, description: 'Full grooming package for a premium look.' },
  { name: 'Kids Haircut', price: '$18', duration: 25, description: 'Comfortable and stylish cuts for kids.' },
  { name: 'Custom Styling', price: '$30+', duration: 40, description: 'Special styling for events and fresh looks.' },
];

export const gallery = [
  '/images/haircut-1.jpg','/images/haircut-2.jpg','/images/haircut-3.jpg','/images/haircut-4.jpg','/images/haircut-5.jpg','/images/haircut-6.jpg'
];

export const testimonials = [
  { name: 'Adam K.', text: 'EDI is precise, professional, and the shop feels premium.', rating: 5 },
  { name: 'Nour A.', text: 'Best fade I have had. Booking was easy and fast.', rating: 5 },
  { name: 'Daniel M.', text: 'Clean work, great beard trim, and excellent service.', rating: 5 },
];
