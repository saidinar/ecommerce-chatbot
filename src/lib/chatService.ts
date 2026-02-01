import { Product } from "@/types/chat";
import { filterProducts, MOCK_PRODUCTS } from "@/lib/mockData";

interface ConversationContext {
  lastProductsMentioned: Product[];
  lastCategoryMentioned?: string;
  lastPriceMentioned?: number;
  isComparingProducts: boolean;
  selectedProduct?: Product;
  cartItems: { product: Product; quantity: number }[];
}

export function initializeContext(): ConversationContext {
  return {
    lastProductsMentioned: [],
    isComparingProducts: false,
    cartItems: [],
  };
}

export function extractSearchQuery(message: string): {
  query: string;
  maxPrice?: number;
  category?: string;
} {
  const priceRegex = /under\s+\$?(\d+)|under\s+(\d+)|price\s+under\s+\$?(\d+)/i;
  const priceMatch = priceRegex.exec(message);
  let maxPrice: number | undefined;

  if (priceMatch) {
    maxPrice = Number.parseInt(priceMatch[1] || priceMatch[2] || priceMatch[3]);
  }

  const categories = [
    "jacket",
    "coat",
    "blazer",
    "sweater",
    "shirt",
    "pants",
    "dress",
  ];
  let category: string | undefined;

  for (const cat of categories) {
    if (message.toLowerCase().includes(cat)) {
      category = cat.charAt(0).toUpperCase() + cat.slice(1);
      break;
    }
  }

  const query = message.replace(priceRegex, "").trim();

  return { query, maxPrice, category };
}

function handleGiftSearch(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } | null {
  const lowerMessage = message.toLowerCase();

  if (!lowerMessage.includes("gift") && !lowerMessage.includes("looking for") && !lowerMessage.includes("need")) {
    return null;
  }

  if (lowerMessage.includes("girlfriend") || lowerMessage.includes("woman")) {
    const giftProducts = filterProducts("jacket");
    return {
      reply:
        "Great! For your girlfriend, I'd recommend some stylish options. 💝 Here are some popular choices:\n\n• **Cozy Winter Jacket** ($89.99) - Perfect for keeping warm in style\n• **Leather Motorcycle Jacket** ($249.99) - For a bold, edgy look\n• **Elegant Blazer** ($139.99) - Great for both casual and formal occasions\n\nWould you like to know more about any of these, or would you prefer something in a specific color or size?",
      products: giftProducts.slice(0, 3),
      suggestions: [
        "Tell me more about the leather jacket",
        "What colors are available?",
        "What size should I get?",
      ],
    };
  }

  if (lowerMessage.includes("boyfriend") || lowerMessage.includes("man")) {
    const giftProducts = filterProducts("jacket");
    return {
      reply:
        "Excellent choice! Here are some masculine styles I think he'll love: 🎁\n\n• **Leather Motorcycle Jacket** ($249.99) - Classic and cool\n• **Puffy Down Jacket** ($119.99) - Perfect for outdoor adventures\n• **Denim Jacket** ($69.99) - Timeless casual style\n\nDoes he prefer a particular style or color? I can help narrow it down!",
      products: giftProducts.slice(0, 3),
      suggestions: [
        "What sizes do you have?",
        "Show me more casual options",
        "What's the warmest jacket?",
      ],
    };
  }

  return null;
}

function handleProductDiscovery(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } | null {
  const lowerMessage = message.toLowerCase();

  if (!lowerMessage.includes("show") && !lowerMessage.includes("find") && !lowerMessage.includes("looking for")) {
    return null;
  }

  const { query, maxPrice, category } = extractSearchQuery(message);
  const results = filterProducts(query || "jacket", maxPrice, category || "Jackets");

  if (results.length > 0) {
    const priceText = maxPrice ? ` under $${maxPrice}` : "";
    const messageText = `I found ${results.length} great options${priceText}! 🎉`;
    return {
      reply: `${messageText}\n\nHere are my top recommendations:`,
      products: results.slice(0, 4),
      suggestions: [
        "Tell me more about the first one",
        "What's the cheapest option?",
        "Show me other colors",
      ],
    };
  }

  return {
    reply:
      "I couldn't find products matching that exact description. 🤔 Let me show you our most popular jackets instead!",
    products: filterProducts("jacket").slice(0, 4),
    suggestions: [
      "What's on sale?",
      "Show me winter jackets",
      "What's the most popular item?",
    ],
  };
}

