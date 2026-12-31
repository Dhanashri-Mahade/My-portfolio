# Portfolio Design Notes (V1)

## Brand Identity

**Logo:**

```
> DM_
```

* Font: JetBrains Mono
* Simple, minimal
* Small blinking cursor animation (`_`) optional

---

## Browser Title

```
Dhanashri Mahade | Software Developer
```

Simple and professional.

---

# Color Palette

## 🌙 Dark Mode

```
Background:
#0B1120

Surface / Cards / Navbar:
#111827

Primary Text:
#E5E7EB

Secondary Text:
#94A3B8

Borders:
#1E293B

Accent (Sky Blue):
#38BDF8
```

**Feeling:**

* Comfortable for long viewing
* Professional
* Not pure black
* Modern developer aesthetic

---

## ☀️ Light Mode

```
Background:
#F8FAFC

Surface / Cards:
#FFFFFF

Primary Text:
#0F172A

Secondary Text:
#475569

Borders:
#CBD5E1

Accent (Sky Blue):
#38BDF8
```

**Feeling:**

* Clean and soft
* Not harsh like pure white
* Easy on eyes

---

# Typography

### Logo

```
JetBrains Mono
```

### Headings

```
Space Grotesk
```

### Body Text

```
Inter
```

---

# Navigation (V1)

```
> DM_

About
Projects
Contact
🌙 / ☀️
```

Mobile:

```
☰

About
Projects
Contact
Theme Toggle
```

---


---

# Portfolio Structure So Far

```
Header (Common)
├── > DM_
├── Home
├── About
├── Projects
├── Contact
└── Theme Toggle

Pages:
/
├── Landing Page

/about
├── About Me

/projects
├── All Projects

/contact
├── Contact Me
```

Footer will be common on all pages.

---

# Hero Section (Landing Page)

This is the first thing anyone sees, so it should clearly answer:

> Who are you?
> What do you do?
> Why should someone explore your portfolio?

---

## Layout

### Left Side (Content)

Small introduction:

```
Hi, I'm Dhanashri 👋
```

Main headline:

```
Software Developer building reliable
backend systems and modern web applications.
```

Short description:

```
I specialize in backend engineering with FastAPI and Spring Boot, while also working across React, databases, Linux servers, and DevOps automation.
```

CTA buttons:

```
[ Let's Connect ] 
[ Download Resume ]
```

---

### Right Side (Visual)

Don't use a big photo unless you want to.

Better options:

#### Option 1 (My favorite)

A clean developer illustration:

* Laptop
* Code editor
* Soft gradients

#### Option 2


Your professional photo in a circular frame.

---

# Hero Additional Details

Under the main introduction, add a small "currently" card.

Example:

```
Currently

Software Developer at SiliconMount Tech Services

Exploring:
Backend Engineering • System Design • Linux • DevOps
```

This gives visitors immediate context.

---

# Footer (Common Across All Pages)

I would make the footer simple but useful.

---

## Left Section

```
> DM_

Building reliable software with clean architecture and thoughtful engineering.
```

---

## Middle Section — Quick Links

```
Home
About
Projects
Contact
```

---

## Right Section — Connect

Icons:

* GitHub
* LinkedIn
* Email

---

## Bottom Line

```
© 2026 Dhanashri Mahade.
Built with React, Tailwind CSS, FastAPI & MySQL.
```

---

# Visitor Counter (Your Idea)

Honestly, I like this idea for a personal portfolio.

You can display:

```
Visitors Today: 43

Total Visitors: 2,315
```

It adds a little nostalgic "old web" feeling but can still look modern.

**Implementation idea:**

Database table:

```
portfolio_analytics

id
date
visitor_count
```

And another table:

```
portfolio_visitors

id
ip_address (hashed)
visited_at
```

Use this carefully and respect privacy (for example, store hashed identifiers rather than raw personal data).

Show it in a very small text area at the bottom of the footer.

---


# Landing Page Structure

Your landing page should be a **high-level overview**, not too much information.

Final suggestion:

