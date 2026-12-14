ThreatLens
AI-Powered Cybersecurity Diagnosis, Education & Recovery Assistant
ThreatLens helps everyday internet users understand suspicious digital
activity, identify possible cybersecurity issues, assess potential
risks, and follow practical safety and recovery guidance.

Tagline: Identify. Understand. Respond. Recover.
Table of Contents
- Overview
- The Problem
- Our Solution
- Key Features
- How It Works
- Technology Stack
- Project Structure
- Getting Started
- Environment Configuration
- Running the Application
- Backend API
- Security and Responsible Use
- Current Limitations
- Future Enhancements
- Contributing
- Team
- Disclaimer
Overview
People often notice something unusual on their devices, browsers, files,
or online accounts but do not know what the problem is or what to do
next.

They may experience unexpected browser redirects, suspicious messages,
unfamiliar pop-ups, inaccessible files, or unusual account activity.
Most users do not know whether these symptoms indicate phishing, browser
hijacking, malware, ransomware, account compromise, or a non-malicious
technical issue.

ThreatLens is designed to bridge that gap.

Users can describe what they are experiencing in everyday language.
ThreatLens guides them through an investigation, explains possible
cybersecurity issues in understandable terms, presents the available
evidence, and recommends appropriate next steps.

ThreatLens is designed as a cybersecurity diagnosis, education, and
recovery guidance platform. It is not an antivirus product and does
not claim to automatically inspect or repair a user's device.
The Problem
Everyday users face digital threats such as:
- Phishing links and fraudulent websites.
- Fake SMS messages and impersonation scams.
- Browser hijacking and unexpected redirects.
- Malware and potentially unwanted applications.
- Ransomware and suspicious file modifications.
- Account compromise and credential theft.
- Malicious or misleading QR-code destinations.
The challenge is not only detecting suspicious activity. Users also need
to understand what the issue means, why it may be happening, how serious
it could be, and how to respond safely.
Our Solution
ThreatLens brings multiple cybersecurity support capabilities into one
platform.

Instead of requiring users to identify a threat category themselves,
ThreatLens starts with the problem they have noticed. It then guides the
user through relevant questions and uses the collected information and
available scan findings to identify possible explanations.

The platform aims to provide:
1. Identification --- determine the possible type of digital or
   cybersecurity issue.
2. Education --- explain the issue in plain language.
3. Assessment --- communicate confidence, potential severity,
   urgency, and supporting evidence.
4. Response --- provide immediate safety measures and practical
   recovery guidance.
5. Awareness --- help users learn about common threats and
   suspicious online activity.
Key Features
1. Guided Diagnosis
Users describe unusual activity affecting their device, browser, files,
network, or online accounts.

The diagnosis flow collects relevant context, including:
- What the user noticed.
- Which device or digital area appears affected.
- What may have triggered the issue.
- Whether other people or accounts may be affected.
The investigation should adapt its follow-up questions to the reported
problem rather than applying an identical questionnaire to every
incident.
2. Cyber Issue Identification and Explanation
ThreatLens presents a possible issue classification and explains it in
accessible language.

Potential categories include:
- Browser and network threats.
- Phishing and social engineering.
- Malware and potentially unwanted applications.
- Ransomware and file-related incidents.
- Account security issues.
- Digital privacy concerns.
Results should distinguish suspected issues from independently verified
findings and should include alternative explanations when evidence is
incomplete.
3. Evidence and Risk Assessment
Investigation results can communicate three separate dimensions:
- Confidence: How strongly the available evidence supports the
  suspected issue.
- Severity: How serious the potential impact could be.
- Urgency: How quickly the user should take action.
Evidence should identify its source, such as user-reported information
or an external scanning service. A symptom alone should not be presented
as proof of malware or compromise.
4. Step-by-Step Recovery Guidance
ThreatLens provides practical next steps based on the suspected issue.

