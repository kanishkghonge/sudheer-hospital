# Design Document

## Overview

The Sudheer Hospital & Neuro Centre website is a single-page application (SPA) built with vanilla HTML, CSS, and JavaScript. The design emphasizes a premium, hospital-grade aesthetic with rich visuals, glassmorphism effects, and smooth animations. The site features bilingual support (English/Telugu) with client-side translation, comprehensive information architecture, and integrated communication tools.

The design draws visual inspiration from hospital poster aesthetics—bold, trustworthy, and information-rich while maintaining excellent usability and accessibility.

## Architecture

### Technology Stack
- **HTML5**: Semantic markup for structure
- **CSS3**: Custom styling with CSS Grid, Flexbox, gradients, and animations
- **Vanilla JavaScript**: Client-side interactivity, translation, and form handling
- **No frameworks**: Pure web technologies for maximum control and performance

### Page Structure
Single-page application with section-based navigation:
1. Header (fixed/sticky)
2. Hero Section
3. About Hospital
4. Doctors
5. Our Services
6. Health Info / Blogs
7. Testimonials
8. Book an Appointment
9. Contact Us
10. Footer

### File Organization
```
/
├── index.html
├── styles.css
├── script.js
├── translations.js
├── photos/
│   ├── logo.png
│   ├── Dr JVVN.png
│   └── dr Naga.png
```

## Components and Interfaces

### 1. Header Component
**Purpose**: Persistent navigation and branding

**Structure**:
- Left: Logo in large circular container (80-100px diameter)
- Right: Navigation menu (Home, About, Doctors, Services, Health Info, Testimonials, Appointment, Contact)
- Translator toggle button positioned near top-right

