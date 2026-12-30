const destinationPhotos = [
  {
    "name": "Palm Grove Resort",
    "city": "Kochi",
    "oldImage": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/kochi.webp",
    "thumbnail": "/destination-photos/kochi-thumb.webp",
    "landmark": "Chinese fishing nets",
    "id": 1
  },
  {
    "name": "City Comfort Inn",
    "city": "Kozhikode",
    "oldImage": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/kozhikode.webp",
    "thumbnail": "/destination-photos/kozhikode-thumb.webp",
    "landmark": "Kozhikode Beach",
    "id": 2
  },
  {
    "name": "Mountain View Retreat",
    "city": "Munnar",
    "oldImage": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/munnar.webp",
    "thumbnail": "/destination-photos/munnar-thumb.webp",
    "landmark": "Munnar hill town",
    "id": 3
  },
  {
    "name": "Lakefront Residency",
    "city": "Alappuzha",
    "oldImage": "https://images.unsplash.com/photo-1540541338287-41700207dee0?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/alappuzha.webp",
    "thumbnail": "/destination-photos/alappuzha-thumb.webp",
    "landmark": "Alappuzha backwaters",
    "id": 4
  },
  {
    "name": "Royal Heritage Palace",
    "city": "Jaipur",
    "oldImage": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/jaipur.webp",
    "thumbnail": "/destination-photos/jaipur-thumb.webp",
    "landmark": "Hawa Mahal",
    "id": 5
  },
  {
    "name": "Beachside Escape",
    "city": "Goa",
    "oldImage": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/goa.webp",
    "thumbnail": "/destination-photos/goa-thumb.webp",
    "landmark": "Sinquerim Beach",
    "id": 6
  },
  {
    "name": "Metro Business Hotel",
    "city": "Bengaluru",
    "oldImage": "https://images.unsplash.com/photo-1564501049412-61c2a3083790?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/bengaluru.webp",
    "thumbnail": "/destination-photos/bengaluru-thumb.webp",
    "landmark": "Cubbon Park",
    "id": 7
  },
  {
    "name": "Forest Cabin Lodge",
    "city": "Wayanad",
    "oldImage": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/wayanad.webp",
    "thumbnail": "/destination-photos/wayanad-thumb.webp",
    "landmark": "Banasura Sagar Dam",
    "id": 8
  },
  {
    "name": "Budget Stay Express",
    "city": "Thrissur",
    "oldImage": "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/thrissur.webp",
    "thumbnail": "/destination-photos/thrissur-thumb.webp",
    "landmark": "Vadakkunnathan Temple",
    "id": 9
  },
  {
    "name": "Skyline Luxury Suites",
    "city": "Mumbai",
    "oldImage": "https://images.unsplash.com/photo-1564501049412-61c2a3083790?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/mumbai.webp",
    "thumbnail": "/destination-photos/mumbai-thumb.webp",
    "landmark": "Gateway of India",
    "id": 10
  },
  {
    "name": "River Valley Hotel",
    "city": "Rishikesh",
    "oldImage": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/rishikesh.webp",
    "thumbnail": "/destination-photos/rishikesh-thumb.webp",
    "landmark": "Lakshman Jhula",
    "id": 11
  },
  {
    "name": "Snow Peak Resort",
    "city": "Shimla",
    "oldImage": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/shimla.webp",
    "thumbnail": "/destination-photos/shimla-thumb.webp",
    "landmark": "The Ridge",
    "id": 12
  },
  {
    "name": "Garden Boutique Hotel",
    "city": "Pune",
    "oldImage": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/pune.webp",
    "thumbnail": "/destination-photos/pune-thumb.webp",
    "landmark": "Shaniwar Wada",
    "id": 13
  },
  {
    "name": "Desert Dunes Resort",
    "city": "Jaisalmer",
    "oldImage": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/jaisalmer.webp",
    "thumbnail": "/destination-photos/jaisalmer-thumb.webp",
    "landmark": "Jaisalmer Fort",
    "id": 14
  },
  {
    "name": "Ocean Pearl Hotel",
    "city": "Chennai",
    "oldImage": "https://images.unsplash.com/photo-1540541338287-41700207dee0?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/chennai.webp",
    "thumbnail": "/destination-photos/chennai-thumb.webp",
    "landmark": "Marina Beach",
    "id": 15
  },
  {
    "name": "Old Town Homestay",
    "city": "Udaipur",
    "oldImage": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/udaipur.webp",
    "thumbnail": "/destination-photos/udaipur-thumb.webp",
    "landmark": "Lake Pichola",
    "id": 16
  },
  {
    "name": "Airport Transit Hotel",
    "city": "Delhi",
    "oldImage": "https://images.unsplash.com/photo-1564501049412-61c2a3083790?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/delhi.webp",
    "thumbnail": "/destination-photos/delhi-thumb.webp",
    "landmark": "India Gate",
    "id": 17
  },
  {
    "name": "Island Villa Retreat",
    "city": "Lakshadweep",
    "oldImage": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/lakshadweep.webp",
    "thumbnail": "/destination-photos/lakshadweep-thumb.webp",
    "landmark": "Agatti Island",
    "id": 18
  },
  {
    "name": "Hilltop Wellness Stay",
    "city": "Ooty",
    "oldImage": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/ooty.webp",
    "thumbnail": "/destination-photos/ooty-thumb.webp",
    "landmark": "Ooty Lake",
    "id": 19
  },
  {
    "name": "Family Comfort Resort",
    "city": "Kochi",
    "oldImage": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=70",
    "image": "/destination-photos/kochi-marine-drive.webp",
    "thumbnail": "/destination-photos/kochi-marine-drive-thumb.webp",
    "landmark": "Marine Drive",
    "id": 20
  }
];

export function getDestinationPhoto(city) {
  return destinationPhotos.find(photo => photo.city === city);
}

export function getPhotoLandmark(hotel) {
  return destinationPhotos.find(photo => photo.image === hotel.image && photo.city === hotel.city)?.landmark;
}

// Match all three fields so a different stay cannot inherit the starter image.
function findStarterPhoto(hotel) {
  return destinationPhotos.find((photo) => {
    return photo.id === hotel.id && photo.name === hotel.name && photo.city === hotel.city;
  });
}

export function getIllustrativeStayPhoto(hotel) {
  const photo = findStarterPhoto(hotel);
  return photo ? `/stay-photos/stay-${photo.id}.webp` : null;
}

export function isIllustrativeStayPhoto(hotel) {
  return /^\/stay-photos\/stay-\d+\.webp$/.test(hotel.image || "");
}

// Refresh the known starter photos (including the recent destination-photo version).
// Leave a user's own valid image, price, dates and stock untouched.
export function refreshStarterPhoto(hotel) {
  const photo = findStarterPhoto(hotel);
  if (!photo) return hotel;
  const sameLegacyImage = hotel.image?.split("?")[0] === photo.oldImage.split("?")[0];
  const oldDestinationPhoto = destinationPhotos.some(item => item.image === hotel.image);
  const needsNewImage = !hotel.image || sameLegacyImage || oldDestinationPhoto;
  if (needsNewImage) {
    return { ...hotel, image: getIllustrativeStayPhoto(hotel) };
  }
  return hotel;
}
