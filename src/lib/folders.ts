import {
  Activity,
  Award,
  Cloud,
  Code,
  Fingerprint,
  Globe,
  HardDrive,
  Layers,
  LogIn,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Users,
  Shield,
  type LucideIcon,
} from "lucide-react";

export type FolderRow = {
  icon: LucideIcon;
  label: string;
  chip: string;
  mono?: boolean;
  detail: string[];
};

export type Folder = {
  id: "azure" | "windows" | "m365";
  name: string;
  meta: string;
  /** small stamp printed on the paper inside the folder */
  stamp: string;
  color: { base: string; deep: string; ink: string };
  flower: { petal: string; petals?: number };
  summary: string;
  rows: FolderRow[];
  tags: string[];
};

export const FOLDERS: Folder[] = [
  {
    id: "azure",
    name: "Azure",
    meta: "3 certifications · 5 areas",
    stamp: "AZ-305",
    color: { base: "var(--blue)", deep: "var(--blue-deep)", ink: "var(--blue-ink)" },
    flower: { petal: "var(--coral)" },
    summary: "Azure · 3 certifications, 5 skill areas",
    rows: [
      {
        icon: Award,
        label: "Certified",
        chip: "AZ-305 · Azure Solutions Architect Expert",
        detail: ["Designing identity, governance, storage, business continuity and infrastructure solutions on Azure."],
      },
      {
        icon: Award,
        label: "Certified",
        chip: "AZ-104 · Azure Administrator Associate",
        detail: ["Managing Azure identities, storage, compute, virtual networks and monitoring."],
      },
      {
        icon: Award,
        label: "Certified",
        chip: "AZ-900 · Azure Fundamentals",
        detail: ["Cloud concepts, Azure architecture and services, management and governance."],
      },
      {
        icon: Network,
        label: "Networking",
        chip: "VNets · Subnets · NSGs",
        detail: ["VNet peering on planned CIDR ranges.", "Secure access through Azure Bastion and VPN Gateway."],
      },
      {
        icon: Layers,
        label: "High availability",
        chip: "Azure Load Balancer",
        detail: ["Virtual machines behind a load balancer, in segmented subnets protected by NSGs."],
      },
      {
        icon: HardDrive,
        label: "Storage",
        chip: "Blob · Files · Private Endpoints",
        detail: ["Azure Storage with data access kept on private network paths."],
      },
      {
        icon: Code,
        label: "Infrastructure as code",
        chip: "terraform plan → apply",
        mono: true,
        detail: ["Azure resources defined in Terraform.", "Versioned in Git and GitHub, shipped through GitHub Actions."],
      },
      {
        icon: Activity,
        label: "Monitoring",
        chip: "Log Analytics",
        detail: ["Querying logs to monitor workloads and trace faults."],
      },
    ],
    tags: ["Azure VMs", "Virtual Networks", "Azure Bastion", "VPN Gateway", "Load Balancer", "Private Endpoints", "Terraform", "GitHub Actions"],
  },
  {
    id: "windows",
    name: "Windows",
    meta: "Server · AD · PowerShell",
    stamp: "AD DS",
    color: { base: "var(--green)", deep: "var(--green-deep)", ink: "var(--green-ink)" },
    flower: { petal: "var(--pink-deep)", petals: 6 },
    summary: "Windows · 5 skill areas",
    rows: [
      {
        icon: Server,
        label: "Windows Server",
        chip: "Server administration",
        detail: ["Server roles, virtualization and IIS web hosting.", "Linux alongside Windows."],
      },
      {
        icon: Users,
        label: "Active Directory",
        chip: "AD DS · DNS · Group Policy",
        detail: ["Domain services, name resolution and policy for users and machines."],
      },
      {
        icon: RefreshCw,
        label: "Hybrid identity",
        chip: "Microsoft Entra Connect",
        detail: ["Synchronising on-premises Active Directory identities with Microsoft Entra ID."],
      },
      {
        icon: Terminal,
        label: "Automation",
        chip: "PowerShell",
        mono: true,
        detail: ["Scripting routine administration to cut repetitive manual steps and errors."],
      },
      {
        icon: Globe,
        label: "Networking",
        chip: "TCP/IP · DNS · CIDR",
        detail: ["Subnetting, VPN, load balancing and private networking."],
      },
    ],
    tags: ["Windows Server", "IIS", "AD DS", "DNS", "Group Policy", "Virtualization", "Linux", "PowerShell"],
  },
  {
    id: "m365",
    name: "Microsoft 365",
    meta: "Identity · Access · SSO",
    stamp: "Entra ID",
    color: { base: "var(--pink)", deep: "var(--pink-deep)", ink: "var(--pink-ink)" },
    flower: { petal: "var(--blue-deep)", petals: 5 },
    summary: "Microsoft 365 · 5 skill areas",
    rows: [
      {
        icon: Cloud,
        label: "Microsoft 365",
        chip: "Productivity cloud",
        detail: ["Microsoft 365 alongside Microsoft Entra ID for identity."],
      },
      {
        icon: Fingerprint,
        label: "Identity",
        chip: "Microsoft Entra ID",
        detail: ["Identity and access management for users and apps."],
      },
      {
        icon: ShieldCheck,
        label: "Access control",
        chip: "RBAC · MFA · Conditional Access",
        detail: ["Least-privilege roles.", "Multi-factor sign-in.", "Policies that weigh user, location and device."],
      },
      {
        icon: LogIn,
        label: "Sign-in",
        chip: "Single sign-on (SSO)",
        detail: ["One identity across connected apps."],
      },
      {
        icon: Shield,
        label: "Security model",
        chip: "Zero Trust",
        detail: ["Verify explicitly, use least privilege, assume breach."],
      },
    ],
    tags: ["Microsoft 365", "Entra ID", "Entra Connect", "Hybrid identity", "RBAC", "MFA", "Conditional Access", "SSO"],
  },
];
