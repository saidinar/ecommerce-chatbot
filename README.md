# E-Commerce Customer Engagement Chatbot

A modern, interactive AI-powered chatbot for e-commerce platforms built with Next.js. This application guides customers from product discovery to order completion through natural conversation.

**Live Demo:** (Deploy to Vercel for live demo)

## 🎯 Features

### Implemented Scenarios
1. **Vague Product Search** - "I need a gift for my girlfriend" → Smart contextual product recommendations
2. **Product Discovery & Filtering** - "Show me winter jackets under $100" → Filtered product display
3. **Product Comparison** - "What's the difference between these two jackets?" → Side-by-side comparison
4. **Size/Stock Availability** - "Do you have this in medium?" → Inventory status and alternatives
5. **Checkout Assistance** - "How do I apply my discount code?" → Step-by-step checkout guidance

### UI/UX Features
- ✅ Quick reply buttons / suggested actions
- ✅ Product cards with images in chat
- ✅ Typing indicators and loading states
- ✅ Conversation history display
- ✅ Error handling and recovery
- ✅ Mobile responsive design
- ✅ Smooth animations and transitions

## 🛠️ Tech Stack

- **Framework:** Next.js 15.1 with TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Hooks
- **API:** Next.js API Routes
- **Animations:** CSS + Tailwind animations
- **Deployment:** Vercel-ready

## 📋 Project Structure

```
ecommerce-chatbot/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts          # Chat API endpoint
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Main chat page
│   ├── components/
│   │   ├── ChatMessage.tsx           # Message display component
│   │   ├── ProductCard.tsx           # Product display card
│   │   ├── MessageInput.tsx          # Message input form
│   │   ├── TypingIndicator.tsx       # Typing animation
│   │   ├── SuggestionButtons.tsx     # Quick reply buttons
│   │   └── WelcomeScreen.tsx         # Welcome/landing screen
│   ├── lib/
│   │   ├── mockData.ts               # Product database & utilities
│   │   └── chatService.ts            # Chat logic & response generation
│   └── types/
│       └── chat.ts                   # TypeScript interfaces
├── docs/
│   ├── ARCHITECTURE_DIAGRAM.md       # System architecture & data flow
│   └── DATABASE_SCHEMA.md            # Database schema & design
├── README.md                         # Project overview (English)
├── README_ID.md                      # Project overview (Indonesian)
├── DESIGN_RATIONALE.md              # UX/Design decisions (English)
├── DESIGN_RATIONALE_ID.md           # UX/Design decisions (Indonesian)
├── PRODUCTION_PLAN.md               # Production implementation (English)
├── PRODUCTION_PLAN_ID.md            # Production implementation (Indonesian)
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── next.config.js                    # Next.js config
├── tailwind.config.ts                # Tailwind config
└── postcss.config.js                 # PostCSS config
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ecommerce-chatbot

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Build optimized bundle
npm run build

# Start production server
npm start
```

## �️ Architecture & Design

### System Architecture
The application follows a **3-layer architecture**:

1. **Presentation Layer** - React components with Tailwind CSS
2. **Application Layer** - Next.js API routes and business logic  
3. **Data Layer** - Mock data (production-ready for database integration)

For detailed architecture diagrams, data flow, and component interactions, see:
- 📊 **[ARCHITECTURE_DIAGRAM.md](./docs/ARCHITECTURE_DIAGRAM.md)** - High-level architecture, component flow, message flow examples
- 🗄️ **[DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md)** - Production database design, tables, relationships

### Key Design Decisions
- **Component-based architecture** - Reusable, testable components
- **Service layer pattern** - Separated business logic from UI
- **TypeScript strict mode** - Full type safety
- **Mock data** - Ready for real database integration
- **NLP-style intent detection** - Regex patterns (ready for LLM integration)

## �🎮 Usage Examples

### Example 1: Gift Finding
```
User: "I need a gift for my girlfriend"
Bot: Shows curated gift recommendations with pricing and details
```

### Example 2: Product Filtering
```
User: "Show me winter jackets under $100"
Bot: Displays filtered products with images and quick actions
```

### Example 3: Size Checking
```
User: "Do you have this in medium?"
Bot: Shows size availability and alternative sizes
```

### Example 4: Discount Application
```
User: "How do I apply my discount code?"
Bot: Provides step-by-step checkout guide with popular codes
```

## 📱 Mobile Responsiveness

The application is fully responsive with:
- Touch-optimized buttons and inputs
- Responsive product cards
- Mobile-friendly typography
- Flexible layouts using Tailwind's responsive classes

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# (See PRODUCTION_PLAN.md for details)
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy using Netlify CLI or connect GitHub repository
```

## 🔧 Configuration

### Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_MAX_MESSAGE_LENGTH=1000
```

### Tailwind Customization

Edit `tailwind.config.ts` to customize:
- Colors and theme
- Spacing and sizing
- Animations and transitions

## 📊 Mock Data

The chatbot uses mock product data stored in `src/lib/mockData.ts`:
- 8 fashion products (jackets, coats, blazers)
- Product details: price, ratings, stock, sizes, colors
- Filter utilities for search and discovery

To integrate real data:
1. Replace mock products with API calls
2. Update `filterProducts()` function
3. Implement database queries

## 🎨 Design Decisions

See **DESIGN_RATIONALE.md** for detailed UX/design thinking:
- Conversation flow design
- Visual hierarchy and layout
- Accessibility considerations
- Interaction patterns

## 🏗️ Production Architecture

See **PRODUCTION_PLAN.md** for:
- System architecture diagram
- Scalability strategy for 10K-100K users
- Database schema and optimization
- LLM integration approach
- Cost analysis and optimization
- Security and monitoring

## 📈 Performance

Current performance targets:
- Chat response time: <500ms
- Page load time: <2s
- Mobile First Contentful Paint: <1.5s
- Lighthouse Score: 90+

## 🔒 Security

- Input validation on all user messages
- XSS protection via React escaping
- CORS policies (configured in production)
- No sensitive data in frontend code
- Environment variables for secrets

## 📝 Documentation

- **README.md** - This file (Project overview)
- **README_ID.md** - Indonesian version
- **DESIGN_RATIONALE.md** - UX decisions and design thinking
- **DESIGN_RATIONALE_ID.md** - Indonesian version
- **PRODUCTION_PLAN.md** - Production readiness plan
- **PRODUCTION_PLAN_ID.md** - Indonesian version

## 🚨 Known Limitations

1. **Mock Data Only** - Currently uses static product data
2. **No Real AI** - Uses pattern matching for responses
3. **In-Memory Chat** - Conversation history not persisted
4. **Single User** - No multi-user or cart persistence
5. **No Authentication** - Open access without login

These are addressed in the PRODUCTION_PLAN.md for scaling.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a Technical Assignment for Fullstack Software Engineer role.

**Date:** January 2026

## 📧 Support

For questions or issues:
1. Check PRODUCTION_PLAN.md for architecture details
2. Review DESIGN_RATIONALE.md for design decisions
3. Check component documentation in code comments

---

**Ready to deploy?** See deployment instructions above or check PRODUCTION_PLAN.md for production setup.
