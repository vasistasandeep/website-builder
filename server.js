const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const OpenAI = require('openai');
const educationalContent = require('./educationalContent');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Initialize OpenAI if API key is provided
let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
  console.log('🤖 AI Chat enabled with OpenAI');
} else {
  console.log('💬 Using fallback bot responses (add OPENAI_API_KEY for AI chat)');
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage for demo purposes
const users = [];
const chatMessages = [];
const websiteTemplates = [
  {
    id: 1,
    name: 'Personal Portfolio',
    description: 'Perfect for showcasing your work and skills',
    difficulty: 'Beginner',
    tags: ['portfolio', 'personal', 'simple']
  },
  {
    id: 2,
    name: 'Business Landing Page',
    description: 'Professional landing page for businesses',
    difficulty: 'Intermediate',
    tags: ['business', 'landing', 'conversion']
  },
  {
    id: 3,
    name: 'Blog Platform',
    description: 'Full-featured blog with multiple pages',
    difficulty: 'Advanced',
    tags: ['blog', 'content', 'multi-page']
  }
];

const learningModules = [
  {
    id: 1,
    title: 'HTML Basics',
    description: 'Learn the foundation of web development',
    duration: '30 mins',
    topics: ['Elements', 'Attributes', 'Structure', 'Semantic HTML']
  },
  {
    id: 2,
    title: 'CSS Styling',
    description: 'Make your websites beautiful',
    duration: '45 mins',
    topics: ['Selectors', 'Box Model', 'Flexbox', 'Grid', 'Animations']
  },
  {
    id: 3,
    title: 'JavaScript Fundamentals',
    description: 'Add interactivity to your websites',
    duration: '60 mins',
    topics: ['Variables', 'Functions', 'DOM Manipulation', 'Events']
  }
];

// REST API Routes
app.get('/api/templates', (req, res) => {
  res.json({ success: true, data: websiteTemplates });
});

app.get('/api/learning-modules', (req, res) => {
  res.json({ success: true, data: learningModules });
});

// Get educational content
app.get('/api/education/:topic', (req, res) => {
  const topic = req.params.topic;
  const content = educationalContent[topic];
  
  if (content) {
    res.json({ success: true, data: content });
  } else {
    res.status(404).json({ success: false, message: 'Topic not found' });
  }
});

// Get all educational topics
app.get('/api/education', (req, res) => {
  const topics = Object.keys(educationalContent).map(key => ({
    id: key,
    title: educationalContent[key].title,
    intro: educationalContent[key].intro
  }));
  res.json({ success: true, data: topics });
});

// AI Chat endpoint
app.post('/api/chat/ai', async (req, res) => {
  const { message, context } = req.body;
  
  try {
    if (openai) {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a helpful web development tutor. Answer questions about HTML, CSS, JavaScript, web development, APIs, frontend, backend, webpack, and how websites work. Keep answers concise, beginner-friendly, and encouraging. Use examples when helpful. If asked about topics outside web development, politely redirect to web development topics.`
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      });
      
      res.json({ 
        success: true, 
        response: completion.choices[0].message.content,
        source: 'ai'
      });
    } else {
      // Fallback to rule-based responses
      const fallbackResponse = getAutoAnswer(message);
      res.json({ 
        success: true, 
        response: fallbackResponse,
        source: 'fallback'
      });
    }
  } catch (error) {
    console.error('AI Chat error:', error);
    res.json({ 
      success: true, 
      response: getAutoAnswer(message),
      source: 'fallback'
    });
  }
});

app.post('/api/save-project', (req, res) => {
  const { projectName, html, css, js } = req.body;
  // In a real app, save to database
  res.json({ 
    success: true, 
    message: 'Project saved successfully!',
    projectId: Date.now()
  });
});

app.get('/api/chat/history', (req, res) => {
  res.json({ success: true, data: chatMessages.slice(-50) });
});

// WebSocket Chat Implementation
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // User joins chat
  socket.on('user:join', (username) => {
    const user = {
      id: socket.id,
      username: username || `User${Math.floor(Math.random() * 1000)}`,
      joinedAt: new Date()
    };
    users.push(user);
    
    // Notify all users
    io.emit('user:joined', {
      username: user.username,
      totalUsers: users.length
    });

    // Send recent chat history to new user
    socket.emit('chat:history', chatMessages.slice(-20));
  });

  // Handle chat messages
  socket.on('chat:message', async (data) => {
    const message = {
      id: Date.now(),
      username: data.username,
      message: data.message,
      timestamp: new Date(),
      type: data.type || 'user' // user, system, bot
    };
    
    chatMessages.push(message);
    io.emit('chat:message', message);

    // Get AI/Bot response
    if (!data.skipBot) {
      try {
        let botResponse;
        
        if (openai) {
          // Use OpenAI for intelligent responses
          const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
              {
                role: "system",
                content: `You are a friendly web development tutor helping beginners learn. Answer questions about HTML, CSS, JavaScript, web development, APIs, frontend, backend, webpack, and how websites work. Keep responses under 150 words, be encouraging, and use simple language. If asked about non-web topics, politely redirect to web development.`
              },
              {
                role: "user",
                content: data.message
              }
            ],
            max_tokens: 200,
            temperature: 0.7
          });
          
          botResponse = completion.choices[0].message.content;
        } else {
          // Fallback to rule-based responses
          botResponse = getAutoAnswer(data.message);
        }
        
        // Send bot response after a short delay
        setTimeout(() => {
          const botMessage = {
            id: Date.now(),
            username: 'AI Assistant',
            message: botResponse,
            timestamp: new Date(),
            type: 'bot'
          };
          chatMessages.push(botMessage);
          io.emit('chat:message', botMessage);
        }, 800);
        
      } catch (error) {
        console.error('Error generating bot response:', error);
        // Send fallback response on error
        setTimeout(() => {
          const botMessage = {
            id: Date.now(),
            username: 'Assistant',
            message: getAutoAnswer(data.message),
            timestamp: new Date(),
            type: 'bot'
          };
          chatMessages.push(botMessage);
          io.emit('chat:message', botMessage);
        }, 500);
      }
    }
  });

  // Handle questions
  socket.on('ask:question', (data) => {
    const answer = getAutoAnswer(data.question);
    socket.emit('answer:response', {
      question: data.question,
      answer: answer,
      timestamp: new Date()
    });
  });

  // Disconnect
  socket.on('disconnect', () => {
    const userIndex = users.findIndex(u => u.id === socket.id);
    if (userIndex !== -1) {
      const user = users[userIndex];
      users.splice(userIndex, 1);
      io.emit('user:left', {
        username: user.username,
        totalUsers: users.length
      });
    }
    console.log('User disconnected:', socket.id);
  });
});

// Auto-answer function for common questions
function getAutoAnswer(question) {
  const q = question.toLowerCase();
  
  // Web Development basics
  if (q.includes('what') && q.includes('web development')) {
    return "Web development is creating websites and web applications. It involves writing code (HTML, CSS, JavaScript) that browsers display. You can build anything from simple pages to complex applications like Facebook or Netflix!";
  }
  
  // Frontend
  if (q.includes('frontend') || q.includes('front end') || (q.includes('what') && q.includes('fe'))) {
    return "Frontend is everything users see and interact with in their browser. It uses HTML (structure), CSS (styling), and JavaScript (interactivity). Think of it as the 'face' of a website!";
  }
  
  // Backend
  if (q.includes('backend') || q.includes('back end') || (q.includes('what') && q.includes('be'))) {
    return "Backend is the server-side that users don't see. It handles data, databases, user authentication, and business logic. It's like the 'brain' behind a website. Common languages: Node.js, Python, Java, PHP.";
  }
  
  // APIs
  if (q.includes('api') && q.includes('what')) {
    return "API (Application Programming Interface) is like a waiter in a restaurant - it takes requests from the frontend to the backend and brings back responses. It's how different parts of software communicate!";
  }
  
  // Webpack
  if (q.includes('webpack')) {
    return "Webpack is a tool that bundles all your code files (JS, CSS, images) into optimized packages for the browser. It's like packing scattered items into organized suitcases - makes everything faster and neater!";
  }
  
  // How websites work
  if ((q.includes('how') && q.includes('website') && q.includes('work')) || q.includes('how does') || q.includes('website work')) {
    return "When you visit a website: 1) Browser asks DNS 'where is this site?' 2) Browser requests files from server 3) Server sends HTML, CSS, JS 4) Browser displays it to you. This happens in milliseconds!";
  }
  
  // HTML
  if (q.includes('html') && q.includes('what')) {
    return 'HTML (HyperText Markup Language) is the structure of web pages. It uses tags like <h1>, <p>, <div> to define content. Think of it as the skeleton of a website!';
  }
  
  // CSS
  if (q.includes('css') && q.includes('what')) {
    return 'CSS (Cascading Style Sheets) makes websites beautiful! It controls colors, fonts, layouts, animations - everything visual. It\'s like the clothes and makeup for your HTML skeleton.';
  }
  
  // JavaScript
  if (q.includes('javascript') && q.includes('what')) {
    return 'JavaScript adds interactivity! It responds to clicks, validates forms, fetches data, and makes websites dynamic. It\'s the muscles that make your website move and react!';
  }
  
  // How to start
  if (q.includes('start') || q.includes('begin') || q.includes('how to learn')) {
    return 'Start with HTML basics! Learn tags and structure (1-2 weeks). Then CSS for styling (1-2 weeks). Finally JavaScript for interactivity (3-4 weeks). Practice daily and build small projects!';
  }
  
  // Time/Duration
  if (q.includes('time') || q.includes('long') || q.includes('how many')) {
    return 'You can build a basic website in 1-2 weeks! Getting job-ready takes 3-6 months of consistent practice. The key is daily coding and building real projects. Start simple, grow steadily!';
  }
  
  // Cost/Free
  if (q.includes('free') || q.includes('cost') || q.includes('money')) {
    return 'Learning web development is FREE! Use free resources, free code editors (VS Code), and free hosting (GitHub Pages, Netlify). You just need a computer and internet!';
  }
  
  // Tools needed
  if (q.includes('tools') || q.includes('software') || q.includes('need')) {
    return 'You need: 1) Code editor (VS Code - free) 2) Web browser (Chrome/Firefox) 3) That\'s it to start! Later add Git for version control. All free!';
  }
  
  // Database
  if (q.includes('database') && q.includes('what')) {
    return 'Databases store your website data permanently. SQL databases (like MySQL) use tables. NoSQL databases (like MongoDB) use documents. They\'re like organized filing cabinets for your data!';
  }
  
  // Responsive design
  if (q.includes('responsive')) {
    return 'Responsive design means websites work on all devices (phones, tablets, desktops). Use CSS media queries and flexible layouts (Flexbox/Grid) to adapt to different screen sizes!';
  }
  
  // Framework
  if (q.includes('framework') || q.includes('react') || q.includes('vue') || q.includes('angular')) {
    return 'Frameworks like React, Vue, and Angular help build complex apps faster. Learn HTML/CSS/JS first, then pick a framework. React is most popular, Vue is easiest to learn!';
  }
  
  // Default
  return 'Great question! Check out our learning modules for detailed answers, or ask more specifically about HTML, CSS, JavaScript, APIs, frontend, backend, or how websites work!';
}

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`💬 Chat server ready`);
  console.log(`📚 Learning platform active`);
});
