/**
 * Personal Website JavaScript
 * Handles theme toggle, contact form validation, table interactions, and localStorage management
 */

// ===== GLOBAL STATE MANAGEMENT =====
const state = {
    theme: 'light',
    messages: [],
    projects: [
        { 
            project: "Oobeya Mini", 
            stack: "Java, Spring Boot, PostgreSQL", 
            role: "Backend Dev", 
            year: "2025", 
            link: "#" 
        },
        { 
            project: "Usul (Breathwork)", 
            stack: "Flutter, Firebase", 
            role: "Mobile Dev", 
            year: "2025", 
            link: "#" 
        },
        { 
            project: "Plan_App", 
            stack: "Flutter, Bloc", 
            role: "Mobile Dev", 
            year: "2024", 
            link: "#" 
        }
    ],
    currentSort: { key: null, direction: 'asc' }
};

// ===== UTILITY FUNCTIONS =====

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Serialize form data to object
 * @param {HTMLFormElement} form - Form element
 * @returns {Object} Form data as object
 */
function serializeForm(form) {
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value.trim();
    }
    return data;
}

/**
 * Load data from localStorage
 */
function loadFromStorage() {
    try {
        const savedTheme = localStorage.getItem('theme');
        const savedMessages = localStorage.getItem('contactMessages');
        
        if (savedTheme) {
            state.theme = savedTheme;
            applyTheme(savedTheme);
        }
        
        if (savedMessages) {
            state.messages = JSON.parse(savedMessages);
        }
    } catch (error) {
        console.warn('Error loading from localStorage:', error);
    }
}

/**
 * Save data to localStorage
 */
function saveToStorage() {
    try {
        localStorage.setItem('theme', state.theme);
        localStorage.setItem('contactMessages', JSON.stringify(state.messages));
    } catch (error) {
        console.warn('Error saving to localStorage:', error);
    }
}

// ===== THEME MANAGEMENT =====

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    state.theme = newTheme;
    applyTheme(newTheme);
    saveToStorage();
}

/**
 * Apply theme to document
 * @param {string} theme - Theme name ('light' or 'dark')
 */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update theme toggle icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// ===== CONTACT FORM HANDLING =====

/**
 * Validate form field
 * @param {string} value - Field value
 * @param {string} type - Field type
 * @returns {string|null} Error message or null if valid
 */
function validateField(value, type) {
    if (!value) {
        return 'This field is required';
    }
    
    switch (type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Please enter a valid email address';
            }
            break;
        case 'name':
            if (value.length < 2) {
                return 'Name must be at least 2 characters long';
            }
            break;
        case 'subject':
            if (value.length < 5) {
                return 'Subject must be at least 5 characters long';
            }
            break;
        case 'message':
            if (value.length < 10) {
                return 'Message must be at least 10 characters long';
            }
            break;
    }
    
    return null;
}

/**
 * Show field error
 * @param {string} fieldId - Field ID
 * @param {string} message - Error message
 */
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field && errorElement) {
        field.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear field error
 * @param {string} fieldId - Field ID
 */
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field && errorElement) {
        field.classList.remove('error');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Handle contact form submission
 * @param {Event} e - Form submit event
 */
function handleSubmitContact(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = serializeForm(form);
    
    // Validate all fields
    let isValid = true;
    const fields = [
        { id: 'name', type: 'name' },
        { id: 'email', type: 'email' },
        { id: 'subject', type: 'subject' },
        { id: 'message', type: 'message' }
    ];
    
    fields.forEach(field => {
        const error = validateField(formData[field.id], field.type);
        if (error) {
            showFieldError(field.id, error);
            isValid = false;
        } else {
            clearFieldError(field.id);
        }
    });
    
    if (!isValid) {
        return;
    }
    
    // Add message to state
    const message = {
        ...formData,
        date: new Date().toISOString(),
        id: Date.now()
    };
    
    state.messages.unshift(message);
    
    // Keep only last 3 messages
    if (state.messages.length > 3) {
        state.messages = state.messages.slice(0, 3);
    }
    
    // Save to localStorage
    saveToStorage();
    
    // Show success banner
    showSuccessBanner();
    
    // Clear form
    form.reset();
}

/**
 * Show success banner
 */
function showSuccessBanner() {
    const banner = document.getElementById('successBanner');
    if (banner) {
        banner.hidden = false;
        banner.focus();
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            hideSuccessBanner();
        }, 5000);
    }
}

