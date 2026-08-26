---
name: High-Contrast Logistic Precision
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#46464c'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76767d'
  outline-variant: '#c6c6cd'
  surface-tint: '#585e73'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#151b2d'
  on-primary-container: '#7d839a'
  inverse-primary: '#c0c6de'
  secondary: '#0051d5'
  on-secondary: '#ffffff'
  secondary-container: '#316bf3'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#410002'
  on-tertiary-container: '#f63a35'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1fb'
  primary-fixed-dim: '#c0c6de'
  on-primary-fixed: '#151b2d'
  on-primary-fixed-variant: '#40465a'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b4c5ff'
  on-secondary-fixed: '#00174b'
  on-secondary-fixed-variant: '#003ea8'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000b'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 38px
  headline-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  status-badge:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 12px
    fontWeight: '800'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  touch-target-min: 48px
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
  stack-sm: 0.75rem
  stack-md: 1.5rem
  stack-lg: 3rem
---

## Brand & Style
This design system is engineered for mission-critical reliability in rural healthcare environments. The visual narrative centers on **High-Contrast Minimalism** and **Functional Utility**, prioritizing immediate data recognition over decorative flourishes. 

The aesthetic is "industrial-digital"—clean, distraction-free, and hyper-legible. It must maintain WCAG AAA compliance to ensure usability for paramedics and dispatchers operating under varying light conditions, from direct midday sun to low-light emergency vehicles. Every interface element is designed to reduce cognitive load during high-stress logistics operations.

## Colors
The palette is built for extreme clarity. The primary interaction color is a deep, authoritative ink, while the secondary color provides clear signaling for informational actions. 

- **Primary & Neutral:** Used for core structure and text to ensure maximum contrast against surface colors.
- **Semantic Accents:** These colors are reserved strictly for status and priority signaling. In the dark theme, these are shifted to higher-vibrancy tones to maintain perceived contrast against deep backgrounds.
- **Borders:** Use #CBD5E1 in light mode at a minimum of 1.5px to ensure structural boundaries are visible under glare.

## Typography
This design system utilizes a hyper-legible sans-serif to ensure that characters with similar shapes (like 'i', 'I', 'l', and '1') are clearly distinguishable—a critical requirement for reading medical IDs and logistics coordinates.

- **Scanning Hierarchy:** Headlines use heavy weights (700-800) to anchor the eye.
- **Data Densities:** For tabular dispatch data, use `body-md`. For critical alerts, use `display-lg`.
- **Accessibility:** Line heights are generous (minimum 1.5x font size for body text) to prevent "crowding" of information during rapid scanning.

## Layout & Spacing
The layout follows a **structured fluid grid** with a focus on vertical rhythm (the "stack"). 

- **Desktop:** A 12-column grid with 24px gutters. Content is often contained in a "Command Center" view to minimize eye travel.
- **Mobile/Tablet:** A single-column stack. Side margins are set to 16px to maximize the horizontal space for data strings.
- **Touch Targets:** Every interactive element maintains a minimum 48x48px footprint. Spacing between interactive elements should never be less than 8px to prevent accidental taps in moving vehicles.

## Elevation & Depth
To maintain high contrast and clarity, this design system avoids soft ambient shadows. Instead, it uses **Low-Contrast Outlines** and **Tonal Layering**.

- **Surface Levels:** The background (#F8FAFC) sits at the lowest level. Active work surfaces (#FFFFFF) sit on top, defined by a 1.5px solid border (#CBD5E1).
- **Z-Index Signaling:** Modals and urgent overlays do not use "fuzziness" to indicate depth. Instead, they use a high-opacity (60%) dark scrim and a thicker 2px border to visually "pop" from the background.
- **Interactive State:** Hover and focus states use high-visibility "ghost borders" or solid color fills rather than shadow-based lifts.

## Shapes
The shape language is a hybrid of "Structured" and "Pill." 

- **Containers & Cards:** Use a soft 0.25rem (4px) radius. This keeps the layout feeling organized, professional, and dense.
- **Action Elements:** Primary buttons and status badges use `ROUND_FULL` (pill-shaped) to distinguish them immediately from static content containers.
- **Icons:** Use a consistent 2px stroke weight to match the structural borders of the UI.

## Components
- **Buttons:** All buttons must be 48px tall. Primary buttons use solid fills with high-contrast white/black text. Secondary buttons use a 2px border.
- **Status Badges:** Pill-shaped, using the semantic accent palette. Use bold, uppercase text for high visibility.
- **Input Fields:** Fields must have a 1.5px border that thickens to 2.5px on focus. Labels are always visible (no floating labels that disappear).
- **Cards:** Used for patient or vehicle summaries. Cards use a white surface with a #CBD5E1 border. Headers within cards should have a subtle grey background (#F1F5F9) to separate metadata from content.
- **Checkboxes & Radios:** Oversized (24x24px) to ensure ease of use while wearing gloves or in motion.
- **Logistics Timeline:** A vertical stepper component with thick (3px) connecting lines and large status nodes to track dispatch progress.