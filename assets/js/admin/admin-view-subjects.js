// Admin View Subjects Page
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = '../login.html';
        return;
    }

    // Set username in header
    const username = sessionStorage.getItem('adminUser') || 'Admin';
    document.getElementById('adminUsername').textContent = username;

    // Load Data from DataService
    const subjectsData = DataService.getSubjects();

    // Helper to prevent XSS
    function escapeHtml(text) {
        if (!text) return '';
        return text.toString()
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Render subjects grid
    function renderSubjects(subjects) {
        const grid = document.getElementById('subjectsGrid');
        
        if (!subjects || subjects.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No subjects found</p>';
            return;
        }

        grid.innerHTML = subjects.map(subject => {
            const name = escapeHtml(subject.name || 'Unknown Subject');
            const code = escapeHtml(subject.code || 'N/A');
            // Display yearLevel (old data) or category (new data)
            const extraInfo = escapeHtml(subject.yearLevel ? subject.yearLevel : (subject.category || ''));

            return `
                <div class="subject-card">
                    <div class="subject-code">${code}</div>
                    <div class="subject-name">${name}</div>
                    ${extraInfo ? `<div style="font-size: 0.8rem; color: #666; margin-top: 5px;">${extraInfo}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    // Search functionality
    const searchInput = document.getElementById('subjectSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                renderSubjects(subjectsData);
                return;
            }

            const filtered = subjectsData.filter(subject => 
                (subject.code && subject.code.toLowerCase().includes(searchTerm)) ||
                (subject.name && subject.name.toLowerCase().includes(searchTerm)) ||
                (subject.yearLevel && subject.yearLevel.toLowerCase().includes(searchTerm)) ||
                (subject.category && subject.category.toLowerCase().includes(searchTerm))
            );

            renderSubjects(filtered);
        });
    }

    // Initial render
    renderSubjects(subjectsData);
});