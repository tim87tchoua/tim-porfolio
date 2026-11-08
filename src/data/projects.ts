export type PortfolioProject = {
  slug: string
  title: string
  summary: string
  technologies: string[]
  repository?: string
  liveUrl?: string
}

export const projects: PortfolioProject[] = [
  {
    slug: "sysmon-advanced-windows-logging",
    title: "Installing Sysmon for Advanced Windows Security Logging",
    summary: "Install and configure Microsoft Sysmon to record Windows system activity and make detailed event telemetry available for threat hunting, incident response, SIEM integration, and malware detection.",
    technologies: ["Microsoft Sysinternals Sysmon", "Sysmon Modular", "Windows Event Viewer", "Command Prompt", "Wazuh SIEM"],
  },
  {
    slug: "wazuh-centralized-agent-groups",
    title: "Configuring Centralized Agent Groups in Wazuh",
    summary: "Configure centralized Windows and Linux agent groups in Wazuh to apply consistent endpoint monitoring policies and log collection across managed systems.",
    technologies: ["Wazuh SIEM", "Wazuh Manager", "Wazuh Dashboard", "Wazuh Agents", "Linux Terminal"],
  },
  {
    slug: "wazuh-windows-defender-log-collection",
    title: "Collecting Windows Defender and System Logs in Wazuh SIEM",
    summary: "Configure endpoint auditing and Wazuh collection of Microsoft Defender, Windows system, VPN, and security events to improve endpoint visibility and malware investigation.",
    technologies: ["Microsoft Defender", "Windows Event Viewer", "Local Security Policy", "Wazuh SIEM", "PowerShell"],
  },
  {
    slug: "wazuh-file-integrity-monitoring",
    title: "Wazuh File Integrity Monitoring (FIM) Tutorial",
    summary: "Configure Wazuh FIM to monitor critical files, application binaries, configuration paths, and Windows registry locations for unauthorized changes and policy violations.",
    technologies: ["Wazuh Syscheck/FIM", "Wazuh Agent Configuration", "Windows PowerShell", "Linux Terminal"],
  },
  {
    slug: "wazuh-whodata-windows-fim",
    title: "Configuring WhoData on Windows for Wazuh FIM",
    summary: "Extend Windows file integrity monitoring with WhoData attribution to identify the account and process associated with monitored file changes.",
    technologies: ["Windows Local Security Policy", "ACL Auditing", "PowerShell", "Wazuh Agent", "Wazuh Manager"],
  },
  {
    slug: "wazuh-virustotal-integration",
    title: "Wazuh VirusTotal Integration for Malware Detection",
    summary: "Integrate Wazuh with VirusTotal hash lookups to enrich alerts about newly created or modified files with malware reputation data without uploading the files themselves.",
    technologies: ["VirusTotal API", "Wazuh Server/Manager", "Linux Terminal", "Windows Agent", "EICAR Test File"],
  },
  {
    slug: "sysmon-wazuh-fileless-threat-detection",
    title: "Integration of Sysmon with Wazuh to Detect Fileless Malware",
    summary: "Integrate Sysmon event collection with Wazuh to improve visibility into suspicious script and memory-based activity and validate alerting in a controlled lab.",
    technologies: ["Microsoft Sysmon", "Sysmon Modular Configuration", "Windows PowerShell", "Windows Event Viewer", "Wazuh SIEM"],
  },
  {
    slug: "wazuh-threat-hunting-log-collection",
    title: "Threat Hunting and Log Collection Strategies with Wazuh",
    summary: "Build a telemetry pipeline for proactive threat hunting by collecting detailed Windows and Linux endpoint events and reviewing the resulting data in Wazuh.",
    technologies: ["Wazuh SIEM", "Microsoft Sysmon", "PowerShell Logging", "Linux Auditd", "Syslog"],
  },
  {
    slug: "wazuh-mitre-attack-threat-hunting",
    title: "Using MITRE ATT&CK with Wazuh SIEM for Threat Hunting",
    summary: "Use Wazuh's MITRE ATT&CK threat intelligence views to explore how monitored endpoint events map to adversary tactics and techniques.",
    technologies: ["MITRE ATT&CK", "Wazuh SIEM", "Wazuh Threat Intelligence", "Windows PowerShell", "Wazuh Agents"],
  },
  {
    slug: "wazuh-atomic-red-team-detection",
    title: "Simulating MITRE ATT&CK with Invoke-Atomic Red Team in Wazuh",
    summary: "Use controlled Invoke-Atomic Red Team simulations to assess whether Wazuh, Sysmon, and detection rules identify behaviors mapped to MITRE ATT&CK.",
    technologies: ["Invoke-Atomic Red Team", "Microsoft Sysmon", "Windows PowerShell", "Wazuh SIEM", "MITRE ATT&CK"],
  },
  {
    slug: "wazuh-powershell-abuse-threat-hunting",
    title: "How to Detect PowerShell Abuse Techniques in Wazuh for Threat Hunting",
    summary: "Configure PowerShell logging and Wazuh custom detection rules to identify suspicious obfuscation, download cradles, execution policy bypasses, and reconnaissance, then validate alerts in the Wazuh dashboard.",
    technologies: ["Microsoft PowerShell", "Windows Group Policy", "Wazuh SIEM", "Wazuh Custom Rules", "MITRE ATT&CK", "Linux Terminal"],
  },
  {
    slug: "manufacturing-industrial-espionage-investigation",
    title: "Manufacturing Industrial Espionage Investigation",
    summary: "A comprehensive forensic and investigative simulation centered on a leading manufacturer of advanced aerospace components experiencing unauthorized access and potential theft of proprietary design blueprints and manufacturing processes. The project involves uncovering insider threats, analyzing access logs during off-hours, executing digital footprint analysis on suspect workstations, and tracing data exfiltration routes via network traffic and email analysis.",
    technologies: ["Splunk", "LogRhythm", "EnCase", "FTK (Forensic Toolkit)", "FTK Imager", "Wireshark", "Write blockers"],
  },
  {
    slug: "corporate-data-breach-forensics-investigation",
    title: "Corporate Data Breach Digital Forensics Investigation",
    summary: "A simulated incident response and digital forensics investigation following unusual network activity and unauthorized access to a secure corporate file server containing sensitive client financial data. The exercise covers securing the scene, disk imaging, network packet capture, log aggregation, file structure analysis, timeline construction, chain of custody preservation, and generating stakeholder-ready reports.",
    technologies: ["FTK Imager", "EnCase", "Wireshark", "Autopsy", "Write blockers"],
  },
  {
    slug: "healthcare-data-breach-case-study",
    title: 'Healthcare Data Breach Case Study ("The Careless Insider")',
    summary: "An operational case study analyzing an incident where an employee mistakenly sent sensitive protected health information (PHI) of over 10,000 patients to an unsecured public mailing list. The project focuses on identifying root causes (inadequate data handling and training deficiencies), immediate containment, incident remediation, and establishing enhanced prevention protocols.",
    technologies: ["Data Loss Prevention (DLP) tools", "Smart email filtering systems"],
  },
  {
    slug: "private-citizen-data-leak-case-study",
    title: "Private Citizen Data Leak Case Study",
    summary: "An examination of a personal cybersecurity incident involving a targeted phishing attack that harvested sensitive financial and personal data via a deceptive bank update link. The project highlights individual risk mitigation, community awareness campaigns, identity theft recovery, and credit monitoring.",
    technologies: ["Comprehensive antivirus software", "Anti-phishing tools", "VPNs", "Credit monitoring services"],
  },
  {
    slug: "ping-sweep-network-scanning-exercise",
    title: "Ping Sweep and Network Scanning Exercise",
    summary: "A foundational network discovery exercise designed to identify all active devices (servers, workstations, printers, routers, and switches) across a target network subnet, establish a security baseline, and detect unauthorized connected devices.",
    technologies: ["Nmap (Network Mapper)", "Advanced IP Scanner"],
  },
  {
    slug: "port-scanning-network-testing",
    title: "Port Scanning and Network Testing",
    summary: "An intermediate security auditing exercise to determine open ports on target network devices, identify active listening services, and evaluate whether running services (such as HTTP, Telnet, SSH) are necessary for business operations or represent security risks.",
    technologies: ["Nmap", "Zenmap"],
  },
  {
    slug: "vulnerability-scanning-assessment",
    title: "Vulnerability Scanning",
    summary: "A proactive security assessment project utilizing automated tools to systematically scan critical systems and web servers for known vulnerabilities, unpatched software, misconfigurations, and CVSS severity scores, followed by documenting remediation steps.",
    technologies: ["OpenVAS", "Nessus", "Nessus Professional"],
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
  {
    slug: "securityplus",
    title: "Security+ Practice",
    summary: "A Security+ practice site published from the securityplus GitHub project.",
    technologies: ["TypeScript", "React"],
    repository: "https://github.com/tim87tchoua/securityplus",
    liveUrl: "https://securityplus-omega.vercel.app",
  },
  {
    slug: "timsandtech",
    title: "Security Operations Assessment",
    summary: "A cybersecurity course project presented as a security operations assessment site.",
    technologies: ["TypeScript", "React"],
    repository: "https://github.com/tim87tchoua/TimSandTech",
    liveUrl: "https://tim-sand-tech.vercel.app",
  },
]
