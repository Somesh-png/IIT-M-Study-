// Application State - All values start at 0
let appState = {
    courses: [
        {
            id: 1,
            name: "Statistics for Data Science I",
            code: "STAT-101",
            weeklyLectures: 0,
            dailyLectures: 0,
            completedLectures: 0,
            currentWeekCompleted: 0,
            totalWeeks: 12
        },
        {
            id: 2,
            name: "Mathematics for Data Science I",
            code: "MATH-101", 
            weeklyLectures: 0,
            dailyLectures: 0,
            completedLectures: 0,
            currentWeekCompleted: 0,
            totalWeeks: 12
        },
        {
            id: 3,
            name: "Computational Thinking",
            code: "CT-101",
            weeklyLectures: 0,
            dailyLectures: 0,
            completedLectures: 0,
            currentWeekCompleted: 0,
            totalWeeks: 12
        },
        {
            id: 4,
            name: "English I",
            code: "ENG-101",
            weeklyLectures: 0,
            dailyLectures: 0,
            completedLectures: 0,
            currentWeekCompleted: 0,
            totalWeeks: 12
        }
    ],
    importantDates: [
        {
            id: 1,
            name: "Quiz 1",
            date: "2025-10-26",
            syllabus: "Week 1-4",
            type: "quiz"
        },
        {
            id: 2,
            name: "Quiz 2", 
            date: "2025-11-23",
            syllabus: "Week 1-8",
            type: "quiz"
        },
        {
            id: 3,
            name: "End Term Exam",
            date: "2025-12-21",
            syllabus: "Week 1-12",
            type: "exam"
        }
    ],
    badges: [
        {
            id: 1,
            name: "First Steps",
            description: "Complete your first lecture",
            icon: "🎯",
            category: "Getting Started",
            earned: false,
            progress: 0,
            target: 1
        },
        {
            id: 2,
            name: "Consistent Learner",
            description: "Maintain 7-day study streak",
            icon: "🔥",
            category: "Study Streak",
            earned: false,
            progress: 0,
            target: 7
        },
        {
            id: 3,
            name: "Math Master",
            description: "Complete 20 Math lectures",
            icon: "🧮",
            category: "Subject Excellence",
            earned: false,
            progress: 0,
            target: 20
        },
        {
            id: 4,
            name: "Stats Star", 
            description: "Complete 15 Stats lectures",
            icon: "📊",
            category: "Subject Excellence",
            earned: false,
            progress: 0,
            target: 15
        }
    ],
    weeklyAssignments: [
        {week: 1, title: "Assignment 1", subject: "", deadline: "", status: "Not Set"},
        {week: 2, title: "Assignment 2", subject: "", deadline: "", status: "Not Set"},
        {week: 3, title: "Assignment 3", subject: "", deadline: "", status: "Not Set"},
        {week: 4, title: "Assignment 4", subject: "", deadline: "", status: "Not Set"},
        {week: 5, title: "Assignment 5", subject: "", deadline: "", status: "Not Set"},
        {week: 6, title: "Assignment 6", subject: "", deadline: "", status: "Not Set"},
        {week: 7, title: "Assignment 7", subject: "", deadline: "", status: "Not Set"},
        {week: 8, title: "Assignment 8", subject: "", deadline: "", status: "Not Set"},
        {week: 9, title: "Assignment 9", subject: "", deadline: "", status: "Not Set"},
        {week: 10, title: "Assignment 10", subject: "", deadline: "", status: "Not Set"},
        {week: 11, title: "Assignment 11", subject: "", deadline: "", status: "Not Set"},
        {week: 12, title: "Assignment 12", subject: "", deadline: "", status: "Not Set"}
    ],
    userStats: {
        name: "Somesh",
        currentStreak: 0,
        totalBadges: 4,
        earnedBadges: 0,
        totalPoints: 0,
        level: "Bronze",
        startDate: "2025-09-19"
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupBottomNavigation();
    updateCurrentWeek();
    renderDashboard();
    renderWeeklyPlanner();
    renderDailyTracker();
    renderBadges();
    renderAssignments();
    renderCalendar();
    
    // Set current date
    document.getElementById('currentDate').textContent = getCurrentDate();
}

// Bottom Navigation - Fixed
function setupBottomNavigation() {
    const tabLinks = document.querySelectorAll('.tab-link');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetPage = this.getAttribute('data-page');
            
            if (targetPage) {
                // Remove active class from all tabs
                tabLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Show the target page
                showPage(targetPage);
            }
        });
    });
}

