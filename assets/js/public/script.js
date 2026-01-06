/**
 * Search Engine
 * Handles instructor search and result rendering.
 * Now refactored to use DataService for dynamic data.
 */
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.trim().toUpperCase();
            
            if (query.length === 0) {
                searchResults.innerHTML = '';
                searchResults.style.display = 'none';
                return;
            }
            
            // Search using DataService if available, otherwise fallback to empty
            const allInstructors = window.DataService ? window.DataService.getData() : [];
            
            // Search in both COR format (corCode) and full name
            const results = allInstructors.filter(instructor => {
                const corMatch = instructor.corCode && instructor.corCode.toUpperCase().includes(query);
                const nameMatch = instructor.name.toUpperCase().includes(query);
                const idMatch = instructor.id.toUpperCase().includes(query.toLowerCase());
                return corMatch || nameMatch || idMatch;
            });

            // Sort results alphabetically by name
            results.sort((a, b) => a.name.localeCompare(b.name));
            
            displayResults(results);
        });
    }
});

/**
 * Renders the search results into the results container.
 * @param {Array} results 
 */
function displayResults(results) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="no-results">No instructors found</div>';
        searchResults.style.display = 'block';
        return;
    }
    
    let html = '<div class="results-container">';
    results.forEach(instructor => {
        html += `
            <a href="profile.html?id=${escapeHtml(instructor.id)}" class="result-item">
                <div class="result-info">
                    <div class="result-name">${escapeHtml(instructor.name)}</div>
                    <div class="result-details">
                        <span class="result-cor">${escapeHtml(instructor.corCode || '')}</span>
                        <span class="result-separator">•</span>
                        <span class="result-title">${escapeHtml(instructor.title)}</span>
                    </div>
                </div>
                <svg class="result-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
            </a>
        `;
    });
    html += '</div>';
    
    searchResults.innerHTML = html;
    searchResults.style.display = 'block';
}

// Professor search functionality (for professors.html)
const professorSearch = document.getElementById('professorSearch');
const professorsGrid = document.getElementById('professorsGrid');

if (professorsGrid && window.DataService) {
    // Initial render
    const allInstructors = window.DataService.getData();
    // Sort alphabetically by name for better UX
    allInstructors.sort((a, b) => a.name.localeCompare(b.name));
    renderProfessorsGrid(allInstructors);

    if (professorSearch) {
        professorSearch.addEventListener('input', function(e) {
            const query = e.target.value.trim().toLowerCase();
            
            const filteredInstructors = allInstructors.filter(instructor => {
                const name = instructor.name.toLowerCase();
                // Also search by COR code if available
                const cor = (instructor.corCode || '').toLowerCase();
                return name.includes(query) || cor.includes(query);
            });
            
            renderProfessorsGrid(filteredInstructors);
        });
    }
}

/**
 * Renders the grid of professor cards.
 * @param {Array} instructors 
 */
function renderProfessorsGrid(instructors) {
    const grid = document.getElementById('professorsGrid');
    if (!grid) return;

    if (instructors.length === 0) {
        grid.innerHTML = '<div class="no-professors-found" style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: #666;">No professors found</div>';
        return;
    }

    let html = '';
    instructors.forEach(instructor => {
        // Safe navigation for photo, fallback to placeholder if needed (though DataService usually provides valid paths or defaults)
        const photoPath = instructor.photo ? `assets/images/placeholders/${instructor.photo}` : 'assets/images/placeholders/default.png';
        
        html += `
            <a href="profile.html?id=${escapeHtml(instructor.id)}" class="professor-card">
                <div class="professor-photo">
                    <img src="${escapeHtml(photoPath)}" alt="${escapeHtml(instructor.name)}" onerror="this.src='assets/images/placeholders/default.png'">
                </div>
                <div class="professor-name">${escapeHtml(instructor.name)}</div>
            </a>
        `;
    });

    grid.innerHTML = html;
}

/**
 * Escapes HTML characters to prevent XSS.
 * @param {string} str 
 * @returns {string}
 */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
