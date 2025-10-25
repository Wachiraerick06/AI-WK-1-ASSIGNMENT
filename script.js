// Course data structure
const coursesData = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Learn the basics of JavaScript programming including variables, functions, and DOM manipulation.",
        duration: "4 hours",
        lessons: [
            { id: 1, title: "Introduction to JavaScript", duration: "30 min", completed: false },
            { id: 2, title: "Variables and Data Types", duration: "45 min", completed: false },
            { id: 3, title: "Functions and Scope", duration: "50 min", completed: false },
            { id: 4, title: "DOM Manipulation", duration: "60 min", completed: false },
            { id: 5, title: "Event Handling", duration: "40 min", completed: false }
        ],
        completed: false
    },
    {
        id: 2,
        title: "CSS Styling Mastery",
        description: "Master CSS styling techniques including flexbox, grid, and responsive design.",
        duration: "6 hours",
        lessons: [
            { id: 1, title: "CSS Basics and Selectors", duration: "45 min", completed: false },
            { id: 2, title: "Flexbox Layout", duration: "60 min", completed: false },
            { id: 3, title: "CSS Grid", duration: "70 min", completed: false },
            { id: 4, title: "Responsive Design", duration: "80 min", completed: false },
            { id: 5, title: "CSS Animations", duration: "50 min", completed: false },
            { id: 6, title: "Advanced Styling", duration: "55 min", completed: false }
        ],
        completed: false
    },
    {
        id: 3,
        title: "React Development",
        description: "Build modern web applications with React, including hooks and state management.",
        duration: "8 hours",
        lessons: [
            { id: 1, title: "React Introduction", duration: "40 min", completed: false },
            { id: 2, title: "Components and Props", duration: "55 min", completed: false },
            { id: 3, title: "State and Lifecycle", duration: "65 min", completed: false },
            { id: 4, title: "React Hooks", duration: "70 min", completed: false },
            { id: 5, title: "Event Handling", duration: "45 min", completed: false },
            { id: 6, title: "Forms and Validation", duration: "60 min", completed: false },
            { id: 7, title: "State Management", duration: "75 min", completed: false },
            { id: 8, title: "Building a Complete App", duration: "90 min", completed: false }
        ],
        completed: false
    },
    {
        id: 4,
        title: "Python for Beginners",
        description: "Start your programming journey with Python, covering syntax, data structures, and basic algorithms.",
        duration: "5 hours",
        lessons: [
            { id: 1, title: "Python Setup and Basics", duration: "35 min", completed: false },
            { id: 2, title: "Variables and Data Types", duration: "40 min", completed: false },
            { id: 3, title: "Control Structures", duration: "50 min", completed: false },
            { id: 4, title: "Functions and Modules", duration: "55 min", completed: false },
            { id: 5, title: "Data Structures", duration: "60 min", completed: false },
            { id: 6, title: "File Handling", duration: "45 min", completed: false }
        ],
        completed: false
    }
];

// Application state
let currentCourse = null;
let courses = [...coursesData]; // Create a copy to work with

// DOM elements
const homePage = document.getElementById('home-page');
const courseDetailPage = document.getElementById('course-detail-page');
const coursesContainer = document.getElementById('courses-container');
const backBtn = document.getElementById('back-btn');
const courseTitle = document.getElementById('course-title');
const courseDescription = document.getElementById('course-description');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const lessonsList = document.getElementById('lessons-list');
const markCompleteBtn = document.getElementById('mark-complete-btn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderCourses();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    backBtn.addEventListener('click', showHomePage);
    markCompleteBtn.addEventListener('click', markCourseComplete);
}

// Render courses on home page
function renderCourses() {
    coursesContainer.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesContainer.appendChild(courseCard);
    });
}

// Create a course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.addEventListener('click', () => showCourseDetail(course.id));
    
    const progress = calculateCourseProgress(course);
    const status = course.completed ? 'completed' : (progress > 0 ? 'in-progress' : 'not-started');
    const statusText = course.completed ? 'Completed' : (progress > 0 ? 'In Progress' : 'Not Started');
    
    card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
            <span class="course-duration">${course.duration}</span>
            <span class="course-status status-${status}">${statusText}</span>
        </div>
    `;
    
    return card;
}

// Show course detail page
function showCourseDetail(courseId) {
    currentCourse = courses.find(course => course.id === courseId);
    
    if (!currentCourse) return;
    
    // Update course details
    courseTitle.textContent = currentCourse.title;
    courseDescription.textContent = currentCourse.description;
    
    // Update progress
    updateCourseProgress();
    
    // Render lessons
    renderLessons();
    
    // Update complete button
    updateCompleteButton();
    
    // Show course detail page
    homePage.classList.remove('active');
    courseDetailPage.classList.add('active');
}

// Render lessons for current course
function renderLessons() {
    lessonsList.innerHTML = '';
    
    currentCourse.lessons.forEach(lesson => {
        const lessonItem = createLessonItem(lesson);
        lessonsList.appendChild(lessonItem);
    });
}

// Create a lesson item element
function createLessonItem(lesson) {
    const item = document.createElement('div');
    item.className = `lesson-item ${lesson.completed ? 'completed' : ''}`;
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'lesson-checkbox';
    checkbox.checked = lesson.completed;
    checkbox.addEventListener('change', () => toggleLesson(lesson.id));
    
    const title = document.createElement('span');
    title.className = 'lesson-title';
    title.textContent = lesson.title;
    
    const duration = document.createElement('span');
    duration.className = 'lesson-duration';
    duration.textContent = lesson.duration;
    
    item.appendChild(checkbox);
    item.appendChild(title);
    item.appendChild(duration);
    
    return item;
}

// Toggle lesson completion
function toggleLesson(lessonId) {
    const lesson = currentCourse.lessons.find(l => l.id === lessonId);
    if (lesson) {
        lesson.completed = !lesson.completed;
        updateCourseProgress();
        updateCompleteButton();
        
        // Update the lesson item appearance
        const lessonItems = document.querySelectorAll('.lesson-item');
        lessonItems.forEach((item, index) => {
            if (currentCourse.lessons[index].id === lessonId) {
                item.classList.toggle('completed', lesson.completed);
            }
        });
    }
}

// Update course progress
function updateCourseProgress() {
    const progress = calculateCourseProgress(currentCourse);
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}% Complete`;
}

// Calculate course progress percentage
function calculateCourseProgress(course) {
    if (!course || !course.lessons.length) return 0;
    
    const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
    return (completedLessons / course.lessons.length) * 100;
}

// Update complete button state
function updateCompleteButton() {
    const progress = calculateCourseProgress(currentCourse);
    const allLessonsCompleted = progress === 100;
    
    markCompleteBtn.disabled = !allLessonsCompleted;
    markCompleteBtn.textContent = currentCourse.completed ? 'Course Completed ✓' : 'Mark Course as Complete';
}

// Mark course as complete
function markCourseComplete() {
    if (currentCourse && !currentCourse.completed) {
        currentCourse.completed = true;
        markCompleteBtn.textContent = 'Course Completed ✓';
        markCompleteBtn.disabled = true;
        
        // Show success message
        showNotification('Course completed successfully! 🎉');
        
        // Update the course in the main array
        const courseIndex = courses.findIndex(c => c.id === currentCourse.id);
        if (courseIndex !== -1) {
            courses[courseIndex] = currentCourse;
        }
    }
}

// Show home page
function showHomePage() {
    courseDetailPage.classList.remove('active');
    homePage.classList.add('active');
    
    // Re-render courses to show updated progress
    renderCourses();
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}
