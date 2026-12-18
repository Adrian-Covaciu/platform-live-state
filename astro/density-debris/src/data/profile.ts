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
}

const certifications: Certification[] = [
  { name: "AI Enablement: Engineering Track: Level I" },
  { name: "AWS Certified Solutions Architect Professional" },
  { name: "AWS Certified Solutions Architect Associate" },
  { name: "AWS Certified SysOps Administrator" },
  { name: "CKA: Certified Kubernetes Administrator" },
  { name: "Oracle Cloud Infrastructure Foundations" },
  { name: "GCP Certified Associate Cloud Engineer" },
];

const trainings = ["Red Hat 124", "Python Fundamentals", "CCNA Module 1"];

const experience: Experience[] = [
  {
    role: "Site Reliability Engineer / DevOps",
    company: "Zartis",
    period: "Apr 2026 – Present",
    summary:
      "Contributed to an internal developer platform that turns declarative YAML service and environment definitions into generated cdk8s/cdktf infrastructure. Added Kubernetes RBAC for QA, GitHub Actions release freezes aligned to client windows, and reusable Terraform modules for Datadog dashboards and alerts.",
  },
  {
    role: "DevOps",
    company: "Tremend",
    period: "Dec 2023 – Apr 2026",
    summary:
      "Built an Azure DevOps pipeline for a Flutter app across Apple App Store, Google Play, and Firebase. Delivered AWS API Gateway/Lambda authentication for Sentry, managed EKS with FluxCD, Helm, and Terraform, and automated Aurora replica lifecycle for analytics. Configured monitoring and remediated least-privilege findings from Wiz scans.",
  },
  {
    role: "DevOps",
    company: "Endava",
    period: "Nov 2021 – Dec 2023",
    summary:
      "Supported AWS-to-Azure migration, including S3 data transfers to Azure Blob Storage with Data Factory. Managed Azure resources and AKS with Helm and Terraform, set up New Relic and Grafana/Prometheus monitoring, hardened containers with Snyk and Microsoft Defender, and automated on-premises GitHub Actions runners.",
  },
  {
    role: "Cloud Infrastructure Support",
    company: "Oracle",
    period: "Dec 2020 – Nov 2021",
    summary:
      "Supported implementation and troubleshooting of VPN, compute, and storage resources; assisted with Oracle Kubernetes Engine operations and developed Terraform modules.",
  },
  {
    role: "Backup Administrator",
    company: "Atos IT Solutions",
    period: "Oct 2018 – Dec 2020",
    summary:
      "Maintained Linux servers, created backup schedules, and automated daily operations with Bash and Python.",
  },
  {
    role: "Junior Programmer",
    company: "Zuchetti",
    period: "Mar 2018 – Oct 2018",
    summary:
      "Developed and tested Visual Basic features for an accounting application and provided technical support to customers.",
  },
];

export const profile = {
  name: "Adrian Covaciu",
  role: "Cloud & Platform Engineer",
  roleTitles: [
    "Cloud & Platform Engineer",
    "AWS & Kubernetes Certified Engineer",
    "DevOps",
  ],
  location: "Timisoara, Romania",
  tagline:
    "I build reliable, automated infrastructure and internal platform workflows that help teams ship software consistently, with experience across IaC, Kubernetes, CI/CD, observability, and cloud security.",
  socials: {
    linkedin: "",
    github: "https://github.com/Adrian-Covaciu",
    credly: "",
    email: "covaciuadrian96@gmail.com",
    homepage: "https://homepage.acovaciu.com",
  },
  skills: [
    "AWS",
    "Azure",
    "Linux",
    "Kubernetes",
    "ArgoCD",
    "FluxCD",
    "Helm",
    "Docker",
    "Terraform",
    "GitHub Actions",
    "GitLab CI",
    "Azure DevOps",
    "Grafana",
    "Prometheus",
    "Wiz",
    "New Relic",
    "Python",
    "Kyverno",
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
      name: "Hivebox",
      description:
        "Cloud-native project following DevOps best practices, CI/CD pipelines, and containerized deployments.",
      url: "",
      tags: ["Docker", "CI/CD", "Python", "DevOps"],
    },
  ],
  experience,
};

