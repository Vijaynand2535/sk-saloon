export interface SalonService {
  name: string;
  description: string;
  category: 'Men' | 'Women';
  image: string;
  priceLabel: string;
}

export interface SalonBranch {
  name: string;
  location: string;
  address: string;
  phone: string;
  image: string;
}

export interface TeamMember {
  name: string;
  speciality: string;
  experience: string;
  image: string;
}

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const salonServices: SalonService[] = [
  { category: 'Men', name: 'Beard Trim', description: 'Precision beard shaping and a clean, balanced finish.', image: photo('photo-1622286342621-4bd786c2447c'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Children Haircut', description: 'A patient, comfortable haircut tailored for young guests.', image: photo('photo-1503454537195-1dcabb73ffb9'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Haircut', description: 'A considered cut tailored to your style, face shape and routine.', image: photo('photo-1622296089863-eb7fc530daa8'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Hair Colouring', description: 'Natural, dimensional or bold colour selected for your look.', image: photo('photo-1599351431202-1e0f0137899a'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Hair Styling', description: 'A polished finish for an everyday look or a special occasion.', image: photo('photo-1621605815971-fbc98d665033'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Hair Treatments', description: 'Targeted care for scalp health, strength and hair texture.', image: photo('photo-1605497788044-5a32c7078486'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Eyebrow Trimming', description: 'Neat, natural brow shaping that keeps your features balanced.', image: photo('photo-1500648767791-00dcc994a43e'), priceLabel: '₹ XXX (sample)' },
  { category: 'Men', name: 'Hair Spa', description: 'A relaxing wash and restorative hair ritual for comfort and shine.', image: photo('photo-1540555700478-4be289fbecef'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Haircut', description: 'Thoughtful cuts that celebrate texture, shape and individuality.', image: photo('photo-1560869713-7d0a29430803'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Hair Styling', description: 'An elegant style, finished for your day, evening or occasion.', image: photo('photo-1522337360788-8b13dee7a37e'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Hair Colour', description: 'Dimensional colour, carefully selected to suit your look.', image: photo('photo-1521590832167-7bcbfaa6381f'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Hair Spa', description: 'A nourishing wash and spa ritual created for softness and shine.', image: photo('photo-1562322140-8baeececf3df'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Keratin Treatment', description: 'Smoothing care for a sleek, manageable hair finish.', image: photo('photo-1524250502761-1ac6f2e30d43'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Smoothening', description: 'A smoothing service to help create a softer, more polished look.', image: photo('photo-1487412720507-e7ab37603c6f'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Facial', description: 'A tailored skin ritual with a relaxing, refreshed finish.', image: photo('photo-1570172619644-dfd03ed5d881'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Cleanup', description: 'A gentle facial cleanup for a clean and comfortable feel.', image: photo('photo-1512290923902-8a9f81dc236c'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Waxing', description: 'Careful, professional hair removal in a comfortable setting.', image: photo('photo-1515377905703-c4788e51af15'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Threading', description: 'Precise eyebrow and facial hair shaping.', image: photo('photo-1508214751196-bcfd4ca60f91'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Manicure', description: 'Neat nail care with a relaxing, polished finish.', image: photo('photo-1604654894610-df63bc536371'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Pedicure', description: 'A restorative foot-care ritual, finished with a touch of polish.', image: photo('photo-1519014816548-bf5fe059798b'), priceLabel: '₹ XXX (sample)' },
  { category: 'Women', name: 'Bridal Makeup', description: 'A considered bridal look, personalised for your special day.', image: photo('photo-1534528741775-53994a69daeb'), priceLabel: '₹ XXX (sample)' },
];

export const salonBranches: SalonBranch[] = [
  { name: 'SK Unisex Saloon – Branch 1', location: 'Patrya Maruti, Pune', address: '493 Near Patrya Maruti, Opposite Angela Garment, Pune, Maharashtra 411030', phone: '9922894969 / 9922924114', image: '/image1.png' },
  { name: 'SK Unisex Saloon – Branch 2', location: 'Navi Peth–Sadashiv Peth, Pune', address: 'Near Gandhve Chowk, Aaswad Hotel, Vitthal Mandir Lane, Navi Peth–Sadashiv Peth, Pune 411030, Maharashtra', phone: '9922894969 / 9922924114', image: '/image2.png' },
  { name: 'SK Unisex Saloon – Branch 3', location: 'Lokamanya Nagar, Pune', address: 'Senadatta Police Chowky, Lal Bahadur Shastri Road, Lokamanya Nagar, Pune 411030', phone: '9922894969 / 9922924114', image: '/image3.png' },
];

export const teamMembers: TeamMember[] = [
  { name: '[Stylist name]', speciality: 'Hair artistry & styling', experience: '[Add years of experience]', image: photo('photo-1580618672591-eb180b1a973f', 1000) },
  { name: '[Stylist name]', speciality: 'Colour & treatment', experience: '[Add years of experience]', image: photo('photo-1594824476967-48c8b964273f', 1000) },
  { name: '[Stylist name]', speciality: 'Skin & beauty', experience: '[Add years of experience]', image: photo('photo-1551836022-d5d88e9218df', 1000) },
];

export const galleryItems = [
  { label: 'Men’s grooming', image: photo('photo-1621605815971-fbc98d665033', 1400), className: 'gallery-tall' },
  { label: 'Hair colour', image: photo('photo-1521590832167-7bcbfaa6381f', 1400), className: '' },
  { label: 'Salon details', image: photo('photo-1600948836101-f9ffda59d250', 1400), className: '' },
  { label: 'Bridal beauty', image: photo('photo-1487412720507-e7ab37603c6f', 1400), className: 'gallery-wide' },
  { label: 'Hair artistry', image: photo('photo-1560869713-7d0a29430803', 1400), className: '' },
];