```
Header

Hero Section

Currently Card

Core Expertise

Featured Projects

Development Philosophy

Footer
```

---

## 1. Hero Section (Already finalized)

```
Hi, I'm Dhanashri 👋

Software Developer building reliable backend systems and modern web applications.

I specialize in backend engineering with FastAPI and Spring Boot, while also working across React, databases, Linux servers, and DevOps automation.

[ Let's Connect ] [ Download Resume ]
```

---

## 2. Currently Card (Definitely keep it)

A nice highlighted card.

Example:

```
Currently

Software Developer at SiliconMount Tech Services

Building:
Production applications • Backend APIs • Deployment automation

Learning:
Distributed Systems • Advanced Backend Engineering • DevOps
```

---

## 3. Core Expertise

This will immediately tell people what kind of engineer you are.

Cards layout:


---

### Backend Engineering

> Designing REST APIs, database schemas, and scalable backend services using modern frameworks and best practices.

---

### System Architecture

> Designing maintainable applications with clean architecture, modular design patterns, and microservices-based systems.

---

### DevOps & Linux

> Managing Linux servers, Docker-based deployments, CI/CD automation, reverse proxies, SSL configuration, monitoring, and production operations.

---

### Frontend Development

> Building responsive and intuitive user interfaces using React and modern frontend technologies.

---


---

## 4. Featured Projects

Do not show all projects on the landing page.

Only your best 3.

Example:

```
AI Proctor System
Production-grade examination platform with AI monitoring.

Asset Management System
Enterprise solution for managing organizational assets.

Community Application
Scalable application with modern backend architecture.
```

Button:

```
View All Projects →
```

---

## 5. Development Philosophy (My favorite addition)

This will give your website personality.

Title:

## How I Think as an Engineer

Example text:

> I believe good software is not just about writing code. It is about understanding problems, designing reliable systems, and building solutions that are simple, maintainable, and scalable.

This section will make your portfolio feel like it belongs to an engineer, not just a person listing technologies.

---


---
---

# About Page Structure

The About page can be much deeper.

```
About Me

My Journey
↓
Professional Experience
↓
Education
↓
Skills & Technologies
↓
Development Activity
    ├── Professional GitHub
    └── Personal GitHub
↓
Current Learning
↓
Beyond Code (Optional)
```

---
---

## Development Activity section (About Page)

I would make a dedicated section:

## **Development Activity**

Small intro:

> My coding journey across professional projects, personal experiments, and continuous learning.

---

## Split it into two cards

### 🏢 Professional Development

**GitHub Account:** (Professional)

Show:

* GitHub contribution graph
* Total commits
* Repositories
* Languages used
* Contribution streak (optional)

Small note:

> Building production-grade applications, backend services, deployment automation, and engineering solutions.

---

### 🌱 Personal Learning & Experiments

**GitHub Account:** (Personal)

Show:

* Contribution graph
* Personal repositories
* Side projects
* Learning experiments

Small note:

> Exploring new technologies, creating side projects, and experimenting with ideas outside of work.

---

Actually, I like this more than showing only one account because it tells your complete story:

* Professional discipline
* Personal curiosity

And a recruiter will understand that your professional account reflects your daily work.

---

---

## "Beyond Code" (I actually recommend adding this)

Not a big section.

Just a small card:

```
Beyond Code

When I am away from the keyboard, I enjoy watching and playing cricket, listening to music, and exploring stories.
```

Because remember, your portfolio should show **the developer and the person behind the code**.

---



---

# 1. My Journey (Story Section)

This section should answer:

> "How did I become a software developer?"

Do not make it a list of dates. Make it a **short personal story** with a timeline feel.

## UI Idea

A vertical timeline with milestones.

Example:

```
🌱 Started My Journey

Began my path in Computer Engineering with a curiosity to understand how software works and how technology can solve real-world problems.

        ↓

💻 Entered Professional Development

Started my internship at SiliconMount Tech Services during my final year, where I transitioned from learning concepts to building real-world applications.

        ↓

🚀 Growing as an Engineer

Worked on backend systems, databases, deployments, CI/CD pipelines, Linux servers, and production-grade applications while continuously improving my engineering skills.

        ↓

🎯 Current Focus

Currently working as a Senior Software Developer, exploring backend architecture, distributed systems, Linux, and DevOps while building reliable and scalable software.
```

