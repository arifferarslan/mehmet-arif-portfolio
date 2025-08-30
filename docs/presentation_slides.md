# Personal CV & About Me Website
## Frontend-Only Portfolio Project

**Mehmet Arif Erarslan**  
Software Engineering Student • Flutter & Java

---

## Agenda

• **Project Overview** (2 min)
• **Technical Architecture** (3 min)
• **Homepage User Flow** (4 min)
• **Resume Page & Table Features** (5 min)
• **Code Implementation Highlights** (4 min)
• **Live Demo Walkthrough** (6 min)
• **Q&A & Conclusion** (3 min)

**Total: 25 minutes**

---

## Project Overview

• **Complete frontend-only personal website**
• **Two main pages**: About Me + Contact, Printable CV
• **Interactive features**: Form validation, table sorting, theme switching
• **No backend required** - runs entirely in browser
• **Professional portfolio quality** with modern web standards

---

## Technical Stack & Constraints

• **HTML5**: Semantic structure, accessibility features
• **CSS3**: Variables, Grid/Flexbox, responsive design
• **Vanilla JavaScript**: ES6+, no frameworks or build tools
• **localStorage**: Data persistence for theme and messages
• **Print styles**: Optimized CV layout for A4 paper

---

## File Structure

```
final_exam_web/
├── index.html          # Main page (About + Contact)
├── resume.html         # CV page with printable layout
├── assets/css/styles.css
├── js/script.js
└── docs/ (documentation)
```

**Clean, modular organization** with separation of concerns

---

## Homepage: Hero Section

• **Profile image** with responsive design
• **Personal information**: Name, title, location
• **Professional summary** (3rd-year Software Engineering student)
• **Social links**: GitHub, LinkedIn, Email
• **Theme toggle** in navigation (light/dark mode)

---

## Homepage: Skills Section

• **Categorized skills** in responsive grid layout
• **Mobile Development**: Flutter, Dart
• **Backend Development**: Java, Spring Boot, PostgreSQL
• **Frontend Development**: JavaScript, HTML, CSS
• **Tools & Practices**: Git/GitHub, Docker, Testing

---

## Homepage: Contact Form

• **Form validation**: Real-time + submit validation
• **Required fields**: Name, Email, Subject, Message
• **Error display**: Field-level error messages
• **Success feedback**: Green banner after submission
• **localStorage integration**: Keeps last 3 messages

---

## Navigation & Theme System

• **Sticky navbar** with smooth scrolling
• **Internal anchors**: Home, Skills, Contact sections
• **Cross-page navigation**: Home ↔ Resume
• **Theme persistence**: localStorage saves preference
• **Accessible**: ARIA labels, keyboard navigation

---

## Resume Page: Header & Print

• **Professional header** with contact information
• **Print button**: `window.print()` functionality
• **Theme toggle**: Consistent across pages
• **Print styles**: Hide navigation, optimize layout
• **A4 paper optimization**: Proper margins and fonts

---

## Resume Page: Content Sections

• **Professional summary** with detailed description
• **Education timeline**: Nişantaşı University (2022-Present)
• **Experience section**: Oobeya internship details
• **Skills summary**: Organized by category
• **Clean, professional layout** suitable for printing

---

## Projects Table: Interactive Features

• **Sortable columns**: Click headers to sort (Project, Tech Stack, Role, Year)
• **Live search**: Filter by project name, tech stack, or role
• **Category filter**: Dropdown for Backend Dev, Mobile Dev
• **Responsive design**: Horizontal scroll on small screens
• **Project links**: External links open in new tabs

---

## Code Implementation: JavaScript

• **Modular functions**: Form handling, table operations, theme management
• **Event handling**: Submit, click, input, change events
• **localStorage API**: Theme persistence, message history
• **Debounced search**: Performance optimization
• **Error handling**: Graceful fallbacks and validation

---

## Code Implementation: CSS & Accessibility

• **CSS Variables**: Theme switching with `data-theme` attribute
• **Responsive design**: Mobile-first with Flexbox/Grid
• **Print styles**: Media queries for professional CV output
• **Accessibility**: ARIA attributes, focus management, screen reader support
• **Semantic HTML**: Proper heading hierarchy and structure

---

## Live Demo Walkthrough

1. **Start on homepage** - Show hero section and navigation
2. **Toggle theme** - Demonstrate light/dark mode switching
3. **Test contact form** - Try invalid submission, then valid
4. **Navigate to resume** - Show print button and content
5. **Interact with table** - Sort columns, search, filter
6. **Print preview** - Show optimized CV layout

---

## Testing & Compatibility

• **Modern browsers**: Chrome, Firefox, Safari, Edge
• **Mobile responsive**: Touch-friendly interactions
• **Keyboard navigation**: Full accessibility support
• **Print functionality**: Professional CV output
• **localStorage**: Data persistence across sessions

---

## Exam Requirements Checklist

•  **Two HTML pages**: index.html, resume.html
•  **Navigation**: Sticky navbar with internal/external links
•  **Contact form**: Validation, error handling, success feedback
•  **Interactive table**: Sorting, filtering, search functionality
•  **JavaScript events**: Submit, click, input, change handlers
•  **CSS styling**: Variables, responsive design, print styles
•  **localStorage**: Theme persistence, message history

---

## How to Run

• **No build process required**
• **Open index.html** in any modern browser
• **All features work immediately**
• **Cross-platform compatibility**
• **No external dependencies**

---

## Q&A Preparation

• **Why no frameworks?** Demonstrates pure frontend skills
• **How does localStorage work?** Stores theme and messages as JSON
• **Accessibility implementation?** Semantic HTML, ARIA, keyboard support
• **Responsive design approach?** Mobile-first with progressive enhancement
• **Print styles?** Special CSS rules for professional CV output

---

## Conclusion & Next Steps

• **All exam requirements met** with professional quality
• **Real-world applicable** portfolio website
• **Clean, maintainable code** with good documentation
• **Future enhancements**: Email integration, animations, PWA features
• **Learning outcomes**: HTML5, CSS3, JavaScript, accessibility

---

## Backup Plan

• **Offline demo**: All files are self-contained
• **Browser compatibility**: Works in all modern browsers
• **Alternative navigation**: Direct file access if needed
• **Documentation**: Complete README and code comments
• **Code review**: Clean, well-structured implementation

---

**Thank You!**

**Questions & Discussion**

*Slide 18/18*