function showPage(pageId) {
    console.log('Showing page:', pageId); // Debug log
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    } else {
        console.error('Page not found:', pageId);
    }
}

// Week Calculation
function updateCurrentWeek() {
    const startDate = new Date('2025-09-19');
    const currentDate = new Date();
    const diffTime = currentDate - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const currentWeek = Math.max(1, Math.min(12, Math.floor(diffDays / 7) + 1));
    
    document.getElementById('currentWeek').textContent = currentWeek;
}

// Dashboard Functions
function renderDashboard() {
    updateDashboardStats();
    renderUpcomingAssignments();
    renderImportantDates();
}

function updateDashboardStats() {
    const weeklyTarget = appState.courses.reduce((sum, course) => sum + course.weeklyLectures, 0);
    const completedLectures = appState.courses.reduce((sum, course) => sum + course.completedLectures, 0);
    
    document.getElementById('weeklyTarget').textContent = weeklyTarget;
    document.getElementById('completedLectures').textContent = completedLectures;
}

function renderUpcomingAssignments() {
    const container = document.getElementById('upcomingAssignments');
    const upcomingAssignments = appState.weeklyAssignments.filter(assignment => 
        assignment.deadline && assignment.status !== "Completed"
    ).sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 3);
    
    if (upcomingAssignments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <h3>No Upcoming Assignments</h3>
                <p>Add assignment deadlines to track your progress</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    upcomingAssignments.forEach(assignment => {
        const daysUntil = calculateDaysUntil(assignment.deadline);
        const assignmentDiv = document.createElement('div');
        assignmentDiv.className = 'upcoming-assignment';
        assignmentDiv.innerHTML = `
            <div class="assignment-info">
                <h4>${assignment.title}</h4>
                <p>${assignment.subject}</p>
            </div>
            <div class="assignment-deadline">
                ${daysUntil} days left
            </div>
        `;
        container.appendChild(assignmentDiv);
    });
}

function renderImportantDates() {
    const container = document.getElementById('importantDates');
    container.innerHTML = '';
    
    appState.importantDates.forEach(date => {
        const daysUntil = calculateDaysUntil(date.date);
        const dateCard = document.createElement('div');
        dateCard.className = 'date-card';
        dateCard.innerHTML = `
            <div class="date-header">
                <div>
                    <div class="date-title">${date.name}</div>
                    <div class="date-syllabus">${date.syllabus}</div>
                </div>
                <div class="countdown">
                    <div class="countdown-number">${daysUntil}</div>
                    <div class="countdown-label">days left</div>
                </div>
            </div>
            <div class="date-info">${formatDate(date.date)}</div>
        `;
        container.appendChild(dateCard);
    });
}

// Weekly Planner Functions
function renderWeeklyPlanner() {
    renderWeeklyInputs();
    renderDailyRequirements();
}

function renderWeeklyInputs() {
    const container = document.getElementById('weeklyInputs');
    container.innerHTML = '';
    
    appState.courses.forEach(course => {
        const inputItem = document.createElement('div');
        inputItem.className = 'weekly-input-item';
        inputItem.innerHTML = `
            <h4>${course.name}</h4>
            <input type="number" class="form-control" id="weekly-${course.id}" 
                   value="${course.weeklyLectures}" min="0" max="50"
                   onchange="updateDailyBreakdown(${course.id})"
                   onclick="event.stopPropagation()">
            <div class="daily-breakdown" id="breakdown-${course.id}">
                Daily requirement: <strong>${Math.ceil(course.weeklyLectures / 5)} lectures/day</strong>
            </div>
        `;
        container.appendChild(inputItem);
    });
}