---

### Why this works?

A recruiter sees your growth:

Student → Intern → Developer → Engineer

instead of just seeing years.

---

# 2. Professional Experience

This should be a more formal timeline.

## UI Idea

A vertical career timeline with cards.

---

## SiliconMount Tech Services

### Senior Software Developer

**April 2026 – Present**

* Leading backend development for production applications.
* Designing APIs and database structures.
* Working with system architecture and microservices.
* Guiding junior developers and reviewing implementations.
* Managing deployments, CI/CD, and server operations.

---

### Junior Software Developer

**June 2025 – March 2026**

* Developed backend APIs using FastAPI and Spring Boot.
* Designed database schemas and optimized SQL queries.
* Built frontend modules using React and Tailwind CSS.
* Worked on Docker-based deployment and Linux servers.

---

### Software Developer Intern

**December 2024 – May 2025**

* Started working on real-world software projects.
* Learned professional development workflows.
* Contributed to backend development, debugging, and database operations.

---

## UI Enhancement

At the top of the experience section, show a small achievement card:

```
1+ Years Professional Experience

Intern → Junior Developer → Senior Developer

Building production applications from development to deployment
```

---

# 3. Education

Do not make it a boring table.

Use cards or timeline.

---

## 🎓 Bachelor of Technology (B.Tech)

**Computer Engineering**

Dr. Babasaheb Ambedkar Technological University

2023 – 2025

* Direct Second Year Admission
* Specialized in Computer Engineering

---

## 🎓 Diploma

**Computer Engineering**

Dr. Babasaheb Ambedkar Technological University

2020 – 2023

---

## 🏫 Secondary School

**Maharashtra State Board**

New English School, Chandore

Completed 10th Standard

---

## Small UI Idea

Desktop:

```
[ B.Tech ] [ Diploma ] [ School ]
```

or a vertical timeline.

---

# 4. Skills & Technologies (Make This Attractive)

I agree with you. This should not be just:

```
Python • Java • React • MySQL
```

That looks boring.

Make it a **technology dashboard** with categories.

---

# UI Design

Use cards in a grid.

---

## Backend Engineering

```
FastAPI
Spring Boot
Java
Python
REST APIs
JWT Authentication
Microservices Architecture
API Design
```

---

## Frontend Development

```
React.js
JavaScript
TypeScript (when learned)
HTML5
CSS3
Tailwind CSS
Responsive Design
```

---

## Databases & Data Design

```
MySQL
Database Design
SQL Optimization
Schema Design
Indexing
Normalization
```

---

## DevOps & Deployment

```
Docker
GitHub Actions
CI/CD Pipelines
Linux Server Management
Caddy Reverse Proxy
SSL Configuration
Domain Management
```

---

## System Operations & Monitoring

```
Server Monitoring
Log Management
Automation Scripts
Production Debugging
Performance Analysis
```

---

## Tools & Collaboration

```
Git
GitHub
Postman
Swagger/OpenAPI
Agile Development
Technical Documentation
```

---

# My Favourite UI Idea for Skills

Each category as a glass-like card:

```
┌────────────────────┐
│ ⚙ Backend Engineering
│
│ FastAPI   Spring Boot
│ Python    Java
│ REST APIs JWT
│ Microservices
└────────────────────┘
```

Technologies shown as **small rounded badges (pills)**.

Example:

```
[ FastAPI ] [ Docker ] [ Linux ] [ React ]
```

When someone hovers:

* Slight elevation
* Sky blue border
* Smooth transition


---

## Current Learning

Small introduction:

> Continuously expanding my knowledge in backend engineering, scalable systems, and modern infrastructure to build more reliable and efficient software.

---

## UI Idea: Learning Cards

### 🏗️ Distributed Systems

