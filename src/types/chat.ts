export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  rating: number;
  sizes?: string[];
  colors?: string[];
}

export interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  products?: Product[];
  suggestions?: string[];
}

export interface ChatResponse {
  reply: string;
  products?: Product[];
  suggestions?: string[];
}

export interface ChatRequest {
  message: string;
  conversationHistory: Message[];
}
