// Admin Edit Instructor
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = '../login.html';
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const instructorId = params.get('id');
    
    if (!instructorId) {
        alert('No instructor specified.');
        window.location.href = 'view-instructors.html';
        return;
    }

    const instructor = DataService.getById(instructorId);
    if (!instructor) {
        alert('Instructor not found.');
        window.location.href = 'view-instructors.html';
        return;
    }

    // Populate Form
    document.getElementById('instructorId').value = instructor.id;
    
    // Split name if first/last not explicitly stored (migration support)
    if (!instructor.firstName || !instructor.lastName) {
        // Fallback crude parser: Last, First Middle
        const parts = instructor.name.split(',');
        if (parts.length > 0) document.querySelector('[name="lastName"]').value = parts[0].trim();
        if (parts.length > 1) {
            const firstMiddle = parts[1].trim().split(' ');
            document.querySelector('[name="firstName"]').value = firstMiddle[0];
            if (firstMiddle.length > 1) document.querySelector('[name="middleName"]').value = firstMiddle.slice(1).join(' ');
        }
    } else {
        document.querySelector('[name="lastName"]').value = instructor.lastName || '';
        document.querySelector('[name="firstName"]').value = instructor.firstName || '';
        document.querySelector('[name="middleName"]').value = instructor.middleName || '';
    }

    document.querySelector('[name="department"]').value = instructor.department || '';
    document.querySelector('[name="college"]').value = instructor.college || '';
    document.querySelector('[name="position"]').value = instructor.title || '';
    
    // Contact
    if (instructor.contact) {
        // Check for new structure or fallback
        if (instructor.contact.mode) {
             document.querySelector('[name="contactMode"]').value = instructor.contact.mode;
             document.querySelector('[name="contactInfo"]').value = instructor.contact.info;
        } else {
            // Fallback logic
            if (instructor.contact.email) {
                document.querySelector('[name="contactMode"]').value = 'Email';
                document.querySelector('[name="contactInfo"]').value = instructor.contact.email;
            } else if (instructor.contact.phone) {
                document.querySelector('[name="contactMode"]').value = 'SMS';
                document.querySelector('[name="contactInfo"]').value = instructor.contact.phone;
            }
        }
    }

    // Photo Preview
    const previewImage = document.getElementById('previewImage');
    if (instructor.photo) {
        // Check if full path or just filename
        const src = instructor.photo.includes('/') ? instructor.photo : `../../assets/images/placeholders/${instructor.photo}`;
        previewImage.src = src;
        previewImage.style.display = 'block';
    }

    // Schedule
    const scheduleTableBody = document.querySelector('#scheduleTable tbody');
    if (instructor.schedule && instructor.schedule.length > 0) {
        instructor.schedule.forEach(cls => {
            addScheduleRow(cls);
        });
    } else {
        addScheduleRow(); // Add one empty
    }

    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + 'Tab').classList.add('active');
        });
    });

    // Add Row Handler
    document.getElementById('addScheduleRowBtn').addEventListener('click', () => addScheduleRow());

    function addScheduleRow(data = null) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="text" name="subjectCode" class="table-input" required value="${data ? data.subjectCode : ''}"></td>
            <td><input type="text" name="classId" class="table-input" required value="${data ? data.classId : ''}"></td>
            <td><input type="text" name="time" class="table-input" required value="${data ? data.time : ''}"></td>
            <td><input type="text" name="room" class="table-input" value="${data ? (data.room || '') : ''}"></td>
            <td><button type="button" class="btn-delete-row" onclick="this.closest('tr').remove()">×</button></td>
        `;
        scheduleTableBody.appendChild(row);
    }

    // Photo Input Handler
    const photoInput = document.getElementById('photoInput');
    const uploadBtn = document.getElementById('uploadPhotoBtn');
    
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

    // Submit Handler
    const form = document.getElementById('instructorForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const lastName = formData.get('lastName').trim();
        const firstName = formData.get('firstName').trim();
        const middleName = formData.get('middleName').trim();

        // Update basic info
        instructor.lastName = lastName;
        instructor.firstName = firstName;
        instructor.middleName = middleName;
        instructor.name = `${lastName}, ${firstName} ${middleName}`.trim();
        instructor.department = formData.get('department');
        instructor.college = formData.get('college');
        instructor.title = formData.get('position');

        // Update Contact
        instructor.contact = {
            mode: formData.get('contactMode'),
            info: formData.get('contactInfo'),
            email: formData.get('contactMode') === 'Email' ? formData.get('contactInfo') : "",
            phone: formData.get('contactMode') === 'SMS' ? formData.get('contactInfo') : ""
        };

        // Update Photo (if changed)
        if (photoInput.files && photoInput.files[0]) {
            instructor.photo = photoInput.files[0].name;
        }

        // Update Schedule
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
        instructor.schedule = schedule;

        try {
            DataService.save(instructor);
            alert('Instructor updated successfully!');
            window.location.href = 'view-instructors.html';
        } catch (err) {
            console.error(err);
            alert('Error updating instructor.');
        }
    });
});