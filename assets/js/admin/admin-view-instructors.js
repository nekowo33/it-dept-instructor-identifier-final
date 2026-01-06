// Admin View Instructors Page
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

    // Render instructors grid
    function renderInstructors(instructors) {
        const grid = document.getElementById('instructorsGrid');
        
        if (!instructors || instructors.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No instructors found</p>';
            return;
        }

        grid.innerHTML = instructors.map(instructor => {
            // Handle photo path - if it's just a filename, assume placeholders, otherwise use full path or default
            let imagePath = '../../assets/images/placeholders/default.png';
            if (instructor.photo) {
                // Check if it's a full path or just filename
                if (instructor.photo.includes('/')) {
                    imagePath = instructor.photo;
                } else {
                    imagePath = `../../assets/images/placeholders/${instructor.photo}`;
                }
            }

            return `
                <div class="instructor-card" style="position: relative;">
                    <div class="instructor-photo">
                        <img src="${imagePath}" alt="${instructor.name}" onerror="this.src='../../assets/images/placeholders/default.png'">
                    </div>
                    <div class="instructor-name">${instructor.name}</div>
                    <div class="card-actions" style="margin-top: 10px; display: flex; gap: 5px; justify-content: center;">
                        <button class="btn-edit" onclick="editInstructor('${instructor.id}')" style="padding: 5px 10px; cursor: pointer;">Edit</button>
                        <button class="btn-delete" onclick="deleteInstructor('${instructor.id}')" style="padding: 5px 10px; cursor: pointer; background-color: #dc3545; color: white; border: none; border-radius: 4px;">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Expose actions globally
    window.editInstructor = function(id) {
        window.location.href = `edit-instructor.html?id=${id}`;
    };

    window.deleteInstructor = function(id) {
        if (confirm('Are you sure you want to delete this instructor? This action cannot be undone.')) {
            DataService.delete(id);
            // Refresh list
            const updatedList = DataService.getData();
            renderInstructors(updatedList);
        }
    };

    // Initial Load
    const allInstructors = DataService.getData();
    renderInstructors(allInstructors);

    // Search functionality
    const searchInput = document.getElementById('instructorSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const currentData = DataService.getData();
            
            if (searchTerm === '') {
                renderInstructors(currentData);
                return;
            }

            const filtered = currentData.filter(instructor => 
                instructor.name.toLowerCase().includes(searchTerm) ||
                (instructor.contact && instructor.contact.email && instructor.contact.email.toLowerCase().includes(searchTerm)) ||
                (instructor.corCode && instructor.corCode.toLowerCase().includes(searchTerm))
            );

            renderInstructors(filtered);
        });
    }
});