import { GoogleGenerativeAI } from '@google/generative-ai';

// Comprehensive 25-Question Domain Bank Matrix
export const DOMAIN_QUESTION_BANKS = {
  'Software Engineering': [
    "What are the core differences between process memory layout (stack vs heap) and how do garbage collectors handle them?",
    "Explain the concept of Big-O time and space complexity using a practical sorting algorithm example.",
    "How do you optimize an LRU Cache to guarantee O(1) time complexity for both get and put operations?",
    "What is the difference between concurrency and parallelism in modern multi-threaded applications?",
    "Explain the principles of RESTful API design and when you would choose GraphQL or gRPC instead.",
    "How do database indexes (B-Trees and Hash indexes) speed up queries, and what are their write penalties?",
    "What is event-loop architecture in asynchronous runtimes like Node.js or browser JS?",
    "Describe the SOLID design principles and give an example of Single Responsibility in practice.",
    "What is the difference between SQL relational transactions (ACID) and NoSQL eventual consistency (BASE)?",
    "How do you prevent memory leaks in long-running web applications or single-page React apps?",
    "Explain how CORS (Cross-Origin Resource Sharing) works and how preflight OPTIONS requests are handled.",
    "How do web sockets differ from HTTP long-polling and Server-Sent Events (SSE)?",
    "Explain the difference between optimistic concurrency control and pessimistic locking in databases.",
    "How would you implement idempotent API endpoints for financial transaction processing?",
    "What are design patterns like Singleton, Factory, Strategy, and Observer, and when should you avoid them?",
    "Explain microservice saga patterns for distributed database transactions across multiple microservices.",
    "How do JWT (JSON Web Tokens) work, and how do you securely handle refresh tokens and revocation?",
    "Describe unit testing vs integration testing vs end-to-end testing strategies for CI/CD pipelines.",
    "How would you debug a production memory spike or memory leak in a live web server?",
    "What are continuous integration and deployment best practices for zero-downtime releases?",
    "Describe a technical conflict you had with a teammate regarding system architecture, and how you resolved it.",
    "Tell me about a time when you missed a deployment deadline due to unexpected bugs, and how you handled communication.",
    "How do you prioritize tech debt vs new feature development when working under tight product deadlines?",
    "Describe a project where you took leadership in refactoring a legacy monolithic codebase.",
    "Where do you see software engineering trends heading over the next 3 to 5 years, and how do you continuously learn?"
  ],
  'Embedded Systems': [
    "What is the role of the volatile keyword in C/C++ for memory-mapped I/O and interrupt handlers?",
    "Explain the difference between polling and Interrupt Service Routines (ISRs) in microcontrollers.",
    "How do you manage race conditions when sharing global variables between an ISR and the main loop?",
    "What is the difference between I2C, SPI, and UART communication protocols regarding speed, wiring, and master/slave topology?",
    "Explain bare-metal programming vs Real-Time Operating Systems (RTOS).",
    "What is priority inversion in an RTOS, and how does priority inheritance or ceiling protocol solve it?",
    "How do Watchdog Timers (WDT) prevent system lockups in autonomous embedded hardware?",
    "Explain memory alignment, struct padding, and #pragma pack(1) in C for hardware registers.",
    "How do Direct Memory Access (DMA) controllers offload data transfers from the CPU?",
    "What is the difference between Harvard and von Neumann processor architectures?",
    "How do Pulse Width Modulation (PWM) signals control motor speeds and power delivery?",
    "Explain GPIO pin configurations: open-drain vs push-pull, pull-up vs pull-down resistors.",
    "What is a CAN bus (Controller Area Network) protocol, and how is arbitration handled in automotive systems?",
    "How do Analog-to-Digital Converters (ADC) work, and what is Nyquist-Shannon sampling theorem?",
    "What are memory barriers (fences) and atomic instruction primitives in ARM Cortex-M processors?",
    "How do you write low-power sleep modes and wake-up interrupt triggers for battery-operated IoT nodes?",
    "Explain bootloader design: how does an embedded device safely perform Over-The-Air (OTA) firmware updates?",
    "What is JTAG and SWD debugging, and how do hardware breakpoints operate?",
    "How do inline assembly instructions interface with C functions in embedded compilers?",
    "How do you test and debug intermittent hardware glitches like switch debouncing or power rail drops?",
    "Describe a time when you had to debug a hardware-software integration failure under time pressure.",
    "How do you handle firmware memory constraints when fitting code into tiny Flash and SRAM limits?",
    "Tell me about a safety-critical embedded project you built and how you ensured fault tolerance.",
    "How do you document hardware register maps and HAL drivers for team cross-collaboration?",
    "What embedded wireless protocols (BLE, Zigbee, LoRaWAN, Thread) do you prefer for low-power IoT networks?"
  ],
  'Data Science': [
    "Explain the bias-variance tradeoff in machine learning and how it impacts overfitting vs underfitting.",
    "What is the difference between L1 (Lasso) and L2 (Ridge) regularization?",
    "How do Decision Trees split nodes (Gini Impurity vs Entropy), and how do Random Forests prevent overfitting?",
    "Explain Gradient Boosting algorithms (XGBoost, LightGBM) vs Random Forests.",
    "What are precision, recall, F1-score, and ROC-AUC, and when is accuracy a misleading metric?",
    "How do you handle severe class imbalance in datasets (e.g. fraud detection)?",
    "Explain cross-validation strategies (K-Fold, Stratified K-Fold, TimeSeriesSplit).",
    "What is Principal Component Analysis (PCA), and how does singular value decomposition (SVD) perform dimension reduction?",
    "How do Gradient Descent and variants (Adam, RMSprop, SGD) update neural network weights?",
    "Explain the vanishing and exploding gradient problem in deep neural networks and how ReLU or ResNets fix it.",
    "What are Convolutional Neural Networks (CNNs) and Pooling layers used for in computer vision?",
    "Explain the Transformer architecture: Self-Attention mechanisms, Query-Key-Value vectors, and Positional Encoding.",
    "What is the difference between supervised, unsupervised, self-supervised, and reinforcement learning?",
    "How do embedding models (Word2Vec, BERT, OpenAI embeddings) represent high-dimensional semantic spaces?",
    "Explain A/B testing: P-values, statistical significance, confidence intervals, and minimum sample size estimation.",
    "What is data leakage in feature engineering, and how do you prevent it during preprocessing?",
    "How do Retrieval-Augmented Generation (RAG) systems combine Vector Databases (Pinecone/Faiss) with LLMs?",
    "Explain hyperparameter tuning techniques: Grid Search vs Random Search vs Bayesian Optimization.",
    "What is model drift and data drift in production ML pipelines, and how do you monitor them?",
    "How do you deploy machine learning models at scale using Docker, Triton, or ONNX runtimes?",
    "Describe a data science project where your model's predictions produced surprising business insights.",
    "Tell me about a time when a machine learning model failed in production, and how you diagnosed it.",
    "How do you explain complex machine learning model outputs (using SHAP or LIME) to non-technical stakeholders?",
    "How do you handle missing data, outlier detection, and feature scaling in messy production data?",
    "What ethical considerations or algorithmic bias precautions do you take when training AI models?"
  ],
  'Cloud Engineering': [
    "What are the key differences between IaaS, PaaS, and SaaS cloud service delivery models?",
    "Explain Infrastructure as Code (IaC) principles using Terraform vs CloudFormation.",
    "How do Docker containers isolate applications using Linux cgroups and namespaces?",
    "Explain Kubernetes core primitives: Pods, Services, Deployments, ReplicaSets, and Ingress.",
    "What is the difference between Blue-Green deployments and Canary deployments?",
    "How do AWS VPC subnets, Internet Gateways, NAT Gateways, and Route Tables isolate network traffic?",
    "Explain IAM (Identity and Access Management) best practices: Principle of Least Privilege and RBAC.",
    "What is the difference between Object Storage (S3), Block Storage (EBS), and File Storage (EFS)?",
    "How do reverse proxies and load balancers (ALB vs NLB) distribute traffic at Layer 7 vs Layer 4?",
    "Explain CI/CD pipeline automation using GitHub Actions, GitLab CI, or Jenkins.",
    "What is GitOps (e.g. ArgoCD, Flux), and how does it ensure cluster state mirrors Git repository commits?",
    "How do Prometheus and Grafana provide real-time metrics monitoring and alert management?",
    "What is distributed tracing (Jaeger, OpenTelemetry), and why is it vital for microservices?",
    "Explain cloud security posture management: DDoS protection (AWS Shield/Cloudflare) and WAF rules.",
    "How do Kubernetes Horizontal Pod Autoscalers (HPA) and Cluster Autoscalers scale workloads under load?",
    "What is disaster recovery: RTO (Recovery Time Objective) vs RPO (Recovery Point Objective)?",
    "Explain secret management best practices using HashiCorp Vault, AWS Secrets Manager, or Kubernetes Secrets.",
    "How do Service Meshes (Istio, Linkerd) provide mTLS encryption and traffic splitting between pods?",
    "Describe cloud FinOps cost optimization: Spot instances, Savings Plans, and auto-parking idle dev resources.",
    "How do site reliability engineers (SRE) define Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets?",
    "Describe a major production cloud outage you responded to, and how you conducted the post-mortem.",
    "How do you manage configuration drift between staging and production cloud environments?",
    "Tell me about a time when you migrated a legacy application to cloud-native Kubernetes containers.",
    "How do you collaborate with software development teams to enforce security compliance in CI/CD?",
    "Where do you see multi-cloud strategies and serverless architectures evolving in the future?"
  ],
  'Cybersecurity': [
    "Explain the CIA Triad (Confidentiality, Integrity, Availability) in information security.",
    "What is the difference between symmetric encryption (AES) and asymmetric encryption (RSA, ECC)?",
    "How does the TLS/SSL handshake establish an encrypted HTTPS connection over TCP?",
    "What is Cross-Site Scripting (XSS), and how do Content Security Policies (CSP) and input sanitization prevent it?",
    "Explain Cross-Site Request Forgery (CSRF) and how SameSite cookie attributes and anti-CSRF tokens mitigate it.",
    "What is SQL Injection (SQLi), and how do prepared statements and parameterized queries eliminate it?",
    "Explain the OWASP Top 10 web application vulnerabilities and their remediation strategies.",
    "What is Zero Trust Architecture, and how does it differ from traditional perimeter-based security?",
    "How do Identity Providers (IdP) implement Single Sign-On (SSO) using SAML 2.0 and OAuth 2.0 / OIDC?",
    "Explain the difference between vulnerability scanning, penetration testing, and red teaming.",
    "What is a Buffer Overflow attack, and how do ASLR (Address Space Layout Randomization) and DEP prevent execution?",
    "How do SIEM (Security Information and Event Management) tools aggregate security logs for incident detection?",
    "What is a Denial of Service (DoS) and Distributed Denial of Service (DDoS) attack, and how are SYN floods mitigated?",
    "Explain Public Key Infrastructure (PKI), Certificate Authorities (CA), and Certificate Revocation Lists (CRL).",
    "What are Man-in-the-Middle (MitM) attacks, and how does HTTP Strict Transport Security (HSTS) protect web users?",
    "Explain Endpoint Detection and Response (EDR) tools and how memory analysis detects fileless malware.",
    "What is the MITRE ATT&CK framework, and how is it used for threat modeling and adversary emulation?",
    "How do cloud security posture management (CSPM) tools audit S3 bucket permissions and IAM roles?",
    "Explain cryptographically secure hashing functions (SHA-256, Argon2, bcrypt) vs reversible encryption.",
    "What are the essential steps in a Cyber Incident Response Lifecycle (NIST SP 800-61)?",
    "Describe a time when you identified a critical security vulnerability before it was exploited.",
    "How do you balance strong security controls with developer velocity and user friction?",
    "Tell me about a incident post-mortem where a phishing attack or credential leak occurred, and how you remediated it.",
    "How do you stay updated on zero-day vulnerabilities (CVEs) and patch management policies?",
    "How do you conduct security awareness training and phishing simulations for non-technical employees?"
  ],
  'System Design': [
    "How would you design a scalable URL Shortener like Bitly handling millions of clicks per day?",
    "Design a real-time messaging application like WhatsApp or Slack with online presence and offline delivery.",
    "How would you design a global video streaming platform like Netflix or YouTube?",
    "Design a distributed rate limiter for API gateways operating across multi-region datacenters.",
    "How would you design a newsfeed system like Twitter / X with push vs pull fanout strategies?",
    "Design a ride-sharing service like Uber or Lyft with real-time geospatial location tracking.",
    "How would you design a distributed web crawler capable of scraping and indexing billions of web pages?",
    "Design an e-commerce flash sale system like Amazon Prime Day that handles high-concurrency inventory locks.",
    "How would you design a distributed key-value store like Amazon DynamoDB or Cassandra?",
    "Design a collaborative document editor like Google Docs or Notion with real-time conflict resolution (OT / CRDTs).",
    "How would you design a global Content Delivery Network (CDN) with edge caching and cache invalidation?",
    "Design a payment gateway processing platform handling idempotent transactions and fraud detection.",
    "How would you design a distributed logging and metrics search platform like Elasticsearch / ELK stack?",
    "Design a notification system sending push, SMS, and email alerts to millions of users reliably.",
    "How would you design a distributed file storage system like Dropbox or Google Drive?",
    "Design a real-time leaderboard system for gaming applications handling millions of updates per minute.",
    "How would you design a food delivery dispatch platform like DoorDash or UberEats?",
    "Design a distributed job scheduler / task queue like Celery or Quartz executing periodic background tasks.",
    "How would you design a parking lot management system with automated gate sensors and payment kiosks?",
    "Design a hotel or flight booking reservation system guaranteeing zero double-booking over concurrent requests.",
    "How do you approach capacity planning, storage estimation, and network bandwidth calculations during system design?",
    "Explain CAP Theorem (Consistency, Availability, Partition Tolerance) trade-offs with real system examples.",
    "What are database sharding strategies (Hash-based vs Range-based) and consistent hashing rings?",
    "How do you design microservices for high availability, fault tolerance, and circuit breaking (Resilience4j)?",
    "How do you present system design architectures clearly to senior engineering interviewers?"
  ],
  'Mechanical Engineering': [
    "Explain stress-strain curves: yield strength, ultimate tensile strength, Young's Modulus, and ductility.",
    "What is the difference between brittle and ductile material failure under static load?",
    "How do thermal expansion and thermal stress affect mechanical component clearances in engines?",
    "Explain the First and Second Laws of Thermodynamics and their applications in heat engines and heat pumps.",
    "What is the difference between laminar and turbulent fluid flow, and how is Reynolds Number calculated?",
    "Explain Bernoulli's principle and how venturi meters measure fluid flow rate.",
    "What are gear ratios, mechanical advantage, and torque transmission in planetary gearboxes?",
    "How do Finite Element Analysis (FEA) tools simulate stress concentration and von Mises stress?",
    "What is metal fatigue, and how is the S-N curve used to estimate fatigue life?",
    "Explain Geometric Dimensioning and Tolerancing (GD&T) principles: Datum reference frames, MMC, and LMC.",
    "What are heat transfer mechanisms: Conduction (Fourier's Law), Convection (Newton's Cooling), and Radiation (Stefan-Boltzmann)?",
    "How do heat exchangers (shell-and-tube vs plate) optimize thermal effectiveness?",
    "What is the difference between isotropic, anisotropic, and orthotropic material properties?",
    "Explain HVAC refrigeration cycles: Compressor, Condenser, Expansion Valve, and Evaporator.",
    "How do bearing selections (ball, roller, fluid film) handle radial vs axial thrust loads?",
    "What are manufacturing processes: CNC machining, casting, forging, injection molding, and 3D printing trade-offs?",
    "How do vibration analysis and natural frequency (resonance) prevent structural failure in rotating machinery?",
    "What is Mohr's Circle, and how is it used to find principal stresses and maximum shear stress?",
    "Explain kinematics vs dynamics in multi-body mechanical linkages.",
    "How do hydraulic and pneumatic actuators convert fluid pressure into linear force?",
    "Describe a mechanical design project where your prototype failed testing, and how you redesigned it.",
    "How do you select appropriate factors of safety (FoS) when designing load-bearing components?",
    "Tell me about a time when you optimized a mechanical assembly for Design for Manufacturing and Assembly (DFMA).",
    "How do you coordinate with electrical and firmware engineers on mechatronic system integrations?",
    "What CAD software (SolidWorks, CATIA, Fusion 360) and simulation workflows do you utilize for mechanical design?"
  ]
};

function getAIModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    // Use gemini-1.5-flash or gemini-2.0-flash
    return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  } catch (err) {
    console.error('[Gemini Service] Error initializing AI Model:', err);
    return null;
  }
}

export async function generateNextTurn(
  domain = 'Software Engineering',
  difficulty = 'Easy',
  type = 'Technical',
  turnHistory = [],
  resumeText = ''
) {
  const model = getAIModel();
  const domainQuestions = DOMAIN_QUESTION_BANKS[domain] || DOMAIN_QUESTION_BANKS['Software Engineering'];
  const turnIndex = turnHistory.length;

  if (model) {
    try {
      const historyText = turnHistory.map((t, idx) => `Turn ${idx+1}:\nInterviewer: ${t.question}\nCandidate: ${t.candidateTranscript}`).join('\n\n');
      
      const systemPrompt = `
You are Google Gemini acting as an expert senior technical interviewer conducting a live voice mock interview.

Interview Configuration:
- Domain: ${domain}
- Difficulty Level: ${difficulty}
- Interview Type: ${type}
- Candidate Resume Context: ${resumeText || 'No resume file uploaded.'}

Domain Question Reference Matrix (Select and adapt from these 25 domain questions):
${domainQuestions.map((q, i) => `${i+1}. ${q}`).join('\n')}

Rules:
1. Ask questions strictly tailored to the target domain: ${domain}.
2. Use the Candidate's Resume Context if provided to ground the technical scenario in their past experience.
3. Keep spoken responses concise (2 to 4 sentences maximum) for natural text-to-speech audio.
4. Do NOT output markdown, code blocks, or bullet points. Ask exactly ONE clear question at a time.

Conversation History:
${historyText || 'Turn 1: Introduce yourself as Google Gemini AI Interviewer for ' + domain + ' (' + difficulty + ' level), and ask question #1 tailored to their background.'}

Provide your next spoken interview question.
`;

      const result = await model.generateContent(systemPrompt);
      const text = result.response.text().trim();
      return text;
    } catch (err) {
      console.error('[Gemini Service] Error generating next turn:', err.message);
    }
  }

  // Robust Fallback using the 25 Domain Question Matrix
  const fallbackQuestion = domainQuestions[turnIndex % domainQuestions.length];

  if (turnIndex === 0) {
    return `Welcome to your ${difficulty}-level ${type} interview for the ${domain} role! I am your AI interviewer powered by Google Gemini. Let's start with your first technical domain question: ${fallbackQuestion}`;
  } else {
    return `Thank you for sharing your thoughts on that. Next, for the ${domain} role: ${fallbackQuestion}`;
  }
}

