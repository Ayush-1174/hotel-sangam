/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Review } from './types';

export const HOTEL_DETAILS = {
  name: "Hotel Sangam",
  nameMarathi: "हॉटेल संगम",
  stars: 3,
  rating: 4.0,
  reviewCount: 5870,
  address: "NH 4, Pune-Bangalore Road, Near Kolhapur Naka, Malkapur, Maharashtra 415110",
  addressShort: "Malkapur, Maharashtra",
  phone: "02164 222 873",
  phoneRaw: "02164222873",
  coordinatesCode: "75FJ+F5 Malkapur, Maharashtra",
  checkInTime: "12:00 PM",
  checkOutTime: "12:00 PM",
  officialWebsite: "sangamhotel.com"
};

export const IMAGES = {
  facade: "/src/assets/images/hotel_facade_1781784702620.jpg",
  room: "/src/assets/images/hotel_room_1781784721710.jpg",
  restaurant: "/src/assets/images/hotel_restaurant_1781784735778.jpg",
  lobby: "/src/assets/images/hotel_lobby_1781784750533.jpg"
};

export const ROOMS: Room[] = [
  {
    id: "deluxe-room",
    name: "Classic Deluxe AC Room",
    nameMarathi: "क्लासिक डिलक्स एसी रूम",
    description: "Elegant AC room featuring comfort bed, smart layout, modern bathroom, and premium amenities on the transit route.",
    descriptionMarathi: "प्रवासातील आरामासाठी एअर-कंडिशन्ड डिलक्स रूम, आरामदायक बेड, आधुनिक बाथरूम आणि प्रीमियम सेवांसह सज्ज.",
    priceOfficial: 2337, // Matching exact Official price ₹2,337
    priceAgoda: 1602,    // Matching exact Agoda price ₹1,602
    priceYatra: 2403,    // Matching exact Yatra price ₹2,403
    image: IMAGES.room,
    amenities: ["Free High-Speed Wi-Fi", "Air Conditioning", "32-inch LED TV", "Intercom System", "Modern Toiletries", "Hot & Cold Water", "Desk & Chair"],
    capacity: 2,
    size: "240 sq. ft.",
    bedType: "Double Bed",
    stars: 3
  },
  {
    id: "super-deluxe",
    name: "Premium Super Deluxe Triple Room",
    nameMarathi: "प्रीमियम सुपर डिलक्स ट्रिपल रूम",
    description: "Expanded deluxe room optimized for small families with three sleeper capacity, premium furnishings, and roadside quietness.",
    descriptionMarathi: "लहान कुटुंबांसाठी उत्तम पर्याय, ३ व्यक्तींसाठी प्रशस्त व्यवस्था, आकर्षक टेबल-खुर्ची आणि शांततापूर्ण वातावरण.",
    priceOfficial: 3200,
    priceAgoda: 2450,
    priceYatra: 3350,
    image: IMAGES.lobby, // Reusing lobby picture beautifully style-fitted as a spacious corridor or lounge transition
    amenities: ["Free High-Speed Wi-Fi", "Air Conditioning", "43-inch Smart TV", "Tea/Coffee Maker", "Premium Linens", "Intercom System", "Hot & Cold Water", "Packaged Drinking Water"],
    capacity: 3,
    size: "320 sq. ft.",
    bedType: "1 Queen Bed + 1 Single Bed",
    stars: 3
  },
  {
    id: "executive-suite",
    name: "Elegant Family Suite",
    nameMarathi: "एलिगंट फॅमिली सूट",
    description: "A grand executive suite with private seating lounge, maximum comfort, high-quality upholstery, customized local hospitality.",
    descriptionMarathi: "खाजगी बैठकीच्या सोफ्यासह प्रशस्त फॅमिली सूट, उत्कृष्ट फर्निचर आणि सर्वोच्च दर्जाच्या सुखसोयी.",
    priceOfficial: 4500,
    priceAgoda: 3600,
    priceYatra: 4680,
    image: IMAGES.facade, // Fitted beautifully
    amenities: ["Free High-Speed Wi-Fi", "Air Conditioning", "Sofa Seating Lounge", "Mini Fridge", "55-inch Smart TV", "Luxury Bath Toiletries", "Water Kettle", "Room Service Guard"],
    capacity: 4,
    size: "450 sq. ft.",
    bedType: "King Size Bed + Sofa Bed",
    stars: 4
  }
];

export const AMENITIES = [
  { name: "Free High-Speed Wi-Fi", icon: "Wifi", description: "Stay connected throughout the hotel and restaurant lobby." },
  { name: "Highway Side Parking", icon: "SquarePark", description: "Spacious, secured, and accessible car and bus parking." },
  { name: "In-House Restaurant", icon: "UtensilsCrossed", description: "Serving traditional Maharashtrian, Punjabi, and Chinese cuisines." },
  { name: "24-Hour Front Desk", icon: "Clock", description: "Warm hospitality round the clock, swift check-in & check-out." },
  { name: "100% Power Backup", icon: "ShieldCheck", description: "Continuous AC, television, and lighting during power outages." },
  { name: "Hygienic Modern Baths", icon: "ShowerHead", description: "Hot water geyser, soft linens, and daily housekeeping services." }
];

