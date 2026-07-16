export interface CustomCaneConfig {
  edition: 'black' | 'gold' | 'wood';
  accentColor: string; // hex or tailwind class
  ledColor: string; // color code
  ledMode: 'solid' | 'pulse' | 'rainbow' | 'off';
  handleMaterial: 'leather' | 'wood' | 'ergonomic';
  engraving: string;
}

export interface CartItem {
  id: string; // unique cart item id
  edition: 'black' | 'gold' | 'wood';
  name: string;
  price: number;
  config: CustomCaneConfig;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  relation: string; // "Son of user", "Rehab Coordinator", etc.
  rating: number;
  comment: string;
  date: string;
}