export async function evaluateInterviewAnalytics(domain = 'Software Engineering', difficulty = 'Medium', fullTurnHistory = []) {
  const model = getAIModel();

  if (model) {
    try {
      const transcriptText = fullTurnHistory.map((t, idx) => `Turn ${idx+1}:\nQuestion: ${t.question}\nCandidate Answer: ${t.candidateTranscript || 'No response provided.'}`).join('\n\n');

      const prompt = `
      You are an expert technical interviewer and executive talent evaluator analyzing a completed mock technical interview transcript for a ${difficulty} level ${domain} role.

      Input Data (Completed Interview Transcript):
      ${transcriptText}

      Task:
      Perform a deep, objective analysis of the candidate's performance across technical knowledge, problem-solving, and communication clarity.
      CRITICAL SCORING RULE: If the candidate provided 'No response provided.' or left the answer completely blank, you MUST give a score of 0 for that specific question. If all questions are blank, the overallScore and categoryScores MUST be exactly 0.

      Output Requirements:
      Return strictly VALID JSON (no markdown formatting, no fences, no surrounding conversational text) matching this EXACT schema:

      {
        "overallScore": 85,
        "categoryScores": {
          "technicalAccuracy": 88,
          "communicationClarity": 82,
          "problemSolving": 85
        },
        "keyStrengths": [
          "Top specific strength 1",
          "Top specific strength 2",
          "Top specific strength 3"
        ],
        "areasToImprove": [
          "Top specific area needing work 1",
          "Top specific area needing work 2",
          "Top specific area needing work 3"
        ],
        "speechAnalytics": {
          "fillerWordUsage": "Low",
          "pacing": "Ideal"
        },
        "questionBreakdown": [
          {
            "question": "Question text",
            "candidateAnswer": "Candidate response text",
            "score": 8,
            "idealAnswerSummary": "Brief ideal answer summary"
          }
        ],
        "summaryFeedback": "Concise executive summary (3-4 sentences detailing performance, potential, and readiness)."
      }
      `;

      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      if (text.startsWith("```json")) text = text.slice(7);
      if (text.startsWith("```")) text = text.slice(3);
      if (text.endsWith("```")) text = text.slice(0, -3);

      return JSON.parse(text.trim());
    } catch (err) {
      console.error('[Gemini Service] Error running Executive Talent Evaluator pass:', err.message);
    }
  }

  // Dynamic Fallback Analytics (when API key is missing or fails)
  const questionBreakdown = fullTurnHistory.map((t) => {
    const transcript = t.candidateTranscript || '';
    const wordCount = transcript.trim().length === 0 ? 0 : transcript.trim().split(/\s+/).length;
    // Calculate a dynamic score based on the length and detail of the answer
    let itemScore = 5;
    if (wordCount === 0) itemScore = 0;
    else if (wordCount > 60) itemScore = 9;
    else if (wordCount > 40) itemScore = 8;
    else if (wordCount > 20) itemScore = 6;
    else if (wordCount < 5) itemScore = 3;

    return {
      question: t.question || 'Technical Question',
      candidateAnswer: t.candidateTranscript || 'No response provided.',
      score: itemScore,
      idealAnswerSummary: `An ideal response for ${domain} highlights core trade-offs, system architecture edge cases, and runtime/space complexity.`
    };
  });

  const avgItemScore = questionBreakdown.length > 0
    ? Math.round((questionBreakdown.reduce((acc, q) => acc + q.score, 0) / questionBreakdown.length) * 10)
    : 40;

  // Generate dynamic strengths based on the score
  const keyStrengths = [];
  const areasToImprove = [];

  if (avgItemScore > 80) {
    keyStrengths.push(`Demonstrated exceptional technical vocabulary in ${domain}.`);
    keyStrengths.push("Highly structured and logical approach to complex problems.");
    keyStrengths.push("Provided deep, comprehensive explanations.");
    areasToImprove.push("Could briefly mention alternative, less common approaches.");
    areasToImprove.push("Optimize delivery time on more straightforward questions.");
  } else if (avgItemScore > 60) {
    keyStrengths.push(`Showed solid foundational knowledge in ${domain}.`);
    keyStrengths.push("Clear explanation of core engineering concepts.");
    areasToImprove.push("Elaborate more on specific production failure modes.");
    areasToImprove.push("Provide concrete metrics or complexity analysis (Big-O).");
  } else {
    keyStrengths.push("Attempted to tackle the core technical concepts.");
    areasToImprove.push("Responses were too brief; provide more detailed explanations.");
    areasToImprove.push("Work on structuring your technical answers more clearly.");
    areasToImprove.push("Practice elaborating on technical trade-offs.");
  }

  return {
    overallScore: avgItemScore,
    categoryScores: {
      technicalAccuracy: Math.min(100, avgItemScore + 4),
      communicationClarity: Math.min(100, Math.max(0, avgItemScore + (avgItemScore > 70 ? 5 : -5))),
      problemSolving: avgItemScore
    },
    keyStrengths: keyStrengths,
    areasToImprove: areasToImprove,
    speechAnalytics: {
      fillerWordUsage: avgItemScore > 75 ? "Low" : "Moderate",
      pacing: avgItemScore > 75 ? "Ideal" : "Slightly Fast/Slow"
    },
    questionBreakdown: questionBreakdown.length > 0 ? questionBreakdown : [
      {
        question: "Technical Background",
        candidateAnswer: "No input detected.",
        score: 0,
        idealAnswerSummary: "Provide a clear summary."
      }
    ],
    summaryFeedback: avgItemScore > 75 
      ? `The candidate demonstrated strong foundational knowledge for a ${difficulty} level ${domain} role. Explanations were structured and technically grounded.`
      : `The candidate showed basic familiarity with the ${domain} domain but needs to provide more comprehensive, detailed answers to meet a ${difficulty} level expectation.`
  };
}

