// Admin Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Set username in header
    const username = sessionStorage.getItem('adminUser') || 'Admin';
    const adminUsernameEl = document.getElementById('adminUsername');
    if (adminUsernameEl) adminUsernameEl.textContent = username;

    // Load Data
    const instructorsData = DataService.getData();
    
    // Derived Class IDs Data
    const classIDsData = [];
    const subjectsDataMap = new Map(); // Use Map to get unique subjects

    instructorsData.forEach(inst => {
        if (inst.schedule) {
            inst.schedule.forEach(sched => {
                // Add to Class IDs list
                classIDsData.push({
                    classId: sched.classId,
                    subjectCode: sched.subjectCode,
                    instructorName: inst.name,
                    schedule: sched.time,
                    room: sched.room
                });

                // Add to Subjects map
                if (!subjectsDataMap.has(sched.subjectCode)) {
                    subjectsDataMap.set(sched.subjectCode, {
                        code: sched.subjectCode,
                        name: '' // We don't have full subject name in instructor data, just code
                    });
                }
            });
        }
    });
    
    // Convert Map to Array for subjects
    const subjectsData = Array.from(subjectsDataMap.values());

    // ==================== EXPANDABLE LISTS ====================
    
    const viewInstructorsBtn = document.getElementById('viewInstructorsBtn');
    const viewSubjectsBtn = document.getElementById('viewSubjectsBtn');
    const viewClassIDsBtn = document.getElementById('viewClassIDsBtn');

    const instructorsList = document.getElementById('instructorsList');
    const subjectsList = document.getElementById('subjectsList');
    const classIDsList = document.getElementById('classIDsList');

    if (viewInstructorsBtn) {
        viewInstructorsBtn.addEventListener('click', function() {
            toggleList(instructorsList, viewInstructorsBtn);
        });
    }

    if (viewSubjectsBtn) {
        viewSubjectsBtn.addEventListener('click', function() {
            toggleList(subjectsList, viewSubjectsBtn);
        });
    }

    if (viewClassIDsBtn) {
        viewClassIDsBtn.addEventListener('click', function() {
            toggleList(classIDsList, viewClassIDsBtn);
        });
    }

    function toggleList(listElement, buttonElement) {
        const isExpanded = listElement.classList.contains('expanded');
        
        // Close all lists
        document.querySelectorAll('.expandable-list').forEach(list => {
            list.classList.remove('expanded');
        });
        document.querySelectorAll('.view-card').forEach(btn => {
            btn.classList.remove('active');
        });

        // Toggle current list
        if (!isExpanded) {
            listElement.classList.add('expanded');
            buttonElement.classList.add('active');
        }
    }

    // ==================== INSTRUCTORS SECTION ====================
    
    function renderInstructorsList(limit = 8) {
        const listItems = document.getElementById('instructorsListItems');
        if (!listItems) return;

        const displayData = instructorsData.slice(0, limit);
        
        listItems.innerHTML = displayData.map(inst => `
            <li>
                <span onclick="window.location.href='pages/edit-instructor.html?id=${inst.id}'" style="cursor: pointer;">${inst.name}</span>
            </li>
        `).join('');
    }

    const addInstructorBtn = document.getElementById('addInstructorBtn');
    if (addInstructorBtn) {
        addInstructorBtn.addEventListener('click', function() {
            window.location.href = 'pages/add-instructor.html';
        });
    }

    const viewMoreInstructors = document.getElementById('viewMoreInstructors');
    if (viewMoreInstructors) {
        viewMoreInstructors.addEventListener('click', function() {
            window.location.href = 'pages/view-instructors.html';
        });
    }

    // ==================== SUBJECTS SECTION ====================
    
    function renderSubjectsList(limit = 8) {
        const listItems = document.getElementById('subjectsListItems');
        if (!listItems) return;

        const displayData = subjectsData.slice(0, limit);
        
        listItems.innerHTML = displayData.map(subj => `
            <li>
                <span>${subj.code}</span>
            </li>
        `).join('');
    }

    const addSubjectBtn = document.getElementById('addSubjectBtn');
    if (addSubjectBtn) {
        addSubjectBtn.addEventListener('click', function() {
            window.location.href = 'pages/add-subject.html';
        });
    }

    const viewMoreSubjects = document.getElementById('viewMoreSubjects');
    if (viewMoreSubjects) {
        viewMoreSubjects.addEventListener('click', function() {
            window.location.href = 'pages/view-subjects.html';
        });
    }

    // ==================== CLASS IDs SECTION ====================
    
    function renderClassIDsList(limit = 8) {
        const listItems = document.getElementById('classIDsListItems');
        if (!listItems) return;

        const displayData = classIDsData.slice(0, limit);
        
        listItems.innerHTML = displayData.map(cls => `
            <li>
                <span>${cls.classId} - ${cls.instructorName}</span>
            </li>
        `).join('');
    }

    const addClassIDBtn = document.getElementById('addClassIDBtn');
    if (addClassIDBtn) {
        addClassIDBtn.addEventListener('click', function() {
            window.location.href = 'pages/add-class.html';
        });
    }

    const viewMoreClassIDs = document.getElementById('viewMoreClassIDs');
    if (viewMoreClassIDs) {
        viewMoreClassIDs.addEventListener('click', function() {
            window.location.href = 'pages/view-classids.html';
        });
    }

    // Initial render
    renderInstructorsList();
    renderSubjectsList();
    renderClassIDsList();
});