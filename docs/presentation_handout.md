# Personal CV & About Me Website - Presentation Handout

**Student:** Mehmet Arif Erarslan  
**Course:** Web Development Final Exam  
**Project Type:** Frontend-Only Personal Website  
**Duration:** 25 minutes

---

## Project Overview & Goal

A complete frontend-only personal website featuring an "About Me + Contact" page and a printable CV page with interactive features. The project demonstrates modern web development skills using HTML5, CSS3, and vanilla JavaScript without any frameworks or build tools.

**Key Features:**
- Two separate HTML pages with navigation
- Contact form with validation and localStorage persistence
- Interactive projects table with sorting and filtering
- Theme switching (light/dark) with persistence
- Print-friendly CV layout
- Responsive design for all devices

---

## Complete User Flow Summary

### 1. Homepage Entry (index.html)
- **Hero Section**: Profile image, personal information, social links
- **Skills Section**: Categorized technical skills in responsive grid
- **Contact Form**: Validation, error handling, success feedback
- **Navigation**: Sticky navbar with internal anchors and theme toggle

### 2. Resume Page (resume.html)
- **Header**: Professional contact information and print button
- **Content Sections**: Summary, education timeline, experience details
- **Projects Table**: Interactive sorting, live search, category filtering
- **Print Functionality**: Optimized layout for professional CV output

### 3. Cross-Page Features
- **Theme Persistence**: localStorage saves user preference
- **Navigation**: Seamless movement between pages
- **Responsive Design**: Mobile-first approach with touch-friendly interactions

---

## Feature Implementation Details

### Contact Form
- **Validation**: Real-time field validation + submit validation
- **Fields**: Name (min 2 chars), Email (format), Subject (min 5 chars), Message (min 10 chars)
- **Feedback**: Inline error messages, success banner, form reset
- **Storage**: localStorage keeps last 3 messages

### Interactive Table
- **Sorting**: Click headers to sort by Project, Tech Stack, Role, Year
- **Search**: Live filtering across project name, tech stack, role
- **Filtering**: Dropdown for Backend Dev, Mobile Dev categories
- **Responsive**: Horizontal scroll on small screens

### Theme System
- **Toggle**: Light/dark mode switching
- **Persistence**: localStorage saves preference across sessions
- **CSS Variables**: Dynamic theming with `data-theme` attribute
- **Consistency**: Theme applies across both pages

### Print Styles
- **Optimization**: Hide navigation, optimize colors for black/white
- **Layout**: A4 paper formatting with proper margins
- **Typography**: Readable fonts and spacing for professional output

---

## Exam Requirements Mapping

| Requirement | Implementation | Location |
|-------------|----------------|----------|
| **Two HTML pages** | index.html, resume.html | Root directory |
| **Navigation** | Sticky navbar with internal/external links | Both HTML files |
| **Contact form** | Validation, error handling, success feedback | index.html contact section |
| **Interactive table** | Sorting, filtering, search functionality | resume.html projects section |
| **JavaScript events** | Submit, click, input, change handlers | js/script.js |
| **CSS styling** | Variables, responsive design, print styles | assets/css/styles.css |
| **localStorage** | Theme persistence, message history | js/script.js |

---

## Technical Architecture

### HTML5 Implementation
- **Semantic structure**: `<main>`, `<section>`, `<nav>`, `<header>`, `<footer>`
- **Accessibility**: ARIA labels, proper heading hierarchy, form associations
- **Meta tags**: Viewport, charset, description for SEO

### CSS3 Features
- **Custom properties**: Theme variables for dynamic styling
- **Grid/Flexbox**: Responsive layouts with mobile-first approach
- **Media queries**: Print styles and responsive breakpoints
- **Animations**: Smooth transitions for theme switching

### JavaScript (ES6+)
- **Modular functions**: Form handling, table operations, theme management
- **Event handling**: Comprehensive event listeners for user interactions
- **localStorage API**: Data persistence for user preferences
- **Error handling**: Graceful fallbacks and validation

---

## Accessibility & Responsive Design

### Accessibility Features
- **Semantic HTML**: Proper structure and heading hierarchy
- **ARIA attributes**: Labels, descriptions, live regions
- **Keyboard navigation**: Full keyboard support with focus management
- **Screen reader support**: Alt text, proper form labels

### Responsive Design
- **Mobile-first**: Progressive enhancement approach
- **Flexbox/Grid**: Modern layout techniques
- **Touch-friendly**: Appropriate sizing for mobile interactions
- **Cross-browser**: Works in all modern browsers

---

## How to Run & Test

### Quick Start
1. Open `index.html` in any modern browser
2. Navigate between pages using the navbar
3. Test all interactive features:
   - Theme toggle (top-right button)
   - Contact form validation
   - Table sorting and filtering
   - Print functionality

### Testing Checklist
- [ ] Theme switching works and persists
- [ ] Contact form validates properly
- [ ] Table sorting and filtering function
- [ ] Print preview shows optimized layout
- [ ] Responsive design works on mobile
- [ ] Keyboard navigation is functional

---

## Code Quality & Documentation

### Code Organization
- **Clean structure**: Modular functions with clear separation
- **Comments**: Comprehensive documentation throughout
- **Naming**: Descriptive variable and function names
- **Error handling**: Graceful fallbacks and validation

### Documentation
- **README.md**: Quick start guide and feature overview
- **Code comments**: Inline documentation explaining functionality
- **File structure**: Clear organization with logical grouping

---

## Browser Compatibility

| Browser | Support Level | Notes |
|---------|---------------|-------|
| Chrome/Edge | Full | Recommended browsers |
| Firefox | Full | Complete functionality |
| Safari | Full | All features supported |
| Mobile browsers | Full | Responsive design |

**Minimum Requirements:** ES6+ support, CSS Grid/Flexbox support

---

## Conclusion

This project successfully demonstrates a complete frontend-only personal website that meets all university exam requirements while maintaining professional quality. The implementation showcases modern web development practices, accessibility best practices, and responsive design principles. The code is clean, maintainable, and well-documented, making it suitable for both academic evaluation and real-world portfolio use.

**Key Strengths:**
- Professional design and user experience
- Comprehensive feature implementation
- Modern web standards compliance
- Accessibility and responsive design
- Clean, maintainable code structure