function updateDailyBreakdown(courseId) {
    const input = document.getElementById(`weekly-${courseId}`);
    const breakdown = document.getElementById(`breakdown-${courseId}`);
    const weeklyLectures = parseInt(input.value) || 0;
    const dailyLectures = Math.ceil(weeklyLectures / 5);
    
    breakdown.innerHTML = `Daily requirement: <strong>${dailyLectures} lectures/day</strong>`;
}

function updateWeeklyTargets() {
    appState.courses.forEach(course => {
        const input = document.getElementById(`weekly-${course.id}`);
        const weeklyLectures = parseInt(input.value) || 0;
        course.weeklyLectures = weeklyLectures;
        course.dailyLectures = Math.ceil(weeklyLectures / 5);
    });
    
    renderDailyRequirements();
    renderDashboard();
    renderDailyTracker();
    
    showNotification("Updated successfully!");
}

function renderDailyRequirements() {
    const container = document.getElementById('dailyRequirements');
    container.innerHTML = '';
    
    if (appState.courses.every(course => course.weeklyLectures === 0)) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <h3>No Weekly Targets Set</h3>
                <p>Set your weekly lecture targets above to see daily requirements</p>
            </div>
        `;
        return;
    }
    
    appState.courses.forEach(course => {
        if (course.weeklyLectures > 0) {
            const requirementItem = document.createElement('div');
            requirementItem.className = 'requirement-item';
            requirementItem.innerHTML = `
                <div class="requirement-course">${course.name}</div>
                <div class="requirement-count">${course.dailyLectures} lectures/day</div>
            `;
            container.appendChild(requirementItem);
        }
    });
}

// Daily Tracker Functions
function renderDailyTracker() {
    const container = document.getElementById('dailyTrackerSubjects');
    container.innerHTML = '';
    
    appState.courses.forEach(course => {
        const subjectDiv = document.createElement('div');
        subjectDiv.className = 'tracker-subject';
        
        // Generate lecture checkboxes
        let lecturesHtml = '';
        if (course.weeklyLectures > 0) {
            for (let i = 1; i <= course.weeklyLectures; i++) {
                const isCompleted = i <= course.completedLectures;
                lecturesHtml += `
                    <div class="lecture-item ${isCompleted ? 'completed' : ''}">
                        <input type="checkbox" class="lecture-checkbox" 
                               id="lecture-${course.id}-${i}" 
                               ${isCompleted ? 'checked' : ''} 
                               onchange="toggleLecture(${course.id}, ${i})"
                               onclick="event.stopPropagation()">
                        <label class="lecture-label" for="lecture-${course.id}-${i}">
                            Lecture ${i}
                        </label>
                    </div>
                `;
            }
        } else {
            lecturesHtml = '<p class="empty-state">Set weekly targets in Weekly Planner to track lectures</p>';
        }
        
        subjectDiv.innerHTML = `
            <div class="tracker-subject-header">
                <div class="tracker-subject-name">${course.name}</div>
                <div class="tracker-subject-progress">
                    ${course.completedLectures}/${course.weeklyLectures} lectures completed
                </div>
            </div>
            <div class="tracker-lectures">
                ${lecturesHtml}
            </div>
        `;
        
        container.appendChild(subjectDiv);
    });
}

function toggleLecture(courseId, lectureNumber) {
    const course = appState.courses.find(c => c.id === courseId);
    const checkbox = document.getElementById(`lecture-${courseId}-${lectureNumber}`);
    
    if (checkbox.checked) {
        // Check if we're not exceeding the weekly target
        if (course.completedLectures >= course.weeklyLectures) {
            checkbox.checked = false;
            alert(`Cannot exceed weekly target of ${course.weeklyLectures} lectures for ${course.name}`);
            return;
        }
        
        // Mark lecture as completed
        course.completedLectures = Math.max(course.completedLectures, lectureNumber);
        
        // Update progress for badges
        updateBadgeProgress();
        
        // First lecture badge
        if (course.completedLectures === 1 && appState.badges[0].progress === 0) {
            appState.badges[0].progress = 1;
            appState.badges[0].earned = true;
            appState.userStats.earnedBadges++;
            showNotification("🎯 Badge Earned: First Steps!");
        }
        
        showNotification("Lecture marked as completed!");
    } else {
        // Uncheck lecture (reduce completed count if it was the highest)
        if (lectureNumber === course.completedLectures) {
            course.completedLectures = Math.max(0, lectureNumber - 1);
        }
        showNotification("Lecture unmarked!");
    }
    
    // Re-render to update the UI
    renderDailyTracker();
    renderDashboard();
    renderBadges();
}

// Assignment Functions
function renderAssignments() {
    const container = document.getElementById('assignmentsList');
    const setAssignments = appState.weeklyAssignments.filter(assignment => 
        assignment.deadline && assignment.subject
    );
    
    if (setAssignments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <h3>No Assignment Deadlines Set</h3>
                <p>Click "Add Deadline" to track your assignment due dates</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    setAssignments.sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).forEach(assignment => {
        const daysUntil = calculateDaysUntil(assignment.deadline);
        const isOverdue = daysUntil < 0;
        
        const assignmentCard = document.createElement('div');
        assignmentCard.className = 'assignment-card';
        assignmentCard.innerHTML = `
            <div class="assignment-card-header">
                <div>
                    <div class="assignment-title">${assignment.title}</div>
                    <div class="assignment-subject">${assignment.subject}</div>
                </div>
                <div class="assignment-date">
                    ${isOverdue ? 'Overdue' : `${daysUntil} days left`}
                    <br>
                    <small>${formatDate(assignment.deadline)}</small>
                </div>
            </div>
            <div class="assignment-actions">
                <button class="btn btn--outline btn--sm" onclick="removeAssignment(${assignment.week}); event.stopPropagation();">
                    Remove
                </button>
            </div>
        `;
        container.appendChild(assignmentCard);
    });
}

function showAddAssignmentModal() {
    document.getElementById('addAssignmentModal').classList.remove('hidden');
}

function hideAddAssignmentModal() {
    document.getElementById('addAssignmentModal').classList.add('hidden');
    document.getElementById('addAssignmentForm').reset();
}

function addAssignmentDeadline() {
    const assignmentNumber = document.getElementById('assignmentNumber').value;
    const subject = document.getElementById('assignmentSubject').value;
    const deadline = document.getElementById('assignmentDeadline').value;
    
    if (!assignmentNumber || !subject || !deadline) {
        alert('Please fill in all required fields');
        return;
    }
    
    const assignment = appState.weeklyAssignments.find(a => a.week == assignmentNumber);
    if (assignment) {
        assignment.subject = subject;
        assignment.deadline = deadline;
        assignment.status = "Set";
    }
    
    hideAddAssignmentModal();
    renderAssignments();
    renderDashboard();
    
    showNotification("Updated successfully!");
}

function removeAssignment(week) {
    const assignment = appState.weeklyAssignments.find(a => a.week === week);
    if (assignment) {
        assignment.subject = "";
        assignment.deadline = "";
        assignment.status = "Not Set";
    }
    
    renderAssignments();
    renderDashboard();
    showNotification("Assignment deadline removed!");
}

// Achievement Functions
function renderBadges() {
    const container = document.getElementById('badgesGrid');
    container.innerHTML = '';
    
    // Update achievement stats
    document.getElementById('totalPoints').textContent = appState.userStats.totalPoints;
    document.getElementById('currentLevel').textContent = appState.userStats.level;
    document.getElementById('earnedBadgesCount').textContent = appState.userStats.earnedBadges;
    document.getElementById('currentStreak').textContent = appState.userStats.currentStreak;
    
    appState.badges.forEach(badge => {
        const badgeCard = document.createElement('div');
        badgeCard.className = `badge-card ${badge.earned ? 'earned' : ''}`;
        
        let progressHtml = '';
        if (!badge.earned) {
            const progressPercentage = Math.round((badge.progress / badge.target) * 100);
            progressHtml = `
                <div class="badge-progress">
                    <div class="badge-progress-fill" style="width: ${progressPercentage}%"></div>
                </div>
                <div class="badge-progress-text">${badge.progress}/${badge.target}</div>
            `;
        }
        
        badgeCard.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-description">${badge.description}</div>
            ${progressHtml}
        `;
        
        container.appendChild(badgeCard);
    });
}

