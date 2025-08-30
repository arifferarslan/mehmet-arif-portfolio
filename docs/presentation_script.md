# Presentation Script - Personal CV & About Me Website

## Slide 1: Title Slide (~30 seconds)
**"Good morning everyone. Today I'm presenting my Personal CV & About Me website, a complete frontend-only portfolio project. I'm Mehmet Arif Erarslan, a 3rd-year Software Engineering student specializing in Flutter and Java development. This project demonstrates my skills in HTML5, CSS3, and vanilla JavaScript while creating a professional, accessible, and fully functional personal website."**

## Slide 2: Agenda (~1 minute)
**"I've structured this presentation to cover the complete user flow, from initial homepage entry through all interactive features. We'll spend about 2 minutes on project overview, 3 minutes on technical architecture, 4 minutes walking through the homepage flow, 5 minutes on the resume page and table features, 4 minutes on code implementation highlights, 6 minutes for a live demo, and 3 minutes for Q&A. This gives us a comprehensive 25-minute presentation that covers all aspects of the project."**

## Slide 3: Project Overview (~2 minutes)
**"This is a complete frontend-only personal website that serves as both a professional portfolio and a demonstration of modern web development skills. The project consists of two main pages: an About Me page with contact functionality, and a printable CV page with an interactive projects table. All interactive features work entirely in the browser without any backend requirements. The website includes form validation, table sorting and filtering, theme switching, and localStorage data persistence. The design follows modern web standards and is fully responsive across all devices."**

## Slide 4: Technical Stack & Constraints (~3 minutes)
**"I chose to build this project using only vanilla web technologies to demonstrate pure frontend development skills. The HTML5 implementation uses semantic structure with proper accessibility features. CSS3 leverages modern features like custom properties for theming, Grid and Flexbox for responsive layouts, and media queries for print optimization. The JavaScript is written in ES6+ without any frameworks or build tools, making it immediately runnable in any modern browser. I've implemented localStorage for data persistence, storing theme preferences and contact message history. The print styles are specifically optimized for professional CV output on A4 paper."**

## Slide 5: File Structure (~1 minute)
**"The project follows a clean, modular organization with clear separation of concerns. The main HTML files are index.html for the homepage and resume.html for the CV page. All styling is centralized in the CSS file, and all JavaScript functionality is organized in a single script file. The documentation is stored in the docs folder. This structure makes the project easy to understand, maintain, and extend."**

## Slide 6: Homepage Hero Section (~2 minutes)
**"The homepage opens with a hero section featuring my profile image with responsive design that adapts to different screen sizes. The personal information includes my name, title as a Software Engineering student, and location in Istanbul, Türkiye. There's a professional summary explaining my focus on clean architecture, Flutter apps, and Java/Spring Boot backends. The social links provide direct access to my GitHub, LinkedIn, and email. The theme toggle in the navigation allows users to switch between light and dark modes, with the preference being saved automatically."**

## Slide 7: Homepage Skills Section (~1 minute)
**"The skills section presents my technical abilities in a categorized, responsive grid layout. I've organized skills into four main categories: Mobile Development with Flutter and Dart, Backend Development with Java, Spring Boot, and PostgreSQL, Frontend Development with JavaScript, HTML, and CSS, and Tools & Practices including Git/GitHub, Docker, and Testing frameworks. Each category is displayed in its own card with visual badges, creating a clean and professional presentation."**

## Slide 8: Homepage Contact Form (~2 minutes)
**"The contact form implements comprehensive validation with both real-time feedback and submit validation. All fields are required: name, email, subject, and message, with specific validation rules for each. Error messages are displayed inline below each field, providing clear feedback to users. When a form is successfully submitted, a green success banner appears and the form resets. The system integrates with localStorage to keep the last three contact messages, demonstrating data persistence capabilities."**

## Slide 9: Navigation & Theme System (~1 minute)
**"The navigation system uses a sticky navbar that remains visible as users scroll, with smooth scrolling to internal sections. The navbar includes internal anchors for Home, Skills, and Contact sections, plus cross-page navigation between the homepage and resume page. The theme system persists user preferences using localStorage, so the chosen theme remains active across browser sessions. All navigation elements are fully accessible with proper ARIA labels and keyboard navigation support."**

## Slide 10: Resume Page Header & Print (~2 minutes)
**"The resume page features a professional header with all contact information prominently displayed. The print button uses the browser's native window.print() functionality, which triggers the optimized print styles. The theme toggle is consistent across both pages, maintaining a unified user experience. The print styles automatically hide navigation elements and optimize the layout for A4 paper with proper margins and readable fonts, creating a professional CV output."**

## Slide 11: Resume Page Content Sections (~2 minutes)
**"The resume content is structured in clear sections with a professional summary, education timeline showing my studies at Nişantaşı University from 2022 to present, and detailed experience section covering my internship at Oobeya. The skills are summarized in organized categories. The layout is clean and professional, suitable for both screen viewing and printing. Each section uses semantic HTML structure with proper heading hierarchy for accessibility."**

