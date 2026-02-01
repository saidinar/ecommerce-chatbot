# 🗄️ Database Schema Design

## Current State (MVP)
**Current:** Mock data (in-memory arrays)  
**Location:** `src/lib/mockData.ts`

## Production Database Schema

### Overview

```
┌────────────────────────────────────────────────────┐
│                 ECOMMERCE PLATFORM DB              │
├────────────────────────────────────────────────────┤
│                                                    │
│  Tables:                                           │
│  ├─ products                                       │
│  ├─ users                                          │
│  ├─ orders                                         │
│  ├─ order_items                                    │
│  ├─ cart                                           │
│  ├─ inventory                                      │
│  ├─ conversation_history                          │
│  └─ user_preferences                              │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## Table Definitions

### 1. PRODUCTS TABLE

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  rating DECIMAL(3, 2) DEFAULT 0.0,
  review_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  
  -- Indexes for performance
  INDEX idx_category (category),
  INDEX idx_price (price),
  INDEX idx_rating (rating DESC),
  FULLTEXT INDEX idx_search (name, description)
);
```

**Fields:**
- `id` - Unique product identifier
- `name` - Product name
- `description` - Detailed product description
- `category` - Product category (Jackets, Dresses, Shoes, Accessories)
- `price` - Current product price
- `image_url` - Link to product image
- `rating` - Average rating (1-5 stars)
- `review_count` - Number of customer reviews
- `created_at` - When product was added
- `updated_at` - Last modified timestamp
- `is_active` - Whether product is available for sale

**Sample Data:**
```
ID: 550e8400-e29b-41d4-a716-446655440000
Name: Classic Winter Jacket
Category: Jackets
Price: 89.99
Rating: 4.5
ReviewCount: 234
```

---

### 2. INVENTORY TABLE

```sql
CREATE TABLE inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL,
  size VARCHAR(10) NOT NULL,
  color VARCHAR(50) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  warehouse_location VARCHAR(100),
  last_restocked TIMESTAMP,
  
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY uk_product_size_color (product_id, size, color),
  INDEX idx_product (product_id),
  INDEX idx_quantity (quantity)
);
```

**Fields:**
- `id` - Inventory record ID
- `product_id` - Reference to products table
- `size` - Available size (XS, S, M, L, XL, XXL)
- `color` - Available color
- `quantity` - Units in stock
- `warehouse_location` - Physical location
- `last_restocked` - When inventory was last updated

**Sample Data:**
```
ProductID: 550e8400-e29b-41d4-a716-446655440000
Size: M
Color: Black
Quantity: 45
```

---

### 3. USERS TABLE

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);
```

**Fields:**
- `id` - Unique user identifier
- `email` - User email (unique)
- `password_hash` - Encrypted password
- `first_name`, `last_name` - User name
- `phone` - Contact number
- `created_at` - Account creation date
- `updated_at` - Last profile update
- `last_login` - Last login timestamp
- `is_active` - Account status

---

### 4. ORDERS TABLE

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  tax_amount DECIMAL(10, 2) DEFAULT 0,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  payment_status ENUM('unpaid', 'paid', 'refunded') DEFAULT 'unpaid',
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);
```

**Fields:**
- `id` - Order unique ID
- `user_id` - Reference to users table
- `order_number` - Human-readable order number
- `total_amount` - Final price (including tax/shipping)
- `discount_amount` - Total discount applied
- `tax_amount` - Calculated tax
- `shipping_cost` - Shipping price
- `status` - Order lifecycle status
- `payment_status` - Payment state
- `shipping_address` - Delivery address
- `created_at`, `updated_at` - Timestamps

---

