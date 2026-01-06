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

global.window = {};
global.localStorage = localStorageMock;
global.console = console;

const dataJsPath = path.join(__dirname, '../assets/js/data.js');
const dataJsContent = fs.readFileSync(dataJsPath, 'utf8');

try {
    // Simulate OLD data in localStorage
    const oldData = [{ id: 'abuke-mar-riel', name: 'Abuke, Old', corCode: '' }];
    localStorage.setItem('uep_it_data', JSON.stringify(oldData));
    localStorage.setItem('uep_it_data_version', '1.0'); // Old version or missing

    console.log('--- Simulating Migration ---');
    
    // Eval the script again to trigger init()
    eval(dataJsContent);
    
    // Check if data was updated
    const instructors = window.DataService.getData();
    const version = localStorage.getItem('uep_it_data_version');
    
    if (version !== '1.1') {
        throw new Error(`Migration failed. Version is ${version}, expected 1.1`);
    }

    // Verify Abuke is now correct (from seed)
    const abuke = instructors.find(i => i.id === 'abuke-mar-riel');
    if (abuke && abuke.corCode === 'B.PTL1') {
        console.log('PASS: Data migrated successfully (Abuke has B.PTL1).');
    } else {
        throw new Error('Migration failed. Abuke data is still old or incorrect.');
    }
    
    console.log(`Checking codes for ${instructors.length} instructors...`);
    
    const expected = {
        'abuke-mar-riel': 'B.PTL1',
        'acebuche-nikka': 'B.PTL3',
        'alig-kristel-jean': 'B.PTL7',
        'benesisto-rogelio': 'R. BENESISTO',
        'masloc-danilo-isagani': 'D. MASLOC',
        'entico-danny-gem': 'D. ENTICO'
    };

    let pass = true;
    for (const [id, code] of Object.entries(expected)) {
        const inst = instructors.find(i => i.id === id);
        if (!inst) {
            console.error(`FAIL: Instructor ${id} not found.`);
            pass = false;
        } else if (inst.corCode !== code) {
            console.error(`FAIL: Instructor ${id} has code "${inst.corCode}", expected "${code}".`);
            pass = false;
        } else {
            console.log(`PASS: ${inst.name} -> ${inst.corCode}`);
        }
    }
    
    if (pass) {
        console.log('ALL CHECKS PASSED');
    } else {
        process.exit(1);
    }

} catch (e) {
    console.error(e);
    process.exit(1);
}
