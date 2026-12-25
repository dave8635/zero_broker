import type { Listing } from "./types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const AREAS = [
  "Bole", "Kazanchis", "CMC", "Ayat", "Summit", "Lebu",
  "Piassa", "Megenagna", "Gerji", "Sarbet", "Old Airport", "Jemo",
];

export const seedListings: Listing[] = [
  {
    id: "bole-2bed-sunrise",
    title: "Sunny 2-bedroom apartment near Bole Medhanialem",
    description:
      "Bright corner apartment on the 5th floor with a balcony facing the morning sun. Open kitchen, reliable water with backup tank, generator for common areas, and secure parking. Five minutes on foot to Bole Medhanialem and Edna Mall. Rented directly by the verified owner — no broker, no commission.",
    area: "Bole", subcity: "Bole", priceEtb: 45000, bedrooms: 2, bathrooms: 2,
    sizeSqm: 95, type: "apartment", furnished: true,
    amenities: ["Balcony", "Parking", "Generator", "Water tank", "Elevator", "Security guard", "Fitted kitchen"],
    images: [img("photo-1522708323590-d24dbb6b0267"), img("photo-1560448204-e02f11c3d0e2"), img("photo-1484154218962-a197022b5858")],
    owner: { id: "o1", name: "Selam Tesfaye", role: "owner", verified: true, phone: "+251 91 234 5678", joinedAt: "2025-08-14" },
    availableFrom: "2026-01-01", featured: true, createdAt: "2025-12-20",
  },
  {
    id: "kazanchis-1bed-city",
    title: "Modern 1-bedroom in Kazanchis, walk to UNECA",
    description:
      "Compact, fully furnished one-bedroom ideal for professionals working around Kazanchis and the UN compound. Fast fibre internet ready, in-unit laundry hookup, and a quiet inner-courtyard view.",
    area: "Kazanchis", subcity: "Kirkos", priceEtb: 32000, bedrooms: 1, bathrooms: 1,
    sizeSqm: 58, type: "apartment", furnished: true,
    amenities: ["Fibre internet", "Elevator", "Security guard", "Water tank", "Fitted kitchen"],
    images: [img("photo-1502672260266-1c1ef2d93688"), img("photo-1493809842364-78817add7ffb")],
    owner: { id: "o2", name: "Daniel Girma", role: "owner", verified: true, phone: "+251 92 345 6789", joinedAt: "2025-09-02" },
    availableFrom: "2026-01-15", featured: true, createdAt: "2025-12-18",
  },
  {
    id: "cmc-3bed-family",
    title: "Spacious 3-bedroom family home in CMC",
    description:
      "Ground-floor family apartment with a private garden terrace in the quiet CMC residential area. Three real bedrooms, maid's room, and plenty of storage. Close to international schools and the CMC market.",
    area: "CMC", subcity: "Yeka", priceEtb: 55000, bedrooms: 3, bathrooms: 2,
    sizeSqm: 140, type: "apartment", furnished: false,
    amenities: ["Garden terrace", "Maid's room", "Parking", "Water tank", "Storage room"],
    images: [img("photo-1560185127-6ed189bf02f4"), img("photo-1560185893-a55cbc8c57e8")],
    owner: { id: "o3", name: "Hanna Bekele", role: "authorized_representative", verified: true, phone: "+251 91 456 7890", joinedAt: "2025-07-21" },
    availableFrom: "2026-02-01", featured: true, createdAt: "2025-12-15",
  },
  {
    id: "ayat-condo-2bed",
    title: "Affordable 2-bedroom condominium in Ayat",
    description:
      "Clean government condominium unit in Ayat with tiled floors, a fitted kitchen, and a sunny living room. Good value for a young family; the owner lives in the same block and responds quickly.",
    area: "Ayat", subcity: "Yeka", priceEtb: 18000, bedrooms: 2, bathrooms: 1,
    sizeSqm: 72, type: "condominium", furnished: false,
    amenities: ["Balcony", "Water tank", "Fitted kitchen"],
    images: [img("photo-1545324418-cc1a3fa10c00"), img("photo-1512917774080-9991f1c4c750")],
    owner: { id: "o4", name: "Yonas Alemu", role: "owner", verified: true, phone: "+251 93 567 8901", joinedAt: "2025-10-05" },
    availableFrom: "2026-01-01", createdAt: "2025-12-12",
  },
  {
    id: "summit-villa-4bed",
    title: "4-bedroom villa with garden in Summit",
    description:
      "Standalone villa in a gated Summit compound: four bedrooms, a large garden, guard house, and covered parking for two cars. Ideal for a family or an organisation office-residence. Listed by the owner's authorised representative with documents verified by Zero Broker.",
    area: "Summit", subcity: "Bole", priceEtb: 120000, bedrooms: 4, bathrooms: 3,
    sizeSqm: 320, type: "villa", furnished: false,
    amenities: ["Garden", "Guard house", "Parking x2", "Generator", "Water tank", "Fireplace"],
    images: [img("photo-1600596542815-ffad4c1539a9"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea")],
    owner: { id: "o5", name: "Meron Haile", role: "authorized_representative", verified: true, phone: "+251 91 678 9012", joinedAt: "2025-06-30" },
    availableFrom: "2026-01-10", featured: true, createdAt: "2025-12-10",
  },
  {
    id: "lebu-3bed-new",
    title: "New-build 3-bedroom apartment in Lebu",
    description:
      "Never-lived-in three-bedroom in a new Lebu building near the ring road. Floor-to-ceiling windows, two balconies, underground parking, and a rooftop terrace shared by residents.",
    area: "Lebu", subcity: "Nifas Silk-Lafto", priceEtb: 48000, bedrooms: 3, bathrooms: 2,
    sizeSqm: 128, type: "apartment", furnished: false,
    amenities: ["Underground parking", "Elevator", "Rooftop terrace", "Generator", "Balcony x2"],
    images: [img("photo-1545324418-cc1a3fa10c00"), img("photo-1560448204-603b3fc33ddc")],
    owner: { id: "o6", name: "Bereket Tadesse", role: "owner", verified: true, phone: "+251 92 789 0123", joinedAt: "2025-11-11" },
    availableFrom: "2026-01-01", createdAt: "2025-12-08",
  },
  {
    id: "piassa-studio",
    title: "Cosy studio in the heart of Piassa",
    description:
      "Small but smart studio a short walk from Piassa's cafés and the National Theatre. Furnished with a bed, desk, and kitchenette — perfect for a student or young professional who wants the centre without broker fees.",
    area: "Piassa", subcity: "Arada", priceEtb: 15000, bedrooms: 0, bathrooms: 1,
    sizeSqm: 34, type: "studio", furnished: true,
    amenities: ["Furnished", "Kitchenette", "Water tank"],
    images: [img("photo-1536376072261-38c75010e6c9"), img("photo-1554995207-c18c203602cb")],
    owner: { id: "o7", name: "Tigist Worku", role: "owner", verified: true, phone: "+251 91 890 1234", joinedAt: "2025-09-19" },
    availableFrom: "2026-01-05", createdAt: "2025-12-05",
  },
  {
    id: "megenagna-2bed",
    title: "Bright 2-bedroom near Megenagna roundabout",
    description:
      "Well-kept two-bedroom on a quiet street behind Megenagna. Large living room, separate dining corner, and a washing-machine balcony. Easy access to the light rail and Bole road.",
    area: "Megenagna", subcity: "Yeka", priceEtb: 35000, bedrooms: 2, bathrooms: 1,
    sizeSqm: 88, type: "apartment", furnished: true,
    amenities: ["Balcony", "Parking", "Elevator", "Water tank", "Security guard"],
    images: [img("photo-1493809842364-78817add7ffb"), img("photo-1484154218962-a197022b5858")],
    owner: { id: "o8", name: "Samuel Kebede", role: "owner", verified: true, phone: "+251 93 901 2345", joinedAt: "2025-08-27" },
    availableFrom: "2026-01-20", createdAt: "2025-12-02",
  },
  {
    id: "gerji-3bed-house",
    title: "3-bedroom house with compound in Gerji",
    description:
      "Detached house inside a shared compound in Gerji with its own entrance, small garden, and service quarter. Peaceful street, ten minutes to Bole airport road.",
    area: "Gerji", subcity: "Bole", priceEtb: 65000, bedrooms: 3, bathrooms: 2,
    sizeSqm: 180, type: "house", furnished: false,
    amenities: ["Compound", "Garden", "Service quarter", "Parking", "Water tank"],
    images: [img("photo-1568605114967-8130f3a36994"), img("photo-1570129477492-45c003edd2be")],
    owner: { id: "o9", name: "Almaz Desta", role: "owner", verified: true, phone: "+251 91 012 3456", joinedAt: "2025-07-08" },
    availableFrom: "2026-02-01", createdAt: "2025-11-28",
  },
  {
    id: "sarbet-2bed-quiet",
    title: "Quiet 2-bedroom in Sarbet, near AU headquarters",
    description:
      "Calm residential block in Sarbet popular with AU and embassy staff. Two bedrooms, two bathrooms, furnished to a good standard, with a wide balcony over green surroundings.",
    area: "Sarbet", subcity: "Kirkos", priceEtb: 60000, bedrooms: 2, bathrooms: 2,
    sizeSqm: 105, type: "apartment", furnished: true,
    amenities: ["Balcony", "Parking", "Generator", "Elevator", "Security guard", "Fibre internet"],
    images: [img("photo-1502672260266-1c1ef2d93688"), img("photo-1522708323590-d24dbb6b0267")],
    owner: { id: "o10", name: "Kebede Alemayehu", role: "authorized_representative", verified: true, phone: "+251 92 123 4567", joinedAt: "2025-06-15" },
    availableFrom: "2026-01-01", createdAt: "2025-11-25",
  },
  {
    id: "old-airport-4bed",
    title: "Elegant 4-bedroom house in Old Airport",
    description:
      "Classic Old Airport house with wooden floors, a fireplace, and a mature garden. Four bedrooms plus a study, in one of Addis Ababa's most established residential neighbourhoods.",
    area: "Old Airport", subcity: "Nifas Silk-Lafto", priceEtb: 95000, bedrooms: 4, bathrooms: 3,
    sizeSqm: 260, type: "house", furnished: false,
    amenities: ["Garden", "Fireplace", "Study", "Parking x2", "Guard house", "Water tank"],
    images: [img("photo-1600585154340-be6161a56a0c"), img("photo-1600210492486-724fe5c67fb0")],
    owner: { id: "o11", name: "Rahel Mulugeta", role: "owner", verified: true, phone: "+251 91 234 8901", joinedAt: "2025-05-20" },
    availableFrom: "2026-03-01", createdAt: "2025-11-20",
  },
  {
    id: "jemo-condo-1bed",
    title: "Starter 1-bedroom condominium in Jemo",
    description:
      "Affordable one-bedroom condominium in Jemo, close to the main road and local markets. A solid first home in the city, rented directly by the owner with verified documents.",
    area: "Jemo", subcity: "Nifas Silk-Lafto", priceEtb: 12000, bedrooms: 1, bathrooms: 1,
    sizeSqm: 48, type: "condominium", furnished: false,
    amenities: ["Balcony", "Water tank"],
    images: [img("photo-1512917774080-9991f1c4c750"), img("photo-1545324418-cc1a3fa10c00")],
    owner: { id: "o12", name: "Dereje Fikru", role: "owner", verified: true, phone: "+251 93 345 9012", joinedAt: "2025-10-30" },
    availableFrom: "2026-01-01", createdAt: "2025-11-15",
  },
];
