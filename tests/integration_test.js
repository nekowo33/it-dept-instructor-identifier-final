const fs = require('fs');
const path = require('path');

// Mock localStorage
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

// Mock window and global objects
global.window = {};
global.localStorage = localStorageMock;
global.console = console; // Use real console

// Read the data.js file
const dataJsPath = path.join(__dirname, '../assets/js/data.js');
const dataJsContent = fs.readFileSync(dataJsPath, 'utf8');

console.log('--- Starting Integration Test ---');

try {
    // execute the script
    eval(dataJsContent);

    // Verify DataService is exposed
    if (!window.DataService) {
        throw new Error('DataService is not exposed on window object.');
    }
    console.log('PASS: DataService exposed.');

    // Verify localStorage population
    const storedData = localStorage.getItem('uep_it_data');
    if (!storedData) {
        throw new Error('localStorage "uep_it_data" is empty.');
    }
    console.log('PASS: localStorage populated.');

    const parsedData = JSON.parse(storedData);
    console.log(`PASS: Found ${parsedData.length} records.`);

    // Verify specific record (e.g., Alig)
    const alig = parsedData.find(i => i.id === 'alig-kristel-jean');
    if (alig && alig.name === 'Alig, Kristel Jean' && alig.corCode === 'B.PTL7') {
         console.log('PASS: Record verification successful (Alig, Kristel Jean).');
    } else {
        throw new Error('Record verification failed for Alig, Kristel Jean.');
    }

    // Verify getById
    const abuke = window.DataService.getById('abuke-mar-riel');
    if (abuke && abuke.name === 'Abuke, Mar Riel') {
        console.log('PASS: getById successful.');
    } else {
        throw new Error('getById failed for abuke-mar-riel.');
    }

    // Verify schedule structure
    if (alig.schedule.length > 0 && alig.schedule[0].subjectCode) {
         console.log('PASS: Schedule structure looks correct.');
    } else {
         throw new Error('Schedule structure verification failed.');
    }

    // --- CRUD TESTS ---

    // 1. Test SAVE (Create)
    const newInstructor = {
        id: 'test-user',
        name: 'Test User',
        schedule: []
    };
    window.DataService.save(newInstructor);
    const retrievedNew = window.DataService.getById('test-user');
    if (retrievedNew && retrievedNew.name === 'Test User') {
        console.log('PASS: DataService.save() [Create] successful.');
    } else {
        throw new Error('DataService.save() [Create] failed.');
    }

    // 2. Test SAVE (Update)
    newInstructor.name = 'Test User Updated';
    window.DataService.save(newInstructor);
    const retrievedUpdated = window.DataService.getById('test-user');
    if (retrievedUpdated && retrievedUpdated.name === 'Test User Updated') {
        console.log('PASS: DataService.save() [Update] successful.');
    } else {
        throw new Error('DataService.save() [Update] failed.');
    }

    // 3. Test DELETE
    window.DataService.delete('test-user');
    const retrievedDeleted = window.DataService.getById('test-user');
    if (!retrievedDeleted) {
        console.log('PASS: DataService.delete() successful.');
    } else {
        throw new Error('DataService.delete() failed (record still exists).');
    }
    
    console.log('--- Test Complete: SUCCESS ---');

} catch (error) {
    console.error('--- Test Complete: FAILED ---');
    console.error(error);
    process.exit(1);
}
