# AI Agents Marketplace - Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by modern product marketplaces (ProductHunt, Gumroad) with clean card-based browsing patterns. Focus on discoverability, trust-building, and seamless browsing experience.

## Core Design Principles
1. **Visual Hierarchy**: Agent cards are the hero - maximize their prominence
2. **Trust & Clarity**: Transparent pricing, clear capabilities, professional polish
3. **Effortless Discovery**: Intuitive navigation, smart categorization, search-first mindset

---

## Typography System
- **Headings**: Modern sans-serif (Inter or similar) - Bold weights for impact
  - Hero/H1: 3xl to 5xl (responsive)
  - Section Headers/H2: 2xl to 3xl
  - Card Titles/H3: xl to 2xl
- **Body Text**: Regular weight, optimized for scanning
  - Card descriptions: base to lg
  - Pricing/metadata: sm to base
- **Accents**: Monospace for technical details (API endpoints, model names)

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing (elements within cards): 2, 4
- Card padding: 6, 8
- Section spacing: 12, 16, 24
- Page margins: Container with max-w-7xl, px-6 to px-12

**Grid Structure**:
- Desktop (lg): 3-column grid (grid-cols-3)
- Tablet (md): 2-column grid (grid-cols-2)
- Mobile: Single column
- Gap: gap-6 to gap-8

---

## Component Library

### Navigation Header
- Fixed/sticky top navigation
- Left: Logo and brand name
- Center: Search bar (prominent, 40-50% width on desktop)
- Right: Category filters dropdown + "List Your Agent" CTA button
- Height: 16 to 20 units
- Border bottom for definition

### Hero Section
**WITH Large Hero Image**: Full-width, 60-70vh height
- Background: Gradient overlay on tech/AI-themed image (neural networks, abstract tech patterns)
- Centered content overlay with backdrop blur on buttons
- Headline + subheading + primary CTA ("Browse Agents") + secondary CTA ("Learn More")
- Trust indicator below CTAs: "1,200+ AI Agents • Trusted by 50,000+ Users"

### Category Filter Bar
- Horizontal scrollable pill buttons (All, Productivity, Creative, Analytics, Research, Customer Service, etc.)
- Active state with distinct treatment
- Positioned between hero and grid

### Agent Card (Core Component)
**Structure** (top to bottom):
1. **Icon/Avatar Area**: Agent visual identifier (48-64px)
2. **Title**: Agent name (bold, prominent)
3. **Description**: 2-3 line preview, line-clamp for overflow
4. **Features/Tags**: 2-3 key capability tags (small pills)
5. **Pricing Section**: 
   - Price point (bold, larger text)
   - Pricing model label ("per request", "monthly", "free tier available")
6. **Stats Row**: Rating stars + usage count ("Used by 2.3k users")
7. **Footer CTA**: "View Details" button (full-width or prominent)

**Card Treatment**:
- Border with hover elevation (subtle shadow increase)
- Padding: 6 to 8 units
- Rounded corners: rounded-xl to rounded-2xl
- Transition: smooth transform and shadow on hover

### Filter/Sort Controls
- Above grid: Sort dropdown (Popular, Newest, Price, Rating)
- Side filters (desktop): Category refinement, price range, rating threshold
- Sticky on scroll (desktop only)

### Footer
- Multi-column layout (4 columns desktop, stack on mobile)
- Columns: About, Categories, Resources, Support
- Newsletter signup form
- Social links
- Trust badges: security certifications, user statistics
- Legal links at bottom

---

## Interaction Patterns
- **Cards**: Hover state with subtle lift and shadow increase
- **Search**: Instant visual feedback on focus, autocomplete suggestions
- **Category Pills**: Smooth active state transitions
- **Load More**: Infinite scroll or paginated "Load More" button at grid end
- **Agent Details**: Modal overlay OR dedicated page (modal preferred for faster browsing)

## Accessibility
- Keyboard navigation for all interactive elements
- Focus indicators on cards and buttons
- Sufficient contrast for all text
- Semantic HTML structure
- Screen reader optimized card content hierarchy

---

## Images
**Hero Section**: 
- Large background image depicting AI/technology theme
- Abstract neural networks, glowing nodes, or futuristic interface visuals
- Dimensions: 1920x1080 minimum
- Treatment: Gradient overlay for text readability

**Agent Cards**:
- Each agent has an icon/avatar (circular or rounded square, 48-64px)
- Placeholder: Generic AI bot icons with varied treatments if actual logos unavailable
- Consistent sizing across all cards

---

## Responsive Behavior
- **Mobile**: Single-column grid, simplified filters (drawer), condensed header
- **Tablet**: Two-column grid, vertical filters toggle
- **Desktop**: Three-column grid, persistent side filters, full navigation

**Critical**: Never force content into single viewport - grid naturally extends vertically with proper section spacing (py-12 to py-24).