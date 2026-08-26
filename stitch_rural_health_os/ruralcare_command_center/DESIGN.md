---
name: RuralCare Command Center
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
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#171c1f'
  on-tertiary-container: '#808488'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#dfe3e7'
  tertiary-fixed-dim: '#c3c7cb'
  on-tertiary-fixed: '#171c1f'
  on-tertiary-fixed-variant: '#43474b'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
The design system is engineered for high-stakes healthcare logistics and clinical operations. The brand personality is authoritative yet calm, prioritizing clarity and rapid cognition over decorative elements. The target audience includes medical dispatchers, rural facility administrators, and emergency response coordinators who require high-fidelity data visualization to make life-saving decisions.

The design style is **Corporate Modern** with a lean towards **Precision Minimalism**. It utilizes heavy whitespace to reduce cognitive load during emergencies and employs a strict visual hierarchy. The interface feels clinical and reliable, ensuring that the technology recedes to let critical patient and operational data stand out.

## Colors
The palette is rooted in medical professionalism. The **Navy (#0F172A)** provides a foundation of authority and is used for primary navigation and core headings. **Teal (#0D9488)** serves as the action color, representing health, vitality, and safe-state interactions.

Functional colors are applied with extreme discipline:
- **Emergency Red (#E11D48):** Reserved exclusively for life-critical alerts, immediate failures, or high-priority triage.
- **Amber (#F59E0B):** Used for warnings, pending delays, or non-critical status changes.
- **Neutral Grays:** Used for secondary text and structural borders to maintain a low-noise environment.
- **Surface Colors:** Soft grays define the container logic against a crisp white background, creating clear logical groupings of data.

## Typography
This design system utilizes **Inter** for its exceptional legibility in data-dense environments. Typography is used as a functional tool for triage: 
- **Bold Headlines:** Quickly orient the user to the specific facility or department.
- **Labels:** Uppercase labels with slight letter-spacing are used for metadata and table headers to distinguish them from actionable data.
- **High-Contrast Scales:** Significant size differences between headings and body text help users scan large amounts of operational data.
- **Monospaced Data:** For coordinates, timestamps, and patient IDs, a monospaced font may be used to ensure character alignment and prevent "jitter" during real-time data updates.

## Layout & Spacing
The layout uses a **Fluid 12-Column Grid** designed for 24-inch command center monitors, but remains responsive for mobile field use. 

- **Desktop:** 12 columns, 24px gutters, 32px side margins. Panels are typically organized into a 3-column "sidebar/monitor" layout.
- **Spacing Rhythm:** Based on a 4px baseline. Most internal component spacing uses 16px (sm) or 24px (md) to maintain "clinical breathability."
- **Data Density:** In dashboards, padding can be reduced to "xs" (8px) for tabular data, but must maintain "md" margins around interactive elements to prevent mis-clicks.

## Elevation & Depth
Elevation in this design system is used to indicate "interactivity" and "urgency." 

- **Surface Tiers:** The background is the lowest level. Subtle gray surfaces (#F1F5F9) sit on top to group related content.
- **Shadows:** Use extremely soft, ambient shadows (0px 4px 12px rgba(15, 23, 42, 0.05)). Shadows should only appear on primary cards and floating modals.
- **Focus States:** High-contrast Teal outlines (2px) are used for keyboard navigation and active inputs to ensure clarity in low-light environments.
- **Overlay Panels:** Side-drawers and modals use a backdrop blur (8px) with a semi-transparent dark overlay to keep the operator focused on the task at hand without losing context of the dashboard.

## Shapes
The shape language balances modern aesthetics with functional efficiency. 
- **Cards & Containers:** Use a 12px radius (rounded-lg) to soften the clinical feel while maintaining a professional structure.
- **Action Elements:** Buttons and Input fields use an 8px radius (base roundedness) to appear distinct from the larger structural containers.
- **Indicators:** Status "pills" for patient status or facility availability use full-rounded (pill-shaped) geometry to denote their nature as atomic status tags.

## Components
- **Buttons:** Primary buttons use the Teal (#0D9488) fill with white text. Secondary buttons use a Navy outline. Large hit-areas are mandatory for touch-compatibility in emergency transport scenarios.
- **Status Chips:** High-contrast background with dark text. *Emergency* chips must pulse or use the high-visibility Red (#E11D48).
- **Cards:** Cards should have a 1px border (#E2E8F0) and no shadow unless hovered or active. Each card should have a "Header" area with a Label-style font for quick categorization.
- **Input Fields:** Use a white background with a subtle border. On error, the border changes to Red with a supporting error icon.
- **Data Tables:** Must support "Zebra Striping" using the tertiary color (#F1F5F9) for high-density readability across long rows.
- **Health Indicators:** Use a "Signal Strength" style icon to show facility capacity or network connectivity in rural areas.