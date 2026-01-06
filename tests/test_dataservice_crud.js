const fs = require('fs');
const path = require('path');

// Mock LocalStorage
const localStorageMock = (function() {
    let store = {};
    return {
        getItem: function(key) {
            return store[key] || null;
        },
        setItem: function(key, value) {
            store[key] = value.toString();
        },
        removeItem: function(key) {
            delete store[key];
        },
        clear: function() {
            store = {};
        }
    };
})();

global.localStorage = localStorageMock;
global.window = global;

// Load DataService
const dataJsPath = path.join(__dirname, '../assets/js/data.js');
const dataJsContent = fs.readFileSync(dataJsPath, 'utf8');

// Evaluate the code
eval(dataJsContent);

// Tests
console.log('Running DataService Tests...');

// Test 1: Init Subjects
console.log('Test 1: Init Subjects');
DataService.init();
const subjects = DataService.getSubjects();
if (subjects.length > 0 && subjects[0].code === 'CAP101') {
    console.log('PASS: Subjects initialized.');
} else {
    console.error('FAIL: Subjects not initialized correctly.');
    process.exit(1);
}

// Test 2: Add Subject
console.log('Test 2: Add Subject');
const newSubject = { code: 'TEST101', name: 'Test Subject', units: '3', category: 'Lecture' };
DataService.saveSubject(newSubject);
const updatedSubjects = DataService.getSubjects();
const foundSubject = updatedSubjects.find(s => s.code === 'TEST101');
if (foundSubject && foundSubject.name === 'Test Subject') {
    console.log('PASS: Subject added.');
} else {
    console.error('FAIL: Subject not added.');
    process.exit(1);
}

// Test 3: Update Subject
console.log('Test 3: Update Subject');
const updatedSubject = { code: 'TEST101', name: 'Updated Test Subject', units: '3', category: 'Lecture' };
DataService.saveSubject(updatedSubject);
const reUpdatedSubjects = DataService.getSubjects();
const foundUpdatedSubject = reUpdatedSubjects.find(s => s.code === 'TEST101');
if (foundUpdatedSubject && foundUpdatedSubject.name === 'Updated Test Subject') {
    console.log('PASS: Subject updated.');
} else {
    console.error('FAIL: Subject not updated.');
    process.exit(1);
}

// Test 4: Init Classes (Seeded from Instructors)
console.log('Test 4: Init Classes');
const classes = DataService.getClasses();
// We expect classes to be populated now because we extract them from _seedData
if (Array.isArray(classes) && classes.length > 0) {
    console.log(`PASS: Classes initialized with ${classes.length} entries.`);
} else {
    console.error('FAIL: Classes should have been seeded from instructor data.');
    process.exit(1);
}

// Test 5: Add Class
console.log('Test 5: Add Class');
const newClass = { classId: '99999', semester: '1st', academicYear: '2025-2026', subject: 'TEST101' };
DataService.saveClass(newClass);
const updatedClasses = DataService.getClasses();
const foundClass = updatedClasses.find(c => c.classId === '99999');
if (foundClass && foundClass.subject === 'TEST101') {
    console.log('PASS: Class added.');
} else {
    console.error('FAIL: Class not added.');
    process.exit(1);
}

console.log('All Tests Passed!');
