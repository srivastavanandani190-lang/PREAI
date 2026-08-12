<div align="center">

<!-- HERO -->

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:050008,50:16002B,100:4C1D95&height=230&section=header&text=PrepAI&fontSize=72&fontColor=FFFFFF&fontAlignY=42&desc=AI-Powered%20Interview%20Preparation%20Platform&descAlignY=65&descSize=20&descColor=E9D5FF" />

<br/>

 </div>
<div align="center">
<div align="center">
<img src="https://readme-typing-svg.demolab.com?font=Montserrat&weight=800&size=24&duration=2800&pause=900&color=6D28D9&center=true&vCenter=true&width=850&height=55&lines=Prepare+Smarter.+Practice+With+AI.+Perform+With+Confidence.;Your+Personal+AI+Interview+Partner.;Simulate+Real+Interviews.+Analyze+Your+Performance.;Turn+Every+Interview+Into+An+Opportunity+To+Improve.;PrepAI+%E2%80%94+Where+Preparation+Meets+AI." alt="PrepAI animated tagline" />

</div>



### 🛠️ Built With

<br/>

<img src="https://skillicons.dev/icons?i=react,vite,tailwind,nodejs,express,mongodb,firebase&theme=dark" />
</br>
<br/> 

<img src="https://img.shields.io/badge/Google_Gemini-0B0612?style=for-the-badge&logo=google&logoColor=8B5CF6" />
<img src="https://img.shields.io/badge/Mongoose-0B0612?style=for-the-badge&logo=mongoose&logoColor=880000" />
<img src="https://img.shields.io/badge/JWT-0B0612?style=for-the-badge&logo=jsonwebtokens&logoColor=FFFFFF" />
<img src="https://img.shields.io/badge/REST_API-0B0612?style=for-the-badge&logo=fastapi&logoColor=FFFFFF" />
<img src="https://img.shields.io/badge/bcrypt.js-0B0612?style=for-the-badge&logo=letsencrypt&logoColor=FFFFFF" />
<img src="https://img.shields.io/badge/Multer-0B0612?style=for-the-badge&logo=node.js&logoColor=68A063" />

<br/> 
 
</div>

---
 





## 🌌 What is PrepAI?

**PrepAI** is an AI-powered interview preparation platform designed to create a realistic and personalized **AI interview environment for any domain**.

Instead of preparing with static question banks, PrepAI allows candidates to:

> 🎯 Choose their interview domain
> 🤖 Practice with an AI interviewer
> 📄 Provide their resume as context
> 🎙️ Experience realistic interview conversations
> 🧠 Receive AI-powered evaluation
> 📊 Analyze their performance
> 🚀 Identify exactly what they need to improve

Whether you're preparing for **Software Engineering, Data Science, Cloud, Cybersecurity, Embedded Systems, Mechanical Engineering, System Design, or other domains**, PrepAI adapts the interview experience to your preparation goals.

---

# ⚡ PrepAI at a Glance

<table>
<tr>

<td width="50%" align="center">

### 🤖 AI Mock Interviews

Realistic AI-driven interviews powered by **Google Gemini**.

</td>

<td width="50%" align="center">

### 🎯 Any Domain

Configure interviews according to your specific career domain.

</td>

</tr>

<tr>

<td width="50%" align="center">

### 📄 Resume Intelligence

Upload your resume and receive personalized interview questions and ATS analysis.

</td>

<td width="50%" align="center">

### 📊 Smart Analytics

Understand your strengths, weaknesses and overall interview performance.

</td>

</tr>

<tr>

<td width="50%" align="center">

### 💬 AI Interview Assistant

Get personalized guidance while preparing for technical and behavioral interviews.

</td>

<td width="50%" align="center">

### 📈 Progress Tracking

Track previous sessions and continuously improve your performance.

</td>

</tr>
</table>

---

# ⚡ User Flow