```
Understanding how large-scale applications are designed with concepts like scalability, communication patterns, fault tolerance, and system reliability.
```

---

### ⚡ Advanced Backend Engineering

```
Deepening my knowledge of software architecture, design patterns, performance optimization, and building maintainable backend systems.
```

---

### 🐧 Linux & System Administration

```
Exploring deeper Linux internals, server optimization, security practices, and production environment management.
```

---

### 🚀 DevOps & Cloud Infrastructure

```
Learning advanced CI/CD strategies, container orchestration, cloud services, and infrastructure automation.
```

---

### 🗄️ Database Engineering

```
Improving understanding of database optimization, indexing strategies, query performance, and scalable data design.
```

---

# A More Minimal Version (if you want cards)

```
Distributed Systems
Scalability • Reliability • Communication Patterns

Advanced Backend Engineering
Architecture • Design Patterns • Performance

Linux & Infrastructure
System Administration • Security • Optimization

DevOps & Cloud
CI/CD • Container Orchestration • Automation

Database Engineering
Optimization • Indexing • Scalable Design
```

---

My recommendation is to make this section visually different from **Skills**.

* **Skills & Technologies** → "What I know and use today."
* **Current Learning** → "Where I am heading next."

This creates a nice story on the About page:


---

---

# Projects Page Philosophy

The message should be:

> "I build real-world software systems from architecture and database design to deployment and production monitoring."

---

# Projects Page Structure

```
Projects Page

Hero Section
      ↓
Project Categories Filter
      ↓
Featured Projects
      ↓
Other Projects
      ↓
Development Process / Engineering Approach (Optional)
```

---

# 1. Projects Hero Section

Just like the Home page has a hero, the Projects page should have a small introduction.

### UI

Large heading:

```
Projects
```

Subtitle:

> A collection of professional and personal projects showcasing my experience in backend engineering, system architecture, full-stack development, and production deployment.

---

Maybe a small stats row below:

```
Production Projects   Personal Projects   Technologies Used
         3                    5                   15+
```

This gives a quick overview.

---

# 2. Project Categories / Filter

This will make the page feel modern.

A horizontal filter bar:

```
[ All ]

[ Professional ]

[ Personal ]

[ Backend ]

[ Full Stack ]

[ DevOps ]
```

Clicking a filter will show matching projects.

---

# 3. Featured Projects (Most Important)

Your best projects should appear first.

I would divide them into:

## Professional Projects

These should be highlighted with a small badge:

```
PRODUCTION
```

or

```
Professional Experience
```

---

## Project Card UI

A large modern card.

Desktop:

```
----------------------------------------------------
|                     Project Image                 |
|                                                    |
| AI Proctor System                  [PRODUCTION]    |
|                                                    |
| AI-based examination platform with secure          |
| monitoring and scalable backend architecture.      |
|                                                    |
| My Contribution:                                   |
| ✓ Backend API Development                          |
| ✓ Database Design                                  |
| ✓ Microservices Architecture                       |
| ✓ Docker Deployment                                |
| ✓ CI/CD Automation                                 |
| ✓ Linux Server Management                          |
|                                                    |
| Technologies                                       |
| [FastAPI] [React] [MySQL] [Docker] [Linux]         |
|                                                    |
| View Details      Architecture                     |
----------------------------------------------------
```

---

# 4. Project Details Modal / Separate Page

I actually recommend a separate route.

Example:

```
/projects/ai-proctor-system
```

Because some of your projects deserve more explanation.

The details page can contain:

---

## Overview

What problem does it solve?

---

## System Architecture

Diagram:

```
React Frontend
       |
API Gateway
       |
Backend Services
       |
MySQL Database
       |
Linux VPS
```

---

## My Responsibilities

A detailed list:

* Designed database schema
* Built backend APIs
* Created authentication flow
* Implemented deployment pipelines
* Configured reverse proxy and SSL
* Added monitoring and logging

---

## Technologies Used

Badges.

---

## Challenges & Learnings

This section is very impressive.

Example:

> Implementing reliable deployments taught me the importance of automation, monitoring, and maintaining production systems.

---

# 5. Personal Projects

Same card style, but with a different badge:

```
PERSONAL
```

Examples:

* Student Management System
* Women's CricStars
* Portfolio Website (later 😄)
* Other experiments

For personal projects, you can include:

```
GitHub Repository
Live Demo
```

---

# 6. Project Images

Very important.

Do not leave empty cards.

Use:

* Actual screenshots (if allowed)
* Dashboard previews
* Architecture illustrations
* UI mockups

For company projects:

* Avoid confidential information.
* Use blurred screenshots if necessary.
* Use custom architecture diagrams.

---

# 7. Engineering Impact Section (Optional but I love this)

At the bottom:

## How I Build Software

Small cards:

```
Architecture First
I focus on designing maintainable and scalable systems.

Clean Backend Design
I build structured APIs and efficient databases.

Reliable Deployment
I automate deployments and maintain production environments.
```

---

# Final Projects Page Flow

```
Projects

"A collection of real-world applications and engineering solutions."

↓
Project Statistics

↓
Filter Tabs

↓
Featured Professional Projects

↓
Personal Projects

↓
My Engineering Approach (Optional)
```

---

# My Recommendation for Your Portfolio

For your level of experience, **do not focus only on "what the project does."**

Many developers write:

> "Built an e-commerce website using React and Node.js."

That is very ordinary.

Your project cards should answer:

```
What was the problem?
What did I build?
What was my contribution?
How was it deployed?
What engineering decisions were involved?
```

That is what will make your portfolio stand out.

---

---

# Contact Page — Final Plan

## Page Goal

The Contact page should be simple, professional, and approachable. It should make visitors feel comfortable reaching out for professional opportunities, collaborations, technical discussions, or general conversations.

---

# 1. Contact Hero Section

**Heading:**

```
Let's Connect
```

**Subtitle:**

> Have a project idea, a collaboration opportunity, or simply want to discuss software engineering? Feel free to reach out. I would be happy to connect with you.

---

# 2. Contact Main Section

A two-column responsive layout.

## Left Side — Contact Information

Display your professional contact details as clean cards.

### Email

```
📧 Email

your-email@example.com
```

### LinkedIn

```
💼 LinkedIn

Connect with my professional journey.
```

### GitHub

```
💻 GitHub

Explore my projects and development activity.
```

### Location

```
📍 Maharashtra, India
```

---

## Right Side — Contact Form

### Form Fields

**Required Fields:**

```
Full Name *
Email Address *
Subject *
Message *
```

**Optional Field:**

```
Mobile Number
```

---

### Submit Button

```
Send Message
```

---

# 3. Availability Card

A small professional section below the main contact area.

### Example Content

```
Current Availability

🟢 Open to software engineering discussions, collaborations, and professional opportunities.
```

---

# 4. Response Information

A small note to set expectations.

Example:

> I usually respond to messages within 24–48 hours.

---

# 5. Social & Professional Links

A dedicated section with clickable cards or icons:

* GitHub — Explore my code and projects.
* LinkedIn — Connect with my professional journey.
* Email — Send a direct message.

---

# 6. Footer

The common footer used across all pages:

* `> DM_` branding
* Short engineering tagline
* Quick navigation links
* Social links
* Visitor statistics (Today & Total)
* Copyright and technology stack

---

# Contact Page UI Flow

```
Contact Hero
        ↓
Contact Information | Contact Form
        ↓
Availability Status
        ↓
Social & Professional Links
        ↓
Common Footer
```

---

# Backend Database Plan

For this portfolio project, using an auto-increment `id` is completely sufficient. A UUID is not necessary because this is a small contact message system and the records are internal.

### Table: `contact_messages`

```
id (Primary Key, Auto Increment)
full_name
email
mobile (Nullable)
subject
message
is_read
created_at
updated_at
```

Additional fields like `is_read`, `created_at`, and `updated_at` are useful because they allow you to manage messages properly in the future if you create an admin dashboard.

---