## Slide 12: Projects Table Interactive Features (~3 minutes)
**"The projects table is the most interactive element, featuring sortable columns that respond to header clicks. Users can sort by project name, tech stack, role, or year, with visual indicators showing the current sort direction. The live search functionality filters results across project name, tech stack, and role fields. There's also a category filter dropdown for filtering by development role. The table is fully responsive with horizontal scrolling on small screens, and project links open in new tabs for better user experience."**

## Slide 13: Code Implementation JavaScript (~2 minutes)
**"The JavaScript implementation follows a modular approach with clear separation of concerns. I've organized functions into logical groups: form handling with validation and submission logic, table operations including sorting and filtering, and theme management. The code uses modern ES6+ features and handles various events including submit, click, input, and change events. localStorage API is used for data persistence, and I've implemented debounced search for performance optimization. Error handling includes graceful fallbacks and comprehensive validation."**

## Slide 14: Code Implementation CSS & Accessibility (~2 minutes)
**"The CSS implementation uses custom properties for theme switching, with the data-theme attribute controlling the appearance. The responsive design follows a mobile-first approach using Flexbox and Grid layouts. Print styles are implemented through media queries to create professional CV output. Accessibility is a priority with proper ARIA attributes, focus management, and screen reader support. The HTML structure uses semantic elements with proper heading hierarchy, ensuring the site is accessible to all users."**

## Slide 15: Live Demo Walkthrough (~6 minutes)
**"Now I'll demonstrate the complete user flow. Starting on the homepage, you can see the hero section with my profile and information. Let me toggle the theme to show the light/dark mode switching - notice how the preference is saved. Now I'll test the contact form by trying to submit it empty, which shows validation errors. After filling it properly, the form submits successfully and shows the green banner. Navigating to the resume page, you can see the print button and content sections. The projects table allows sorting by clicking headers, searching by typing, and filtering by category. Finally, the print preview shows the optimized CV layout."**

## Slide 16: Testing & Compatibility (~1 minute)
**"The website has been tested across all modern browsers including Chrome, Firefox, Safari, and Edge. The responsive design ensures it works well on mobile devices with touch-friendly interactions. Full keyboard navigation support makes it accessible to users with disabilities. The print functionality produces professional CV output, and localStorage ensures data persistence across browser sessions. The project is completely self-contained with no external dependencies."**

## Slide 17: Exam Requirements Checklist (~1 minute)
**"This project meets all the exam requirements. We have two separate HTML pages with proper navigation between them. The contact form includes comprehensive validation and error handling. The interactive table features sorting, filtering, and search functionality. JavaScript events are implemented for form submission, button clicks, input changes, and theme switching. CSS styling includes variables, responsive design, and print styles. localStorage is used for data persistence, demonstrating modern web APIs."**

## Slide 18: How to Run (~30 seconds)
**"The project is designed to be immediately runnable with no build process required. Simply open the index.html file in any modern browser, and all features work immediately. The project is cross-platform compatible and has no external dependencies, making it easy to demonstrate and share."**

## Slide 19: Q&A Preparation (~1 minute)
**"I'm prepared to answer questions about why I chose not to use frameworks - this demonstrates pure frontend skills and eliminates build complexity. I can explain how localStorage works for data persistence, the accessibility implementation using semantic HTML and ARIA attributes, the mobile-first responsive design approach, and how print styles create professional CV output. The code is well-documented and follows modern best practices."**

## Slide 20: Conclusion & Next Steps (~1 minute)
**"This project successfully demonstrates a complete frontend-only personal website that meets all exam requirements while maintaining professional quality. The code is clean, maintainable, and well-documented. The website serves as both a functional portfolio and a demonstration of modern web development skills. Future enhancements could include email integration, animations, and PWA features. The project showcases my understanding of HTML5, CSS3, JavaScript, and accessibility best practices."**

## Slide 21: Backup Plan (~30 seconds)
**"In case of technical issues, the project is completely self-contained and works offline. All files are local and the website functions in any modern browser. Alternative navigation is available through direct file access, and comprehensive documentation is included. The clean, well-structured code can be easily reviewed and understood."**

## Slide 22: Thank You (~30 seconds)
**"Thank you for your attention. I'm happy to answer any questions about the project, the implementation details, or the user experience. The website demonstrates my skills in frontend development while creating a practical, professional portfolio that could be used in real-world applications."**

---

## Presentation Tips

**Pacing**: Aim for about 1-2 minutes per slide, with longer time for the live demo.

**Interaction**: Engage with the audience during the demo, explaining what you're doing as you do it.

**Technical Depth**: Be prepared to dive deeper into code if asked, but keep explanations accessible.

**Confidence**: Speak clearly and confidently about your implementation choices and the project's strengths.

**Questions**: Encourage questions throughout and be prepared to demonstrate any feature on demand.