export async function reviewResumeWithAI(resumeText = '', domain = 'Software Engineering') {
  const model = getAIModel();
  const trimmedText = resumeText.trim();

  if (model && trimmedText.length > 0) {
    try {
      const prompt = `
      You are an expert technical recruiter and AI ATS resume evaluator specializing in ${domain} roles.

      Candidate Resume Text:
      ${trimmedText}

      Task:
      Perform a deep, objective analysis of the candidate's resume for the ${domain} role and return strictly VALID JSON (no markdown ticks) matching this schema:
      {
        "atsScore": number, // Scale 1 to 100 based on keyword density, metrics, experience, and format
        "strengths": [string, string, string], // Top 3 specific observed strengths
        "improvements": [string, string, string], // Top 3 specific actionable suggestions to increase ATS score
        "tailoredQuestions": [string, string, string], // 3 specific questions tailored to candidate's listed experience
        "summary": string // 2-3 sentence executive summary
      }
      `;

      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      if (text.startsWith("```json")) text = text.slice(7);
      if (text.startsWith("```")) text = text.slice(3);
      if (text.endsWith("```")) text = text.slice(0, -3);

      const parsed = JSON.parse(text.trim());
      if (parsed.atsScore) return parsed;
    } catch (err) {
      console.error('[Gemini Service] Error running AI Resume Review pass:', err.message);
    }
  }

  // Dynamic Rule-Based Analysis Fallback
  const wordCount = trimmedText.split(/\s+/).filter(Boolean).length;
  const hasMetrics = /\b(\d+%|\$\d+|\d+\+|\d+x|reduced|increased|improved|scaled)\b/i.test(trimmedText);
  const baseScore = Math.min(92, Math.max(68, 70 + (hasMetrics ? 12 : 4) + Math.min(10, Math.floor(wordCount / 30))));

  return {
    atsScore: baseScore,
    strengths: [
      `Strong domain keyword alignment for ${domain} engineering roles.`,
      wordCount > 100 ? "Comprehensive list of technical projects and responsibilities." : "Clear and concise structural formatting.",
      hasMetrics ? "Quantifiable performance impact and metrics highlighted." : "Good breakdown of core technical skills."
    ],
    improvements: [
      hasMetrics ? "Add metrics for secondary engineering projects." : "Include quantifiable metrics (e.g., latency reduced by 30%, 99.9% uptime).",
      `Highlight specific ${domain} frameworks, architecture patterns, and tools.`,
      "Ensure project bullet points start with strong action verbs (e.g., Architected, Optimized, Engineered)."
    ],
    tailoredQuestions: [
      `Can you walk me through the architecture of your primary ${domain} project listed on your resume?`,
      `What trade-offs and performance optimizations did you implement in your recent experience?`,
      `Describe a challenging debugging scenario or production issue you resolved in a ${domain} context.`
    ],
    summary: `Your resume demonstrates solid background for a ${domain} position with an estimated ATS Match Score of ${baseScore}%. Enhancing metric-driven bullet points and domain-specific keywords will maximize your interview callback rate.`
  };
}