### 5. ORDER_ITEMS TABLE

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL,
  product_id UUID NOT NULL,
  size VARCHAR(10),
  color VARCHAR(50),
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id),
  INDEX idx_order_id (order_id),
  INDEX idx_product_id (product_id)
);
```

**Fields:**
- `id` - Item record ID
- `order_id` - Reference to orders
- `product_id` - Reference to products
- `size`, `color` - Selected variants
- `quantity` - Units ordered
- `unit_price` - Price at time of order
- `subtotal` - Auto-calculated (qty × price)

---

### 6. CART TABLE

```sql
CREATE TABLE cart (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  product_id UUID NOT NULL,
  size VARCHAR(10),
  color VARCHAR(50),
  quantity INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id),
  UNIQUE KEY uk_user_product_variant (user_id, product_id, size, color),
  INDEX idx_user_id (user_id)
);
```

**Fields:**
- `id` - Cart item ID
- `user_id` - Reference to user
- `product_id` - Reference to product
- `size`, `color` - Selected variants
- `quantity` - Quantity in cart
- `created_at`, `updated_at` - Timestamps

---

### 7. CONVERSATION_HISTORY TABLE

```sql
CREATE TABLE conversation_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  session_id VARCHAR(255) UNIQUE NOT NULL,
  message_role ENUM('user', 'bot') NOT NULL,
  message_content TEXT NOT NULL,
  intent VARCHAR(100),
  products_mentioned UUID[] DEFAULT ARRAY[]::UUID[],
  response_time_ms INT,
  satisfaction_score INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_session_id (session_id),
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at),
  INDEX idx_intent (intent)
);
```

**Fields:**
- `id` - Message record ID
- `user_id` - Reference to user (nullable for anonymous)
- `session_id` - Conversation session identifier
- `message_role` - 'user' or 'bot'
- `message_content` - The actual message text
- `intent` - Detected intent (gift_search, filter, compare, etc.)
- `products_mentioned` - Array of product IDs mentioned
- `response_time_ms` - Bot response latency
- `satisfaction_score` - User feedback (1-5)
- `created_at` - Message timestamp

---

### 8. USER_PREFERENCES TABLE

```sql
CREATE TABLE user_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE,
  preferred_size VARCHAR(10),
  preferred_colors VARCHAR(255),
  favorite_categories VARCHAR(255),
  price_range_min DECIMAL(10, 2),
  price_range_max DECIMAL(10, 2),
  notifications_enabled BOOLEAN DEFAULT true,
  language_preference VARCHAR(10) DEFAULT 'en',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Fields:**
- `id` - Preference record ID
- `user_id` - Reference to user
- `preferred_size` - User's typical size
- `preferred_colors` - Favorite colors
- `favorite_categories` - Preferred product categories
- `price_range_min/max` - Typical price range
- `notifications_enabled` - Email notification preference
- `language_preference` - Preferred language
- `updated_at` - Last updated

---

## Entity Relationship Diagram (ERD)

```
┌─────────────┐
│   USERS     │
├─────────────┤
│ id (PK)     │
│ email       │
│ first_name  │
│ last_name   │
│ phone       │
│ created_at  │
└─────┬───────┘
      │
      │ 1:N
      ├──────────────────────────────────┐
      │                                  │
      │                          ┌───────▼────────┐
      │                          │    ORDERS      │
      │                          ├────────────────┤
      │                          │ id (PK)        │
      │                          │ user_id (FK)   │
      │                          │ order_number   │
      │                          │ total_amount   │
      │                          │ status         │
      │                          │ created_at     │
      │                          └────────┬───────┘
      │                                   │
      │                                   │ 1:N
      │                          ┌────────▼────────┐
      │                          │  ORDER_ITEMS    │
      │                          ├─────────────────┤
      │                          │ id (PK)         │
      │                          │ order_id (FK)   │
      │                          │ product_id (FK) │
      │                          │ quantity        │
      │                          │ unit_price      │
      │                          └─────────────────┘
      │
      │ 1:N
      └──────────────────────────────────┐
                                         │
                                ┌────────▼────────┐
                                │     CART        │
                                ├─────────────────┤
                                │ id (PK)         │
                                │ user_id (FK)    │
                                │ product_id (FK) │
                                │ quantity        │
                                └─────────────────┘
      │
      │ 1:1
      ├──────────────────────────────────┐
                                         │
                        ┌────────────────▼───────┐
                        │ USER_PREFERENCES       │
                        ├────────────────────────┤
                        │ id (PK)                │
                        │ user_id (FK, UNIQUE)   │
                        │ preferred_size         │
                        │ preferred_colors       │
                        │ favorite_categories    │
                        └────────────────────────┘
      │
      │ N:N (via CONVERSATION_HISTORY)
      ├──────────────────────────────────┐
                                         │
                        ┌────────────────▼──────────┐
                        │ CONVERSATION_HISTORY      │
                        ├───────────────────────────┤
                        │ id (PK)                   │
                        │ user_id (FK)              │
                        │ session_id                │
                        │ message_role              │
                        │ message_content           │
                        │ intent                    │
                        │ products_mentioned[]      │
                        └───────────────────────────┘

┌──────────────┐
│   PRODUCTS   │
├──────────────┤
│ id (PK)      │
│ name         │
│ description  │
│ category     │
│ price        │
│ image_url    │
│ rating       │
│ created_at   │
└──────┬───────┘
       │
       │ 1:N
       ├───────────────────────────────────┐
       │                                   │
       │                        ┌──────────▼────────┐
       │                        │   INVENTORY       │
       │                        ├───────────────────┤
       │                        │ id (PK)           │
       │                        │ product_id (FK)   │
       │                        │ size              │
       │                        │ color             │
       │                        │ quantity          │
       │                        │ warehouse_location│
       │                        └───────────────────┘
       │
       │ N:N (via ORDER_ITEMS)
       └───────────────────────────────────┐
                                           │
                              ┌────────────▼──────┐
                              │   ORDER_ITEMS     │
                              ├───────────────────┤
                              │ id (PK)           │
                              │ order_id (FK)     │
                              │ product_id (FK)   │
                              │ quantity          │
                              │ unit_price        │
                              └───────────────────┘
```

