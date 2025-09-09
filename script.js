
// Drukains Today JavaScript (Demo Version)

// Global variables
let currentUser = null;
let currentSection = 'home';

// Mock User Database
const MOCK_USERS = {
    'admin': { username: 'admin', password: 'admin123', first_name: 'Admin', last_name: 'User', role: 'admin', grade_level: 'N/A' },
    'teacher_lang': { username: 'teacher_lang', password: 'teacher123', first_name: 'Language', last_name: 'Teacher', role: 'language_teacher', grade_level: 'N/A' },
    'teacher_math': { username: 'teacher_math', password: 'teacher123', first_name: 'Math', last_name: 'Teacher', role: 'regular_teacher', grade_level: 'N/A' },
    'student1': { username: 'student1', password: 'student123', first_name: 'First', last_name: 'Student', role: 'student', grade_level: 'Grade 5' },
    'parent1': { username: 'parent1', password: 'parent123', first_name: 'First', last_name: 'Parent', role: 'parent', grade_level: 'N/A' }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if a user is already logged in (e.g., from session storage)
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        showAuthenticatedUI();
        loadHomeContent();
    } else {
        showUnauthenticatedUI();
    }
    hideLoading();
    showSection('home');
});

// Authentication Functions (Mock)
function checkAuthStatus() {
    // This function is now handled by the DOMContentLoaded listener
    // and subsequent login/logout calls.
}

function showAuthenticatedUI() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('user-section').style.display = 'block';
    document.getElementById('user-name').textContent = `${currentUser.first_name} ${currentUser.last_name}`;
    
    // Show navigation items based on user role
    document.getElementById('nav-articles').style.display = 'block';
    document.getElementById('nav-announcements').style.display = 'block';
    document.getElementById('nav-reminders').style.display = 'block';
    
    if (currentUser.role === 'admin') {
        document.getElementById('nav-admin').style.display = 'block';
    } else {
        document.getElementById('nav-admin').style.display = 'none';
    }
    
    // Hide all create buttons by default, then show based on role
    document.getElementById('create-article-btn').style.display = 'none';
    document.getElementById('create-announcement-btn').style.display = 'none';
    document.getElementById('create-reminder-btn').style.display = 'none';

    if (currentUser.role === 'admin' || currentUser.role === 'language_teacher') {
        document.getElementById('create-article-btn').style.display = 'block'; // Teachers can submit articles
        document.getElementById('create-announcement-btn').style.display = 'block';
        document.getElementById('create-reminder-btn').style.display = 'block';
    }
}

function showUnauthenticatedUI() {
    document.getElementById('auth-section').style.display = 'block';
    document.getElementById('user-section').style.display = 'none';
    
    // Hide navigation items
    document.getElementById('nav-articles').style.display = 'none';
    document.getElementById('nav-announcements').style.display = 'none';
    document.getElementById('nav-reminders').style.display = 'none';
    document.getElementById('nav-admin').style.display = 'none';
    
    // Hide create buttons
    document.getElementById('create-article-btn').style.display = 'none';
    document.getElementById('create-announcement-btn').style.display = 'none';
    document.getElementById('create-reminder-btn').style.display = 'none';
    
    loadPublicContent();
}

function login() {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = MOCK_USERS[username];

    if (user && user.password === password) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser)); // Simulate session
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        showAlert('Login successful!', 'success');
        showAuthenticatedUI();
        loadHomeContent();
        showSection('home');
        document.getElementById('loginForm').reset();
    } else {
        showAlert('Invalid username or password', 'danger');
    }
}