function updateBadgeProgress() {
    // Update Math Master badge
    const mathCourse = appState.courses.find(c => c.name.includes('Mathematics'));
    if (mathCourse) {
        appState.badges[2].progress = mathCourse.completedLectures;
        if (appState.badges[2].progress >= 20 && !appState.badges[2].earned) {
            appState.badges[2].earned = true;
            appState.userStats.earnedBadges++;
            showNotification("🧮 Badge Earned: Math Master!");
        }
    }
    
    // Update Stats Star badge
    const statsCourse = appState.courses.find(c => c.name.includes('Statistics'));
    if (statsCourse) {
        appState.badges[3].progress = statsCourse.completedLectures;
        if (appState.badges[3].progress >= 15 && !appState.badges[3].earned) {
            appState.badges[3].earned = true;
            appState.userStats.earnedBadges++;
            showNotification("📊 Badge Earned: Stats Star!");
        }
    }
}

// Calendar Functions
function renderCalendar() {
    const container = document.getElementById('calendarDates');
    container.innerHTML = '';
    
    appState.importantDates.forEach(date => {
        const daysUntil = calculateDaysUntil(date.date);
        const dateItem = document.createElement('div');
        dateItem.className = 'calendar-date-item';
        dateItem.innerHTML = `
            <div class="date-item-info">
                <h4>${date.name}</h4>
                <p>${date.syllabus} • ${formatDate(date.date)}</p>
            </div>
            <div class="date-item-countdown">
                ${daysUntil} days
            </div>
        `;
        container.appendChild(dateItem);
    });
}

