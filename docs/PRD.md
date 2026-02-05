# Product Requirements Document (PRD): Snr Leagues

## 1. Executive Summary
**Snr Leagues** is a comprehensive senior care marketplace and management platform designed to connect seniors and their families with trusted service providers, community events, and care management tools. The platform emphasizes trust, ease of use, and data privacy, serving as a bridge between families and care resources.

## 2. Technical Architecture
- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui (Radix UI based)
- **Database**: Drizzle ORM (Multi-tenant capable)
- **Animation**: Framer Motion
- **Design System**: Minimalist, "Vercel-style", zinc-800 borders, glassmorphism.

## 3. Core Features & Acceptance Criteria

### 3.1 Landing Page
**Objective**: Convert visitors into users by showcasing services and building trust.
**Key Components**:
- **Hero Section**: Clear value proposition ("Find the Care You Need").
- **Service Categories**: Grid of primary services (Home Services, Care for Seniors, Pet Services, Events).
- **Trust Indicators**: "Vetted Providers", "Transparent Pricing", "Quality Guaranteed".
- **Call to Action (CTA)**: "Ready to Get Started?".

**Acceptance Criteria**:
- [ ] User can view all primary service categories.
- [ ] Clicking a category redirects to the Service Catalog with that filter applied.

- [ ] Layout is fully responsive (mobile-first).

### 3.2 Service Catalog & Booking
**Objective**: Allow users to browse, filter, and book services.
**Key Components**:
- **Service Cards**: Price, Description, "Sign In to Book" button, "Insured & Guaranteed" badge.
- **Filtering**: By category (Housekeeping, Deep Cleaning, Massage, Companionship, Care Giving, Transportation, Personal Care, Meal Delivery, Medical, Other).

**Acceptance Criteria**:
- [ ] Service cards display accurate pricing and descriptions.
- [ ] "Sign In to Book" button redirects to Login/Signup if not authenticated.
- [ ] Booking flow captures service type, date, and user details.

### 3.3 Family Portal
**Objective**: A secure dashboard for families to manage care for their elderly loved ones.
**Key Components**:
- **Linked Seniors**: List of seniors under the user's care.
- **Link Senior Action**: Modal/Form to add a new senior profile.
- **Empty State**: Clear guidance when no seniors are linked.

**Acceptance Criteria**:
- [ ] User can add a senior profile with basic details.
- [ ] Dashboard displays "No linked seniors" state correctly.
- [ ] Access is strictly restricted to the authenticated family member (RBAC).

### 3.4 Community Events
**Objective**: Foster community engagement through local events.
**Key Components**:
- **Search**: Filter by City and State.
- **Event List**: Cards showing event details (Date, Location, Description).
- **Empty State**: "No upcoming events" with a friendly icon.

**Acceptance Criteria**:
- [ ] User can search for events by City/State.
- [ ] Search results update dynamically or upon form submission.
- [ ] Empty state is shown when no results match.

### 3.5 Contact Us
**Objective**: Provide support channels.
**Key Components**:
- **Contact Form**: Name, Email, Phone, Subject, Message.
- **Info Panel**: Email, Phone, Office Address, Business Hours.

**Acceptance Criteria**:
- [ ] Form validation ensures all required fields are filled.
- [ ] Submission triggers a confirmation message.
- [ ] Contact information is accurate and clickable (mailto/tel links).

## 4. Data Privacy & Security (Family Portal)
Given the sensitive nature of senior care data, the Family Portal must adhere to strict privacy standards, aligning with **HIPAA** best practices where applicable.

### 4.1 Data Classification
- **PII (Personally Identifiable Information)**: Names, Addresses, Phone Numbers.
- **PHI (Protected Health Information)**: Medical conditions, care requirements (if stored).

### 4.2 Security Measures
- **Encryption**:
  - **At Rest**: Database fields containing PII/PHI must be encrypted.
  - **In Transit**: All API traffic strictly over HTTPS (TLS 1.3).
- **Access Control**:
  - **Row-Level Security (RLS)**: Users can ONLY query data for seniors they explicitly manage.
  - **Audit Logs**: All access to senior profiles is logged (who, what, when).
- **Compliance**:
  - Data minimization: Only collect what is strictly necessary for service delivery.
  - Right to be Forgotten: Automated workflow for account/data deletion requests.

## 5. Technical Constraints
- **Performance**: Core Web Vitals (LCP < 2.5s, CLS < 0.1).
- **Accessibility**: WCAG 2.1 AA compliant (color contrast, aria-labels).
- **Responsiveness**: Functional on devices from 320px width to 4k monitors.
- **Error Handling**: Graceful degradation with user-friendly error boundaries.

## 6. Future Roadmap
- Provider Portal for service providers to manage bookings.
- Real-time chat between Family and Providers.
- Integration with Medicare/Insurance APIs.