// Socket.io client connection
const socket = io();

// Global state
let username = `User${Math.floor(Math.random() * 1000)}`;
let currentTab = 'html';
let educationalData = {};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadTemplates();
    setupFAQAccordion();
    setupEditorTabs();
    loadEducationalTopics();
    runCode(); // Initial preview render
});

// Initialize application
function initializeApp() {
    // Join chat
    socket.emit('user:join', username);
    
    // Socket event listeners
    socket.on('user:joined', (data) => {
        updateActiveUsers(data.totalUsers);
        addSystemMessage(`${data.username} joined the chat`);
    });
    
    socket.on('user:left', (data) => {
        updateActiveUsers(data.totalUsers);
        addSystemMessage(`${data.username} left the chat`);
    });
    
    socket.on('chat:message', (message) => {
        addChatMessage(message);
    });
    
    socket.on('chat:history', (messages) => {
        messages.forEach(msg => addChatMessage(msg, false));
    });
    
    socket.on('answer:response', (data) => {
        displayAnswer(data.question, data.answer);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active users count
function updateActiveUsers(count) {
    const activeUsersElement = document.getElementById('activeUsers');
    if (activeUsersElement) {
        activeUsersElement.textContent = count;
    }
}

// Chat Functions
function toggleChat() {
    const chatWidget = document.getElementById('chatWidget');
    chatWidget.classList.toggle('active');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        socket.emit('chat:message', {
            username: username,
            message: message,
            type: 'user'
        });
        input.value = '';
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addChatMessage(message, animate = true) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${message.type}`;
    if (!animate) messageDiv.style.animation = 'none';
    
    const time = new Date(message.timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <strong>${message.username}</strong>
            <p>${escapeHtml(message.message)}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addSystemMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message system';
    messageDiv.innerHTML = `
        <div class="message-content" style="background: #f3f4f6; color: #6b7280;">
            <p><em>${text}</em></p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// FAQ Functions
function askQuestion(question) {
    const answerDisplay = document.getElementById('answerDisplay');
    answerDisplay.innerHTML = `
        <h3 style="color: var(--primary-color); margin-bottom: 1rem;">
            <i class="fas fa-question-circle"></i> ${question}
        </h3>
        <div style="color: var(--text-secondary);">
            <i class="fas fa-spinner fa-spin"></i> Getting answer...
        </div>
    `;
    answerDisplay.classList.add('active');
    
    socket.emit('ask:question', { question });
}

function displayAnswer(question, answer) {
    const answerDisplay = document.getElementById('answerDisplay');
    answerDisplay.innerHTML = `
        <h3 style="color: var(--primary-color); margin-bottom: 1rem;">
            <i class="fas fa-question-circle"></i> ${question}
        </h3>
        <p style="color: var(--text-secondary); line-height: 1.8;">
            ${answer}
        </p>
    `;
}

function setupFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Learning Module Functions
function startModule(moduleId) {
    const modules = {
        1: {
            title: 'HTML Basics',
            content: 'Starting HTML tutorial...',
            code: `<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>
<body>
    <h1>Welcome to HTML!</h1>
    <p>This is a paragraph.</p>
    <a href="#">This is a link</a>
</body>
</html>`
        },
        2: {
            title: 'CSS Styling',
            content: 'Starting CSS tutorial...',
            code: `body {
    font-family: Arial, sans-serif;
    background: linear-gradient(to right, #667eea, #764ba2);
    color: white;
    padding: 20px;
}

h1 {
    text-align: center;
    font-size: 3rem;
}`
        },
        3: {
            title: 'JavaScript Fundamentals',
            content: 'Starting JavaScript tutorial...',
            code: `// Interactive button example
const button = document.createElement('button');
button.textContent = 'Click Me!';
button.onclick = () => {
    alert('Hello from JavaScript!');
};
document.body.appendChild(button);`
        }
    };
    
    const module = modules[moduleId];
    if (module) {
        alert(`Starting: ${module.title}\n\nThis would open a detailed tutorial with interactive examples!`);
        
        // Optionally scroll to builder and load example code
        scrollToSection('build');
        
        if (moduleId === 1) {
            document.getElementById('html-editor').value = module.code;
        } else if (moduleId === 2) {
            document.getElementById('css-editor').value = module.code;
        } else if (moduleId === 3) {
            document.getElementById('js-editor').value = module.code;
        }
        
        setTimeout(() => runCode(), 100);
    }
}

// Code Editor Functions
function setupEditorTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });
}

function switchTab(tabName) {
    currentTab = tabName;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Update editors
    document.querySelectorAll('.code-editor').forEach(editor => {
        editor.classList.remove('active');
    });
    document.getElementById(`${tabName}-editor`).classList.add('active');
}

function runCode() {
    const htmlCode = document.getElementById('html-editor').value;
    const cssCode = document.getElementById('css-editor').value;
    const jsCode = document.getElementById('js-editor').value;
    
    const preview = document.getElementById('preview-frame');
    const previewDoc = preview.contentDocument || preview.contentWindow.document;
    
    const fullCode = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${cssCode}</style>
        </head>
        <body>
            ${htmlCode}
            <script>
                try {
                    ${jsCode}
                } catch (e) {
                    document.body.innerHTML += '<div style="background: #fee; color: #c00; padding: 10px; margin: 10px; border-radius: 5px;">Error: ' + e.message + '</div>';
                }
            </script>
        </body>
        </html>
    `;
    
    previewDoc.open();
    previewDoc.write(fullCode);
    previewDoc.close();
}

function resetCode() {
    if (confirm('Reset all code to default? This cannot be undone.')) {
        document.getElementById('html-editor').value = `<!DOCTYPE html>
<html>
<head>
    <title>My First Website</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is my first website.</p>
</body>
</html>`;
        
        document.getElementById('css-editor').value = `body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

h1 {
    text-align: center;
}`;
        
        document.getElementById('js-editor').value = `// Add interactivity here
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded!');
});`;
        
        runCode();
    }
}

function refreshPreview() {
    runCode();
}

function saveProject() {
    const projectName = prompt('Enter a name for your project:');
    
    if (projectName) {
        const htmlCode = document.getElementById('html-editor').value;
        const cssCode = document.getElementById('css-editor').value;
        const jsCode = document.getElementById('js-editor').value;
        
        fetch('/api/save-project', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                projectName,
                html: htmlCode,
                css: cssCode,
                js: jsCode
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(`Project "${projectName}" saved successfully!`);
            }
        })
        .catch(error => {
            console.error('Error saving project:', error);
            alert('Error saving project. Please try again.');
        });
    }
}

// Load Templates
function loadTemplates() {
    fetch('/api/templates')
        .then(response => response.json())
        .then(data => {
            const grid = document.getElementById('templatesGrid');
            grid.innerHTML = data.data.map(template => `
                <div class="template-card" onclick="loadTemplate(${template.id})">
                    <h3>${template.name}</h3>
                    <p>${template.description}</p>
                    <div class="template-tags">
                        ${template.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div style="margin-top: 1rem; font-weight: 600; color: var(--primary-color);">
                        ${template.difficulty}
                    </div>
                </div>
            `).join('');
        })
        .catch(error => console.error('Error loading templates:', error));
}

function loadTemplate(templateId) {
    const templates = {
        1: {
            html: `<!DOCTYPE html>
<html>
<head>
    <title>My Portfolio</title>
</head>
<body>
    <header>
        <h1>John Doe</h1>
        <p>Web Developer</p>
    </header>
    <section>
        <h2>About Me</h2>
        <p>I'm passionate about creating beautiful websites.</p>
    </section>
    <section>
        <h2>My Work</h2>
        <div class="projects">
            <div class="project">Project 1</div>
            <div class="project">Project 2</div>
        </div>
    </section>
</body>
</html>`,
            css: `body {
    font-family: 'Segoe UI', sans-serif;
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
    background: #f5f5f5;
}

header {
    text-align: center;
    padding: 50px 0;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border-radius: 10px;
    margin-bottom: 30px;
}

.projects {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.project {
    background: white;
    padding: 40px;
    border-radius: 10px;
    text-align: center;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}`,
            js: ``
        },
        2: {
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Business Solutions</title>
</head>
<body>
    <nav>
        <div class="logo">BizCorp</div>
        <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Contact</li>
        </ul>
    </nav>
    <section class="hero">
        <h1>Transform Your Business</h1>
        <p>Professional solutions for modern companies</p>
        <button>Get Started</button>
    </section>
</body>
</html>`,
            css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
}

nav {
    display: flex;
    justify-content: space-between;
    padding: 20px 50px;
    background: white;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

nav ul {
    display: flex;
    list-style: none;
    gap: 30px;
}

.hero {
    text-align: center;
    padding: 100px 20px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
}

.hero h1 {
    font-size: 3rem;
    margin-bottom: 20px;
}

button {
    padding: 15px 40px;
    font-size: 1.1rem;
    background: white;
    color: #667eea;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    margin-top: 20px;
}`,
            js: ``
        },
        3: {
            html: `<!DOCTYPE html>
<html>
<head>
    <title>My Blog</title>
</head>
<body>
    <header>
        <h1>My Awesome Blog</h1>
    </header>
    <main>
        <article class="post">
            <h2>First Blog Post</h2>
            <p class="date">January 1, 2025</p>
            <p>Welcome to my blog! This is my first post.</p>
        </article>
    </main>
</body>
</html>`,
            css: `body {
    font-family: Georgia, serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background: #fafafa;
}

header {
    border-bottom: 3px solid #667eea;
    padding-bottom: 20px;
    margin-bottom: 40px;
}

.post {
    background: white;
    padding: 30px;
    margin-bottom: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.date {
    color: #999;
    font-style: italic;
    margin-bottom: 15px;
}`,
            js: ``
        }
    };
    
    const template = templates[templateId];
    if (template) {
        document.getElementById('html-editor').value = template.html;
        document.getElementById('css-editor').value = template.css;
        document.getElementById('js-editor').value = template.js;
        
        scrollToSection('build');
        runCode();
        
        alert('Template loaded! Customize it to make it your own.');
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Educational Content Functions
async function loadEducationalTopics() {
    try {
        const response = await fetch('/api/education');
        const data = await response.json();
        if (data.success) {
            educationalData = data.data;
        }
    } catch (error) {
        console.error('Error loading educational topics:', error);
    }
}

async function loadEducationalContent(topicId) {
    try {
        const response = await fetch(`/api/education/${topicId}`);
        const data = await response.json();
        
        if (data.success) {
            displayEducationalContent(data.data);
            document.getElementById('educationalModal').classList.add('active');
        }
    } catch (error) {
        console.error('Error loading educational content:', error);
    }
}

function displayEducationalContent(content) {
    const display = document.getElementById('educationalContentDisplay');
    
    let html = `
        <h1>${content.title}</h1>
        <div class="intro-text">
            <p><strong>${content.intro}</strong></p>
        </div>
    `;
    
    content.sections.forEach(section => {
        html += `<h2>${section.heading}</h2>`;
        
        if (section.content) {
            html += `<p>${section.content}</p>`;
        }
        
        if (section.keyPoints) {
            html += '<div class="key-points"><ul>';
            section.keyPoints.forEach(point => {
                html += `<li>${point}</li>`;
            });
            html += '</ul></div>';
        }
        
        if (section.example) {
            html += `<pre class="code-example"><code>${escapeHtml(section.example)}</code></pre>`;
        }
        
        if (section.steps) {
            html += '<ol class="step-list">';
            section.steps.forEach(step => {
                if (typeof step === 'string') {
                    html += `<li><strong>${step}</strong></li>`;
                } else {
                    html += `<li><strong>${step.title || 'Step ' + step.step}</strong><br>${step.description || ''}</li>`;
                }
            });
            html += '</ol>';
        }
    });
    
    // Handle quick reference specially
    if (content.htmlTags) {
        html += '<h2>HTML Tags</h2>';
        html += '<table class="reference-table"><thead><tr><th>Tag</th><th>Description</th></tr></thead><tbody>';
        content.htmlTags.forEach(item => {
            html += `<tr><td><code>${escapeHtml(item.tag)}</code></td><td>${item.description}</td></tr>`;
        });
        html += '</tbody></table>';
    }
    
    if (content.cssProperties) {
        html += '<h2>CSS Properties</h2>';
        html += '<table class="reference-table"><thead><tr><th>Property</th><th>Description</th></tr></thead><tbody>';
        content.cssProperties.forEach(item => {
            html += `<tr><td><code>${item.property}</code></td><td>${item.description}</td></tr>`;
        });
        html += '</tbody></table>';
    }
    
    if (content.jsBasics) {
        html += '<h2>JavaScript Basics</h2>';
        html += '<table class="reference-table"><thead><tr><th>Concept</th><th>Example</th></tr></thead><tbody>';
        content.jsBasics.forEach(item => {
            html += `<tr><td><strong>${item.concept}</strong></td><td><code>${escapeHtml(item.example)}</code></td></tr>`;
        });
        html += '</tbody></table>';
    }
    
    display.innerHTML = html;
}

function closeEducationalModal() {
    document.getElementById('educationalModal').classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('educationalModal');
    if (event.target === modal) {
        closeEducationalModal();
    }
}

// Auto-save code to localStorage
setInterval(() => {
    localStorage.setItem('html-code', document.getElementById('html-editor').value);
    localStorage.setItem('css-code', document.getElementById('css-editor').value);
    localStorage.setItem('js-code', document.getElementById('js-editor').value);
}, 5000);

// Load saved code on startup
window.addEventListener('load', () => {
    const savedHtml = localStorage.getItem('html-code');
    const savedCss = localStorage.getItem('css-code');
    const savedJs = localStorage.getItem('js-code');
    
    if (savedHtml) document.getElementById('html-editor').value = savedHtml;
    if (savedCss) document.getElementById('css-editor').value = savedCss;
    if (savedJs) document.getElementById('js-editor').value = savedJs;
});