function openGoogleCalendar() {
    window.open('https://calendar.google.com', '_blank');
}

// Reset Functions
function showResetConfirmation() {
    document.getElementById('resetConfirmationModal').classList.remove('hidden');
}

function hideResetConfirmation() {
    document.getElementById('resetConfirmationModal').classList.add('hidden');
}

function resetAllData() {
    // Reset courses
    appState.courses.forEach(course => {
        course.weeklyLectures = 0;
        course.dailyLectures = 0;
        course.completedLectures = 0;
        course.currentWeekCompleted = 0;
    });
    
    // Reset badges
    appState.badges.forEach(badge => {
        badge.earned = false;
        badge.progress = 0;
    });
    
    // Reset assignments
    appState.weeklyAssignments.forEach(assignment => {
        assignment.subject = "";
        assignment.deadline = "";
        assignment.status = "Not Set";
    });
    
    // Reset user stats
    appState.userStats.currentStreak = 0;
    appState.userStats.earnedBadges = 0;
    appState.userStats.totalPoints = 0;
    appState.userStats.level = "Bronze";
    
    hideResetConfirmation();
    
    // Re-render all components
    renderDashboard();
    renderWeeklyPlanner();
    renderDailyTracker();
    renderBadges();
    renderAssignments();
    
    showNotification("All data has been reset successfully!");
}

// Utility Functions
function showNotification(message) {
    const notification = document.getElementById('successNotification');
    const messageEl = document.getElementById('successMessage');
    
    messageEl.textContent = message;
    notification.classList.remove('hidden');
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

function getCurrentDate() {
    const today = new Date();
    return today.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

function calculateDaysUntil(dateString) {
    const targetDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);
    
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
    }
});

// Handle form submissions
document.addEventListener('submit', function(e) {
    e.preventDefault();
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const visibleModal = document.querySelector('.modal:not(.hidden)');
        if (visibleModal) {
            visibleModal.classList.add('hidden');
        }
    }
});

// Prevent text selection on double click
document.addEventListener('selectstart', function(e) {
    if (e.target.closest('.tab-link') || e.target.closest('.btn') || e.target.closest('.stat-card')) {
        e.preventDefault();
    }
});