function register() {
    const formData = {
        first_name: document.getElementById('regFirstName').value,
        last_name: document.getElementById('regLastName').value,
        username: document.getElementById('regUsername').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        role: document.getElementById('regRole').value,
        grade_level: document.getElementById('regGradeLevel').value
    };
    
    // Basic validation
    for (const [key, value] of Object.entries(formData)) {
        if (!value) {
            showAlert(`Please fill in ${key.replace('_', ' ')}`, 'danger');
            return;
        }
    }

    if (MOCK_USERS[formData.username]) {
        showAlert('Username already exists. Please choose another.', 'danger');
        return;
    }

    // Add to mock users (in a real app, this would be database)
    MOCK_USERS[formData.username] = formData;
    showAlert('Registration successful! Please login.', 'success');
    bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
    document.getElementById('registerForm').reset();
    setTimeout(() => {
        showLoginModal();
    }, 1000);
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser'); // Clear simulated session
    showAlert('Logged out successfully', 'info');
    showUnauthenticatedUI();
    showSection('home');
}

// Content Loading Functions (Mocked where API calls were)
async function loadHomeContent() {
    // Mock data for principal's note, recent articles, reminders
    const mockPrincipalNote = { title: 'Welcome to Drukains Today!', content: 'A platform for school news, announcements, and articles. Stay updated with the latest happenings!', updated_at: new Date().toISOString() };
    const mockArticles = [
        { id: 'art1', title: 'Annual Sports Day Highlights', content: 'Students showcased their athletic prowess...', author_name: 'Admin User', created_at: new Date().toISOString() },
        { id: 'art2', title: 'Science Fair Innovations', content: 'Our young scientists presented groundbreaking projects...', author_name: 'Language Teacher', created_at: new Date().toISOString() },
        { id: 'art3', title: 'Art Exhibition Success', content: 'The school art exhibition was a vibrant display...', author_name: 'Math Teacher', created_at: new Date().toISOString() }
    ];
    const mockReminders = [
        { id: 'rem1', title: 'Parent-Teacher Meeting', content: 'Scheduled for Oct 15th.', created_at: new Date().toISOString() },
        { id: 'rem2', title: 'School Holiday', content: 'Oct 26th is a school holiday.', created_at: new Date().toISOString() }
    ];

    document.getElementById('principal-note').innerHTML = `
        <h6>${mockPrincipalNote.title}</h6>
        <p>${mockPrincipalNote.content.replace(/\n/g, '<br>')}</p>
        <small class="text-muted">Updated: ${new Date(mockPrincipalNote.updated_at).toLocaleDateString()}</small>
    `;
    document.getElementById('recent-news').innerHTML = mockArticles.map(article => `
        <div class="mb-3">
            <h6>${article.title}</h6>
            <p class="text-muted small">${article.content.substring(0, 150)}...</p>
            <small class="text-muted">By ${article.author_name} • ${new Date(article.created_at).toLocaleDateString()}</small>
        </div>
    `).join('<hr>');
    document.getElementById('important-reminders').innerHTML = mockReminders.map(reminder => `
        <div class="mb-2">
            <strong>${reminder.title}</strong>
            <p class="small mb-1">${reminder.content}</p>
            <small class="text-muted">${new Date(reminder.created_at).toLocaleDateString()}</small>
        </div>
    `).join('<hr>');

    if (currentUser) {
        loadMonthlyWinners(); // This will still try to fetch from API_BASE, will fail gracefully
    }
}

function loadPublicContent() {
    document.getElementById('principal-note').innerHTML = '<p class="text-muted">Please login to view content.</p>';
    document.getElementById('recent-news').innerHTML = '<p class="text-muted">Please login to view content.</p>';
    document.getElementById('important-reminders').innerHTML = '<p class="text-muted">Please login to view content.</p>';
}

// The following functions will still attempt to make API calls, but will fail gracefully
// as API_BASE is not defined in this demo script. This is expected for a static demo.

async function loadMonthlyWinners() {
    // This function will still try to fetch from API_BASE, will fail gracefully
    try {
        const response = await fetch(`/api/posts/winners`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.winners && data.winners.length > 0) {
            document.getElementById('winners-card').style.display = 'block';
            document.getElementById('monthly-winners').innerHTML = data.winners.map(winner => `
                <div class="mb-2">
                    <div class="d-flex justify-content-between align-items-center">
                        <strong>${winner.post_title}</strong>
                        <span class="badge bg-success">${winner.vote_count} votes</span>
                    </div>
                    <small class="text-muted">By ${winner.post_author} • ${winner.grade_level.toUpperCase()}</small>
                </div>
            `).join('<hr>');
        }
    } catch (error) {
        console.error('Error loading monthly winners (expected in demo):', error);
        document.getElementById('winners-card').style.display = 'none'; // Hide if API fails
    }
}

