# 🌿 Lumina Skincare

[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-success.svg)](#)
[![Stack: Next.js + FastAPI](https://img.shields.io/badge/Stack-Next.js%20%2B%20FastAPI-blue.svg)](#)
[![Design: Premium / Glassmorphism](https://img.shields.io/badge/Design-Premium%20%2F%20Glassmorphism-gold.svg)](#)

Lumina Skincare is a premium, high-converting e-commerce platform designed for the modern wellness market. It combines a sophisticated **FastAPI** backend with a visually stunning **Next.js** frontend, featuring glassmorphism, smooth animations, and a strict adherence to professional design principles.

---

## ✨ Key Features

- **Premium UI/UX**: Designed with a focus on "White Space," high-quality botanical imagery, and smooth micro-animations using `framer-motion`.
- **Full Customer Journey**: Complete flow from Home → Collection → Shop → Product Details → Cart → Checkout.
- **Design System Mastery**: Implements a strict **60/30/10 color rule**:
  - **60% Primary**: Soft Off-White (#FBFAF8) for backgrounds and balance.
  - **30% Secondary**: Deep Forest Green (#1B3022) for branding and trust.
  - **10% Accent**: Refined Gold (#C5A059) for CTAs and highlights.
- **Visual Stability**: Integrated with verified, high-resolution skincare assets from Unsplash with optimized loading parameters.
- **Responsive Layout**: Full-width announcement bars, editorial-style grids, and mobile-first navigation.
- **FastAPI Backend**: Robust API with auto-generated documentation and structured product data.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router / Pages Router)
- **Styling**: Tailwind CSS (Custom Color Tokens)
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python 3.11+)
- **Validation**: Pydantic
- **Logging**: Structured JSON Logging

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL (Ready for production scaling)

---

## 🚀 Getting Started

### Prerequisites
- **Docker** and **Docker Compose** installed.

### Installation & Launch

1. **Clone the repository**
2. **Environment Setup**:
   ```bash
   cp .env.example .env
   ```
3. **Run with Docker Compose**:
   ```bash
   docker compose up --build -d
   ```

### Accessing the Store
- **Storefront**: [http://localhost:3000](http://localhost:3000)
- **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Store Password**: `Test@123`

---

## 📐 Design Guidelines

To maintain the "Lumina Premium" look, please follow these guidelines when adding new sections:
1. **Typography**: Use Serif headings (`font-serif`) for an editorial feel and clean Sans-serif for body text.
2. **Spacing**: Use generous `gap-20` or `py-24` on section wrappers to maintain "Lumina Breathability."
3. **Imagery**: Always use the Unsplash optimization parameters: `?auto=format&fit=crop&q=80&w=800`.
4. **CTAs**: Primary buttons should always use the gold accent (`bg-[#C5A059]`) with hover scaling.

---

## 📂 Project Structure

```text
.
├── backend/            # Python/FastAPI Service
│   └── src/api/v1/     # Product and User API endpoints
├── frontend/           # Next.js Application
│   ├── src/components/ # Reusable UI Components (Navbar, Cart, etc.)
│   └── src/pages/      # Dynamic routes and static pages
├── docker-compose.yml  # Full-stack orchestration
└── .env                # Secret management
```

---

## 🤝 Contribution & Maintenance

- **Adding Products**: Update `backend/src/api/v1/products.py` to add new botanical rituals.
- **Theme Changes**: Adjust `tailwind.config.js` or `globals.css` to modify the core branding colors.

*Lumina Skincare - Elevating your daily ritual through digital excellence.*
