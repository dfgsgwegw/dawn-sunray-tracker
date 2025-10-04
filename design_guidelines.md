# Sunray Tier Checker - Design Guidelines

## Design Approach
**Hybrid Approach**: Material Design foundation with gaming-inspired tier visualization. This combines clear data presentation with rewarding achievement aesthetics that suit a Discord community leaderboard.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (based on cosmic/sunray theme):
- Background: Deep space navy (220 15% 12%)
- Surface: Elevated dark (220 15% 18%)
- Primary: Radiant gold/amber (45 90% 60%) - for sunray accents
- Text Primary: (0 0% 98%)
- Text Secondary: (220 10% 70%)

**Tier Colors** (distinct visual hierarchy):
- Luminary (20+): Brilliant gold (45 95% 65%)
- Architect (15+): Royal purple (270 70% 65%)
- Beacon (10+): Electric blue (200 85% 60%)
- Trailblazer (5+): Emerald green (150 70% 55%)
- Newcomer (<5): Soft silver (220 10% 60%)

### B. Typography
**Font Stack**: 
- Primary: 'Inter' for UI elements and data
- Display: 'Space Grotesk' for tier names and headers

**Scale**:
- Hero Title: text-5xl md:text-6xl font-bold
- Tier Headers: text-2xl md:text-3xl font-semibold
- Username: text-base md:text-lg
- Count/Stats: text-sm md:text-base
- Body: text-sm

### C. Layout System
**Spacing Units**: Consistent use of 4, 6, 8, 12, 16, 24 (p-4, p-6, p-8, p-12, p-16, p-24)

**Container Structure**:
- Max width: max-w-7xl mx-auto
- Section padding: py-12 md:py-20 px-4 md:px-8
- Card spacing: gap-4 md:gap-6

**Responsive Grid**:
- Tier cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Leaderboard: Single column with alternating row backgrounds

### D. Component Library

**Hero Section**:
- Full-width background with provided cosmic image overlay
- Centered title "Sunray Achievement Tracker"
- Subtitle explaining tier system
- Prominent search bar with real-time filter
- Stats dashboard showing total holders per tier

**Search Component**:
- Large input field: h-14 with rounded-xl
- Search icon (Heroicons) on left
- Clear/reset button on right
- Placeholder: "Search by Discord username or ID..."
- Instant filter results as user types

**Tier Display Cards**:
- Distinct card per tier with corresponding gradient border
- Tier badge/icon with glow effect
- Tier name in large display text
- Requirement text ("20+ Sunrays")
- Holder count with animated number
- List of top 3 holders (collapsed view)
- "View All" expansion for complete list

**Leaderboard List**:
- Alternating row backgrounds for readability
- Rank number with medal icons (1st, 2nd, 3rd get special treatment)
- Discord username (bold)
- Sunray count with sun icon
- Tier badge indicator
- Hover state with subtle elevation

**Update Indicator**:
- Fixed bottom-right badge
- "Last Updated: [date]" with auto-refresh icon
- "Next Update: Sunday" countdown

**Tier Badges**:
- Circular or shield-shaped
- Tier-specific color with gradient
- Glow/shadow effect matching tier color
- Icon representing tier level (sun rays increasing)

### E. Key Interactions

**Search Behavior**:
- Instant filter - no submit button
- Highlight matching text in results
- Show "No results" state with helpful message
- Clear filter button appears when text entered

**Tier Card Expansion**:
- Click tier card to expand full holder list
- Smooth height transition
- Scroll within expanded card if needed
- Close button or click outside to collapse

**Scroll Animations** (subtle):
- Tier cards fade in on scroll (stagger effect)
- Stats counter animation on first view
- No parallax or heavy motion

**Data Refresh**:
- Visual pulse indicator when new data loads
- Toast notification "Data updated" (dismissible)
- Smooth transition between old and new counts

## Images

**Hero Background**:
- Use provided cosmic/sunray background image
- Apply dark overlay (bg-black/40) for text contrast
- Background size: cover, position: center
- Blur slightly (backdrop-blur-sm) for depth

**Tier Icons**:
- Use Font Awesome or custom SVG sun/ray icons
- Different ray counts for each tier (5, 10, 15, 20 rays)
- Implement with CSS glow filters matching tier colors

## Special Features

**Top 3 Podium** (above tier cards):
- Special showcase for top 3 holders
- 1st place elevated center position
- 2nd and 3rd flanking sides
- Profile-style cards with large numbers
- Animated entrance on load

**Auto-Refresh System**:
- Countdown timer to next Sunday update
- Manual refresh button for immediate check
- Loading skeleton during data fetch
- Error state with retry option

**Mobile Optimization**:
- Horizontal scrollable tier badges (mobile)
- Collapsible search filters
- Sticky search bar on scroll
- Touch-friendly card heights (min-h-20)

## Accessibility
- All tier colors meet WCAG AA contrast ratios
- Keyboard navigation for tier expansion
- Screen reader labels for tier badges
- Focus visible states on all interactive elements
- Reduced motion support (no animations if preferred)

This design creates a rewarding, gamified experience that celebrates achievement while maintaining excellent data readability and search functionality.