async function loadArticles() {
    // This function will still try to fetch from API_BASE, will fail gracefully
    try {
        const topResponse = await fetch(`/api/posts/top-articles`, {
            credentials: 'include'
        });
        const topData = await topResponse.json();
        
        if (topData.top_articles && topData.top_articles.length > 0) {
            document.getElementById('top-articles').innerHTML = topData.top_articles.map(article => 
                createPostCard(article, true)
            ).join('');
        } else {
            document.getElementById('top-articles').innerHTML = '<p class="text-muted">No articles have been voted on this month.</p>';
        }
        
        const allResponse = await fetch(`/api/posts?type=article`, {
            credentials: 'include'
        });
        const allData = await allResponse.json();
        
        if (allData.posts && allData.posts.length > 0) {
            document.getElementById('all-articles').innerHTML = allData.posts.map(article => 
                createPostCard(article, true)
            ).join('');
        } else {
            document.getElementById('all-articles').innerHTML = '<p class="text-muted">No articles available.</p>';
        }
        
    } catch (error) {
        console.error('Error loading articles (expected in demo):', error);
        document.getElementById('top-articles').innerHTML = '<p class="text-danger">Error loading articles.</p>';
        document.getElementById('all-articles').innerHTML = '<p class="text-danger">Error loading articles.</p>';
    }
}

async function loadAnnouncements() {
    // This function will still try to fetch from API_BASE, will fail gracefully
    try {
        const response = await fetch(`/api/posts?type=announcement`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.posts && data.posts.length > 0) {
            document.getElementById('announcements-content').innerHTML = data.posts.map(post => 
                createPostCard(post, false)
            ).join('');
        } else {
            document.getElementById('announcements-content').innerHTML = '<p class="text-muted">No announcements available.</p>';
        }
    } catch (error) {
        console.error('Error loading announcements (expected in demo):', error);
        document.getElementById('announcements-content').innerHTML = '<p class="text-danger">Error loading announcements.</p>';
    }
}