/**
 * AI Assistant Chatbot Service
 * Uses Google Gemini API key to generate intelligent, context-aware chatbot answers.
 */
export async function askGeminiAssistant(userMessage = '', chatHistory = []) {
  const apiKey = process.env.GEMINI_API_KEY;
  const msg = userMessage.trim();
  if (!msg) return "Hello! How can I assist you with your interview preparation today?";

  const systemInstruction = `You are PrepAI Assistant, an intelligent, empathetic, and knowledgeable AI career & interview preparation chatbot.
Your purpose is to help candidates excel in technical, behavioral, system design, coding, and domain-specific mock interviews.
Provide clear, actionable, concise, and structured guidance.

Knowledge & Capabilities of PrepAI:
- Voice-Based Mock Interviews across Software Engineering, Embedded Systems, Data Science, Cybersecurity, Cloud Engineering.
- Difficulty Levels: Easy, Medium, Hard.
- Round Types: Technical, Behavioral, System Design, HR.
- Real-Time AI Speech Metrics: Technical Accuracy, Communication Score, Speech Pacing, Overall Score.
- Interactive Dashboard with Performance Trend graph, AI Focus Areas, and Session History.
- Account Settings & Persistent Storage across sessions.

Formatting Rules:
- Keep answers concise, helpful, and candidate-focused.
- Use bullet points when listing steps or tips.
- Maintain an encouraging and professional tone.`;

  if (apiKey) {
    // Try multiple model aliases for maximum reliability across Gemini versions
    const modelCandidates = ['gemini-[1.5]-flash', 'gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.0-pro'];
    
    for (const modelName of ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.0-pro']) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: modelName });

        const promptText = `${systemInstruction}\n\nUser Question: ${msg}`;
        const result = await model.generateContent(promptText);
        const text = result.response.text().trim();
        if (text && text.length > 0) {
          return text;
        }
      } catch (err) {
        console.warn(`[Gemini Assistant] Model ${modelName} error:`, err.message);
      }
    }

    // Direct REST Fallback API call using v1beta endpoint with Gemini API Key
    try {
      const restRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemInstruction}\n\nUser Question: ${msg}` }] }]
        })
      });
      if (restRes.ok) {
        const data = await restRes.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text.trim();
      }
    } catch (restErr) {
      console.warn('[Gemini Assistant] REST API fallback error:', restErr.message);
    }
  }

  // Intelligent Contextual Fallback Assistant logic
  const lower = msg.toLowerCase();
  if (lower.includes('start') || lower.includes('begin') || lower.includes('mock') || lower.includes('interview')) {
    return `To start a Voice Mock Interview:\n\n1. Click **Voice Mock Interview** or **Dashboard** in the top navigation.\n2. Select your target domain (e.g., *Software Engineering*, *Embedded Systems*, *Data Science*).\n3. Choose your difficulty level (*Easy*, *Medium*, *Hard*) and round type.\n4. Click **Start AI Voice Session** to begin real-time voice questions!`;
  } else if (lower.includes('score') || lower.includes('average') || lower.includes('trend') || lower.includes('result')) {
    return `PrepAI evaluates your interview sessions on 4 key metrics:\n\n• **Technical Accuracy**: Correctness of concepts & solutions.\n• **Communication**: Clarity & structured explanation.\n• **Speech Pacing**: Ideal speaking speed without hesitation.\n• **Overall Score**: Weighted score out of 100.\n\nView your detailed score history on the **Overview Dashboard** or **History** page!`;
  } else if (lower.includes('domain') || lower.includes('field') || lower.includes('subject')) {
    return `PrepAI supports 5 specialized domain tracks:\n\n1. **Software Engineering**: Data structures, system architecture, OOP, web & backend.\n2. **Embedded Systems**: RTOS, microcontrollers, ISRs, memory management.\n3. **Data Science**: Machine learning models, statistics, Python, SQL.\n4. **Cybersecurity**: Network security, cryptography, penetration testing.\n5. **Cloud Engineering**: AWS/Azure, Docker, Kubernetes, CI/CD pipelines.`;
  } else if (lower.includes('privacy') || lower.includes('data') || lower.includes('audio') || lower.includes('record')) {
    return `Your privacy is our priority!\n\n• Audio recordings are strictly used for real-time speech evaluation.\n• Credentials and token data are encrypted.\n• You can clear your session history anytime from **Account Settings**.`;
  }

  return `Thanks for asking! As your PrepAI AI Assistant, I can help you prepare for mock interviews, review score analytics, practice domain topics, and navigate the platform. Feel free to ask any question about technical interviews or platform features!`;
}

/**
 * Analyzes a resume against a target role acting as an ATS
 * @param {string} resumeText - The parsed text from the resume
 * @param {string} targetRole - The target job role (e.g. 'Software Engineering')
 * @returns {Promise<{score: number, feedback: string}>}
 */
export async function analyzeResumeATS(resumeText, targetRole) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('[Gemini Service] GEMINI_API_KEY is missing. Using fallback simulated ATS score.');
    return { score: 86, feedback: 'Gemini API Key missing. Showing mock ATS score.' };
  }

  const systemInstruction = `You are a strict Applicant Tracking System (ATS). 
Analyze the provided resume text against the target role: "${targetRole}".

Evaluate based on these four distinct areas, simulating a professional ATS checking tool like ResumeWorded or Hiration:
1. Impact: Use of quantifiable metrics, strong results, and numbers.
2. Brevity: Proper length, concise sentences, avoiding fluff.
3. Style: Use of strong action verbs, professional tone, avoiding buzzwords.
4. Sections: Presence of essential sections (Experience, Education, Skills) and logical ordering.

Return ONLY a valid JSON object with EXACTLY this structure: 
{
  "score": <Overall Number between 0 and 100>,
  "feedback": "<Overall one-sentence feedback summary>",
  "metrics": {
    "impact": { "score": <Number 0-100>, "feedback": "<One sentence actionable feedback for impact>" },
    "brevity": { "score": <Number 0-100>, "feedback": "<One sentence actionable feedback for brevity>" },
    "style": { "score": <Number 0-100>, "feedback": "<One sentence actionable feedback for style>" },
    "sections": { "score": <Number 0-100>, "feedback": "<One sentence actionable feedback for sections>" }
  }
}

Do not include markdown blocks like \`\`\`json. Just return the raw JSON object.`;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Limit resume length to prevent token overflow
    const promptText = `${systemInstruction}\n\nResume Text:\n${resumeText.substring(0, 15000)}`;
    const result = await model.generateContent(promptText);
    const text = result.response.text().trim();
    
    // Attempt to parse the JSON
    let parsedData;
    try {
      const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      parsedData = JSON.parse(cleanText);
    } catch (e) {
      console.error('[Gemini Service] Failed to parse ATS JSON response:', text);
      return { score: 75, feedback: 'Resume analyzed, but AI response was not formatted correctly.', metrics: null };
    }
    
    return {
      score: typeof parsedData.score === 'number' ? parsedData.score : parseInt(parsedData.score) || 75,
      feedback: parsedData.feedback || 'Resume analyzed successfully.',
      metrics: parsedData.metrics || null
    };
  } catch (err) {
    console.error(`[Gemini Service] ATS Analysis Error:`, err.message);
    return { score: 70, feedback: 'Error connecting to AI service. Try again later.', metrics: null };
  }
}
