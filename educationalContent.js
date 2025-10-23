// Educational content for the learning platform

const educationalContent = {
  webDevelopment: {
    title: "What is Web Development?",
    intro: "Web development is the process of creating websites and web applications that run on the internet. It's the skill that powers everything you see when you browse the web!",
    sections: [
      {
        heading: "The Basics",
        content: "When you visit a website, your browser (Chrome, Firefox, etc.) downloads files from a server and displays them on your screen. Web developers create these files using code.",
        keyPoints: [
          "Websites are made of files (HTML, CSS, JavaScript)",
          "These files are stored on servers",
          "Browsers download and display these files",
          "Web development is the art of creating these files"
        ]
      },
      {
        heading: "Types of Web Development",
        content: "Web development is typically divided into three main areas:",
        keyPoints: [
          "Frontend Development - What users see and interact with",
          "Backend Development - Server-side logic and databases",
          "Full-Stack Development - Both frontend and backend"
        ]
      }
    ]
  },

  frontend: {
    title: "Frontend Development (FE)",
    intro: "Frontend is everything users see and interact with directly in their browser. It's the visual part of websites!",
    sections: [
      {
        heading: "The Three Pillars",
        content: "Frontend development uses three core technologies:",
        keyPoints: [
          "HTML - Structure (like the skeleton of a website)",
          "CSS - Styling (like the skin, clothes, and makeup)",
          "JavaScript - Interactivity (like the muscles that make it move)"
        ]
      },
      {
        heading: "HTML (HyperText Markup Language)",
        content: "HTML provides the structure and content of web pages.",
        example: `<h1>This is a heading</h1>
<p>This is a paragraph</p>
<button>Click me!</button>`,
        keyPoints: [
          "Uses tags like <div>, <p>, <h1>, <button>",
          "Defines the content and its meaning",
          "Creates the basic structure of every webpage"
        ]
      },
      {
        heading: "CSS (Cascading Style Sheets)",
        content: "CSS makes websites look beautiful by controlling colors, layouts, fonts, and animations.",
        example: `h1 {
  color: blue;
  font-size: 2rem;
  text-align: center;
}`,
        keyPoints: [
          "Controls visual appearance",
          "Makes sites responsive (work on all devices)",
          "Creates animations and transitions",
          "Uses selectors to target HTML elements"
        ]
      },
      {
        heading: "JavaScript",
        content: "JavaScript adds interactivity and dynamic behavior to websites.",
        example: `button.addEventListener('click', () => {
  alert('Button clicked!');
});`,
        keyPoints: [
          "Responds to user actions (clicks, typing, scrolling)",
          "Updates content without page reload",
          "Validates forms and handles data",
          "Creates interactive features like sliders and modals"
        ]
      },
      {
        heading: "Modern Frontend Frameworks",
        content: "Professional developers often use frameworks to build complex applications:",
        keyPoints: [
          "React - Most popular, created by Facebook",
          "Vue.js - Easy to learn, very flexible",
          "Angular - Complete framework by Google",
          "Svelte - Newer, compiles to vanilla JavaScript"
        ]
      }
    ]
  },

  backend: {
    title: "Backend Development (BE)",
    intro: "Backend is the server-side of web development. It handles data, business logic, and everything users don't see directly.",
    sections: [
      {
        heading: "What Does Backend Do?",
        content: "The backend is like the kitchen of a restaurant - users don't see it, but it's where the magic happens!",
        keyPoints: [
          "Processes user requests",
          "Manages databases (stores and retrieves data)",
          "Handles authentication (login/logout)",
          "Performs business logic and calculations",
          "Communicates with other services and APIs"
        ]
      },
      {
        heading: "Backend Languages",
        content: "Different languages can be used for backend development:",
        keyPoints: [
          "JavaScript/Node.js - JavaScript on the server",
          "Python (Django, Flask) - Clean, readable syntax",
          "Java (Spring) - Enterprise-level applications",
          "PHP (Laravel) - Powers WordPress and many sites",
          "Ruby (Rails) - Developer-friendly framework",
          "Go - Fast and efficient for high performance"
        ]
      },
      {
        heading: "Databases",
        content: "Backends store data in databases. Think of them as organized filing cabinets.",
        keyPoints: [
          "SQL Databases (MySQL, PostgreSQL) - Structured data in tables",
          "NoSQL Databases (MongoDB) - Flexible, document-based",
          "Data persistence - Information saved permanently",
          "CRUD operations - Create, Read, Update, Delete"
        ]
      },
      {
        heading: "Server Example",
        content: "A simple Node.js server:",
        example: `const express = require('express');
const app = express();

app.get('/api/users', (req, res) => {
  res.json({ users: ['Alice', 'Bob'] });
});

app.listen(3000);`
      }
    ]
  },

  apis: {
    title: "What are APIs?",
    intro: "API stands for Application Programming Interface. Think of it as a waiter in a restaurant - it takes your order to the kitchen and brings back your food!",
    sections: [
      {
        heading: "Simple Explanation",
        content: "APIs allow different software applications to talk to each other. They're like messengers that carry requests and deliver responses.",
        keyPoints: [
          "Frontend sends requests to Backend via APIs",
          "APIs define HOW to communicate (the rules)",
          "They use standard formats (usually JSON)",
          "Enable different systems to work together"
        ]
      },
      {
        heading: "REST APIs",
        content: "REST (Representational State Transfer) is the most common API style. It uses HTTP methods:",
        keyPoints: [
          "GET - Retrieve data (like searching)",
          "POST - Create new data (like submitting a form)",
          "PUT/PATCH - Update existing data",
          "DELETE - Remove data"
        ]
      },
      {
        heading: "API Example",
        content: "When you search on Google Maps:",
        example: `// Frontend makes a request
fetch('https://api.maps.com/search?q=pizza')
  .then(response => response.json())
  .then(data => displayResults(data));

// Backend responds with:
{
  "results": [
    { "name": "Pizza Place", "rating": 4.5 }
  ]
}`,
        keyPoints: [
          "Frontend asks: 'Give me pizza places'",
          "API carries the request to backend",
          "Backend searches database",
          "API returns results to frontend",
          "Frontend displays the results"
        ]
      },
      {
        heading: "Why APIs Matter",
        content: "APIs are the glue that holds modern web applications together:",
        keyPoints: [
          "Separate concerns - Frontend and Backend work independently",
          "Reusability - One API can serve web, mobile, and desktop apps",
          "Third-party integration - Use services like payment, maps, weather",
          "Scalability - Each part can scale independently"
        ]
      }
    ]
  },

  webpack: {
    title: "What is Webpack?",
    intro: "Webpack is a module bundler - it takes all your code files and packages them together efficiently for the browser.",
    sections: [
      {
        heading: "The Problem It Solves",
        content: "Modern web apps use hundreds of files. Loading each separately is slow and messy.",
        keyPoints: [
          "Too many separate files slow down websites",
          "Different file types (JS, CSS, images) need processing",
          "Code needs optimization before going to production",
          "Dependencies need to be managed"
        ]
      },
      {
        heading: "What Webpack Does",
        content: "Webpack bundles all your files into optimized packages:",
        keyPoints: [
          "Combines multiple JS files into one (or a few)",
          "Minifies code (removes spaces, shortens names)",
          "Transforms modern code to work in older browsers",
          "Optimizes images and other assets",
          "Creates a dependency graph of your project"
        ]
      },
      {
        heading: "Simple Analogy",
        content: "Imagine packing for a trip:",
        keyPoints: [
          "Without Webpack: Carrying 50 small bags (slow, messy)",
          "With Webpack: Everything organized in 1-2 suitcases (fast, efficient)"
        ]
      },
      {
        heading: "Basic Configuration",
        content: "A simple webpack.config.js:",
        example: `module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: './dist'
  },
  module: {
    rules: [
      { test: /\\.css$/, use: ['style-loader', 'css-loader'] }
    ]
  }
};`,
        keyPoints: [
          "Entry - Where to start bundling",
          "Output - Where to put the bundled files",
          "Loaders - Transform different file types",
          "Plugins - Extend functionality"
        ]
      },
      {
        heading: "Alternatives",
        content: "Other modern bundlers you might encounter:",
        keyPoints: [
          "Vite - Faster, uses ES modules",
          "Rollup - Great for libraries",
          "Parcel - Zero configuration",
          "esbuild - Extremely fast"
        ]
      }
    ]
  },

  howWebsitesWork: {
    title: "How Websites Actually Work",
    intro: "Understanding the complete journey from typing a URL to seeing a webpage!",
    sections: [
      {
        heading: "The Journey of a Web Request",
        content: "What happens when you type 'www.example.com' in your browser:",
        steps: [
          {
            step: 1,
            title: "DNS Lookup",
            description: "Browser asks 'Where is example.com?' DNS responds with server IP address (like a phone number)"
          },
          {
            step: 2,
            title: "HTTP Request",
            description: "Browser sends request to server: 'Give me your homepage please!'"
          },
          {
            step: 3,
            title: "Server Processing",
            description: "Server receives request, runs backend code, queries database if needed"
          },
          {
            step: 4,
            title: "HTTP Response",
            description: "Server sends back HTML, CSS, JavaScript files"
          },
          {
            step: 5,
            title: "Rendering",
            description: "Browser processes files and displays the page"
          }
        ]
      },
      {
        heading: "Client-Server Model",
        content: "The fundamental architecture of the web:",
        keyPoints: [
          "Client - Your browser (Chrome, Firefox, Safari)",
          "Server - Computer that stores website files",
          "Request - Client asks for something",
          "Response - Server sends it back",
          "This happens constantly as you browse"
        ]
      },
      {
        heading: "Domain Names and Hosting",
        content: "To make your website accessible:",
        keyPoints: [
          "Domain Name - Your website address (example.com) - bought yearly",
          "Web Hosting - Server space to store your files - rented monthly",
          "DNS - System that connects domains to server IP addresses",
          "Popular hosts: Vercel, Netlify, AWS, DigitalOcean"
        ]
      }
    ]
  },

  buildingWebsite: {
    title: "How to Build a Website - Complete Guide",
    intro: "Step-by-step process from idea to live website!",
    sections: [
      {
        heading: "Phase 1: Planning",
        content: "Before writing any code:",
        keyPoints: [
          "Define purpose - What is the website for?",
          "Identify audience - Who will use it?",
          "Plan features - What will it do?",
          "Sketch layout - Draw rough designs",
          "Choose tech stack - What tools to use?"
        ]
      },
      {
        heading: "Phase 2: Design",
        content: "Create the visual blueprint:",
        keyPoints: [
          "Wireframes - Simple layout sketches",
          "Mockups - Detailed visual designs",
          "Color scheme - Choose your palette",
          "Typography - Select fonts",
          "Tools: Figma, Adobe XD, Sketch"
        ]
      },
      {
        heading: "Phase 3: Frontend Development",
        content: "Build what users see:",
        steps: [
          "Write HTML structure",
          "Add CSS styling",
          "Implement JavaScript interactivity",
          "Make it responsive (work on all devices)",
          "Test in different browsers"
        ]
      },
      {
        heading: "Phase 4: Backend Development",
        content: "Build the server-side (if needed):",
        steps: [
          "Set up server (Node.js, Python, etc.)",
          "Create API endpoints",
          "Set up database",
          "Implement authentication",
          "Handle business logic"
        ]
      },
      {
        heading: "Phase 5: Testing",
        content: "Make sure everything works:",
        keyPoints: [
          "Functional testing - Do features work?",
          "Responsive testing - Works on all devices?",
          "Performance testing - Is it fast?",
          "Security testing - Is it safe?",
          "User testing - Get real feedback"
        ]
      },
      {
        heading: "Phase 6: Deployment",
        content: "Make it live on the internet:",
        keyPoints: [
          "Choose hosting provider",
          "Buy domain name",
          "Upload files to server",
          "Configure DNS",
          "Test live site"
        ]
      },
      {
        heading: "Phase 7: Maintenance",
        content: "Keep it running smoothly:",
        keyPoints: [
          "Regular updates",
          "Security patches",
          "Performance monitoring",
          "User feedback implementation",
          "Content updates"
        ]
      }
    ]
  },

  quickReference: {
    title: "Quick Reference Guide",
    htmlTags: [
      { tag: "<h1> to <h6>", description: "Headings (h1 is largest)" },
      { tag: "<p>", description: "Paragraph text" },
      { tag: "<a href='url'>", description: "Links to other pages" },
      { tag: "<img src='url'>", description: "Display images" },
      { tag: "<div>", description: "Container for grouping" },
      { tag: "<button>", description: "Clickable buttons" },
      { tag: "<form>", description: "User input forms" },
      { tag: "<input>", description: "Input fields" },
      { tag: "<ul>, <ol>, <li>", description: "Lists" },
      { tag: "<table>, <tr>, <td>", description: "Tables" }
    ],
    cssProperties: [
      { property: "color", description: "Text color" },
      { property: "background", description: "Background color/image" },
      { property: "font-size", description: "Size of text" },
      { property: "margin", description: "Space outside element" },
      { property: "padding", description: "Space inside element" },
      { property: "display", description: "How element is displayed" },
      { property: "flex", description: "Flexible box layout" },
      { property: "grid", description: "Grid layout system" },
      { property: "position", description: "Element positioning" },
      { property: "transition", description: "Smooth animations" }
    ],
    jsBasics: [
      { concept: "Variables", example: "let name = 'John';" },
      { concept: "Functions", example: "function greet() { alert('Hi'); }" },
      { concept: "Arrays", example: "let items = [1, 2, 3];" },
      { concept: "Objects", example: "let user = { name: 'John', age: 25 };" },
      { concept: "If/Else", example: "if (x > 5) { ... } else { ... }" },
      { concept: "Loops", example: "for (let i = 0; i < 10; i++) { ... }" },
      { concept: "Events", example: "button.addEventListener('click', fn);" },
      { concept: "DOM", example: "document.querySelector('.class');" }
    ]
  }
};

module.exports = educationalContent;