async function loadReminders() {
    // This function will still try to fetch from API_BASE, will fail gracefully
    try {
        const response = await fetch(`/api/posts?type=reminder`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        if (data.posts && data.posts.length > 0) {
            document.getElementById('reminders-content').innerHTML = data.posts.map(post => 
                createPostCard(post, false)
            ).join('');
        } else {
            document.getElementById('reminders-content').innerHTML = '<p class="text-muted">No reminders available.</p>';
        }
    } catch (error) {
        console.error('Error loading reminders (expected in demo):', error);
        document.getElementById('reminders-content').innerHTML = '<p class="text-danger">Error loading reminders.</p>';
    }
}

async function loadAdminContent() {
    // This function will still try to fetch from API_BASE, will fail gracefully
    if (!currentUser || currentUser.role !== 'admin') {
        document.getElementById('admin-section').innerHTML = '<p class="text-danger">Access denied.</p>';
        return;
    }
    
    try {
        const statsResponse = await fetch(`/api/admin/stats`, {
            credentials: 'include'
        });
        const statsData = await statsResponse.json();
        
        if (statsData.stats) {
            document.getElementById('total-users').textContent = statsData.stats.total_users;
            document.getElementById('total-posts').textContent = statsData.stats.total_posts;
            document.getElementById('total-votes').textContent = statsData.stats.total_votes;
            document.getElementById('active-users').textContent = statsData.stats.active_users;
        }
        
        const usersResponse = await fetch(`/api/admin/users`, {
            credentials: 'include'
        });
        const usersData = await usersResponse.json();
        
        if (usersData.users) {
            document.getElementById('user-management').innerHTML = usersData.users.map(user => `
                <div class="user-item">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${user.first_name} ${user.last_name}</strong>
                            <br>
                            <small class="text-muted">${user.username} • ${user.email}</small>
                            <br>
                            <span class="badge role-badge">${user.role}</span>
                            <span class="badge grade-badge">${user.grade_level}</span>
                        </div>
                        <div>
                            <button class="btn btn-sm btn-outline-primary" onclick="editUser(${user.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            ${user.id !== currentUser.id ? `
                                <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        const postsResponse = await fetch(`/api/admin/posts/all`, {
            credentials: 'include'
        });
        const postsData = await postsResponse.json();
        
        if (postsData.posts) {
            document.getElementById('content-management').innerHTML = postsData.posts.map(post => `
                <div class="post-item">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${post.title}</strong>
                            <br>
                            <small class="text-muted">By ${post.author_name} • ${new Date(post.created_at).toLocaleDateString()}</small>
                        </div>
                        <div>
                            <button class="btn btn-sm btn-outline-primary" onclick="editPost(${post.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deletePost(${post.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

    } catch (error) {
        console.error('Error loading admin content (expected in demo):', error);
        document.getElementById('admin-section').innerHTML = '<p class="text-danger">Error loading admin content or API not available.</p>';
    }
}

// Mock functions for create/edit/delete (these would normally interact with backend)
function showCreatePostModal(type) {
    showAlert(`Create ${type} functionality is for demo purposes. No actual post will be created.`, 'info');
    // In a real app, this would open a modal for post creation
}

function editUser(userId) {
    showAlert(`Editing user ${userId} is for demo purposes. No actual changes will be saved.`, 'info');
}

function deleteUser(userId) {
    showAlert(`Deleting user ${userId} is for demo purposes. No actual changes will be saved.`, 'info');
}

function editPost(postId) {
    showAlert(`Editing post ${postId} is for demo purposes. No actual changes will be saved.`, 'info');
}

function deletePost(postId) {
    showAlert(`Deleting post ${postId} is for demo purposes. No actual changes will be saved.`, 'info');
}

// Helper function to show alerts
function showAlert(message, type) {
    const alertPlaceholder = document.getElementById('alert-placeholder');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    alertPlaceholder.append(wrapper);
    setTimeout(() => wrapper.remove(), 5000); // Remove alert after 5 seconds
}

// Show/Hide Sections
function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(`${sectionId}-section`).style.display = 'block';
    currentSection = sectionId;

    // Load content dynamically when section is shown
    if (sectionId === 'articles') {
        loadArticles();
    } else if (sectionId === 'announcements') {
        loadAnnouncements();
    } else if (sectionId === 'reminders') {
        loadReminders();
    } else if (sectionId === 'admin') {
        loadAdminContent();
    }
}

// Modals
function showLoginModal() {
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    loginModal.show();
}

function showRegisterModal() {
    const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
    registerModal.show();
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// Mock createPostCard function for demo
function createPostCard(post, showVoteButton = false) {
    const isStudent = currentUser && currentUser.role === 'student';
    const voteButtonHtml = showVoteButton && isStudent ? `
        <button class="btn btn-primary vote-btn" onclick="votePost('${post.id}')">
            <i class="fas fa-thumbs-up me-1"></i> Vote
        </button>
    ` : '';

    const voteCountHtml = showVoteButton ? `
        <span class="badge bg-secondary vote-count">${post.vote_count || 0} votes</span>
    ` : '';

    return `
        <div class="card post-card" id="post-card-${post.id}">
            <div class="card-body">
                <h5 class="card-title post-title">${post.title}</h5>
                <p class="post-meta">By ${post.author_name} • ${new Date(post.created_at).toLocaleDateString()}</p>
                <p class="card-text post-content">${post.content.substring(0, 200)}...</p>
                <div class="post-actions">
                    ${voteButtonHtml}
                    ${voteCountHtml}
                </div>
            </div>
        </div>
    `;
}

// Mock votePost function for demo
function votePost(postId) {
    if (!currentUser) {
        showAlert('Please login to vote.', 'info');
        return;
    }
    showAlert(`Voting for post ${postId} is for demo purposes. No actual vote will be recorded.`, 'info');
    // In a real app, this would send a vote to the backend
}


