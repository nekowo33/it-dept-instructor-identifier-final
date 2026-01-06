// Admin View Class IDs Page
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = '../login.html';
        return;
    }

    // Set username in header
    const username = sessionStorage.getItem('adminUser') || 'Admin';
    const adminUsernameEl = document.getElementById('adminUsername');
    if (adminUsernameEl) adminUsernameEl.textContent = username;

    // Load Data from Registry
    const classIDsData = DataService.getClasses();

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

    // Render class IDs grid
    function renderClassIDs(classIDs) {
        const grid = document.getElementById('classIDsGrid');
        
        if (!classIDs || classIDs.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No registered classes found.</p>';
            return;
        }

        grid.innerHTML = classIDs.map(cls => {
            return `
                <div class="classid-card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
                    <h3 style="margin: 0 0 10px 0; color: #333; font-size: 1.5rem;">${escapeHtml(cls.classId)}</h3>
                    <small style="display: block; color: #666; font-size: 0.9rem;">${escapeHtml(cls.subject)}</small>
                    <small style="display: block; color: #007bff; font-weight: bold; margin-top: 5px;">${escapeHtml(cls.semester)} ${escapeHtml(cls.academicYear)}</small>
                </div>
            `;
        }).join('');
    }

    // Search functionality
    const searchInput = document.getElementById('classIDSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                renderClassIDs(classIDsData);
                return;
            }

            const filtered = classIDsData.filter(cls => 
                (cls.classId && cls.classId.toLowerCase().includes(searchTerm)) ||
                (cls.subject && cls.subject.toLowerCase().includes(searchTerm)) ||
                (cls.semester && cls.semester.toLowerCase().includes(searchTerm)) ||
                (cls.academicYear && cls.academicYear.toLowerCase().includes(searchTerm))
            );

            renderClassIDs(filtered);
        });
    }

    // Initial render
    renderClassIDs(classIDsData);
});
