/**
 * Profile Renderer
 * Handles dynamic content injection for profile.html based on URL parameters.
 */
(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        const urlParams = new URLSearchParams(window.location.search);
        const instructorId = urlParams.get('id');

        if (!instructorId) {
            console.error('ProfileRenderer: No instructor ID provided in URL.');
            renderNotFound();
            return;
        }

        // DataService is expected to be loaded and initialized
        if (!window.DataService) {
            console.error('ProfileRenderer: DataService not found.');
            return;
        }

        const instructor = window.DataService.getById(instructorId);

        if (!instructor) {
            console.error(`ProfileRenderer: Instructor with ID "${instructorId}" not found.`);
            renderNotFound();
            return;
        }

        renderProfile(instructor);
    });

    /**
     * Renders the instructor profile data into the DOM.
     * @param {Object} instructor 
     */
    function renderProfile(instructor) {
        // Update Page Title
        document.title = `${instructor.name} - Profile | UEP IT Dept`;
        const pageTitleElem = document.getElementById('page-title');
        if (pageTitleElem) pageTitleElem.textContent = `${instructor.name} - Profile`;

        // Profile Photo
        const photoImg = document.getElementById('profile-photo');
        if (photoImg && instructor.photo) {
            photoImg.src = `assets/images/placeholders/${instructor.photo}`;
            photoImg.alt = instructor.name;
            
            // Handle image error by showing default
            photoImg.onerror = function() {
                this.src = 'assets/images/placeholders/default.png';
                this.onerror = null;
            };
        }

        // Basic Info
        const titleElem = document.getElementById('instructor-title');
        if (titleElem) titleElem.textContent = instructor.title || 'N/A';

        const nameElem = document.getElementById('instructor-name');
        if (nameElem) nameElem.textContent = `Name: ${instructor.name}`;

        const deptElem = document.getElementById('instructor-dept');
        if (deptElem) deptElem.textContent = `Department: ${instructor.department || 'Information Technology'}`;

        const collegeElem = document.getElementById('instructor-college');
        if (collegeElem) collegeElem.textContent = `College: ${instructor.college || 'College of Science'}`;

        // Schedule Table
        renderSchedule(instructor.schedule);

        // Notify Button
        const btnNotify = document.getElementById('btn-notify');
        if (btnNotify) {
            btnNotify.addEventListener('click', function() {
                handleNotify(instructor);
            });
        }
    }

    /**
     * Renders the schedule table rows with logic to avoid repeating Subject/ClassID for visual parity.
     * @param {Array} schedule 
     */
    function renderSchedule(schedule) {
        const tbody = document.getElementById('schedule-table-body');
        if (!tbody) return;
        
        tbody.innerHTML = '';

        if (!schedule || schedule.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3">No schedule available.</td></tr>';
            return;
        }

        let lastSubject = '';
        let lastClassId = '';

        schedule.forEach(item => {
            const row = document.createElement('tr');
            
            const displaySubject = item.subjectCode === lastSubject ? '' : item.subjectCode;
            const displayClassId = item.classId === lastClassId ? '' : item.classId;

            const subjectCell = document.createElement('td');
            subjectCell.textContent = displaySubject || '';
            row.appendChild(subjectCell);

            const classIdCell = document.createElement('td');
            classIdCell.textContent = displayClassId || '';
            row.appendChild(classIdCell);

            const timeCell = document.createElement('td');
            timeCell.textContent = item.time || '';
            row.appendChild(timeCell);
            
            tbody.appendChild(row);

            // Only update last values if the current ones are not empty
            if (item.subjectCode) lastSubject = item.subjectCode;
            if (item.classId) lastClassId = item.classId;
        });
    }

    /**
     * Handles the "Notify Teacher" button click.
     * Tries Email first, falls back to SMS, then alerts if no contact info.
     * @param {Object} instructor 
     */
    function handleNotify(instructor) {
        const classIdInput = document.getElementById('classId');
        const lastNameInput = document.getElementById('lastName');
        
        const classId = classIdInput ? classIdInput.value.trim() : '';
        const studentLastName = lastNameInput ? lastNameInput.value.trim() : '';

        if (!classId || !studentLastName) {
            alert('Please fill in both Class ID and your Last Name.');
            return;
        }

        const email = instructor.contact ? instructor.contact.email : '';
        const phone = instructor.contact ? instructor.contact.phone : '';
        const instructorName = instructor.name;
        const instructorTitle = instructor.title || 'Professor';

        if (email) {
            // Email Logic
            const subject = encodeURIComponent(`Notification: Class ID ${classId} - ${studentLastName}`);
            const body = encodeURIComponent(`Dear ${instructorTitle} ${instructorName},

I am ${studentLastName} from Class ID ${classId}.

[Additional message here]`);
            window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        } else if (phone) {
            // SMS Logic (Fallback)
            // Note: 'body' param support in sms: URI is inconsistent across OS versions.
            // We use the standard format which should at least open the app with the number.
            const message = `Hello ${instructorTitle} ${instructorName}, I am ${studentLastName} (Class ID: ${classId}).`;
            const encodedMessage = encodeURIComponent(message);
            
            // Simple heuristic for separator, though modern devices are converging
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
            const separator = isIOS ? '&' : '?';
            
            window.location.href = `sms:${phone}${separator}body=${encodedMessage}`;
        } else {
            alert(`No contact information (Email or Phone) available for ${instructorName}.`);
        }
    }

    /**
     * Displays a "Not Found" message if instructor ID is invalid.
     */
    function renderNotFound() {
        const container = document.querySelector('.profile-container');
        if (container) {
            container.innerHTML = `
                <div style="text-align: center; padding: 50px; width: 100%;">
                    <h1>Instructor Not Found</h1>
                    <p>The instructor you are looking for does not exist or has been removed.</p>
                    <a href="index.html" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">Return Home</a>
                </div>
            `;
        }
    }

})();