/**
 * Hide success banner
 */
function hideSuccessBanner() {
    const banner = document.getElementById('successBanner');
    if (banner) {
        banner.hidden = true;
    }
}

// ===== TABLE FUNCTIONALITY =====

/**
 * Render projects table
 * @param {Array} projects - Projects array
 */
function renderTable(projects) {
    const tbody = document.getElementById('projectsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    projects.forEach(project => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${project.project}</td>
            <td>${project.stack}</td>
            <td>${project.role}</td>
            <td>${project.year}</td>
            <td><a href="${project.link}" target="_blank" rel="noopener noreferrer">View Project</a></td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Sort table by column
 * @param {string} key - Column key to sort by
 */
function sortBy(key) {
    const direction = state.currentSort.key === key && state.currentSort.direction === 'asc' ? 'desc' : 'asc';
    
    // Update sort state
    state.currentSort = { key, direction };
    
    // Sort projects
    const sortedProjects = [...state.projects].sort((a, b) => {
        let aVal = a[key];
        let bVal = b[key];
        
        // Handle numeric sorting for year
        if (key === 'year') {
            aVal = parseInt(aVal);
            bVal = parseInt(bVal);
        } else {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }
        
        if (direction === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    // Update sort indicators
    updateSortIndicators(key, direction);
    
    // Render sorted table
    renderTable(sortedProjects);
}

/**
 * Update sort indicators in table headers
 * @param {string} activeKey - Active sort key
 * @param {string} direction - Sort direction
 */
function updateSortIndicators(activeKey, direction) {
    const headers = document.querySelectorAll('.sortable');
    headers.forEach(header => {
        const key = header.dataset.sort;
        header.classList.remove('asc', 'desc');
        
        if (key === activeKey) {
            header.classList.add(direction);
        }
    });
}

/**
 * Apply search filter to table
 * @param {string} query - Search query
 */
function applySearchFilter(query) {
    const filteredProjects = state.projects.filter(project => {
        const searchText = query.toLowerCase();
        return (
            project.project.toLowerCase().includes(searchText) ||
            project.stack.toLowerCase().includes(searchText) ||
            project.role.toLowerCase().includes(searchText)
        );
    });
    
    renderTable(filteredProjects);
}

/**
 * Apply category filter to table
 * @param {string} category - Category filter
 */
function applyCategoryFilter(category) {
    let filteredProjects = state.projects;
    
    if (category) {
        filteredProjects = state.projects.filter(project => 
            project.role === category
        );
    }
    
    renderTable(filteredProjects);
}

// ===== EVENT LISTENERS =====

/**
 * Initialize event listeners
 */
function initializeEventListeners() {
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmitContact);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                const fieldId = input.id;
                const fieldType = input.type === 'email' ? 'email' : fieldId;
                const error = validateField(input.value, fieldType);
                
                if (error) {
                    showFieldError(fieldId, error);
                } else {
                    clearFieldError(fieldId);
                }
            });
        });
    }
    
    // Table sorting
    const sortableHeaders = document.querySelectorAll('.sortable');
    sortableHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const key = header.dataset.sort;
            sortBy(key);
        });
    });
    
    // Table search
    const searchInput = document.getElementById('projectSearch');
    if (searchInput) {
        const debouncedSearch = debounce((query) => {
            applySearchFilter(query);
        }, 300);
        
        searchInput.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
    }
    
    // Table category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            applyCategoryFilter(e.target.value);
        });
    }
}

// ===== INITIALIZATION =====

/**
 * Initialize the application
 */
function initialize() {
    // Load saved data
    loadFromStorage();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Render initial table if on resume page
    if (document.getElementById('projectsTableBody')) {
        renderTable(state.projects);
    }
    
    console.log('Personal website initialized successfully!');
}

// ===== GLOBAL FUNCTIONS (for HTML onclick) =====

// Make functions available globally for HTML onclick handlers
window.toggleTheme = toggleTheme;
window.hideSuccessBanner = hideSuccessBanner;

// ===== DOCUMENT READY =====

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
