export type PortfolioProject = {
  slug: string
  title: string
  summary: string
  technologies: string[]
  repository?: string
  liveUrl?: string
  documentUrl?: string
}

export const projects: PortfolioProject[] = [
  {
    slug: "aitm-bec-account-takeover",
    title: "AiTM + BEC Account Takeover",
    summary: "Investigate a simulated executive account takeover involving adversary-in-the-middle phishing, session-cookie replay, rogue MFA enrollment, and malicious Exchange inbox forwarding. The case study includes incident timelines, telemetry analysis, MITRE ATT&CK mappings, and response guidance.",
    technologies: ["Microsoft Entra ID", "Microsoft 365", "Exchange Online", "SIEM", "MITRE ATT&CK", "Incident Response"],
    documentUrl: "/AiTM-BEC-Account-Takeover.docx",
  },
  {
    slug: "cloud-service-account-compromise-exfiltration-detection",
    title: "Cloud Service Account Compromise & Exfiltration Detection",
    summary: "Investigate a simulated cloud service-account takeover involving a foreign sign-in, disabled audit logging, and a database snapshot exported to external storage. The case study covers cross-source telemetry, incident reconstruction, evidence preservation, containment, threat hunting, and remediation.",
    technologies: ["Microsoft Entra ID", "Cloud Audit Logs", "Splunk", "Microsoft Sentinel", "AWS S3", "MITRE ATT&CK", "Incident Response"],
    documentUrl: "/Cloud-Service-Account-Compromise-Exfiltration-Detection.docx",
  },
  {
    slug: "non-admin-lsass-access-scheduled-task",
    title: "Non-Admin LSASS Access & Scheduled Task",
    summary: "Analyze a simulated hybrid Windows Server incident involving suspicious LSASS memory access by a non-admin account followed by scheduled-task creation. The case study focuses on correlating endpoint, identity, and network telemetry, reconstructing the incident, and guiding containment and hardening.",
    technologies: ["Microsoft Defender for Endpoint", "Sysmon", "Windows Security", "Active Directory", "Microsoft Entra ID", "MITRE ATT&CK", "Incident Response"],
    documentUrl: "/Non-Admin-LSASS-Access-Scheduled-Task.docx",
  },
  {
    slug: "packet-sniffing-traffic-analysis",
    title: "Packet Sniffing and Traffic Analysis",
    summary: "Real-time and recorded network traffic monitoring exercise to capture packets at strategic network gateways or switches, inspect protocol streams (such as TCP/HTTP), and identify unauthorized data flows, data exfiltration, or suspicious malware communication.",
    technologies: ["Wireshark", "Dump (command-line packet analyzer)"],
  },
  {
    slug: "python-cli-toolkit",
    title: "Python CLI Toolkit",
    summary: "A collection of command-line utilities for password generation, IP lookup, network discovery, file hashing, and static page generation.",
    technologies: ["Python", "CLI", "Networking", "SHA-256"],
    repository: "https://github.com/tim87tchoua/Python-CLI-Toolkit",
    liveUrl: "https://python-cli-toolkit.vercel.app",
  },
  {
    slug: "vulnerability-scanner",
    title: "Vulnerability Scanner",
    summary: "A web app for checking common open ports, HTTP response headers, redirects, and HTTPS usage.",
    technologies: ["Python", "Flask", "Web security"],
    repository: "https://github.com/tim87tchoua/Vulnerability-Scanner-Python-Flask",
    liveUrl: "https://vulnerability-scanner-python-flask-swart.vercel.app/",
  },
]
