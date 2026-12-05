<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

Project Style Guide: Premium Stealth Automotive
1. Global Design Tokens
Color Palette:

background-main: #000000 (Pure Black)

background-surface-low: #0A0A0A (Deep Matte Charcoal)

background-surface-accent: #6B7F6D (Muted Sage Green - Hex for "Service" section)

text-primary: #FFFFFF (White / 100% Opacity)

text-secondary: #A1A1A1 (Cool Gray / 60% Opacity)

border-subtle: rgba(255, 255, 255, 0.1)

Border Radius:

radius-large: 28px (Main containers, hero images, and primary cards)

radius-medium: 16px (Small buttons, secondary thumbnails)

radius-pill: 50px (Navigation bars, CTA buttons)

2. Typography System
Font Family: Geometric Sans-Serif (Priority: Inter, PP Neue Montreal, or SF Pro Display)

Scale:

H1 (Hero): 64px | Bold | Tracking: -2% | Line-height: 1.1

H2 (Section): 40px | Bold | Tracking: -1% | Line-height: 1.2

Body-Large: 18px | Regular | Line-height: 1.6

Caption/Label: 12px | Medium | Uppercase | Tracking: 5%

3. Component Architecture
A. Navigation (Floating Pill)
Structure: Semi-transparent blur (Backdrop-filter: blur(10px)) container.

Elements: * Logo: Minimalist white vector.

Links: Body-Small text, centered, white.

Profile: Avatar circle (32px) on the far right.

B. Call-To-Action (CTA) Buttons
Primary: Solid White Background | Black Text | radius-medium | padding: 12px 24px.

Secondary/Ghost: Transparent Background | White Border (1px) | White Text | radius-medium.

C. Content Cards
The "Bento" Card:

Background: #121212 with a 1px subtle border.

Layout: Internal padding 24px.

Visuals: Top-aligned title, bottom-aligned status icon/button.

The Sage Service Card:

Background: #6B7F6D.

Iconography: Small 20px white glyphs in the corner of each grid item.

4. Visual Effects & Media
Image Treatment:

High-contrast, low-key lighting.

Desaturated backgrounds to make the car's color pop.

All images must have object-fit: cover and match radius-large.

Spacing:

Section Gap: 120px (Vertical).

Grid Gap: 16px to 24px (Horizontal/Vertical).

5. AI-Specific Logic Rules
Rule of Contrast: If the background is Sage Green, all text and icons must be Pure White.

Rule of Alignment: All headers and sub-headers are strictly Left-Aligned. Never center-align primary text.

Rule of Depth: Do not use drop shadows. Use color-filled containers (Sage vs. Black) to create separation between sections.

Rule of Hierarchy: Pricing must always be the most visually prominent element in service cards, followed by the "Book Now" action.
<!-- END:nextjs-agent-rules -->
