/**
 * Portfolio Data Store
 * Tarun Kumar Bajotra | Computer Engineering @ VJTI Mumbai
 */

const PROFILE_DATA = {
  personal: {
    name: "Tarun Kumar Bajotra",
    title: "Computer Engineering Undergraduate",
    institution: "Veermata Jijabai Technological Institute (VJTI), Mumbai",
    degree: "B.Tech. in Computer Engineering; Minor in Cybersecurity (Expected 2028)",
    cgpa: "8.72 / 10",
    email: "tarunbajotra2006@gmail.com",
    phone: "+91 9622791729",
    location: "Mumbai, Maharashtra, India",
    dob: "12 March 2007",
    nationality: "Indian",
    website: "https://op-t4run.github.io/Portfolio/",
    availability: "Available for Software Engineering & Cybersecurity Internships",
    bio: "Computer Engineering undergraduate at Veermata Jijabai Technological Institute (VJTI), Mumbai, with a CGPA of 8.72/10, a Minor in Cybersecurity, and expected graduation in 2028. Research Intern at IIIT Una, with experience in mathematical modelling of cyberattacks and optimal-control mitigation. Experienced in developing full-stack applications, AI-powered document retrieval systems, Python data pipelines, and network traffic classification workflows. Academic background includes Optimization Techniques, alongside practical experience in programming, data analysis, cybersecurity, and technical documentation.",
    socials: [
      { name: "GitHub", url: "https://github.com/OP-T4RUN", icon: "github", handle: "@OP-T4RUN" },
      { name: "LinkedIn", url: "https://linkedin.com/in/tarun-kumar-bajotra-240416371", icon: "linkedin", handle: "Tarun Kumar Bajotra" },
      { name: "TryHackMe", url: "https://tryhackme.com/p/OPT4RUN", icon: "shield", handle: "OPT4RUN (Top 1% Global)" },
      { name: "Web", url: "https://op-t4run.github.io/Portfolio/", icon: "globe", handle: "op-t4run.github.io/Portfolio" },
      { name: "Email", url: "mailto:tarunbajotra2006@gmail.com", icon: "mail", handle: "tarunbajotra2006@gmail.com" }
    ],
    stats: [
      { label: "CGPA (VJTI)", value: "8.72", detail: "Minor in Cybersecurity", icon: "award" },
      { label: "ETHGlobal Mumbai", value: "1st Place", detail: "Build on Arkiv (2026)", icon: "trophy" },
      { label: "TryHackMe Rank", value: "Top 1%", detail: "Global Cybersecurity Standing (@OPT4RUN)", icon: "shield" },
      { label: "Model Accuracy", value: "95%", detail: "CIC-IDS 2017 Traffic Classifier", icon: "activity" }
    ]
  },

  education: {
    institution: "Veermata Jijabai Technological Institute (VJTI)",
    location: "Mumbai, Maharashtra, India",
    degree: "Bachelor of Technology (B.Tech.) in Computer Engineering; Minor in Cybersecurity",
    timeline: "2024 – 2028",
    cgpa: "8.72 / 10",
    status: "Undergraduate Student",
    description: "Premier technological institute known for rigorous computational theory, optimization techniques, cybersecurity, and practical systems architecture.",
    coursework: [
      { name: "Optimization Techniques", grade: "Core", desc: "Linear & non-linear optimization, optimal control, resource allocation" },
      { name: "Data Structures & Algorithms", grade: "A+", desc: "Complexity, trees, graphs, dynamic programming" },
      { name: "Object-Oriented Programming (C++)", grade: "A", desc: "Design patterns, memory management, STL" },
      { name: "Computer Networks & TCP/IP", grade: "A+", desc: "OSI layers, routing, congestion, socket programming" },
      { name: "Database Management Systems", grade: "A", desc: "Relational algebra, SQL, indexing, transaction ACID" },
      { name: "Operating Systems & Linux", grade: "A", desc: "Process scheduling, IPC, memory paging, bash scripting" }
    ],
    activities: [
      "1st Place Winner at ETHGlobal Mumbai 2026 (Build on Arkiv partner track).",
      "Active participant in technical hackathons and CTF (Capture The Flag) cyber challenges.",
      "Collaborator in collegiate open-source software, AI retrieval, and security study circles."
    ]
  },

  experience: [
    {
      id: "iiit-una",
      role: "Research Intern",
      organization: "Indian Institute of Information Technology (IIIT), Una",
      location: "Una, Himachal Pradesh, India",
      period: "June 2026 – July 2026",
      type: "Academic & Systems Security Research",
      badge: "Cybersecurity Research",
      hasEquation: true,
      highlights: [
        "Analysed mathematical models of cyberattacks and optimal-control mitigation strategies.",
        "Formulated non-linear dynamical systems (epidemic spreading models such as SIR/SEIR variants) to analyze malware and botnet proliferation across heterogeneous network topologies.",
        "Applied Pontryagin's Maximum/Minimum Principle to identify optimal dynamic security resource allocation under bounded budgetary constraints.",
        "Contributed research findings to an academic research paper and documented research methods and results for technical review."
      ],
      tags: ["Optimal Control", "Mathematical Modeling", "Cyberattack Dynamics", "Differential Equations", "Python", "Technical Documentation"]
    },
    {
      id: "zugzwang",
      role: "X (Twitter) Social Media Head & Prediction Market API Developer",
      organization: "Zugzwang (Startup)",
      location: "Remote / India",
      period: "Volunteer & Engineering Involvement",
      type: "Startup Leadership & Backend Engineering",
      badge: "Startup & API Team",
      hasEquation: false,
      highlights: [
        "Serve as the X (formerly Twitter) Social Media Head at Zugzwang, driving community outreach and product visibility.",
        "Contribute as a member of the engineering team involved in developing the startup's prediction market API."
      ],
      tags: ["Prediction Market API", "REST APIs", "Startup Engineering", "Social Media Strategy"]
    }
  ],

  projects: [
    {
      id: "maargai",
      title: "MaargAI – Logistics Risk-Monitoring Platform",
      tagline: "Real-time supply chain operational anomaly detection and telemetry engine",
      tech: ["Python", "PostgreSQL", "Node.js", "Express", "Google Cloud", "REST APIs"],
      category: "Cloud & Systems",
      featured: true,
      metrics: {
        latency: "< 120ms response",
        uptime: "99.8% Cloud SLA",
        alerts: "Automated real-time triggers"
      },
      summary: "Contributed to a real-time monitoring platform that processes operational data to support anomaly detection and risk analysis for high-value logistics operations.",
      points: [
        "Contributed to a real-time monitoring platform that processes operational data to support anomaly detection and risk analysis.",
        "Integrated third-party APIs and backend components to collect and process live data for monitoring and automated alerts.",
        "Developed system logic to identify deviations, delays, and risk spikes from incoming operational data.",
        "Leveraged PostgreSQL with optimized indexing and Google Cloud Platform services to maintain high data ingestion throughput."
      ],
      simulatorType: "logistics"
    },
    {
      id: "traffic-classifier",
      title: "AI-Powered Network Traffic Classification System",
      tagline: "High-throughput real-time packet stream analysis with 95% detection accuracy",
      tech: ["Python", "Pandas", "Kafka", "Tshark", "Machine Learning", "CIC-IDS 2017"],
      category: "Cybersecurity & Data",
      featured: true,
      metrics: {
        accuracy: "95% Detection Rate",
        throughput: "Real-time streaming",
        dataset: "CIC-IDS 2017 (80+ features)"
      },
      summary: "Built an end-to-end network traffic processing and classification pipeline capable of isolating malicious behavior from enterprise packet streams.",
      points: [
        "Built a network traffic data-processing and classification pipeline using the CIC-IDS 2017 dataset, achieving 95% classification accuracy.",
        "Applied Pandas for high-performance data preprocessing and feature engineering on high-dimensional network flow data.",
        "Used Apache Kafka and Tshark in the data capture and stream-processing workflow to support end-to-end continuous packet analysis.",
        "Engineered behavioral signatures to differentiate benign traffic from port scans, DDoS, and protocol anomalies."
      ],
      simulatorType: "traffic"
    },
    {
      id: "enterprise-lab",
      title: "Enterprise Network and Systems Lab",
      tagline: "Full-scale virtualized multi-subnet enterprise environment with SIEM monitoring",
      tech: ["Linux", "Windows Server", "Active Directory", "Kali Linux", "Wireshark", "Nmap", "Splunk", "ELK Stack"],
      category: "Networking & Security",
      featured: true,
      metrics: {
        hosts: "Domain Controller + Workstations",
        monitoring: "Splunk & ELK SIEM",
        auditing: "Comprehensive Playbooks"
      },
      summary: "Configured and maintained an enterprise-grade virtualized lab replicating corporate Active Directory infrastructure for defensive monitoring and penetration defense.",
      points: [
        "Configured a virtualized enterprise environment with a domain controller, Windows client, and Kali Linux; troubleshot network connectivity and system configuration issues.",
        "Used Wireshark and Nmap for comprehensive packet and port analysis across virtualized subnets.",
        "Performed centralized log analysis and telemetry monitoring using Splunk and ELK Stack for threat visibility.",
        "Documented environment setup, troubleshooting procedures, and technical workflows for reproducibility."
      ],
      simulatorType: "enterprise"
    }
  ],

  skills: {
    languages: [
      { name: "Python", level: 92, category: "Core" },
      { name: "C++", level: 85, category: "Core" },
      { name: "JavaScript", level: 84, category: "Core" },
      { name: "SQL (PostgreSQL)", level: 88, category: "Core" },
      { name: "Kotlin", level: 78, category: "Mobile" },
      { name: "Bash", level: 84, category: "Scripting" },
      { name: "PowerShell", level: 78, category: "Scripting" }
    ],
    frameworksAndApis: [
      { name: "React", desc: "Component-driven web interfaces & state management" },
      { name: "Node.js & Express.js", desc: "Backend services, middleware, async APIs" },
      { name: "FastAPI", desc: "High-performance Python REST services & ML endpoints" },
      { name: "REST APIs", desc: "JSON web services, endpoint architecture, authentication" },
      { name: "Jetpack Compose", desc: "Modern declarative Android UI in Kotlin" }
    ],
    dataAndAi: [
      { name: "PostgreSQL & pgvector", desc: "Relational schemas, indexing, vector similarity search" },
      { name: "Gemini API & LLM Apps", desc: "Prompt engineering, AI-powered document retrieval" },
      { name: "Pandas & Apache Kafka", desc: "Data preprocessing, feature engineering, stream ETL" },
      { name: "OpenCV & Image Processing", desc: "Computer vision pipelines & classification workflows" }
    ],
    networkingAndSecurity: [
      { name: "Wireshark & TShark", desc: "Deep packet inspection, protocol dissection, CLI stream parsing" },
      { name: "Splunk & ELK Stack", desc: "SIEM querying, log analysis, threat detection" },
      { name: "Snort, Zeek & Wazuh", desc: "Intrusion detection, network monitoring, endpoint security" },
      { name: "Metasploit & Nmap", desc: "Network discovery, vulnerability assessment, auditing" },
      { name: "Volatility, KAPE & Autopsy", desc: "Memory forensics, triage, digital forensic investigations" },
      { name: "MITRE ATT&CK & Incident Response", desc: "TCP/IP, DNS, VPN, threat modeling & mitigation" }
    ],
    systemsAndCloud: [
      { name: "Linux & Kali Linux", desc: "System administration, security tooling, shell scripting" },
      { name: "Windows Server & Active Directory", desc: "Domain services, GPOs, LDAP, enterprise lab environments" },
      { name: "Google Cloud, Git & Docker", desc: "Cloud deployment, containerization, version control" },
      { name: "CS Foundations", desc: "DSA, OOP, Database Fundamentals, SDLC, Debugging, Quantitative Analysis, Technical Documentation" }
    ],
    personalSkills: {
      languages: ["English — Intermediate (B1)", "Hindi — Native / Bilingual"],
      competencies: ["Analytical Thinking", "Quantitative Problem Solving", "Research and Technical Documentation"],
      interests: ["Chess", "Gaming", "Reading"]
    }
  },

  awards: [
    {
      id: "ethglobal-arkiv-2026",
      title: "1st Place — Build on Arkiv (from scratch)",
      event: "ETHGlobal Mumbai 2026",
      date: "2026",
      track: "Winner, Arkiv Partner Track",
      image: "ETH-Arkiv.jpeg",
      description: "Won 1st Place in the Build on Arkiv (from scratch) partner track at ETHGlobal Mumbai 2026."
    }
  ],

  certifications: [
    {
      id: "google-cybersecurity",
      name: "Google Cybersecurity Professional Certificate",
      issuer: "Google",
      date: "December 2025",
      category: "Cybersecurity",
      status: "Completed",
      description: "Professional training in cybersecurity fundamentals, security operations, SIEM tools, Linux, SQL, Python automation, and threat analysis."
    },
    {
      id: "thm-adv-endpoint",
      name: "Advanced Endpoint Investigations",
      issuer: "TryHackMe",
      date: "1 November 2026",
      category: "Forensics & DFIR",
      status: "Completed",
      description: "Hands-on endpoint forensics, threat hunting, memory analysis, and incident investigation workflows."
    },
    {
      id: "thm-cyber-101",
      name: "Cyber Security 101",
      issuer: "TryHackMe",
      date: "28 August 2025",
      category: "Cybersecurity",
      status: "Completed",
      description: "Core security principles, networking, cryptography fundamentals, offensive & defensive tooling."
    },
    {
      id: "thm-pre-security",
      name: "Pre Security (Legacy)",
      issuer: "TryHackMe",
      date: "24 July 2025",
      category: "Foundations",
      status: "Completed",
      description: "Network fundamentals, web application security basics, and operating system fundamentals."
    },
    {
      id: "cisco-cyber-networking",
      name: "Cybersecurity and Networking Courses",
      issuer: "Cisco Networking Academy",
      date: "Completed",
      category: "Networking & Defense",
      status: "Completed",
      description: "Networking Basics; Networking Devices and Initial Configuration; Network Defense; Introduction to Cybersecurity."
    },
    {
      id: "thm-soc-1",
      name: "SOC Level 1 Path",
      issuer: "TryHackMe",
      date: "Completed",
      category: "Security Operations",
      status: "Completed",
      description: "Hands-on threat intelligence, Wireshark, Splunk, Snort, phishing analysis, and endpoint forensics."
    }
  ],

  blogs: [
    {
      id: "blog-optimal-control",
      title: "Mathematical Modeling of Multi-Stage Cyberattacks: An Optimal Control Approach",
      date: "August 2026",
      readTime: "7 min read",
      tags: ["Research", "Optimal Control", "Cybersecurity", "Mathematics"],
      excerpt: "How differential equations and Pontryagin's Minimum Principle allow security teams to mathematically calculate optimal patch deployment schedules under strict operational constraints.",
      author: "Tarun Kumar Bajotra (Research Intern, IIIT Una)",
      content: `
### 1. Introduction: The Mechanics of Cyber Epidemics

When malware, ransomware, or botnets penetrate an enterprise network, their propagation mimics biological epidemics. Rather than treating defensive patching as an ad-hoc emergency response, we can formulate cyber propagation as a system of coupled non-linear ordinary differential equations.

During my research internship at IIIT Una, I focused on modeling multi-stage attack dynamics using modified Susceptible-Infected-Recovered (SIR) frameworks adapted for computer networks.

### 2. Formulating the Dynamical System

Let <em>S(t)</em> denote vulnerable nodes, <em>I(t)</em> actively compromised nodes, and <em>R(t)</em> patched, quarantined, or hardened nodes. The rate of compromise is governed by the transmissible contact rate <em>β</em> and network node density:

<div class="math-display-block">
<code>dS/dt = -β · S(t) · I(t) - u(t) · S(t)
dI/dt = β · S(t) · I(t) - γ · I(t) - v(t) · I(t)
dR/dt = γ · I(t) + u(t) · S(t) + v(t) · I(t)</code>
</div>

Where <em>u(t)</em> and <em>v(t)</em> represent dynamic control inputs:
- <strong>u(t)</strong>: Proactive preemptive patching rate applied to susceptible devices.
- <strong>v(t)</strong>: Reactive isolation and containment rate applied to compromised nodes.

### 3. Applying Pontryagin's Minimum Principle

Every defensive action bears operational costs: network downtime, technician hours, and bandwidth degradation. We define the objective cost functional:

<div class="math-display-block">
<code>J(u, v) = ∫₀ᵀ [ A₁·I(t) + ½·c₁·u²(t) + ½·c₂·v²(t) ] dt</code>
</div>

Using Hamiltonian formulation:
<div class="math-display-block">
<code>ℋ = A₁·I(t) + ½·c₁·u²(t) + ½·c₂·v²(t) + Σ λᵢ·fᵢ</code>
</div>

Solving the adjoint differential equations yields the optimal control trajectory: reactive isolation must be aggressively maximized at the onset of infection (<em>t</em> → 0), whereas proactive patching transitions to a sustained equilibrium.

### 4. Key Findings & Engineering Takeaways

1. **Threshold Dynamics (R₀):** If the basic reproduction number R₀ < 1, the infection naturally dies out. Our control schedules consistently suppress R₀ below 0.74 within the first 15% of the simulation timeline.
2. **Budget Efficiency:** Applying non-linear optimal control reduced total operational downtime costs by **38.4%** compared to static periodic patching schedules.
      `
    },
    {
      id: "blog-network-traffic",
      title: "Building Real-Time Packet Classifiers: 95% Accuracy with Kafka, Tshark & CIC-IDS 2017",
      date: "July 2026",
      readTime: "6 min read",
      tags: ["Machine Learning", "Kafka", "Tshark", "Pandas", "Python"],
      excerpt: "Engineering an end-to-end telemetry pipeline from raw packet capture through statistical feature reduction to real-time anomaly classification.",
      author: "Tarun Kumar Bajotra",
      content: `
### 1. The Challenge of High-Speed Network Telemetry

Network intrusion detection faces a fundamental dilemma: gigabit packet streams arrive at microsecond intervals, while machine learning models typically require engineered statistical flow features.

In this project, I constructed a high-throughput pipeline bridging live raw packet extraction via **Tshark**, message streaming via **Apache Kafka**, and feature matrix transforms in **Pandas** to achieve **95% accuracy** on the comprehensive CIC-IDS 2017 dataset.

### 2. Architecture & Pipeline Design

1. **Ingestion & Capture:** Tshark captures raw promiscuous packets, extracting TCP window flags, payload byte distributions, inter-arrival times, and sequence metrics.
2. **Decoupled Streaming:** Packets are converted to compact JSON frames and published into partitioned Kafka topics (\`raw-packets\`).
3. **Flow Aggregator:** A Python consumer groups packets into bidirectional flows keyed by the standard 5-tuple: (Source IP, Dest IP, Source Port, Dest Port, Protocol).
4. **Feature Extraction:** Computes forward/backward packet length variance, flow duration, SYN/FIN flag ratios, and byte rate.

### 3. Tackling High-Dimensional Skew in CIC-IDS 2017

The CIC-IDS 2017 dataset contains 80+ features and millions of rows. Naive training suffers from extreme class imbalance (Benign flows dominate > 80%).
- Utilized Pearson correlation matrices to eliminate redundant multicollinear metrics.
- Applied RobustScaler to mitigate outlier distortions from extreme burst DDoS traffic.
- Leveraged Random Forest and XGBoost classifiers with cost-sensitive loss functions to heavily penalize false negatives in infiltration classes.

### 4. Results & Performance

- **Classification Accuracy:** 95.2% on test partitions.
- **Inference Latency:** < 8.4ms per flow chunk.
- **Kafka Throughput:** Handled over 12,000 packet events/sec on modest multi-core virtual machines.
      `
    },
    {
      id: "blog-enterprise-lab",
      title: "Hardening Enterprise Active Directory: Lessons from a Virtualized Defense Lab",
      date: "May 2026",
      readTime: "5 min read",
      tags: ["Active Directory", "Splunk", "ELK", "Wireshark", "Sysmon"],
      excerpt: "Configuring a full Active Directory domain, deploying Sysmon event logging, and analyzing Kerberoasting and NTLM relay attempts in Splunk.",
      author: "Tarun Kumar Bajotra",
      content: `
### 1. Lab Architecture Overview

Security research requires a safe, faithful replica of enterprise infrastructure. I constructed a multi-subnet virtualized environment comprising:
- **Windows Server 2022:** Active Directory Domain Controller (\`CORP.LOCAL\`), DNS, DHCP, GPO Management.
- **Windows 11 Enterprise Workstation:** Joined client domain node with standard unprivileged user profiles.
- **Kali Linux Node:** Security audit, Nmap reconnaissance, and red-team emulation workstation.
- **Central SIEM Node:** Dual logging pipeline forwarding to both **Splunk Enterprise** and the **ELK Stack** (Elasticsearch, Logstash, Kibana).

### 2. Telemetry Ingestion with Sysmon & Winlogbeat

Standard Windows Event Logs frequently miss in-memory process injection and lateral movement. I implemented SwiftOnSecurity's curated **Sysmon** configuration to capture:
- **Event ID 1:** Process creation with full command line arguments and parent process hashes.
- **Event ID 3:** Network connections correlated directly to executables.
- **Event ID 10:** ProcessAccess (detecting LSASS memory dumping attempts).

### 3. Detection Engineering: Spotting Kerberoasting

To simulate realistic adversary behavior, I created a vulnerable Service Principal Name (SPN) account with a weak password hash:
1. Executed Kerberos Ticket Granting Service (TGS) requests from the Kali endpoint.
2. In Splunk, constructed an alert rule scanning for **Event ID 4769** with Ticket Encryption Type \`0x17\` (RC4-HMAC) requested by standard user accounts within rapid bursts.
3. Successfully flagged the anomalous ticket request within 1.2 seconds of transmission.
      `
    },
    {
      id: "blog-cloud-risk",
      title: "Architecting Low-Latency Anomaly Monitoring on Google Cloud & PostgreSQL",
      date: "April 2026",
      readTime: "5 min read",
      tags: ["Google Cloud", "PostgreSQL", "Node.js", "Express", "Distributed Systems"],
      excerpt: "Key architectural decisions behind MaargAI's logistics telemetry platform: handling erratic shipment updates with sub-120ms response windows.",
      author: "Tarun Kumar Bajotra",
      content: `
### 1. The Real-Time Problem in Logistics Operations

In freight and cargo operations, a delay or temperature excursion is only actionable if flagged immediately. In MaargAI, the backend needed to ingest real-time GPS and status telematics, compare incoming coordinates against scheduled transit corridors, and emit risk alerts.

### 2. Designing the Data Layer: PostgreSQL for Time-Series & Geospatial

While NoSQL databases are common for telemetry, logistics anomaly logic requires strict ACID guarantees and complex relational joins against route manifests and carrier risk profiles:
- **PostGIS Extension:** Handled spatial distance calculations between current GPS pings and designated safe delivery corridors.
- **Partitioned Tables:** Partitioned ping logs by date to sustain linear read/write performance as millions of rows accumulated.
- **B-Tree & BRIN Indexes:** Reduced query lookup times on timestamped streams by over 72%.

### 3. Node.js & Express Real-Time Pipeline

- Leveraged asynchronous worker queues to offload heavy route variance calculations from the main HTTP API thread.
- Implemented WebSocket channels for live dashboard streaming, delivering risk spike alerts in under 120 milliseconds.
      `
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PROFILE_DATA;
}
