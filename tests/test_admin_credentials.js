// Test Admin Login Logic
const fs = require('fs');
const path = require('path');

// Mocks
const listeners = {};
const elements = {};

global.document = {
    addEventListener: (event, callback) => {
        if (event === 'DOMContentLoaded') callback();
    },
    getElementById: (id) => {
        if (!elements[id]) {
            elements[id] = {
                value: '',
                textContent: '',
                classList: {
                    add: () => {},
                    remove: () => {}
                },
                addEventListener: (event, callback) => {
                    listeners[id] = listeners[id] || {};
                    listeners[id][event] = callback;
                }
            };
        }
        return elements[id];
    }
};

global.sessionStorage = {
    _store: {},
    setItem: function(k, v) { this._store[k] = v; },
    getItem: function(k) { return this._store[k]; }
};

global.window = {
    location: { href: '' }
};

// Load Admin Login Script
const scriptPath = path.join(__dirname, '../assets/js/admin/admin-login.js');
const scriptContent = fs.readFileSync(scriptPath, 'utf8');

// Helper to simulate login
function attemptLogin(username, password) {
    const userInput = document.getElementById('username');
    const passInput = document.getElementById('password');
    const form = document.getElementById('adminLoginForm');
    
    userInput.value = username;
    passInput.value = password;
    
    // Trigger submit
    listeners['adminLoginForm']['submit']({ preventDefault: () => {} });
}

// EXECUTE
console.log('--- Testing Admin Login Logic ---');
eval(scriptContent);

// Test 1: Invalid Credentials
console.log('Test 1: Invalid Credentials');
attemptLogin('wrong', 'pass');
if (document.getElementById('errorMessage').textContent === 'Invalid username or password') {
    console.log('PASS: Error shown for wrong credentials');
} else {
    console.error('FAIL: Error not shown');
}

// Test 2: Correct Credentials
console.log('Test 2: Correct Credentials');
attemptLogin('admin', 'admin123');
if (window.location.href === 'dashboard.html' && sessionStorage.getItem('adminLoggedIn') === 'true') {
    console.log('PASS: Redirected and session stored');
} else {
    console.error(`FAIL: Redirect or session failed. Location: ${window.location.href}`);
}