function handleProductComparison(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } | null {
  const lowerMessage = message.toLowerCase();

  if (!lowerMessage.includes("compare") && !lowerMessage.includes("difference")) {
    return null;
  }

  const products = MOCK_PRODUCTS.slice(0, 2);
  const priceDiff = Math.abs(products[0].price - products[1].price);
  const comparison = products[0].price < products[1].price ? "more affordable" : "more premium";

  return {
    reply: `Let me compare these two products for you! 🔍\n\n**${products[0].name}** vs **${products[1].name}**\n\n• **Price**: $${products[0].price} vs $${products[1].price} (difference: $${priceDiff})\n• **Rating**: ⭐ ${products[0].rating} vs ⭐ ${products[1].rating}\n• **Stock**: ${products[0].stock} units vs ${products[1].stock} units\n\n${products[0].name} is ${comparison}. ${products[1].name} has a higher rating. Which features matter most to you?`,
    products: products,
    suggestions: [
      "Which one should I buy?",
      "What's the difference in quality?",
      "Show me other options to compare",
    ],
  };
}

function handleSizeAvailability(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } | null {
  const lowerMessage = message.toLowerCase();

  if (
    !lowerMessage.includes("size") &&
    !lowerMessage.includes("stock") &&
    !lowerMessage.includes("medium") &&
    !lowerMessage.includes("small") &&
    !lowerMessage.includes("large") &&
    !lowerMessage.includes("available")
  ) {
    return null;
  }

  const product = MOCK_PRODUCTS[0];
  const sizeMatch = /\b(xs|s|m|l|xl|xxl)\b/i.exec(message);
  const requestedSize = sizeMatch ? sizeMatch[1].toUpperCase() : "M";
  const hasSize = product.sizes?.includes(requestedSize);

  return {
    reply: `Great question! 📦 Let me check the availability for you.\n\n**${product.name}**\n• **Size ${requestedSize}**: ${hasSize ? "✅ In stock!" : "❌ Currently out of stock"}\n• **Other available sizes**: ${product.sizes?.join(", ")}\n• **Available colors**: ${product.colors?.join(", ")}\n• **Total units available**: ${product.stock}\n\n${hasSize ? "Would you like to add this to your cart?" : "Would you like to choose a different size?"}`,
    products: [product],
    suggestions: [
      "Add to cart",
      "Check another size",
      "Show similar products",
    ],
  };
}

function handleCheckout(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } | null {
  const lowerMessage = message.toLowerCase();

  if (
    !lowerMessage.includes("checkout") &&
    !lowerMessage.includes("cart") &&
    !lowerMessage.includes("discount") &&
    !lowerMessage.includes("coupon") &&
    !lowerMessage.includes("code") &&
    !lowerMessage.includes("apply")
  ) {
    return null;
  }

  return {
    reply: `Perfect! Let me guide you through the checkout process! 🛒\n\n**Discount Code Application:**\n1. **Add items to cart** - Click "Add to Cart" on any product\n2. **Go to Checkout** - Click the cart icon in the top right\n3. **Enter Discount Code** - In the "Discount/Coupon Code" field\n4. **Apply** - Click "Apply Code" to see your savings\n\n**Popular Codes Right Now:**\n• **WELCOME10** - 10% off your first purchase\n• **WINTER20** - 20% off jackets and coats\n• **FREESHIP** - Free shipping on orders over $50\n\nWhich code would you like to use, or would you like help finding more?`,
    products: [],
    suggestions: [
      "What's the code WELCOME10?",
      "How much shipping costs?",
      "Do you have student discounts?",
    ],
  };
}

export function generateChatResponse(
  message: string
): { reply: string; products: Product[]; suggestions: string[] } {
  // Try each handler in order
  const giftResult = handleGiftSearch(message);
  if (giftResult) return giftResult;

  const discoveryResult = handleProductDiscovery(message);
  if (discoveryResult) return discoveryResult;

  const comparisonResult = handleProductComparison(message);
  if (comparisonResult) return comparisonResult;

  const sizeResult = handleSizeAvailability(message);
  if (sizeResult) return sizeResult;

  const checkoutResult = handleCheckout(message);
  if (checkoutResult) return checkoutResult;

  // Default response
  return {
    reply: `I'm here to help! 😊 You can ask me about:\n\n• **Finding Products** - "Show me winter jackets under $100"\n• **Gifts** - "I need a gift for my girlfriend"\n• **Comparisons** - "What's the difference between these jackets?"\n• **Availability** - "Do you have this in medium?"\n• **Checkout** - "How do I apply my discount code?"\n\nWhat can I help you with today?`,
    products: [],
    suggestions: [
      "Show me popular items",
      "What's on sale?",
      "Help me find a gift",
    ],
  };
}
