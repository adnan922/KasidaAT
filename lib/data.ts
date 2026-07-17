export type Piece = {
  id: string;
  title: string;
  craft: string;
  img: string;
  credit: string;
};

// All photography sourced from Unsplash (unsplash.com) — free-to-use license.
export const heroImage =
  "https://images.unsplash.com/photo-1720982019481-18e822dfeef9?auto=format&fit=crop&w=1600&q=80";
  
export const pieces: Piece[] = [
  {
    id: "01",
    title: "Sozni Bridal Red",
    craft: "Aari & Sozni needlework",
    img: "https://images.unsplash.com/photo-1759840279499-f9de9764b2cf?auto=format&fit=crop&w=1200&q=80",
    credit: "Subhra Jyoti Paul",
  },
  {
    id: "02",
    title: "Tilla Gold Ensemble",
    craft: "Metallic Tilla thread",
    img: "https://images.unsplash.com/photo-1571908599538-7e1e6e92b064?auto=format&fit=crop&w=1200&q=80",
    credit: "Dollar Gill",
  },
  {
    id: "03",
    title: "Walnut Wood Suit",
    craft: "Hand-block & Aari hook",
    img: "https://images.unsplash.com/photo-1571908599407-cdb918ed83bf?auto=format&fit=crop&w=1200&q=80",
    credit: "Dollar Gill",
  },
  {
    id: "04",
    title: "Palace Court Drape",
    craft: "Zari border, Aari fill",
    img: "https://images.unsplash.com/photo-1756483517695-d0aa21ee1ea1?auto=format&fit=crop&w=1200&q=80",
    credit: "iKshana Productions",
  },
  {
    id: "05",
    title: "Blossom Tunic",
    craft: "Floral Sozni scatter",
    img: "https://images.unsplash.com/photo-1768651925875-d1523ed07cb6?auto=format&fit=crop&w=1200&q=80",
    credit: "IMANA",
  },
  {
    id: "06",
    title: "Twin Court Gowns",
    craft: "Layered Tilla panels",
    img: "https://images.unsplash.com/photo-1756483509254-3cc48a5a15b2?auto=format&fit=crop&w=1200&q=80",
    credit: "iKshana Productions",
  },
];

export const instaTiles = [
  "https://images.unsplash.com/photo-1668371679302-a8ec781e876e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1569810020669-aa9d38003ea7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1763971922538-5802acdd48b8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1763817959593-c3ec2b1ec257?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1769275061721-bb6439d24ebc?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1668371459824-094a960a227d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1729347917808-e3e35a462fec?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1759840278276-fe8d58873dc3?auto=format&fit=crop&w=600&q=80",
];

export const stats = [
  { label: "Followers", value: "64K+" },
  { label: "Posts shared", value: "1,518" },
  { label: "Origin", value: "Pathankot" },
  { label: "Ships to", value: "All India" },
];
