// Test for DataService Reset and Corruption Check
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

console.log('--- Simulating User Issue ---');

// 1. Initial State (Seeded)
DataService.init();
let classes = DataService.getClasses();
console.log(`Initial class count: ${classes.length}`);

// 2. Simulate Adding a Class (as per user story)
console.log('Adding new class...');
DataService.saveClass({
    classId: '99999',
    semester: '1st',
    academicYear: '2025-2026',
    subject: 'CC101'
});

classes = DataService.getClasses();
console.log(`Class count after add: ${classes.length}`);

// Check for corruption (ensure all items are valid objects)
const corrupted = classes.find(c => !c || typeof c !== 'object');
if (corrupted) {
    console.error('CRITICAL: Found corrupted class entry!', corrupted);
} else {
    console.log('Data integrity check passed.');
}

// 3. Test Reset
console.log('Resetting DataService...');
DataService.resetData();
classes = DataService.getClasses();
console.log(`Class count after reset: ${classes.length}`);

if (classes.length > 100) { // Expecting around 118 seeded classes
    console.log('PASS: Reset restored original data.');
} else {
    console.error('FAIL: Reset did not restore original data.');
}