```mermaid
flowchart LR

A[👤 Candidate]
--> B[🎯 Select Domain]

B --> C[⚙️ Configure Interview]

C --> D[📄 Upload Resume]

D --> E[🤖 AI Interview]

E --> F[🎙️ Answer Questions]

F --> G[🧠 AI Evaluation]

G --> H[📊 Performance Analytics]

H --> I[🎯 Identify Weak Areas]

I --> J[🚀 Practice Again]
```

---

# ✨ Core Features

## 🤖 AI-Powered Mock Interviews

PrepAI transforms your browser into an intelligent interview environment.

The AI interviewer can generate questions based on:

* Selected domain
* Interview type
* Difficulty level
* Resume context
* Previous responses

Powered by **Google Gemini**, the system creates a dynamic interview experience rather than simply displaying predefined questions.

---

## 🎯 Domain-Specific Interviews

Prepare for interviews according to your career path.

```text
💻 Software Engineering
📊 Data Science
☁️ Cloud Engineering
🛡️ Cybersecurity
🔌 Embedded Systems
🏗️ System Design
⚙️ Mechanical Engineering
➕ Extensible to additional domains
```

---

# 🏗️ System Architecture

```mermaid
flowchart TB

User["👤 Candidate"]

User --> React

React["⚛️ React + Vite"]

React --> Firebase["🔥 Firebase"]
React --> API["🌐 REST API"]

API --> Backend

Backend["🚀 Node.js + Express"]

Backend --> Auth["🔐 JWT + bcrypt"]
Backend --> Gemini["🤖 Google Gemini AI"]
Backend --> Mongo["🍃 MongoDB + Mongoose"]
Backend --> Upload["📤 Multer"]

Gemini --> Interview["🎙️ AI Interview Engine"]
Gemini --> Resume["📄 Resume Analysis"]
Gemini --> Analytics["📊 Performance Analysis"]
Gemini --> Assistant["💬 AI Assistant"]

Upload --> PDF["📕 PDF Parser"]
Upload --> DOCX["📘 Mammoth DOCX Parser"]

Resume --> PDF
Resume --> DOCX

Mongo --> Dashboard["📈 Dashboard & Interview History"]

Interview --> Dashboard
Analytics --> Dashboard

style User fill:#050008,stroke:#A855F7,color:#FFFFFF
style React fill:#0B0612,stroke:#A855F7,color:#FFFFFF
style Backend fill:#0B0612,stroke:#9333EA,color:#FFFFFF
style Gemini fill:#16002B,stroke:#C084FC,color:#FFFFFF
style Mongo fill:#0B0612,stroke:#A855F7,color:#FFFFFF
style Dashboard fill:#16002B,stroke:#C084FC,color:#FFFFFF
```

---



## 📄 AI Resume Analyzer

Upload your resume and allow PrepAI to understand your professional profile.

### Resume Analysis Includes

```text
📈 ATS Score
💪 Resume Strengths
⚠️ Areas for Improvement
🎯 Personalized Interview Questions
🧠 AI-Generated Feedback
```

Supported document processing includes PDF and DOCX-based resumes.

---

## 🎙️ Conversational Interview Experience

PrepAI is designed around a realistic interview flow.

```text
AI Interviewer
      ↓
Question
      ↓
Candidate Response
      ↓
AI Evaluation
      ↓
Next Question
      ↓
Performance Analysis
```

The goal is to make preparation feel closer to an actual interview instead of a traditional quiz.

---

## 📊 AI Performance Analytics

After an interview, PrepAI analyzes your performance across multiple dimensions.

| Metric                | Purpose                        |
| --------------------- | ------------------------------ |
| 🎯 Technical Accuracy | Measures technical correctness |
| 🧠 Problem Solving    | Evaluates reasoning ability    |
| 🗣️ Communication     | Analyzes clarity of responses  |
| ⏱️ Speech Metrics     | Evaluates response pacing      |
| 📈 Overall Score      | Provides overall performance   |
| 📝 Question Analysis  | Reviews individual responses   |