**States**:
- **Initial**: Solid background (#ffffff), box-shadow, full opacity
- **Scrolled**: Glassmorphic (backdrop-filter: blur(10px), background: rgba(255,255,255,0.85))

**Behavior**:
- Fixed positioning (position: fixed, top: 0, z-index: 1000)
- Smooth transition between states (transition: all 0.3s ease)
- Navigation links trigger smooth scroll to sections
- Mobile: Hamburger menu with slide-in drawer

### 2. Translator Toggle Component
**Purpose**: Switch between English and Telugu

**Structure**:
- Button with text "తెలుగు"
- Fixed position near header (top: 20px, right: 20px on desktop)
- Styled to match site aesthetic with subtle animation

**Behavior**:
- Click toggles `data-lang` attribute on `<html>` element
- JavaScript replaces text content using translation object
- Button text changes to "English" when in Telugu mode
- No page reload, instant content swap

**Implementation**:
```javascript
const translations = {
  en: { /* English content */ },
  te: { /* Telugu content */ }
};
```

### 3. Hero Section Component
**Purpose**: First impression, primary CTAs, contact information

**Visual Design**:
- Full viewport height (100vh)
- Gradient background: `linear-gradient(135deg, #1e3a8a 0%, #fbbf24 50%, #ffffff 100%)`
- Subtle animated geometric patterns (CSS keyframes, low opacity)
- Content centered with strong typography hierarchy

**Content Elements**:
- Main heading: 48-64px, bold, white text with text-shadow
- Subheading: 24-32px, semi-bold
- Supporting text: 16-18px
- Two CTAs: "Book Appointment" (primary blue), "Call Now" (secondary yellow)
- Contact strip: Horizontal bar with phone icon + numbers, location icon + city

**Animations**:
- Fade-in on load (opacity 0 → 1, 1s ease)
- Slide-up for text elements (transform: translateY(30px) → 0)
- Pulse animation on CTA buttons (scale: 1 → 1.05)

### 4. About Hospital Component
**Purpose**: Build trust through professional description

**Layout**:
- Two-column on desktop (image left, text right)
- Single column on mobile
- Glassmorphic card container with padding

**Content**:
- Heading: "About Sudheer Hospital & Neuro Centre"
- 3-4 paragraphs covering:
  - Multi-specialty care overview
  - Advanced surgical techniques and technology
  - Patient-first approach and outcomes
  - Years of experience and expertise

**Visual Elements**:
- Hospital image or icon illustration
- Blue accent border on left side
- Subtle shadow and border-radius

### 5. Doctor Cards Component
**Purpose**: Showcase medical professionals with equal prominence

**Structure**: Two cards side-by-side (grid or flexbox)

**Card Design**:
- Glassmorphic background
- Professional photo at top (circular or rounded square, 200-250px)
- Name: 24-28px, bold
- Qualifications: 14-16px, italic, blue color
- Focus areas: Bulleted list or tag-style chips
- Equal height and width for both cards

**Doctor 1 - Dr. J. V. V. N. Dheeraj**:
- Photo: `photos/Dr JVVN.png`
- Qualifications: MBBS, DNB, MCh (Neuro Surgery)
- Focus: Neuro Care, Neuro Surgery, Spine Surgery, Brain Tumors, Headache, Back Pain, Spine Disorders

**Doctor 2 - Dr. G. Nagamanikyam**:
- Photo: `photos/dr Naga.png`
- Qualifications: MBBS, MS, FMAS
- Focus: Laparoscopic Surgery, Endoscopy & Colonoscopy, Laser Surgery, Thyroid & Breast Disorders, Colposcopy, Cryotherapy, PCOS & Infertility, High-Risk Pregnancy, EEG & ECG

**Responsive**:
- Desktop: 2 columns
- Tablet: 2 columns (smaller)
- Mobile: 1 column stacked

### 6. Services Component
**Purpose**: Display medical services in organized categories

**Layout**:
- CSS Grid: 3 columns desktop, 2 columns tablet, 2 columns mobile
- Glassmorphic cards with hover effects

**Service Categories**:
1. **Neuro & Spine**: Neuro Surgery, Spine Surgery, Brain Tumor Treatment, Headache Management
2. **Laparoscopic & Laser**: Laparoscopic Surgery, Laser Treatments, Endoscopy, Colonoscopy
3. **Women's Health**: Gynecology, High-Risk Pregnancy, PCOS Treatment, Infertility Care, Colposcopy
4. **Diagnostics**: EEG, ECG, Thyroid Assessment, Breast Disorder Screening

**Card Design**:
- Icon at top (medical icons or colored shapes)
- Service name: 18-20px, bold
- Brief description: 14-16px, 2-3 lines max
- Hover: Scale up slightly, increase shadow
- Background: rgba(255,255,255,0.7) with backdrop-filter

### 7. Health Info / Blogs Component
**Purpose**: Educational content for patients

**Layout**:
- Card grid similar to services
- 3-4 featured articles

**Card Structure**:
- Image or icon
- Title: 18-20px
- Excerpt: 2-3 lines
- "Read More" button that expands content inline

**Sample Topics**:
- "Understanding Spine Disorders"
- "When to See a Neurologist"
- "Laparoscopic Surgery Benefits"
- "Managing PCOS Naturally"

**Expandable Behavior**:
- Click expands card to show full content
- Smooth height transition
- Close button to collapse

### 8. Testimonials Component
**Purpose**: Social proof through patient reviews

**Layout**:
- Slider/carousel with 1 testimonial visible at a time
- Navigation arrows and dots
- Auto-play optional

**Testimonial Card**:
- Patient name (or anonymous)
- Star rating (5 stars visual)
- Review text (expandable if long)
- Date or "Verified Patient" badge

**Sample Structure**:
```javascript
const testimonials = [
  {
    name: "Patient Name",
    rating: 5,
    text: "Excellent care and treatment...",
    expandedText: "Full review text..."
  }
];
```

### 9. Appointment Booking Component
**Purpose**: Native multi-step form for scheduling appointments

**Flow Steps**:
1. **Choose Doctor/Department**
   - Radio buttons or cards for Dr. Dheeraj, Dr. Nagamanikyam, or General
2. **Select Date**
   - Calendar picker (native or custom)
   - Disable past dates
3. **Select Time**
   - Time slots (9:00 AM, 10:00 AM, etc.)
   - Show available slots only
4. **Patient Details**
   - Name, Phone, Email, Reason for visit
   - Form validation
5. **Confirm**
   - Summary of booking
   - Submit button

**States**:
- **Loading**: Spinner overlay during submission
- **Success**: Green checkmark, confirmation message
- **Error**: Red alert, error message, retry option

**Visual Design**:
- Progress indicator at top (Step 1 of 5)
- Glassmorphic form container
- Blue primary buttons
- Smooth transitions between steps

**Implementation Note**:
- Form submission can be simulated (console.log) or connected to backend API
- Store form data in JavaScript object during flow

### 10. WhatsApp Integration Component
**Purpose**: Quick communication channel

**Floating Button**:
- Position: fixed, bottom: 30px, right: 30px
- Size: 60x60px circle
- Background: WhatsApp green (#25D366) with site styling
- Icon: WhatsApp logo (SVG or icon font)
- Z-index: 999
- Pulse animation to draw attention

**Chat Box Overlay**:
- Appears on button click
- Position: fixed, bottom: 100px, right: 30px
- Size: 300x400px
- Glassmorphic background
- Header: "Chat with MedCortico"
- Textarea: Pre-filled with "I love the website. How can I host it on my domain?"
- Send button at bottom

**Behavior**:
- First click: Open chat box
- Edit message in textarea
- Click send: Open WhatsApp with message
  - URL: `https://wa.me/918571832920?text=<encoded_message>`
- Close button to dismiss chat box

### 11. Contact Us Component
**Purpose**: Location and contact information

**Layout**:
- Two columns: Contact details left, Map right
- Single column on mobile (details top, map bottom)

**Contact Details**:
- Address with location icon
- Phone numbers with phone icons (clickable tel: links)
- Email if applicable
- Hours of operation

**Map**:
- Embedded Google Maps iframe
- Responsive sizing
- Location: Nakkalolla Centre, Brindavanam Rd, Nellore

### 12. Footer Component
**Purpose**: Additional navigation and information

**Layout**:
- Three columns: Quick Links, Contact Info, Social Media
- Gradient background (blue to dark blue)
- White text

**Content**:
- Quick Links: Navigation to all sections
- Emergency: "24×7 Emergency Services Available"
- Instagram link with icon
- Copyright notice

## Data Models

### Translation Object
```javascript
const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      doctors: "Doctors",
      services: "Services",
      healthInfo: "Health Info",
      testimonials: "Testimonials",
      appointment: "Book Appointment",
      contact: "Contact"
    },
    hero: {
      mainHeading: "Sudheer Hospital & Neuro Centre",
      subHeading: "Advanced Neuro, Laparoscopic & Laser Treatments",
      supportText: "Comprehensive healthcare with cutting-edge technology",
      ctaBook: "Book Appointment",
      ctaCall: "Call Now"
    },
    // ... all other content
  },
  te: {
    nav: {
      home: "హోమ్",
      about: "గురించి",
      doctors: "వైద్యులు",
      services: "సేవలు",
      healthInfo: "ఆరోగ్య సమాచారం",
      testimonials: "సాక్ష్యాలు",
      appointment: "అపాయింట్‌మెంట్ బుక్ చేయండి",
      contact: "సంప్రదించండి"
    },
    hero: {
      mainHeading: "సుధీర్ హాస్పిటల్ & న్యూరో సెంటర్",
      subHeading: "అధునాతన న్యూరో, లాపరోస్కోపిక్ & లేజర్ చికిత్సలు",
      supportText: "అత్యాధునిక సాంకేతికతతో సమగ్ర ఆరోగ్య సంరక్షణ",
      ctaBook: "అపాయింట్‌మెంట్ బుక్ చేయండి",
      ctaCall: "కాల్ చేయండి"
    },
    // ... all other content in Telugu
  }
};
```

### Appointment Data Model
```javascript
const appointmentData = {
  doctor: "", // "dheeraj" | "nagamanikyam" | "general"
  date: "", // ISO date string
  time: "", // "09:00" | "10:00" | etc.
  patientName: "",
  patientPhone: "",
  patientEmail: "",
  reason: ""
};
```

### Service Data Model
```javascript
const services = [
  {
    category: "neuro-spine",
    icon: "🧠",
    title: "Neuro Surgery",
    description: "Advanced brain and spine surgical procedures"
  },
  // ... more services
];
```

### Testimonial Data Model
```javascript
const testimonials = [
  {
    id: 1,
    name: "Patient Name",
    rating: 5,
    shortText: "Excellent care...",
    fullText: "Full testimonial text...",
    date: "2024-01-15"
  }
];
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Translation toggle switches all content bidirectionally
*For any* translatable element on the page, toggling the language should update its content to the target language, and toggling again should return it to the original language.
**Validates: Requirements 1.2, 1.3**

### Property 2: All content types participate in translation
*For any* element type (heading, paragraph, navigation link, button, form label), when the language changes, all elements of that type should be translated.
**Validates: Requirements 1.4**

### Property 3: Navigation links scroll to their target sections
*For any* navigation link in the header, clicking it should smoothly scroll the viewport to the corresponding section.
**Validates: Requirements 2.2**

### Property 4: Header remains visible at all scroll positions
*For any* scroll position on the page, the header should remain visible in the viewport.
**Validates: Requirements 2.3**

### Property 5: Scroll animations trigger on viewport entry
*For any* element with scroll-triggered animation, when that element enters the viewport, the animation should execute.
**Validates: Requirements 3.5**

### Property 6: Health info cards expand on interaction
*For any* health information card, clicking or tapping it should expand the content to show the full article.
**Validates: Requirements 9.3**

### Property 7: Health info content translates with language toggle
*For any* health information text content, when the language toggle is activated, the content should update to the selected language.
**Validates: Requirements 9.4**

### Property 8: Testimonial slider navigates to all testimonials
*For any* testimonial in the testimonials array, the slider controls should allow navigation to display that testimonial.
**Validates: Requirements 10.2**

### Property 9: All testimonials display rating information
*For any* testimonial displayed, the rating information should be visible to the user.
**Validates: Requirements 10.3**

### Property 10: Long testimonials are expandable
*For any* testimonial exceeding a length threshold, an expand/collapse control should be available.
**Validates: Requirements 10.4**

### Property 11: Responsive layouts adapt for all sections
*For any* major section of the website, the layout should adapt appropriately when viewed at mobile breakpoints.
**Validates: Requirements 15.1**

### Property 12: Navigation scrolling is smooth for all links
*For any* navigation interaction that triggers scrolling, the scroll behavior should be smooth rather than instant.
**Validates: Requirements 16.1**

### Property 13: Viewport entry triggers fade animations
*For any* element configured with fade-in animation, entering the viewport should trigger the opacity transition from 0 to 1.
**Validates: Requirements 16.2**

### Property 14: Viewport entry triggers slide animations
*For any* element configured with slide-in animation, entering the viewport should trigger the position transition.
**Validates: Requirements 16.3**

### Property 15: Layout remains intact across language changes
*For any* language state (English or Telugu), the page layout should maintain structural integrity without breaking or overflowing.
**Validates: Requirements 16.5**

## Error Handling

### Translation Errors
- **Missing Translation Keys**: If a translation key is not found in the translations object, fall back to English text
- **Invalid Language Code**: If an invalid language code is set, default to English
- **Implementation**: Use defensive checks when accessing translation object properties

### Form Validation Errors
- **Appointment Form**: Validate all required fields before allowing progression to next step
- **Empty Fields**: Display inline error messages for empty required fields
- **Invalid Phone**: Validate phone number format (10 digits)
- **Invalid Email**: Validate email format using regex
- **Past Dates**: Prevent selection of past dates in date picker
- **Implementation**: Real-time validation with clear error messaging

### Network Errors (if backend integration added)
- **Appointment Submission Failure**: Display user-friendly error message with retry option
- **Timeout**: Show timeout message after 30 seconds
- **Implementation**: Try-catch blocks around fetch calls with error state management

### Image Loading Errors
- **Missing Images**: Provide fallback placeholder or alt text
- **Implementation**: Use `onerror` event handler on img elements

### Browser Compatibility
- **Older Browsers**: Provide graceful degradation for CSS features (backdrop-filter, grid)
- **JavaScript Disabled**: Ensure core content is accessible without JS
- **Implementation**: Progressive enhancement approach

## Testing Strategy

### Unit Testing Approach

Unit tests will verify specific examples, edge cases, and critical functionality:

**DOM Structure Tests**:
- Verify correct section order on page load
- Verify header contains logo and navigation elements
- Verify doctor cards display correct information
- Verify footer contains required links

**Translation Tests**:
- Test initial page load displays English content
- Test translator toggle button exists with correct initial text
- Test specific elements contain expected translated text after toggle

**Component State Tests**:
- Test WhatsApp chat box opens on button click
- Test WhatsApp chat box contains pre-filled message
- Test appointment form progresses through steps
- Test form validation catches empty required fields

**Styling Tests**:
- Test header has solid background at scroll position 0
- Test header has glassmorphic styling after scrolling
- Test hero section has gradient background
- Test service cards have glassmorphic effects

**Edge Cases**:
- Test translator toggle with missing translation keys (fallback to English)
- Test form submission with invalid email format
- Test form submission with invalid phone format
- Test date picker prevents past date selection
- Test image loading with missing image files

### Property-Based Testing Approach

Property-based tests will verify universal properties across all inputs using **fast-check** (JavaScript property-based testing library):

**Configuration**:
- Minimum 100 iterations per property test
- Each test tagged with format: `**Feature: hospital-website, Property {number}: {property_text}**`

**Property Tests**:

1. **Translation Bidirectionality** (Property 1)
   - Generate: Random selection of translatable elements
   - Test: Toggle to Telugu, verify content changes, toggle back, verify returns to English
   - Validates: All translatable elements support round-trip translation

2. **Content Type Translation Coverage** (Property 2)
   - Generate: Random elements of each type (heading, paragraph, button, etc.)
   - Test: Change language, verify all element types update
   - Validates: No content type is excluded from translation

3. **Navigation Scroll Targets** (Property 3)
   - Generate: Random navigation link selection
   - Test: Click link, verify scroll position matches target section
   - Validates: All navigation links correctly target their sections

4. **Header Visibility Invariant** (Property 4)
   - Generate: Random scroll positions (0 to document height)
   - Test: Set scroll position, verify header is in viewport
   - Validates: Header never disappears regardless of scroll

5. **Scroll Animation Triggers** (Property 5)
   - Generate: Random animated elements
   - Test: Simulate viewport intersection, verify animation executes
   - Validates: All animated elements respond to viewport entry

6. **Health Card Expansion** (Property 6)
   - Generate: Random health info card selection
   - Test: Trigger click, verify expanded state
   - Validates: All health cards support expansion

7. **Health Content Translation** (Property 7)
   - Generate: Random health info text elements
   - Test: Toggle language, verify content updates
   - Validates: Health content participates in translation

8. **Testimonial Navigation Completeness** (Property 8)
   - Generate: Random testimonial from array
   - Test: Use slider controls to navigate to it
   - Validates: All testimonials are reachable via slider

9. **Testimonial Rating Display** (Property 9)
   - Generate: Random testimonial
   - Test: Display testimonial, verify rating element exists
   - Validates: No testimonial lacks rating display

10. **Long Testimonial Expandability** (Property 10)
    - Generate: Testimonials with varying lengths
    - Test: For long testimonials, verify expand control exists
    - Validates: Length threshold correctly triggers expand feature

11. **Responsive Section Adaptation** (Property 11)
    - Generate: Random section, random mobile viewport width
    - Test: Apply viewport, verify layout adapts (no overflow, readable)
    - Validates: All sections handle mobile viewports

12. **Smooth Scroll Behavior** (Property 12)
    - Generate: Random navigation interactions
    - Test: Trigger scroll, verify scroll-behavior CSS property is 'smooth'
    - Validates: All scrolling uses smooth behavior

13. **Fade Animation Execution** (Property 13)
    - Generate: Random fade-animated elements
    - Test: Trigger viewport entry, verify opacity transition occurs
    - Validates: All fade animations execute on viewport entry

14. **Slide Animation Execution** (Property 14)
    - Generate: Random slide-animated elements
    - Test: Trigger viewport entry, verify transform transition occurs
    - Validates: All slide animations execute on viewport entry

15. **Layout Integrity Across Languages** (Property 15)
    - Generate: Random language state (English or Telugu)
    - Test: Apply language, verify no layout breaks (overflow, collapsed elements)
    - Validates: Translation doesn't break layout

**Testing Tools**:
- **fast-check**: Property-based testing library for JavaScript
- **Jest** or **Mocha**: Test runner
- **jsdom**: DOM simulation for Node.js testing environment
- **Intersection Observer Mock**: For testing scroll animations

**Test Execution**:
- Run property tests with `npm test` or `yarn test`
- Each property test runs 100+ iterations with random inputs
- Tests should complete in under 30 seconds total

## Implementation Notes

### CSS Architecture
- Use CSS custom properties (variables) for colors, spacing, and timing
- Mobile-first media queries
- BEM naming convention for classes (optional but recommended)
- Separate concerns: layout.css, components.css, animations.css

### JavaScript Architecture
- Modular structure with clear separation:
  - `translations.js`: Translation data and language switching logic
  - `animations.js`: Scroll animations and intersection observers
  - `forms.js`: Appointment form logic and validation
  - `whatsapp.js`: WhatsApp chat box functionality
  - `main.js`: Initialization and event binding

### Performance Considerations
- Lazy load images below the fold
- Debounce scroll event handlers
- Use CSS transforms for animations (GPU acceleration)
- Minimize repaints and reflows
- Compress images from photos folder

### Accessibility
- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for all images
- Sufficient color contrast ratios (WCAG AA minimum)

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
- Graceful degradation for older browsers
- Mobile browsers (iOS Safari, Chrome Mobile)

### Future Enhancements
- Backend integration for appointment booking
- Email notifications for appointments
- Admin panel for managing content
- Blog CMS integration
- Analytics integration
- Performance monitoring