Guidance may include:
- Immediate protective measures.
- Step-by-step troubleshooting and recovery instructions.
- Recommendations for trusted security tools or official support
  resources.
- Prevention advice.
- Follow-up guidance if the issue continues.
ThreatLens provides guidance; it does not claim to remove malware,
decrypt files, or restore a device automatically.
5. Suspicious URL Checker
Users can submit a suspicious web address for analysis.

The checker can identify URL patterns such as:
- Raw IP addresses used as destinations.
- Unusual or deceptive domain structures.
- Suspicious keywords.
- Lack of HTTPS encryption.
- Other potentially suspicious URL characteristics.
Where configured, external threat-intelligence providers can add
reputation and scan findings.

A pattern-based check is not the same as a live reputation lookup. A
result with no known detections does not guarantee that a website is
safe.
6. Threat Library
A learning area containing plain-language information about common
cybersecurity threats, how they work, warning signs, and possible
protective measures.

Example topics include ransomware, phishing, browser hijacking, account
compromise, and malware.
7. My Reports
Users can revisit saved diagnosis reports and review previous findings
and recovery guidance.
8. Community Scam Reporting
The broader project concept includes community reporting for suspicious
links, messages, and scam activity. Community submissions should be
labelled as unverified until independently corroborated.
How It Works
A typical diagnosis follows this flow:
User describes an unusual digital problem
                 |
                 v
       Initial incident details
                 |
                 v
       Guided investigation
       and relevant questions
                 |
                 v
       Collect answers and evidence
                 |
                 v
       Identify possible issue(s)
                 |
                 v
       Explain the issue in plain language
                 |
                 v
       Assess confidence, severity
             and urgency
                 |
                 v
       Provide safety and recovery steps
                 |
                 v
       Save or review the report
A suspicious URL can also be checked independently. If it is relevant to
an incident, its findings can be associated with that investigation.
Technology Stack
The project is designed around the following technologies. Update this
section to match the packages and services actually used in your
implementation.

  Layer               Technology
  Frontend            React
Frontend tooling    Vite
Language            JavaScript
Styling             CSS
Icons               Lucide React
Backend             Node.js
Backend framework   Express.js
Database            MongoDB with Mongoose, if configured
AI assistance       An AI provider API, if configured
URL intelligence    VirusTotal and/or urlscan.io, if configured

External services may require API keys, account setup, and compliance
with their usage and data-submission policies.
Project Structure
A suggested full-stack layout:
ThreatLens/
|
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
|
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── data/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   ├── server.js
│   └── package.json
|
└── README.md
The actual folder names may differ depending on how the project has been
organised.
Getting Started
Prerequisites
Install the following before running the project:
- Node.js (LTS version recommended).
- npm.
- Git (optional, for version control).
- MongoDB, if the backend uses database persistence.
You will also need API credentials for any external AI or
threat-intelligence services enabled in your implementation.
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd ThreatLens
Replace the placeholder with your repository URL.
2. Install frontend dependencies
cd frontend
npm install
3. Install backend dependencies
Open a second terminal:
cd backend
npm install
If your repository uses different folder names, adjust the commands
accordingly.
Environment Configuration
Create a .env file in the backend directory. Do not commit this file
to Git.

Example:
PORT=5000
FRONTEND_URL=http://localhost:5173

MONGODB_URI=

AI_API_KEY=
VIRUSTOTAL_API_KEY=
URLSCAN_API_KEY=
Only configure variables for integrations that are actually implemented.
The AI variable name may need to be changed to match the selected
provider's SDK.
Important
- Never put private API keys in frontend code.
- Never commit .env files.
- Add .env to .gitignore.
- Do not submit private, tokenised, or confidential URLs to
  third-party scanning services without appropriate user consent.
- Check each provider's current terms, quotas, and data-handling
  policies.