---

## 💬 AI Interview Assistant

Get instant AI assistance while preparing.

Ask questions about:

* Interview concepts
* Technical topics
* Behavioral interviews
* System design
* Resume preparation
* Career preparation
* Domain-specific interview questions

---

# 🧭 How PrepAI Works

```mermaid
flowchart LR

    A["👤 Candidate"] --> B["🎯 Select Domain"]

    B --> C["⚙️ Configure Interview"]

    C --> D["📄 Upload Resume"]

    D --> E["🤖 AI Interview Engine"]

    E --> F["🎙️ Mock Interview"]

    F --> G["🧠 Gemini Evaluation"]

    G --> H["📊 Performance Analytics"]

    H --> I["🎯 Improvement Areas"]

    I --> J["📈 Track Progress"]

    J --> K["🚀 Interview Again"]

    style A fill:#0B0714,stroke:#A855F7,color:#fff
    style E fill:#1E1033,stroke:#9333EA,color:#fff
    style G fill:#1E1033,stroke:#A855F7,color:#fff
    style H fill:#1E1033,stroke:#C084FC,color:#fff
    style K fill:#0B0714,stroke:#A855F7,color:#fff
```


---


# 🔄 AI Interview Pipeline

```mermaid
sequenceDiagram

    participant U as 👤 Candidate
    participant F as ⚛️ Frontend
    participant S as 🚀 Express Server
    participant G as 🤖 Gemini
    participant DB as 🍃 MongoDB

    U->>F: Select Domain & Interview Type
    F->>S: Start Interview Request

    S->>DB: Load User / Session Data
    DB-->>S: Candidate Context

    S->>G: Generate Interview Question
    G-->>S: AI Question

    S-->>F: Display Question
    F-->>U: Ask Question

    U->>F: Submit Response
    F->>S: Candidate Answer

    S->>G: Evaluate Response
    G-->>S: AI Evaluation

    S->>DB: Save Interview Data

    S->>G: Generate Next Question
    G-->>S: Next Question

    S-->>F: Continue Interview

    F-->>U: Display Performance Report
```

---
 
 
# 🧩 Complete Stack

| Layer             | Technologies                            |
| ----------------- | --------------------------------------- |
| 🎨 Frontend       | React, Vite, Tailwind CSS, React Router |
| 🔥 Authentication | Firebase, JWT, bcrypt.js                |
| 🚀 Backend        | Node.js, Express.js                     |
| 🗄️ Database      | MongoDB, Mongoose                       |
| 🤖 AI             | Google Gemini                           |
| 📄 Documents      | PDF Parser, Mammoth                     |
| 🌐 API            | REST APIs                               |
| 📤 Uploads        | Multer                                  |

---
 

# 🏆 Built For

<div align="center">

| 👨‍💻              | 📊              | ☁️              | 🛡️           |
| ------------------ | --------------- | --------------- | ------------- |
| Software Engineers | Data Scientists | Cloud Engineers | Cybersecurity |

| 🔌                 | 🏗️              | ⚙️                   | 🎓       |
| ------------------ | ---------------- | -------------------- | -------- |
| Embedded Engineers | System Designers | Mechanical Engineers | Students |

</div>
 
---

# 🔐 Security

PrepAI uses multiple layers of application security:

* 🔑 JWT authentication
* 🔒 bcrypt password hashing
* 🛡️ Protected API routes
* 🔐 Environment variables for secrets
* 🌐 CORS configuration
* 📁 Controlled file uploads

---

 <!-- PREMIUM FOOTER -->

<br/><br/>

<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:4C1D95,50:16002B,100:050008&height=180&section=footer&text=PrepAI&fontSize=48&fontColor=FFFFFF&fontAlignY=55&desc=Prepare%20Smarter%20%E2%80%A2%20Practice%20Better%20%E2%80%A2%20Perform%20With%20Confidence&descAlignY=75&descSize=15&descColor=E9D5FF" />

 
