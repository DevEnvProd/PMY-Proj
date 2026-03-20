export interface Zone {
  id: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface Property {
  id: string;
  title: string;
  zone: string;
  type: string;
  price: string;
  roi: string;
  image: string;
  features: string[];
}

export interface MarketReport {
  id: string;
  title: string;
  date: string;
  summary: string;
  downloadUrl: string;
}

export interface Guide {
  id: string;
  title: string;
  category: string;
  description: string;
}

export interface Developer {
  id: string;
  name: string;
  description: string;
  logo: string;
  featured: boolean;
}
