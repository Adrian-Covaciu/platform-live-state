interface Certification {
  name: string;
  issuer?: string;
  date?: string;
  badgeUrl?: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  technologies: string[];
}

const certifications: Certification[] = [
  { name: "AI Enablement: Engineering Track: Level I" },
  {
    name: "AWS Certified Solutions Architect Professional",
    badgeUrl: "https://www.credly.com/badges/902bc894-4910-460e-8aff-c9b99c78369a",
  },
  {
    name: "AWS Certified Solutions Architect Associate",
    badgeUrl: "https://www.credly.com/badges/099c2ff1-79c1-4399-9166-d189e5c1a79b",
  },
  {
    name: "AWS Certified SysOps Administrator",
    badgeUrl: "https://www.credly.com/badges/3640fc4c-ca59-4f5e-8f35-c8dde60b8f95",
  },
  {
    name: "CKA: Certified Kubernetes Administrator",
    badgeUrl: "https://www.credly.com/badges/60c009d4-ddd4-432c-b15f-2eac99b01fa0",
  },
  {
    name: "Oracle Cloud Infrastructure Foundations",
    badgeUrl: "https://www.credly.com/badges/2ffa415a-0adb-4b4f-9c3d-7a480b7eaf28",
  },
  { name: "GCP Certified Associate Cloud Engineer" },
];

const trainings = [
  { name: "Red Hat 124", icon: "redhat.svg" },
  { name: "Python Fundamentals", icon: "python.svg" },
  { name: "CCNA Module 1", icon: "network.svg" },
];

const experience: Experience[] = [
  {
    role: "Site Reliability Engineer / DevOps",
    company: "Zartis",
    period: "Apr 2026 – Present",
    summary:
      "Contributed to an internal developer platform that turns declarative YAML service and environment definitions into generated cdk8s/cdktf infrastructure. Added Kubernetes RBAC for QA, GitHub Actions release freezes aligned to client windows, and reusable Terraform modules for Datadog dashboards and alerts.",
    technologies: ["Kubernetes", "Python", "Terraform", "GitHub Actions", "ArgoCD"],
  },
  {
    role: "DevOps",
    company: "Tremend",
    period: "Dec 2023 – Apr 2026",
    summary:
      "Built an Azure DevOps pipeline for a Flutter app across Apple App Store, Google Play, and Firebase. Delivered AWS API Gateway/Lambda authentication for Sentry, managed EKS with FluxCD, Helm, and Terraform, and automated Aurora replica lifecycle for analytics. Configured monitoring and remediated least-privilege findings from Wiz scans.",
    technologies: ["AWS", "FluxCD", "Kubernetes", "Terraform", "Grafana", "Prometheus", "Wiz", "GitLab", "Azure DevOps"],
  },
  {
    role: "DevOps",
    company: "Endava",
    period: "Nov 2021 – Dec 2023",
    summary:
      "Supported AWS-to-Azure migration, including S3 data transfers to Azure Blob Storage with Data Factory. Managed Azure resources and AKS with Helm and Terraform, set up New Relic and Grafana/Prometheus monitoring, hardened containers with Snyk and Microsoft Defender, and automated on-premises GitHub Actions runners.",
    technologies: ["AWS", "Azure", "Helm", "Terraform", "New Relic", "Grafana", "Prometheus", "Azure DevOps"],
  },
  {
    role: "Cloud Infrastructure Support",
    company: "Oracle",
    period: "Dec 2020 – Nov 2021",
    summary:
      "Supported implementation and troubleshooting of VPN, compute, and storage resources; assisted with Oracle Kubernetes Engine operations and developed Terraform modules.",
    technologies: ["Oracle Cloud Infrastructure", "Kubernetes", "Terraform"],
  },
  {
    role: "Backup Administrator",
    company: "Atos IT Solutions",
    period: "Oct 2018 – Dec 2020",
    summary:
      "Maintained Linux servers, created backup schedules, and automated daily operations with Bash and Python.",
    technologies: ["Linux", "Bash", "Python", "Dell Avamar", "Dell Networker"],
  },
  {
    role: "Junior Programmer",
    company: "Zuchetti",
    period: "Mar 2018 – Oct 2018",
    summary:
      "Developed and tested Visual Basic features for an accounting application and provided technical support to customers.",
    technologies: ["Visual Basic", "MSSQL"],
  },
];

export const profile = {
  name: "Adrian Covaciu",
  role: "Cloud & Platform Engineer",
  roleTitles: [
    "DevOps & Platform Engineer",
    "AWS & Kubernetes Certified",
  ],
  tagline:
    "I work on cloud infrastructure, Kubernetes platforms, and the automation that keeps them running.",
  socials: {
    linkedin: "https://www.linkedin.com/in/adrian-covaciu",
    github: "https://github.com/Adrian-Covaciu",
    credly: "",
    email: "covaciuadrian96@gmail.com",
    homepage: "https://homepage.acovaciu.com",
  },
  skills: [
    { category: "Cloud & OS", items: ["AWS", "Linux"] },
    {
      category: "Containers & GitOps",
      items: ["Kubernetes", "ArgoCD", "FluxCD", "Helm", "Docker"],
    },
    { category: "IaC & CI/CD", items: ["Terraform", "GitHub Actions", "Azure DevOps", "GitLab"] },
    {
      category: "Observability & Security",
      items: ["Grafana", "Prometheus", "Wiz", "New Relic", "Kyverno"],
    },
    { category: "Programming", items: ["Python"] },
  ],
  certifications,
  trainings,
  repositories: [
    {
      name: "platform-live-state",
      description:
        "GitOps-managed Kubernetes homelab platform using ArgoCD, Kyverno policies, and Grafana observability.",
      url: "https://github.com/Adrian-Covaciu/platform-live-state",
      tags: ["Kubernetes", "ArgoCD", "Kyverno", "Grafana"],
    },
    {
      name: "platform-desired-state",
      description:
        "Self-service Kubernetes app deployment with a Python generator that turns declarative service definitions into validated cluster resources.",
      url: "https://github.com/Adrian-Covaciu/platform-desired-state",
      tags: ["Kubernetes", "Python", "YAML", "Pydantic"],
    },
    {
      name: "homelab",
      description:
        "Raspberry Pi K3s homelab managed with FluxCD, hosting a personal homepage with segmented networking and observability.",
      url: "https://github.com/Adrian-Covaciu/homelab",
      tags: ["K3s", "FluxCD", "Raspberry Pi", "Grafana", "Prometheus"],
    },
  ],
  experience,
};

