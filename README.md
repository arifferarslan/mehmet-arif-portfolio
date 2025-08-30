# Personal CV & About Me Website
## University Final Exam Project

A complete frontend-only personal website featuring an "About Me + Contact" page and a printable CV page with interactive features.

**Student:** Mehmet Arif Erarslan  
**Course:** Web Development Final Exam  
**Technologies:** HTML5, CSS3, Vanilla JavaScript

---

##  Quick Start

1. **Download/Clone** the project files
2. **Open** `index.html` in a modern web browser
3. **Navigate** between pages using the navigation menu
4. **Test** all interactive features

**No build process required** - runs immediately in any modern browser!

---

##  Project Structure

```
final_exam_web/
├── index.html                 # Main page (About + Contact)
├── resume.html               # CV page with printable layout
├── assets/
│   ├── css/
│   │   └── styles.css        # Complete styling with themes
│   └── img/
│       └── profile.jpg       # Profile image placeholder
├── js/
│   └── script.js             # All JavaScript functionality
├── docs/
│   ├── final_document.md     # Comprehensive documentation
│   └── presentation_notes.md # Presentation preparation
└── README.md                 # This file
```

---

##  Features

###  Theme Switching
- **Light/Dark mode** toggle
- **Smooth transitions** between themes
- **localStorage persistence** - remembers your preference
- **Accessible** with proper contrast ratios

###  Contact Form
- **Real-time validation** with error messages
- **Required field validation** (name, email, subject, message)
- **Email format validation**
- **Success feedback** with auto-hiding banner
- **localStorage integration** - keeps last 3 messages

###  Interactive Projects Table
- **Sortable columns** - click headers to sort
- **Live search** - filter by project name, tech stack, or role
- **Category filtering** - filter by development role
- **Responsive design** - works on all screen sizes

###  Print-Friendly Resume
- **Optimized print styles** for professional CV
- **Clean layout** without navigation elements
- **Proper page breaks** for multi-page printing
- **High contrast** for black and white printing

###  Responsive Design
- **Mobile-first approach** with progressive enhancement
- **Flexbox and Grid** layouts
- **Touch-friendly** interactions
- **Cross-browser compatibility**

###  Accessibility
- **Semantic HTML5** structure
- **ARIA attributes** for screen readers
- **Keyboard navigation** support
- **Focus management** and visual indicators
- **Reduced motion** support

---

##  Technical Implementation

### HTML5 Features
- Semantic elements (`<main>`, `<section>`, `<nav>`)
- Form validation attributes
- ARIA labels and descriptions
- Proper heading hierarchy

### CSS3 Features
- CSS custom properties (variables) for theming
- Flexbox and Grid for layouts
- Media queries for responsive design
- Print styles for CV page
- Smooth animations and transitions

### JavaScript Features
- ES6+ syntax (arrow functions, destructuring, etc.)
- Event handling and form validation
- localStorage for data persistence
- Debounced search functionality
- Dynamic table rendering and sorting

---

##  Testing Features

### Form Validation
- Try submitting an **empty form** to see validation errors
- Enter an **invalid email** to test real-time validation
- Submit a **valid form** to see success feedback

### Theme Toggle
- Click the **moon/sun icon** in the navigation
- **Refresh the page** to see theme persistence
- Test on **different pages** to see consistent theming

### Table Interactivity
- **Click column headers** to sort projects
- **Use the search box** to filter projects
- **Change category filter** to see role-based filtering
- **Resize browser** to see responsive behavior

### Print Functionality
- Go to **resume.html**
- Click **"Print / Download PDF"** button
- See **print-optimized layout** in print preview

---

##  Evaluation Criteria Mapping

###  Technical Requirements
- **Frontend-only implementation** - No backend, no frameworks
- **Two separate HTML pages** - index.html and resume.html
- **Semantic HTML** - Proper HTML5 structure with accessibility
- **CSS styling** - Comprehensive styling with CSS variables
- **JavaScript interactivity** - Form validation, table sorting, theme toggle
- **localStorage usage** - Theme persistence and contact message storage

###  Functionality Requirements
- **Contact form validation** - Real-time and submit validation
- **Sortable table** - Click headers to sort projects
- **Live filtering** - Search and category filters
- **Theme switching** - Light/dark mode toggle
- **Print-friendly layout** - Optimized print styles for resume

###  Accessibility Requirements
- **Semantic structure** - Proper HTML5 elements
- **ARIA attributes** - Labels, descriptions, live regions
- **Keyboard navigation** - Focus management and keyboard support
- **Screen reader support** - Proper heading structure and labels

###  Code Quality
- **Clean, commented code** - Comprehensive comments throughout
- **Modular JavaScript** - Organized functions and clear structure
- **Responsive design** - Mobile-first approach
- **Cross-browser compatibility** - Modern browser support

---

##  Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome/Edge |  Full | Recommended |
| Firefox |  Full | Fully supported |
| Safari |  Full | Fully supported |
| Mobile browsers |  Full | Responsive design |

**Minimum Requirements:** ES6+ support, CSS Grid/Flexbox support

---

##  Documentation

- **[Final Document](docs/final_document.md)** - Comprehensive 4-5 page documentation
- **[Presentation Notes](docs/presentation_notes.md)** - Presentation preparation and Q&A

---

##  How to Run

### Method 1: Direct Browser Opening
1. Download all project files
2. Double-click `index.html` to open in your default browser
3. Navigate and test all features

### Method 2: Local Server (Optional)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Then open http://localhost:8000 in your browser
```

---

##  Project Requirements Checklist

- [x] **Frontend-only** (no backend, no frameworks)
- [x] **Two HTML pages** (index.html, resume.html)
- [x] **Semantic HTML** with accessibility features
- [x] **CSS styling** with CSS variables for theming
- [x] **JavaScript interactivity** (form validation, table sorting, theme toggle)
- [x] **localStorage** for data persistence
- [x] **Print-friendly** layout for resume
- [x] **Mobile-first responsive** design
- [x] **Clean, commented code**
- [x] **Cross-browser compatibility**

---

##  Learning Outcomes

This project demonstrates:
- **HTML5 semantic structure** and accessibility best practices
- **CSS3 modern features** including variables, Grid, and responsive design
- **JavaScript ES6+** without frameworks or build tools
- **User experience design** with intuitive interactions
- **Professional web development** practices and standards

---

##  Contact

**Student:** Mehmet Arif Erarslan  
**Email:** arifff12314@gmail.com
**GitHub:** [github.com/](https://github.com/arifferarslan)  
**LinkedIn:** [linkedin.com/](https://www.linkedin.com/in/arif-erarslan-772a63224/)

---

**Built with  for University Final Exam**

