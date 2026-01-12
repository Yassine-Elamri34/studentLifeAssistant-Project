const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const bg = document.getElementById("background-words");

function normalizeKey(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

const definitions = {
    html: "HTML (HyperText Markup Language) is the structure of a web page. It defines elements like headings, paragraphs, links, images, and forms so the browser knows what content exists.",
    css: "CSS controls how a page looks: spacing, colors, fonts, layout, and responsiveness. It helps separate design from content so HTML stays clean and maintainable.",
    javascript: "JavaScript adds behavior to web pages. It handles events, updates the DOM, talks to APIs, and makes pages interactive instead of static.",
    react: "React is a UI library based on reusable components. You build pieces of UI and React updates the screen efficiently when state changes.",
    php: "PHP is a server-side language used to build dynamic pages and backend logic. It often handles forms, sessions, database queries, and APIs.",
    python: "Python is a general-purpose language used for backend, automation, and scripting. In web dev, it’s common with Flask or Django.",
    mvc: "MVC separates an app into Model (data), View (UI), and Controller (logic). It improves organization and makes projects easier to scale.",
    api: "An API is a way for applications to communicate. In web projects, APIs commonly return JSON and let the frontend request or update data.",
    rest: "REST is a style for designing APIs using resources and HTTP methods like GET, POST, PUT, and DELETE. It aims for predictable, stateless requests.",
    sql: "SQL is used to query and manage relational databases. It supports filtering, joins, and updates, which are essential for real apps.",
    database: "A database stores and organizes data so it can be retrieved and updated efficiently. Good database design improves performance and integrity.",
    json: "JSON is a lightweight data format used to exchange information between frontend and backend. It’s easy to read and works well with JavaScript.",
    dom: "The DOM is the browser’s internal representation of your HTML. JavaScript can select elements, change text, update styles, and create new elements through the DOM.",
    crud: "CRUD stands for Create, Read, Update, Delete. These are the core operations behind most app features like posts, products, and user profiles.",
    git: "Git is version control that tracks code changes. It helps you work safely with commits, branches, and rollbacks, especially in team projects.",
    github: "GitHub hosts Git repositories online. It supports collaboration through pull requests, issues, and provides a public portfolio of your work.",
    frontend: "Frontend is everything the user sees in the browser. It focuses on layout, interactivity, responsiveness, and user experience.",
    backend: "Backend is the server side that handles logic and data. It processes requests, works with databases, and sends responses to the frontend.",
    framework: "A framework provides structure and tools for building apps faster. It often includes routing, project organization, and reusable conventions.",
    oop: "OOP (Object-Oriented Programming) organizes code using objects and classes. It helps structure large projects and encourages reusable design.",
    http: "HTTP is the protocol used for communication on the web. It defines requests, responses, status codes, and headers between clients and servers.",
    cloud: "Cloud services let you host apps, store data, and scale resources online. It’s useful for deployment, storage, and managed services.",
    devops: "DevOps focuses on automating delivery: building, testing, and deploying faster and more reliably. It reduces manual steps and deployment mistakes.",
    docker: "Docker packages apps into containers with their dependencies. This helps run the same app consistently across different environments.",
    agile: "Agile is an approach that delivers work in small iterations with feedback. It improves adaptability compared to long, one-shot planning.",
    scrum: "Scrum is an Agile framework using sprints, backlog, and short meetings. It helps teams plan, track progress, and improve workflow.",

    linux: "Linux is common for servers because it’s stable and secure. Many hosting environments and cloud services run on Linux.",
    node: "Node.js runs JavaScript on the server. It’s often used for APIs, real-time apps, and backend services.",
    express: "Express is a lightweight Node.js framework for building servers and APIs. It simplifies routing and request/response handling.",
    mongodb: "MongoDB is a NoSQL database that stores data as documents. It’s flexible for changing data structures but needs careful design to avoid messy data.",
    postgresql: "PostgreSQL is a relational database known for reliability and advanced features. It’s strong for complex queries and data consistency.",
    nginx: "Nginx is a web server often used as a reverse proxy. It can serve static files and forward traffic to backend apps efficiently.",
    apache: "Apache is a widely used web server. It can host websites and be configured with modules for performance and security.",
    security: "Security in web apps means protecting data and users from attacks. It includes validation, permissions, safe auth, and secure configuration.",
    authentication: "Authentication confirms who a user is (login). Common methods include sessions, tokens, and OAuth providers.",
    authorization: "Authorization controls what a user is allowed to do after login. It’s based on roles and permissions (e.g., admin vs user).",
    encryption: "Encryption protects data by making it unreadable without a key. HTTPS uses encryption to protect data in transit.",
    testing: "Testing checks that features work correctly. It helps catch bugs early and prevents breaking old features when you change code.",
    debugging: "Debugging is finding the cause of errors by checking logic, using logs, and testing small parts until the issue is fixed.",
    performance: "Performance is how fast and smooth an app runs. It depends on efficient code, optimized assets, and fast APIs/databases.",
    scalability: "Scalability is the ability to handle more users and traffic. It often involves caching, better architecture, and load balancing.",
    microservices: "Microservices split an application into smaller services that communicate via APIs. It can scale better, but it adds complexity in communication and deployment.",
    cicd: "CI/CD automates build, test, and deployment. CI checks changes continuously, and CD helps release updates safely using pipelines.",
    networking: "Networking is how computers communicate. For web apps it affects DNS, ports, latency, and how a client reaches a server.",
    tcpip: "TCP/IP is a core networking model. TCP handles reliable delivery of data, and IP handles addressing and routing across networks.",
    servers: "A server is a system that responds to requests. It can host websites, run APIs, and connect to databases.",
    hosting: "Hosting is putting your website online so others can access it. It involves deployment, domain settings, and serving files or apps.",
    deployment: "Deployment is publishing your app to a live environment. It usually includes building, uploading, and configuring the app for production.",
    versioning: "Versioning tracks releases (like v1.0, v1.1). It helps communicate changes and keep updates organized.",
    ux: "UX (User Experience) is how easy and pleasant the product feels. It focuses on flow, clarity, accessibility, and reducing confusion.",
    ui: "UI (User Interface) is the visual layout: typography, spacing, buttons, and overall look. Good UI supports good UX.",
    design: "Design combines visuals and usability. It’s about making something clear, consistent, and easy to use.",
    architecture: "Architecture is the high-level structure of an app: how frontend, backend, database, and services connect and scale."
};

const aliases = {
    microservice: "microservices",
    microservices: "microservices",
    "ci/cd": "cicd",
    ci: "cicd",
    cd: "cicd",
    pipeline: "cicd",
    "tcp/ip": "tcpip",
    tcp: "tcpip",
    ip: "tcpip",
    server: "servers",
    databases: "database",
    api: "api",
    apis: "api",
    js: "javascript"
};

const wordPool = [
    "HTML","CSS","JavaScript","React","PHP","Python","MVC","API","REST",
    "SQL","Database","JSON","DOM","CRUD","Git","GitHub","Frontend",
    "Backend","Framework","OOP","HTTP","Cloud","DevOps","Docker",
    "Agile","Scrum","Linux","Node","Express","MongoDB","PostgreSQL",
    "Nginx","Apache","Security","Authentication","Authorization",
    "Encryption","Testing","Debugging","Performance","Scalability",
    "Microservices","CI/CD","Networking","TCP/IP","Servers","Hosting",
    "Deployment","Versioning","UX","UI","Design","Architecture"
];

let denseWords = [];
for (let i = 0; i < 4; i++) denseWords = denseWords.concat(wordPool);

denseWords.forEach((word, i) => {
    const span = document.createElement("div");
    span.className = "bg-word";
    span.textContent = word;
    if (i % 6 === 0) span.classList.add("big");
    if (i % 4 === 0) span.classList.add("small");
    span.onclick = () => autoAsk(word);
    bg.appendChild(span);
});

function autoAsk(word) {
    addMessage(word, "user");
    respond(word);
}

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `message ${sender}`;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    setTimeout(() => respond(text), 150);
}

function resolveKey(raw) {
    const k = normalizeKey(raw);
    if (definitions[k]) return k;
    if (aliases[k]) return aliases[k];
    return null;
}

function findConcept(text) {
    const tokens = text.split(/[\s,.;:!?()]+/).filter(Boolean);

    for (let t of tokens) {
        const key = resolveKey(t);
        if (key) return key;
    }

    const direct = resolveKey(text);
    if (direct) return direct;

    const normalized = normalizeKey(text);
    for (let k in definitions) {
        if (normalized.includes(k)) return k;
    }

    for (let a in aliases) {
        if (normalized.includes(normalizeKey(a))) return aliases[a];
    }

    return null;
}

function respond(text) {
    const key = findConcept(text);
    if (key) {
        addMessage(definitions[key], "bot");
        return;
    }
    addMessage("Type one concept (example: microservices, express, mvc, api, sql). Or click any word in the background.", "bot");
}

addMessage("Click any word in the background or type a concept to revise it.", "bot");
