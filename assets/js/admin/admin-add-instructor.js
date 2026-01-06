// Admin Add Instructor
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = '../login.html';
        return;
    }

    const form = document.getElementById('instructorForm');
    const scheduleTableBody = document.querySelector('#scheduleTable tbody');
    const addRowBtn = document.getElementById('addScheduleRowBtn');
    
    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Add active to clicked
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + 'Tab').classList.add('active');
        });
    });

    // Add Schedule Row
    addRowBtn.addEventListener('click', function() {
        addScheduleRow();
    });

    function addScheduleRow() {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="text" name="subjectCode" class="table-input" required></td>
            <td><input type="text" name="classId" class="table-input" required></td>
            <td><input type="text" name="time" class="table-input" required></td>
            <td><input type="text" name="room" class="table-input"></td>
            <td><button type="button" class="btn-delete-row" onclick="this.closest('tr').remove()">×</button></td>
        `;
        scheduleTableBody.appendChild(row);
    }

    // Add one initial row
    addScheduleRow();

    // Photo Preview
    const photoInput = document.getElementById('photoInput');
    const uploadBtn = document.getElementById('uploadPhotoBtn');
    const previewImage = document.getElementById('previewImage');

    uploadBtn.addEventListener('click', () => photoInput.click());

    photoInput.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
            };
            reader.readAsDataURL(this.files[0]);
        }
    });

    // Form Submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect Basic Info
        const formData = new FormData(form);
        const lastName = formData.get('lastName').trim();
        const firstName = formData.get('firstName').trim();
        const middleName = formData.get('middleName').trim();
        
        // Generate ID: last-first-middle (or last-first)
        let slug = `${lastName}-${firstName}`;
        if (middleName) {
            slug += `-${middleName}`;
        }
        slug = slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

        // Collect Schedule
        const schedule = [];
        const rows = scheduleTableBody.querySelectorAll('tr');
        rows.forEach(row => {
            const inputs = row.querySelectorAll('input');
            if (inputs.length > 0) {
                schedule.push({
                    subjectCode: inputs[0].value.trim(),
                    classId: inputs[1].value.trim(),
                    time: inputs[2].value.trim(),
                    room: inputs[3].value.trim()
                });
            }
        });

        // Photo Name (Fake Upload)
        let photoName = 'default.png';
        if (photoInput.files && photoInput.files[0]) {
            photoName = photoInput.files[0].name;
        }

        const newInstructor = {
            id: slug,
            corCode: "", // Not in form, default empty
            name: `${lastName}, ${firstName} ${middleName}`.trim(),
            firstName: firstName,
            lastName: lastName,
            middleName: middleName,
            title: formData.get('position'), // Position maps to Title
            department: formData.get('department'),
            college: formData.get('college'),
            photo: photoName,
            contact: {
                mode: formData.get('contactMode'),
                info: formData.get('contactInfo'),
                // Legacy support if needed
                email: formData.get('contactMode') === 'Email' ? formData.get('contactInfo') : "",
                phone: formData.get('contactMode') === 'SMS' ? formData.get('contactInfo') : ""
            },
            schedule: schedule
        };

        // Save
        try {
            DataService.save(newInstructor);
            alert('Instructor added successfully!');
            window.location.href = 'view-instructors.html';
        } catch (err) {
            console.error(err);
            alert('Error saving instructor.');
        }
    });
});