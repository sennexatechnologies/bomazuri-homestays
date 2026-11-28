export type Category =
  | "Exterior"
  | "Bedrooms"
  | "Living areas"
  | "Kitchen"
  | "Bathrooms"
  | "Outdoor spaces";
export type Photo = {
  src: string;
  small?: string;
  alt: string;
  category: Category;
  concept?: boolean;
};
export type Stay = {
  id: string;
  name: string;
  shortName: string;
  bedrooms: number;
  capacity: number;
  beds: string;
  description: string;
  amenities: string[];
  photos: Photo[];
};

export type SiteContent = {
  name: string;
  locality: string;
  region: string;
  mapQuery: string;
  mapLabel: string;
  whatsapp: string;
  demo: boolean;
  hero: Photo;
  welcome: Photo;
  stays: Stay[];
};

function concept(name: string, category: Category, alt: string): Photo {
  return { src: `images/${name}-concept.webp`, category, alt, concept: true };
}

const exterior = concept(
  "retreat-exterior",
  "Exterior",
  "Illustration of a bungalow and a garden path in late afternoon light",
);

export const defaultContent: SiteContent = {
  name: "BomaZuri Homestays",
  locality: "Tala",
  region: "Machakos County, Kenya",
  mapQuery: "Tala, Machakos County, Kenya",
  mapLabel: "Tala Town area",
  whatsapp: "",
  demo: true,
  hero: {
    ...concept(
      "tala-living",
      "Living areas",
      "Illustration of a warm living room looking out onto an acacia garden",
    ),
    small: "images/tala-living-concept-small.webp",
  },
  welcome: exterior,
  stays: [
    {
      id: "retreat",
      name: "The One-Bedroom Retreat",
      shortName: "One-Bedroom Retreat",
      bedrooms: 1,
      capacity: 2,
      beds: "Queen bed",
      description:
        "Your own comfortable space in Tala. This private one-bedroom bungalow combines a cosy bedroom, fully equipped kitchen and comfortable living space for a relaxed and convenient stay.",
      amenities: [
        "Queen-sized bed",
        "Private bathroom with hot shower",
        "Fully equipped kitchen",
        "Living area",
        "Smart television",
        "Wi-Fi",
        "Free secure parking",
        "Gated compound",
        "Ground-floor accommodation",
      ],
      photos: [
        concept(
          "retreat-bedroom",
          "Bedrooms",
          "Illustration of a queen bedroom with cream linen and a terracotta throw",
        ),
        exterior,
        concept(
          "retreat-kitchen",
          "Kitchen",
          "Illustration of a self-catering kitchen with oak cabinetry",
        ),
        concept(
          "retreat-bathroom",
          "Bathrooms",
          "Illustration of a bathroom with a wood vanity and walk-in shower",
        ),
      ],
    },
    {
      id: "home",
      name: "The Two-Bedroom Home",
      shortName: "Two-Bedroom Home",
      bedrooms: 2,
      capacity: 4,
      beds: "2 queen beds",
      description:
        "More room to settle in, reconnect and enjoy your time together. This private two-bedroom accommodation offers a welcoming setting for families, friends and small groups.",
      amenities: [
        "Two queen-sized beds",
        "Fully equipped kitchen",
        "Living area",
        "Outdoor dining area",
        "Wi-Fi",
        "Free parking",
        "Television",
      ],
      photos: [
        concept(
          "home-living",
          "Living areas",
          "Illustration of a family living room with olive chairs and warm wooden windows",
        ),
        concept(
          "home-patio",
          "Outdoor spaces",
          "Illustration of a shaded outdoor dining area with wooden chairs",
        ),
      ],
    },
  ],
};

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export async function loadContent(): Promise<SiteContent> {
  const response = await fetch(asset("site-content.json"), { cache: "no-cache" });
  if (!response.ok) throw new Error("Site configuration unavailable.");
  const overrides = (await response.json()) as Partial<SiteContent>;
  return { ...defaultContent, ...overrides };
}