---

## Index Strategy

### Primary Indexes (for fast queries)
```sql
-- Users
INDEX idx_email ON users(email);
INDEX idx_created_at ON users(created_at);

-- Products
INDEX idx_category ON products(category);
INDEX idx_price ON products(price);
INDEX idx_rating ON products(rating DESC);
FULLTEXT INDEX idx_search ON products(name, description);

-- Inventory
INDEX idx_product ON inventory(product_id);
INDEX idx_quantity ON inventory(quantity);

-- Orders
INDEX idx_user_id ON orders(user_id);
INDEX idx_status ON orders(status);
INDEX idx_created_at ON orders(created_at);

-- Cart
INDEX idx_user_id ON cart(user_id);

-- Conversation History
INDEX idx_session_id ON conversation_history(session_id);
INDEX idx_user_id ON conversation_history(user_id);
INDEX idx_intent ON conversation_history(intent);
```

---

## Query Examples

### 1. Find all products in a category under a price
```sql
SELECT * FROM products 
WHERE category = 'Jackets' 
  AND price < 100
  AND is_active = true
ORDER BY rating DESC
LIMIT 4;
```

### 2. Check inventory for a product
```sql
SELECT * FROM inventory 
WHERE product_id = 'product_id'
  AND size = 'M'
  AND color = 'Black'
  AND quantity > 0;
```

### 3. Get user's conversation history
```sql
SELECT * FROM conversation_history 
WHERE user_id = 'user_id'
ORDER BY created_at DESC
LIMIT 50;
```

### 4. Create an order with items
```sql
BEGIN TRANSACTION;

INSERT INTO orders 
(user_id, order_number, total_amount, status) 
VALUES ('user_id', 'ORD-001', 299.99, 'pending');

INSERT INTO order_items 
(order_id, product_id, quantity, unit_price) 
VALUES ('order_id', 'product_id', 2, 149.99);

COMMIT;
```

### 5. Get user's current cart
```sql
SELECT 
  c.id,
  p.name,
  p.price,
  c.size,
  c.color,
  c.quantity,
  (p.price * c.quantity) as subtotal
FROM cart c
JOIN products p ON c.product_id = p.id
WHERE c.user_id = 'user_id'
ORDER BY c.created_at DESC;
```

---

## Performance Considerations

### Caching Strategy
```
Product Listing:
- Cache: 1 hour TTL
- Invalidate on: product update, price change

User Cart:
- Cache: Session-based (30 min)
- Invalidate on: item added/removed

Conversation History:
- Cache: Per-session (1 hour)
- Invalidate on: new session
```

### Read Replicas
```
- Replica 1: Product queries
- Replica 2: User profile queries
- Replica 3: Analytics queries
- Primary: Writes only
```

---

## Data Volume Estimates

```
Users:           100,000  → ~50 MB
Products:        10,000   → ~20 MB
Inventory:       100,000  → ~30 MB
Orders:          500,000  → ~200 MB
Order Items:     2,000,000→ ~400 MB
Cart:            50,000   → ~20 MB
Conversation:    10M      → ~5 GB
Preferences:     100,000  → ~20 MB
                          ───────────
Total (production): ~6 GB
```

---

## Migration Path (MVP to Production)

1. **Phase 1 (Current):** Mock data in `mockData.ts`
2. **Phase 2:** PostgreSQL with same schema
3. **Phase 3:** Add Redis caching layer
4. **Phase 4:** Add read replicas
5. **Phase 5:** Add BigQuery for analytics

---

This schema is designed for:
- ✅ **Scalability:** Proper indexes and partitioning strategy
- ✅ **Performance:** Read replicas for scaling reads
- ✅ **Data Integrity:** Foreign keys and constraints
- ✅ **Flexibility:** Extensible for future features
- ✅ **Analytics:** Conversation history for ML training
