
// ==========================================
// 1. APP SETTINGS
// ==========================================

// Name used to store app data in the browser
const STORE_KEY = "habitflow_v1";

// Motivational quotes
const quotes = [
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Motivation gets you going. Habit is what keeps you going.",
        author: "Jim Ryun"
    }
];

// Colors used for habit cards
const colors = {
    violet: "#f0efff",
    blue: "#eaf4ff",
    green: "#e9f8f1",
    orange: "#fff2e7",
    pink: "#fff0f6"
};


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

// Select one HTML element
function $(selector) {
    return document.querySelector(selector);
}

// Select multiple HTML elements
function $$(selector) {
    return document.querySelectorAll(selector);
}


// ==========================================
// 3. APP VARIABLES
// ==========================================

// Load previously saved data
let data = loadData();

// Selected habit icon and color
let selectedIcon = "📚";
let selectedColor = "violet";

// Other app settings
let editingId = null;
let currentFilter = "all";
let period = "week";
let featuredQuote = 0;
let reminderTimer = null;


// ==========================================
// 4. LOAD DATA FROM LOCAL STORAGE
// ==========================================

function loadData() {

    // Get saved data from browser
    const savedData = localStorage.getItem(STORE_KEY);

    // If data exists, convert JSON into JavaScript
    if (savedData) {

        try {
            return JSON.parse(savedData);

        } catch (error) {
            console.log("Unable to load saved data");
        }
    }

    // Default data for a new user
    return {
        habits: [],
        favorites: [],
        theme: "light",
        reminderTime: "20:00",
        reminders: false
    };
}


// ==========================================
// 5. SAVE DATA TO LOCAL STORAGE
// ==========================================

function save() {

    // Convert JavaScript data into JSON text
    const jsonData = JSON.stringify(data);

    // Save data in the browser
    localStorage.setItem(STORE_KEY, jsonData);
}


// ==========================================
// 6. GENERATE UNIQUE HABIT ID
// ==========================================

function uid() {

    // Generate a random ID for every habit
    return Math.random().toString(36).slice(2, 10);
}
