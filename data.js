// All site content lives here. Edit this file to update the site.
// Rule: only claims you built or measured yourself.

window.SITE = {
  name: "Esther Genauer",
  role: "DevOps & Cloud Engineer",
  tagline:
    "I build AWS platforms with Terraform, ship them with GitHub Actions, and run them on containers, with monitoring that tells you something useful.",
  location: "Israel · Hebrew & English",
  status: "Open to DevOps / Cloud roles",

  links: {
    github: "https://github.com/EstiGenauer",
    linkedin: "", // TODO: paste your LinkedIn URL here
    email: "EstherGenauer@gmail.com",
    cv: "cv.html",
  },

  stats: [
    { value: "2", label: "startup platforms built on AWS" },
    { value: "0", label: "long-lived AWS keys in CI (OIDC)" },
    { value: "4", label: "public DevOps projects" },
    { value: "AWS", label: "certified" },
  ],

  about: [
    "I'm a DevOps & Cloud Engineer at GEMIT Diamonds, a trade-finance startup. I'm one of two DevOps engineers supporting two development teams, and I own the Core system's infrastructure and the Git workflow.",
    "I work at the infrastructure layer: Terraform modules, deploy pipelines with migrations and health checks, private networking, and alerts that go to the right people. I come from software development (C#, Python), so I can read the application code I deploy.",
    "These days I'm working on AI in Kubernetes: K8sGPT, AI-assisted diagnostics, and the guardrails AI agents need before they can be trusted in production.",
  ],

  skills: [
    {
      group: "Cloud · AWS",
      items: ["ECS Fargate", "RDS PostgreSQL", "VPC & ALB", "S3 + CloudFront", "IAM & OIDC", "WAF", "Secrets Manager", "Elastic Beanstalk", "CodePipeline / CodeBuild", "SSM"],
    },
    {
      group: "IaC & Containers",
      items: ["Terraform", "Docker", "Kubernetes", "Helm", "Argo CD", "Ansible"],
    },
    {
      group: "CI/CD & Security",
      items: ["GitHub Actions", "GitOps", "Azure DevOps", "Trivy", "TruffleHog", "Git workflows"],
    },
    {
      group: "Observability",
      items: ["Prometheus", "Grafana", "Loki", "CloudWatch", "Alerting → Slack", "ELK Stack"],
    },
    {
      group: "Networking & Linux",
      items: ["Linux", "TCP/IP", "DNS", "SSH", "PKI / Certificates", "Nginx", "Apache"],
    },
    {
      group: "Code & AI",
      items: ["Python", "Bash", "PowerShell", "C#", "SQL", "Claude Code", "Cursor", "K8sGPT", "n8n"],
    },
  ],

  projects: [
    {
      title: "GEMIT: Core Platform on AWS",
      kind: "Work · Production startup",
      accent: "teal",
      summary:
        "AWS platform for a diamond trade-finance marketplace, built from scratch with Terraform. It runs the FastAPI backend on ECS Fargate behind an ALB, a private RDS PostgreSQL database, and a React frontend on S3 + CloudFront.",
      facts: [
        "GitHub Actions deploys to staging and production through OIDC, so there are no stored AWS keys",
        "Every rolling deploy runs the DB migrations first, then health checks",
        "Private database, Secrets Manager, WAF, SSM access, and Fargate Spot in staging to cut cost",
      ],
      stack: ["Terraform", "ECS Fargate", "RDS", "CloudFront", "GitHub Actions", "OIDC", "WAF"],
      links: [], // private company repos
      note: "Private company repositories",
    },
    {
      title: "SBL: SaaS Infrastructure & DevSecOps",
      kind: "Practicum · AWS",
      accent: "amber",
      summary:
        "Staging and production environments for a SaaS platform (FastAPI + React), built as reusable Terraform modules. One Docker image goes through CodePipeline to Elastic Beanstalk, with RDS PostgreSQL behind it.",
      facts: [
        "Security gate before every deploy: Trivy + TruffleHog in CodeBuild, with a Slack alert when a scan fails",
        "CloudWatch → SNS → Lambda → Slack alerting, plus Grafana Cloud dashboards through a cross-account IAM role",
        "No SSH and no public DB: developers reach RDS through an SSM port-forward. Nightly ASG scale-down for FinOps",
      ],
      stack: ["Terraform", "Elastic Beanstalk", "CodePipeline", "RDS", "CloudWatch", "Grafana", "Trivy"],
      links: [{ label: "GitHub", url: "https://github.com/EstiGenauer/AWS-infrastructure-for-SBL" }],
    },
    {
      title: "AI Learning Platform on Kubernetes",
      kind: "Project · AI + Microservices",
      accent: "violet",
      summary:
        "A platform that generates personalized lessons with OpenAI GPT-4o. I split it into three microservices (auth, catalog, AI), each with its own database, behind an NGINX API gateway. I own the platform layer; the app code was written with AI.",
      facts: [
        "Runs three ways: Docker Compose, plain Kubernetes manifests, and a Helm chart (Bitnami PostgreSQL)",
        "Terraform for both a local cluster and AWS EKS",
        "Prometheus, Grafana and Loki monitoring, plus GitHub Actions CI that runs the integration tests in Docker",
      ],
      stack: ["Kubernetes", "Helm", "Terraform", "EKS", "Docker", "Prometheus", "Loki", "OpenAI"],
      links: [{ label: "GitHub", url: "https://github.com/EstiGenauer/ai-learning-platform" }],
    },
    {
      title: "App Translator: GitOps Microservices",
      kind: "Project · Kubernetes",
      accent: "rose",
      summary:
        "A translation app made of four services: Nginx frontend, Node.js API, LibreTranslate engine and PostgreSQL. It runs on a multi-node Kubernetes cluster and is deployed with Argo CD.",
      facts: [
        "Helm charts in two stages: a hand-built PostgreSQL, then a Bitnami dependency",
        "Terraform on AWS (S3, CloudFront, EC2) with GitHub OIDC",
        "GitOps with Argo CD, and CI that runs integration tests with Compose",
      ],
      stack: ["Kubernetes", "Helm", "Argo CD", "Terraform", "AWS", "GitHub Actions"],
      links: [{ label: "GitHub", url: "https://github.com/EstiGenauer/app-translator" }],
    },
  ],

  building: {
    title: "Faultline: an incident-drill trainer for on-call engineers",
    summary:
      "A small always-running shop on Kubernetes that breaks the way real systems break. It has k6 customer traffic, SLO burn-rate pages through Alertmanager, a live customer-impact board, and an append-only incident ledger for blameless post-mortems. K8sGPT is planned as an optional AI-diagnostics layer.",
    status: "Architecture & design docs done · build in progress",
    stack: ["k3d", "Prometheus", "Alertmanager", "Grafana", "Loki", "k6", "K8sGPT"],
  },

  experience: [
    {
      role: "DevOps Engineer",
      org: "GEMIT Diamonds · Trade-finance startup",
      period: "2026 – Present",
      points: [
        "One of two DevOps engineers supporting two development teams (Core and Compliance). I own the Core system's infrastructure and the Git workflow.",
        "Built the AWS platform with Terraform: VPC, ALB, ECS Fargate, RDS PostgreSQL, S3 + CloudFront, IAM roles, a private database and SSM.",
        "Designed GitOps-style CI/CD with GitHub Actions and OIDC: staging and production environments, DB migrations before rolling deploys, health checks, lint, tests and typechecking.",
      ],
    },
    {
      role: "DevOps Engineering Practicum",
      org: "AWS Infrastructure for SBL",
      period: "2026",
      points: [
        "Designed AWS infrastructure for a SaaS platform: reusable Terraform modules, CodePipeline/CodeBuild CI/CD, and CloudWatch/Grafana monitoring.",
        "Added security scanning to the pipeline and Slack alerting, and wrote developer onboarding docs.",
      ],
    },
    {
      role: "Private Tutor",
      org: "Mathematics & Computer Science",
      period: "2023 – Present",
      points: ["Teach high-school students C#, .NET, OOP fundamentals, and 4–5 unit Mathematics."],
    },
  ],

  education: [
    {
      title: "DevOps Engineering & Technology Systems Management",
      org: "Mercaz Beit Yaakov",
      period: "2024 – 2026",
    },
    {
      title: "Full Bagrut with honors",
      org: "Computer Science (11 units) · Mathematics (5) · English (5)",
      period: "2020 – 2024",
    },
  ],

  certifications: [
    "AWS Certified",
    "Practical Engineer: Industrial Engineering & Management (MAHAT)",
    "ISTQB",
    "Business Automation (n8n)",
  ],
};
