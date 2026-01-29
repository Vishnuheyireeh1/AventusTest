# Config-Driven React UI Architecture

This project demonstrates a modular, configuration-driven UI architecture built with React and Tailwind CSS.  
The primary goal of the implementation is to showcase scalability, clean separation of concerns, and minimal coupling between UI components and page logic.

---

## Core Concept

The entire application is driven by a single configuration file (`appConfig.js`).

This configuration controls:
- Pages and routing
- Layout components (Header and Footer)
- Page sections and rendering order
- UI text and labels
- Navigation paths and CTA behavior
- Theme styling (light/dark)
- Application data (products, user info, history)

UI components are intentionally kept presentational and reusable.  
They do not contain page-specific logic or hardcoded content.

---

====Architecture Overview

### Routing
- A single dynamic route (`/:page`) is used
- Page resolution is handled through `usePageConfig`
- Adding a new page requires only a configuration change


No routing logic or component changes are required when new pages are added.

---

### Rendering Flow


- `PageRenderer` handles layout-level components
- `ComponentResolver` maps section types to reusable UI components
- Sections are rendered dynamically based on configuration

---

## 📄 Configuration-Driven Pages

Pages are defined inside `appConfig.js`:

pages: {
  home: { sections: [...] },
  products: { sections: [...] },
  profile: { sections: [...] }
}


## Design Focus & Trade-offs

The primary focus of this project was architectural clarity rather than visual complexity.

Visual design and animations were intentionally kept minimal to ensure that the core goals of the assessment—configurability, scalability, and separation of concerns—were clearly demonstrated.

The UI layer can be easily enhanced or replaced without modifying the underlying architecture.
I am comfortable building complex, production-ready designs when required, but for this assessment the priority was maintainable structure.