Running the Application
Run the backend from its directory:
npm run dev
If the backend does not define a dev script, use the script listed in
its package.json, or add a development script such as:
{
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}
Run the frontend from its directory:
npm run dev
Vite will display the local frontend address in the terminal. The usual
development address is:
http://localhost:5173
The backend is expected to run at:
http://localhost:5000
Check the backend health endpoint, if implemented:
GET http://localhost:5000/api/health
Backend API
The following routes describe the planned API contract. Include only
endpoints that exist in the current backend implementation.
  Method                  Endpoint                                 Purpose
  POST                    /api/scan/url                          Analyse a suspicious
URL

  POST                    /api/scan/message                      Analyse a suspicious
message

  POST                    /api/scan/qr                           Decode and analyse a QR
code

  POST                    /api/incidents                         Create an incident

  GET                     /api/incidents                         Retrieve saved
incidents

  GET                     /api/incidents/:id                     Retrieve an incident

  GET                     /api/incidents/:id/next-question       Get the next
investigation question

  POST                    /api/incidents/:id/answer              Submit an investigation
answer

  POST                    /api/incidents/:id/assess              Generate an assessment

  GET                     /api/incidents/:id/recovery            Retrieve recovery
guidance

  POST                    /api/incidents/:id/recovery-feedback   Submit recovery
feedback

  GET                     /api/incidents/:id/report              Retrieve an incident
report

  POST                    /api/community/report                  Submit a community
report

  GET                     /api/community/reports                 Retrieve community
reports
GET                     /api/health                            Check backend
availability
Security and Responsible Use
ThreatLens handles potentially suspicious user-submitted content.
Security and transparency are important.
- Validate and sanitise user input.
- Restrict upload file types and sizes.
- Apply rate limits to public endpoints.
- Keep API credentials on the server.
- Use secure HTTP headers and appropriate CORS settings.
- Protect backend URL-processing features against Server-Side Request
  Forgery (SSRF).
- Do not automatically open suspicious URLs.
- Do not execute uploaded files.
- Avoid collecting or retaining unnecessary personal information.
- Protect private reports from unauthorised access.
- Clearly identify whether a result came from a local heuristic, AI
  interpretation, user report, or external security tool.
- Handle unavailable services and inconclusive results honestly.
Current Limitations
ThreatLens is a decision-support and recovery-guidance platform, not a
replacement for endpoint security software or professional incident
response.

Depending on the deployed implementation:
- A web application cannot independently inspect all files, processes,
  memory, or settings on a user's device.
- Symptoms may have both malicious and non-malicious explanations.
- AI-generated classifications can be incorrect and must be checked
  against evidence.
- External threat-intelligence services may have quotas, delays, or
  incomplete coverage.
- A URL with no known detections is not guaranteed to be safe.
- Recovery instructions do not guarantee that a device or account has
  been fully restored.
- Community reports are not proof that a website or message is
  malicious.
Future Enhancements
Potential future improvements include:
- More advanced adaptive investigation paths.
- Stronger evidence correlation across URL, message, QR, and incident
  reports.
- Additional threat-intelligence integrations.
- Improved community scam trend analysis.
- User authentication and secure multi-device report history.
- Exportable incident reports.
- More platform-specific recovery guides.
- Additional language support and accessibility improvements.
Contributing
Contributions, suggestions, and feedback are welcome.
1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the changes.
5. Submit a pull request describing the improvement.
Please do not commit API keys, credentials, private incident data, or
other sensitive information.
Team
Project: ThreatLens
Theme: Cybersecurity & Digital Safety

Add your team members' names, roles, and repository links here.
Disclaimer
ThreatLens provides educational information, preliminary analysis, and
recovery guidance. It does not guarantee detection of every cyber threat
and does not replace antivirus software, official service-provider
support, or qualified cybersecurity professionals.

Users should take urgent protective action and seek appropriate
professional assistance when they suspect active compromise, ransomware,
financial fraud, or exposure of sensitive information.
ThreatLens --- Identify. Understand. Respond. Recover.
