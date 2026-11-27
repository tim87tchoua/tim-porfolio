export type PortfolioProject = {
  slug: string
  title: string
  summary: string
  technologies: string[]
  incidentId?: string
  toolingGroups?: {
    category: string
    tools: string[]
    usage: string
  }[]
  repository?: string
  liveUrl?: string
  caseStudyRequest?: boolean
  imageUrl?: string
  imageAlt?: string
}

export const projects: PortfolioProject[] = [
  {
    slug: "aitm-bec-account-takeover",
    title: "AiTM + BEC Account Takeover",
    summary: "Investigate a simulated executive account takeover involving adversary-in-the-middle phishing, session-cookie replay, rogue MFA enrollment, and malicious Exchange inbox forwarding. The case study includes incident timelines, telemetry analysis, MITRE ATT&CK mappings, and response guidance.",
    technologies: ["Microsoft Entra ID", "Microsoft 365", "Exchange Online", "SIEM", "MITRE ATT&CK", "Incident Response"],
    incidentId: "INC-year-MonthDay-code_number",
    toolingGroups: [
      {
        category: "Identity Provider & IAM",
        tools: ["Microsoft Entra ID (Azure Active Directory)", "Okta", "Google Workspace", "Cisco Duo", "Microsoft Graph", "Azure CLI", "Splunk"],
        usage: "Collect and export identity evidence using the Entra admin center, Microsoft Graph, Azure CLI, or Splunk search. Preserve it in s3://sec-ir-evidence/INC-year-MonthDay-code_number/ or WORM storage with SHA-256 hashes.",
      },
      {
        category: "Email & Secure Email Gateway",
        tools: ["Exchange Online / Microsoft 365 Unified Audit Log", "Exchange Server (on-premises)", "Google Workspace Admin / Gmail Logs", "Proofpoint", "Microsoft Defender for Office 365", "Mimecast", "Cisco Secure Email", "Barracuda Email Security"],
        usage: "Review New-InboxRule, Set-Mailbox, and MailItemsAccessed audit events alongside Exchange message trace and Defender for Office 365 Threat Explorer.",
      },
      {
        category: "Web Proxy / Secure Web Gateway",
        tools: ["Zscaler", "Palo Alto Networks", "Netskope", "Cisco Umbrella / WSA", "FortiGate Web Filter"],
        usage: "Review web gateway logs from X:..min to Y:..min UTC and search for requests to lookalike domains.",
      },
      {
        category: "Internal DNS",
        tools: ["Infoblox", "CoreDNS", "Windows DNS Server", "ISC BIND 9", "Cisco Umbrella DNS"],
        usage: "Review DNS query logs from X:..min to Y:..min UTC for lookalike domains and related resolutions.",
      },
      {
        category: "Endpoint / Host Telemetry & EDR",
        tools: ["Microsoft Defender for Endpoint", "Sysmon", "Wazuh", "CrowdStrike Falcon", "SentinelOne Deep Visibility", "Cortex XDR"],
        usage: "Inspect endpoint telemetry from X:..min to Y:..min UTC for browser and network activity, and check for local malware.",
      },
      {
        category: "Network Flow & Packet Analysis",
        tools: ["nfdump", "VPC Flow Logs", "Wireshark", "tshark", "Zeek conn.log", "Suricata flow JSON", "Firewall Traffic / NetFlow"],
        usage: "Correlate flow and packet evidence with proxy and DNS logs to verify connections to lookalike domains and external IPs.",
      },
      {
        category: "SIEM & Correlation Engine",
        tools: ["Splunk Enterprise Security", "Microsoft Sentinel", "Google SecOps", "Elastic Security", "IBM QRadar"],
        usage: "Search and correlate evidence across sources, pivoting on the session or correlation ID.",
      },
      {
        category: "Ticketing & Evidence Storage",
        tools: ["ServiceNow", "Jira Service Management", "Amazon S3", "S3 Object Lock", "WORM storage", "sha256sum", "Get-FileHash"],
        usage: "Record findings and hashes in the incident ticket, preserve read-only or immutable exports, and calculate SHA-256 hashes.",
      },
    ],
    caseStudyRequest: true,
    imageUrl: "/aitm-bec-account-takeover.png",
    imageAlt: "Incident diagram showing AiTM phishing, MFA bypass, malicious inbox forwarding, and account takeover",
  },
  {
    slug: "cloud-service-account-compromise-exfiltration-detection",
    title: "Cloud Service Account Compromise & Exfiltration Detection",
    summary: "Investigate a simulated cloud service-account takeover involving a foreign sign-in, disabled audit logging, and a database snapshot exported to external storage. The case study covers cross-source telemetry, incident reconstruction, evidence preservation, containment, threat hunting, and remediation.",
    technologies: ["Microsoft Entra ID", "Cloud Audit Logs", "Splunk", "Microsoft Sentinel", "AWS S3", "MITRE ATT&CK", "Incident Response"],
    incidentId: "INC-year-MonthDay-code_number",
    toolingGroups: [
      {
        category: "Identity Provider & Cloud IAM",
        tools: ["Microsoft Entra ID", "Okta", "Cloud IAM"],
        usage: "Export cloud sign-in logs, directory audit logs, and session token records. Preserve evidence in s3://sec-ir-evidence/INC-year-MonthDay-code_number/ or WORM storage with SHA-256 hashes.",
      },
      {
        category: "Cloud Control Plane & Audit Logging",
        tools: ["AWS CloudTrail", "Azure Activity Log", "Google Cloud Audit Logs"],
        usage: "Export control-plane audit logs for logging configuration changes, credential or key modifications, and snapshot creation, export, or sharing. Stage and upload records with Python, JSON/CSV scripts, or boto3.",
      },
      {
        category: "Database & Storage Audit Telemetry",
        tools: ["AWS RDS and S3 Access / CloudTrail Logs", "Azure SQL and Blob Storage Logs", "GCP Cloud SQL and Cloud Storage Logs"],
        usage: "Review database snapshot and backup records, storage access and bucket policy logs, and related audit events from X:..min to Y:..min UTC.",
      },
      {
        category: "Web Proxy / Secure Web Gateway",
        tools: ["Zscaler", "Palo Alto Networks", "Netskope", "Cisco Umbrella / WSA", "FortiGate Web Filter"],
        usage: "Review gateway logs from X:..min to Y:..min UTC. Pivot around HH:MM:SSZ / HH:MMZ–HH:MMZ for the relevant external IP and storage endpoints.",
      },
      {
        category: "Internal DNS",
        tools: ["Infoblox", "CoreDNS", "Windows DNS Server", "ISC BIND 9", "Cisco Umbrella DNS", "FortiGate Web / DNS Filter"],
        usage: "Review DNS logs from X:..min to Y:..min UTC and pivot around the relevant alert time for external bucket or storage resolution.",
      },
      {
        category: "Endpoint / Host Telemetry & EDR",
        tools: ["Microsoft Defender for Endpoint", "Sysmon", "Wazuh", "CrowdStrike Falcon", "SentinelOne Deep Visibility", "Cortex XDR"],
        usage: "Inspect workload or host process and network activity from X:..min to Y:..min UTC, including Sysmon Event IDs 1, 3, and 10.",
      },
      {
        category: "Network Flow & Packet Analysis",
        tools: ["nfdump", "VPC Flow Logs", "Wireshark", "tshark", "Zeek conn.log", "Suricata flow JSON", "Firewall Traffic / NetFlow"],
        usage: "Review network evidence from X:..min to Y:..min UTC and pivot around the relevant alert time to verify outbound transfer volume and byte counts.",
      },
      {
        category: "SIEM & Correlation Engine",
        tools: ["Splunk Enterprise Security", "Microsoft Sentinel", "Google SecOps", "Elastic Security", "IBM QRadar"],
        usage: "Correlate identity, cloud audit, database, storage, and network records into a cross-source incident timeline.",
      },
      {
        category: "Ticketing & Evidence Storage",
        tools: ["ServiceNow", "Jira Service Management", "Amazon S3", "S3 Object Lock", "WORM storage", "boto3", "sha256sum", "Get-FileHash"],
        usage: "Track incidents and handoffs, preserve read-only or WORM evidence, and generate and record SHA-256 hashes and manifests in s3://sec-ir-evidence/INC-year-MonthDay-code_number/.",
      },
    ],
    caseStudyRequest: true,
    imageUrl: "/cloud-service-account-compromise-exfiltration-detection.png",
    imageAlt: "Incident diagram showing a foreign service-account login, disabled cloud audit logging, and database snapshot export to external storage",
  },
  {
    slug: "non-admin-lsass-access-scheduled-task",
    title: "Non-Admin LSASS Access & Scheduled Task",
    summary: "Analyze a simulated hybrid Windows Server incident involving suspicious LSASS memory access by a non-admin account followed by scheduled-task creation. The case study focuses on correlating endpoint, identity, and network telemetry, reconstructing the incident, and guiding containment and hardening.",
    technologies: ["Microsoft Defender for Endpoint", "Sysmon", "Windows Security", "Active Directory", "Microsoft Entra ID", "MITRE ATT&CK", "Incident Response"],
    incidentId: "INC-year-MonthDay-code_number",
    toolingGroups: [
      {
        category: "Endpoint / Host Telemetry & EDR",
        tools: ["Microsoft Defender for Endpoint", "Sysmon", "Wazuh / OSSEC", "Windows Security and Task Scheduler event logs", "CrowdStrike Falcon", "SentinelOne Deep Visibility", "Cortex XDR"],
        usage: "Collect Defender investigation packages and timelines, Sysmon Event IDs 10 (ProcessAccess to lsass.exe), 1 (ProcessCreate), 3 (NetworkConnect), and 11 (FileCreate), plus Windows Security and Task Scheduler events 4688, 4698, 4624, and 4625. Preserve evidence in s3://sec-ir-evidence/INC-year-MonthDay-code_number/ or WORM storage with SHA-256 hashes.",
      },
      {
        category: "Hybrid Identity & Directory",
        tools: ["Active Directory", "Microsoft Entra ID", "Entra ID Connect", "Okta", "PingFederate / SSO"],
        usage: "Export directory sign-in and audit logs from X:..min to Y:..min UTC. Preserve records in s3://sec-ir-evidence/INC-year-MonthDay-code_number/ or WORM storage with SHA-256 hashes.",
      },
      {
        category: "Network Flow & Packet Analysis",
        tools: ["nfdump", "VPC Flow Logs", "Wireshark", "tshark", "Zeek conn.log", "Suricata flow JSON", "Firewall Traffic / NetFlow"],
        usage: "Review network evidence from X:..min to Y:..min UTC and pivot around HH:MM:SSZ / HH:MMZ to investigate staging downloads, outbound command-and-control connections, or lateral movement.",
      },
      {
        category: "Internal DNS & Web Proxy",
        tools: ["Infoblox", "CoreDNS", "Windows DNS Server", "ISC BIND 9", "Cisco Umbrella DNS", "FortiGate Web / DNS Filter", "Zscaler", "Palo Alto Networks"],
        usage: "Review DNS and proxy logs from X:..min to Y:..min UTC, pivoting around the relevant alert time for staging downloads and external connections.",
      },
      {
        category: "SIEM & Correlation Engine",
        tools: ["Splunk Enterprise Security", "Microsoft Sentinel", "Google SecOps", "Elastic Security", "IBM QRadar"],
        usage: "Correlate EDR, Windows Security, Sysmon, and identity events into high-severity incidents and pivot across related alerts.",
      },
      {
        category: "Ticketing & Evidence Storage",
        tools: ["ServiceNow", "Jira Service Management", "Amazon S3", "S3 Object Lock", "WORM storage", "sha256sum", "Get-FileHash"],
        usage: "Track escalations, containment actions, and hashes in incident tickets. Preserve evidence with SHA-256 hashes in s3://sec-ir-evidence/INC-year-MonthDay-code_number/ or WORM storage.",
      },
    ],
    caseStudyRequest: true,
    imageUrl: "/non-admin-lsass-access-scheduled-task.png",
    imageAlt: "Incident diagram showing suspicious LSASS memory access, scheduled-task persistence, and response actions",
  },
  {
    slug: "packet-sniffing-traffic-analysis",
    title: "Packet Sniffing and Traffic Analysis",
    summary: "Real-time and recorded network traffic monitoring exercise to capture packets at strategic network gateways or switches, inspect protocol streams (such as TCP/HTTP), and identify unauthorized data flows, data exfiltration, or suspicious malware communication.",
    technologies: ["Wireshark", "Dump (command-line packet analyzer)"],
    imageUrl: "/packet-sniffing-traffic-analysis.png",
    imageAlt: "Incident diagram showing packet capture, traffic analysis, potential data exfiltration indicators, and response actions",
  },
  {
    slug: "python-cli-toolkit",
    title: "Python CLI Toolkit",
    summary: "A collection of command-line utilities for password generation, IP lookup, network discovery, file hashing, and static page generation.",
    technologies: ["Python", "CLI", "Networking", "SHA-256"],
    repository: "https://github.com/tim87tchoua/Python-CLI-Toolkit",
    liveUrl: "https://python-cli-toolkit.vercel.app",
    imageUrl: "/python-cli-toolkit.png",
    imageAlt: "Python CLI Toolkit overview showing its password, IP lookup, network discovery, file hashing, and static page generation utilities",
  },
  {
    slug: "vulnerability-scanner",
    title: "Vulnerability Scanner",
    summary: "A web app for checking common open ports, HTTP response headers, redirects, and HTTPS usage.",
    technologies: ["Python", "Flask", "Web security"],
    repository: "https://github.com/tim87tchoua/Vulnerability-Scanner-Python-Flask",
    liveUrl: "https://vulnerability-scanner-python-flask-swart.vercel.app/",
    imageUrl: "/vulnerability-scanner.png",
    imageAlt: "Vulnerability Scanner overview showing target scanning, open ports, HTTP header and redirect analysis, HTTPS checks, and remediation guidance",
  },
]