export const RESTAURANT_SPECIALS = [
  {
    name: "Kolhapuri Special Veg Thali",
    nameMarathi: "कोल्हापुरी स्पेशल व्हेज थाळी",
    price: 180,
    description: "Traditional highway style thali featuring Veg Maratha, Pithla, Bhakri, Rice, Solkadhi, and sweet.",
    isPopular: true
  },
  {
    name: "Paneer Tikka Masala (Handi)",
    nameMarathi: "पनीर टिक्का मसाला (हंडी)",
    price: 220,
    description: "Fresh cottage cheese loaded with dense charcoal roasted capsicum, rich butter and ginger-garlic blend.",
    isPopular: false
  },
  {
    name: "Special Tambda-Pandhra Rassa Soup (Veg Style)",
    nameMarathi: "व्हेज तांबडा-पांढरा रस्सा सूप",
    price: 120,
    description: "A unique vegetarian variant of legendary Kolhapuri aromatic spiced traditional broth recipes.",
    isPopular: true
  },
  {
    name: "Seared Wheat Butter Tandoori Roti",
    nameMarathi: "बटर तंदुरी रोटी",
    price: 30,
    description: "Crispy outer crust, tender fluff center, straight out of the clay pit with generous Amul butter, genuine flavor.",
    isPopular: false
  },
  {
    name: "Kaju Curry High Range Masala",
    nameMarathi: "काजू करी",
    price: 240,
    description: "Crispy ghee-roasted whole cashews cooked in rich thick caramelised onion and cream gravy.",
    isPopular: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    authorName: "Aniket Deshmukh",
    rating: 5,
    date: "2026-06-12",
    text: "Excellent stopover on our trip from Mumbai to Bangalore. Right next to the Kolhapur Naka in Malkapur! The hospitality is super, very tidy room, and extremely convenient parking. The restaurant food was the major highlight - their Veg Kolhapuri and Bhakri taste amazing. Standard prices are reasonable compared to other highway spots.",
    textMarathi: "मुंबईहून बंगळुरूला जाताना उत्तम थांबण्याचे ठिकाण. मळकापूर येथील कोल्हापूर नाक्याजवळ अगदी सोयीस्कर! स्वच्छता, उत्तम सेवा आणि सुरक्षित पार्किंग. जेवण अप्रतिम आहे, कोल्हापुरी व्हेज आणि भाकरी नक्की ट्राय करा.",
    isVerified: true,
    source: "Google",
    helpfulCount: 42
  },
  {
    id: "rev-2",
    authorName: "Priyanka Patil",
    rating: 4,
    date: "2026-06-05",
    text: "Tidy and clean rooms for families. Free fast Wi-Fi helped me with office meetings on the go. Checked in very late around 11:30 PM, but the reception staff was extremely helpful and quickly allotted the Deluxe Room. Clean bed linens, clean washroom. Food from the kitchen downstairs was delivered piping hot to the room.",
    textMarathi: "कुटुंबासाठी स्वच्छ आणि मोकळ्या वातावरणयुक्त खोल्या. वाय-फाय स्पीड खूप छान आहे. रात्री उशिरा ११:३० ला आलो तरी स्टाफने लगेच डिलक्स रूम दिली आणि गरम जेवण खोलीत पोहोचवले.",
    isVerified: true,
    source: "Google",
    helpfulCount: 18
  },
  {
    id: "rev-3",
    authorName: "Sanjay Joshi",
    rating: 4,
    date: "2026-05-20",
    text: "Its location is the main advantage, right on NH4 Pune-Bangalore Highway. Room sizes are decent. Prices booked online via Agoda were incredibly affordable (got it around ₹1600 which is amazing value for AC room with free Wi-Fi). Highly satisfied and will stop here again.",
    textMarathi: "पुणे-बंगळुरू महामार्गावर उत्तम लोकेशन. रूम सायझ उत्तम आहे. ऑनलाइन बुकिंग केल्यावर खूप चांगल्या ऑफर्स मिळाल्या. पुन्हा नक्की भेट देऊ.",
    isVerified: true,
    source: "Agoda",
    helpfulCount: 29
  },
  {
    id: "rev-4",
    authorName: "Rahul Kadam",
    rating: 5,
    date: "2026-05-10",
    text: "Highly recommended for families driving long stretches. The staff pays attention to every minor detail. Clean towels, secure locked gates for cars, quick service, and the food has a genuine home touch. Double Bed is soft and comfortable.",
    textMarathi: "महामार्गाने प्रवास करणाऱ्या कुटुंबांसाठी उत्तम हॉटेल. सुरक्षा, स्वच्छता आणि जेवणाची उत्कृष्ट चव घरगुती वाटते. स्टाफ अतिशय विनम्र आहे.",
    isVerified: false,
    source: "Direct",
    helpfulCount: 12
  }
];
