import type { DiagnosisResult, Threat } from './types';

export const THREATS: Threat[] = [
  {
    id: 'ransomware',
    name: 'Ransomware',
    category: 'Malware',
    severity: 'critical',
    summary: 'Your files have been encrypted and someone is demanding payment to unlock them.',
    explanation:
      'Ransomware is malicious software that quietly encrypts your personal files — documents, photos, spreadsheets — and then displays a ransom note demanding payment, usually in cryptocurrency. Paying is strongly discouraged: many victims never get their files back even after paying, and payment funds further crime. The encryption itself is usually technically flawless, so recovery depends on clean backups or, in some cases, free decryptors published by security agencies and antivirus vendors.',
    whatItSteals: 'Access to all of your personal files and documents until you restore them from backups',
    immediateActions: [
      'Disconnect from all networks immediately — unplug the ethernet cable, turn off Wi-Fi. This stops the ransomware spreading to other devices or shared drives.',
      'Do NOT shut down if the screen still works — some ransomware stays in memory and shutting down destroys forensic evidence. Put the device in airplane mode instead if possible.',
      'Do NOT pay the ransom. There is no guarantee you get your files back, and you mark yourself as a paying target.',
      'Do NOT click "Decrypt" buttons or email the attackers — every contact confirms your address is live.',
      'Take a clear photo of the ransom note on screen with your phone — investigators use it to identify the malware family.',
    ],
    recoverySteps: [
      {
        title: 'Identify the ransomware family',
        detail:
          'Upload the ransom note (or a photo of it) to a free identification service such as ID Ransomware or the No More Ransom project. Many families have free decryptors released by law enforcement and security vendors — this takes 2 minutes and could save months of work.',
      },
      {
        title: 'Try a free decryptor first',
        detail:
          'If the tool identifies a decryptable family (such as older versions of certain strains), download the decryptor ONLY from the official vendor (Kaspersky, ESET, Avast, Bitdefender) or nomoreransom.org. Never from a link in the ransom note.',
      },
      {
        title: 'Check for free decryption keys',
        detail:
          'Law-enforcement operations occasionally seize attacker servers and release the master keys. Search the ransomware family name plus "decryptor 2025" in news results — agencies announce these publicly.',
      },
      {
        title: 'Wipe and reinstall the device',
        detail:
          'Even if you recover files, the only safe endpoint is a full reset. Use your operating system\'s built-in reset ("Reset this PC" on Windows, reinstall macOS) and choose to remove all personal files. Then restore files ONLY from a backup taken before the infection date — verify file dates first.',
      },
      {
        title: 'Restore from backups',
        detail:
          'Connect your backup drive ONLY after the device has been wiped and updated. Restore selectively: bring back files, never copy old software or executable folders wholesale, and scan everything with updated antivirus before opening.',
      },
      {
        title: 'Report the attack',
        detail:
          'File a report with your national cybercrime authority (IC3 in the US, Action Fraud in the UK, or your local police). Reports help track ransomware groups and sometimes lead to seized keys that free other victims — and insurers often require a report number.',
      },
    ],
    prevention: [
      'Keep an automatic backup on an external drive that is disconnected when not in use — ransomware encrypts connected drives too.',
      'Keep a second backup in the cloud with version history (Google Drive, OneDrive, iCloud).',
      'Turn on automatic operating system updates — most ransomware enters through a security hole that was patched months ago.',
      'Never open email attachments you were not expecting, even from names you recognise — sender addresses are easy to fake.',
    ],
    symptoms: [
      'my files will not open and have a strange new extension',
      'a message on screen demanding payment or money to unlock my files',
      'a countdown timer threatening to delete my files',
      'documents and photos are suddenly encrypted or renamed',
      'ransom note text file appeared on my desktop',
      'cannot open word or excel documents anymore',
      'programs crash when opening personal files',
      'wallpaper changed with a warning message',
    ],
  },
  {
    id: 'phishing',
    name: 'Phishing / Credential Theft',
    category: 'Social Engineering',
    severity: 'high',
    summary: 'A fake message or website is trying to trick you into handing over your password or card details.',
    explanation:
      'Phishing is a message — email, text, WhatsApp, social media DM — that impersonates a company or person you trust to make you click a link and type your credentials into a lookalike site. Modern phishing pages are pixel-perfect copies of bank, delivery and Microsoft/Google login pages. If you entered your password, treat it as compromised even if the page "failed" afterwards — that error page is often the moment your credentials were captured.',
    whatItSteals: 'Your passwords, card numbers, and one-time codes — the keys to your accounts',
    immediateActions: [
      'Do NOT click any more links in the message, and do not reply.',
      'If you already entered a password, change it NOW on the real site — type the address manually or use your bookmark, never the link from the message.',
      'If you use the same password anywhere else, change those too. Password reuse is how one phish becomes five account takeovers.',
      'If you entered card details, call your bank\'s fraud line immediately (the number on the back of the card, not one from the message) and freeze the card.',
      'Forward the suspicious message to your provider\'s report address (reportphishing@apwg.com for email, or 7726 for spam texts in the UK/US) and then delete it.',
    ],
    recoverySteps: [
      {
        title: 'Secure the affected account',
        detail:
          'Sign in to the real service and change the password. Then check account activity and "recently signed-in devices" — sign out every device you do not recognise, and check whether a forwarding rule, recovery email or phone number was added without your knowledge. Attackers add these to keep access after you change the password.',
      },
      {
        title: 'Enable two-factor authentication',
        detail:
          'Turn on 2FA on the affected account using an authenticator app (Google Authenticator, Authy, or your password manager). Avoid SMS codes if you can — phone numbers can be hijacked via SIM swapping. 2FA blocks the overwhelming majority of phishing-based takeovers even when the password is stolen.',
      },
      {
        title: 'Check connected apps and sessions',
        detail:
          'In the account\'s security settings, review connected third-party applications and revoke anything unfamiliar. Phishers sometimes connect a malicious app instead of stealing the password, which survives a password change.',
      },
      {
        title: 'Warn anyone who received the message from you',
        detail:
          'If the attacker had access to your email, they may have written to your contacts. A quick "I was phished, ignore any strange messages from me" stops the chain — and check your Sent folder for messages you did not write.',
      },
      {
        title: 'Check financial accounts',
        detail:
          'Review bank and card statements for the past 30 days for small "test" charges — attackers often verify a stolen card with a $1 purchase before the big one. Set up transaction alerts if your bank offers them.',
      },
    ],
    prevention: [
      'Check the actual sender address, not the display name — "PayPal Support <frederick882@hotmail.com>" is not PayPal.',
      'Hover over links before clicking: the preview in the corner of your browser shows the real destination.',
      'Remember: no legitimate bank, delivery company or IT department asks for your password or a full card number by message.',
      'Use a password manager — it auto-fills only on genuine sites, which silently blocks most phishing pages.',
    ],
    symptoms: [
      'received an email or text asking me to verify my account',
      'clicked a link and entered my password on a website',
      'a login page looked slightly wrong or misspelled',
      'urgent message saying my account will be suspended',
      'a message from my bank asking for my details',
      'fake delivery fee or package tracking message',
      'got an unexpected password reset code',
      'friend sent a strange link over whatsapp',
    ],
  },
  {
    id: 'hijacker',
    name: 'Browser Hijacking / Adware',
    category: 'Browser Threat',
    severity: 'medium',
    summary: 'Something has taken over your browser\'s settings — search engine, homepage, or new tabs.',
    explanation:
      'A browser hijacker is unwanted software — usually bundled with a free download, a "video converter", or a fake Flash update — that changes your search engine, homepage, or extensions, and pumps your searches through ad networks. It is annoying and privacy-invading more than destructive, but it can also inject fake warnings ("Your Flash Player is out of date — Update") that lead to real malware, so removing it promptly matters.',
    whatItSteals: 'Your browsing data and search history, and your patience — plus it exposes you to more malware',
    immediateActions: [
      'Do NOT click "Update Flash", "Your browser is infected", or any scan button shown by a website — these are always fake.',
      'Close the browser, but do not uninstall it yet — you will clean the settings first.',
      'Make a note of anything you installed recently, especially free software, PDF converters, or browser "helpers" — that is almost certainly the source.',
    ],
    recoverySteps: [
      {
        title: 'Remove unknown extensions',
        detail:
          'Open your browser\'s extensions/add-ons page (chrome://extensions, edge://extensions, or Firefox Add-ons). Delete every extension you did not deliberately install, especially anything called "Search", "HD", "Pro", "Shop", "Coupons" or similar. Click "Remove" (not just disable) and tick the option to report abuse if offered.',
      },
      {
        title: 'Reset search engine and homepage',
        detail:
          'In browser settings, set your search engine back to Google/Bing/DuckDuckGo, and remove any unfamiliar entries under "Manage search engines". Reset the homepage and startup pages. Hijackers often re-add entries here — do it after removing extensions, not before.',
      },
      {
        title: 'Uninstall the source program',
        detail:
          'Uninstall recently added programs from Windows Settings > Apps (or macOS Applications folder). Sort by install date and remove anything you do not recognise from the last few weeks. Common culprits: "Search Assistor", "PDFConverter", "Macintosh HD", "Browser Guard" look-alikes.',
      },
      {
        title: 'Scan for leftovers with an on-demand scanner',
        detail:
          'Run a full scan with Malwarebytes Free (the free version is fine for this — no subscription needed) or Microsoft Defender Offline Scan. Adware often reinstalls itself through a scheduled task or leftover service; these tools remove the persistence.',
      },
      {
        title: 'Clear cookies and check sync settings',
        detail:
          'Clear browsing data (cookies and site data). If your browser syncs settings to an account (Chrome profile, Firefox Sync), check that the hijacker has not written its settings into your synced profile — or the problem returns on every device you sign into.',
      },
    ],
    prevention: [
      'When installing free software, choose "Custom" or "Advanced" install and untick every bundled "toolbar" and "search partner".',
      'Download software only from the official site — never from "free download" aggregators or pop-up buttons on other sites.',
      'Keep the browser\'s built-in ad/safe-browsing protection enabled; it blocks many hijacker delivery pages.',
    ],
    symptoms: [
      'my browser homepage changed on its own',
      'search results go through a strange website',
      'new tabs open to an unknown search page',
      'pop-up ads everywhere even on trusted sites',
      'unknown extensions appeared in my browser',
      'browser is very slow and full of ads',
      'default search engine changed and i cannot change it back',
      'fake virus warning popups in my browser',
    ],
  },
  {
    id: 'account-compromise',
    name: 'Account Compromise',
    category: 'Account Security',
    severity: 'high',
    summary: 'Someone else is inside one of your online accounts right now.',
    explanation:
      'Account compromise means an attacker has working access to one of your accounts — typically from a reused password leaked in a data breach, malware that captured your login, or a phishing page you filled in. Signs include emails in your Sent folder you did not write, password-change notifications, unfamiliar logins, or friends receiving messages from "you". Speed matters: attackers set up mail forwarding and recovery contacts within the first hour so they keep access after you change the password.',
    whatItSteals: 'Your messages, contacts, saved passwords, and often the accounts linked for recovery',
    immediateActions: [
      'Change the password immediately from a device you trust — not from the possibly-infected computer.',
      'Use the service\'s "sign out of all devices" option (Google, Microsoft, Facebook, Instagram all have one) to evict the attacker\'s session in one move.',
      'If you cannot log in because the attacker changed the password, use the account recovery flow straight away — time matters, because attackers change recovery info within hours.',
      'Check whether your email account has any new forwarding rules or auto-replies you did not create — this is the attacker\'s escape hatch after you recover the account.',
    ],
    recoverySteps: [
      {
        title: 'Recover the account through the official flow',
        detail:
          'Use the provider\'s account-recovery / "forgot password" process and its identity-verification steps. For Google use the Account Recovery form; for Microsoft use the account reinstatement form. Answer from a device and location you have signed in from before — it improves the verification score.',
      },
      {
        title: 'Audit security settings',
        detail:
          'Once back in: review recovery email and phone number, connected apps, mail filters and forwarding rules, and active sessions. Remove anything the attacker added. In email accounts specifically, check the Filters/Rules — a rule like "delete everything from *bank*" hides their traces.',
      },
      {
        title: 'Rotate every credential that could be exposed',
        detail:
          'If the compromised account was an email account, treat every password that account could reset as stolen: change your banking, social media and shopping passwords too, starting with any account where that email is the recovery address.',
      },
      {
        title: 'Check where the leak came from',
        detail:
          'Enter your email at a breach-checking service such as Have I Been Pwned (haveibeenpwned.com). If your password appeared in a breach, that exact combination is for sale — never use it again anywhere.',
      },
      {
        title: 'Enable phishing-resistant 2FA',
        detail:
          'Add two-factor authentication with an authenticator app or passkey. Save the backup codes somewhere offline — printed or in a safe place — because losing your phone without backup codes is how people lose accounts permanently.',
      },
    ],
    prevention: [
      'Use a unique password for every account — a password manager makes this effortless and remembers them for you.',
      'Never reuse your main email password anywhere else; your email is the master key to everything else.',
      'Review "recent security events" in important accounts once a month.',
      'Be suspicious of account-recovery texts or codes you did not request — that is someone else trying to get in.',
    ],
    symptoms: [
      'my password stopped working on my account',
      'sent messages i never wrote are in my sent folder',
      'friends received strange messages from my account',
      'login alert from a country i have never visited',
      'recovery email or phone changed without my permission',
      'my social media account is posting things i did not post',
      'strange devices are logged into my account',
      'i got a security code text i did not request',
    ],
  },
  {
    id: 'malware-spyware',
    name: 'Malware / Spyware Infection',
    category: 'Malware',
    severity: 'high',
    summary: 'Malicious software is running on your device, watching activity or causing damage.',
    explanation:
      'General malware and spyware infect devices through cracked software, fake updates, malicious attachments, or drive-by downloads. Spyware quietly records what you type and which sites you visit; info-stealers specifically hunt for saved passwords, browser cookies and crypto wallets. The tell-tale signs are slowness, heat, fans running at idle, pop-ups, and security tools that mysteriously turn themselves off.',
    whatItSteals: 'Saved passwords, browser sessions and cookies, banking details, files, and anything you type',
    immediateActions: [
      'Disconnect the device from the internet (unplug cable / turn off Wi-Fi) — this stops data being sent out and blocks the attacker\'s live access.',
      'Do not type passwords or card numbers on this device until it is clean — assume everything you type is being recorded.',
      'If you bank or shop from this device, call your bank from another phone and consider freezing cards as a precaution.',
      'If the device is a work computer, tell your IT department before doing anything else — they need to know what may have been exposed.',
    ],
    recoverySteps: [
      {
        title: 'Boot into Safe Mode',
        detail:
          'Windows: hold Shift while clicking Restart, then Troubleshoot > Advanced > Startup Settings > Safe Mode with Networking (only if you need to download tools; otherwise plain Safe Mode). Mac: restart holding the power button until options appear, then start in Safe Mode. Safe Mode prevents most malware from auto-starting.',
      },
      {
        title: 'Run two different scanners',
        detail:
          'First run a full scan with your built-in protection (Microsoft Defender or XProtect on Mac). Then run a second opinion scanner — Malwarebytes Free or ESET Online Scanner — because no single tool catches everything. Delete or quarantine everything found.',
      },
      {
        title: 'Hunt down persistence',
        detail:
          'Check these for anything unfamiliar: Task Manager > Startup tab, Task Scheduler for tasks you did not create, browser extensions again, and installed programs sorted by date. Malware survives scans by re-adding itself through these places.',
      },
      {
        title: 'Assume saved passwords are stolen',
        detail:
          'From a different, clean device, change the passwords for your email, banking and any account whose password was saved in the infected browser. Info-stealers export the entire browser password store — treat every saved password as compromised.',
      },
      {
        title: 'If problems persist, back up and wipe',
        detail:
          'If the device still misbehaves after cleaning, back up your personal files (documents, photos — not programs), then fully reset or reinstall the operating system. A clean reinstall is the only 100% certainty with a stubborn infection, and it is faster than fighting one.',
      },
    ],
    prevention: [
      'Never install cracked/pirated software — it is the single most common way info-stealers spread.',
      'Keep automatic updates on for the operating system and browser.',
      'Do not use the same device for administration/finance and casual downloading.',
      'Let your browser warn you about risky sites, and take the warning seriously.',
    ],
    symptoms: [
      'my computer is suddenly very slow',
      'antivirus or windows defender keeps turning off',
      'fan runs constantly even when idle',
      'programs i did not install keep appearing',
      'strange pop-ups outside the browser',
      'battery drains much faster than normal',
      'unknown charges or activity i cannot explain on my device',
      'mouse moves by itself or settings change on their own',
      'overheating and crashes for no reason',
    ],
  },
  {
    id: 'stalkerware',
    name: 'Stalkerware / Phone Monitoring',
    category: 'Mobile Threat',
    severity: 'critical',
    summary: 'Someone may be monitoring your phone — your messages, location and activity.',
    explanation:
      'Stalkerware is hidden software installed on a phone — usually by someone who has or had physical access to it: a partner, ex-partner, family member or employer. It silently forwards your messages, call logs, photos, location and sometimes microphone/camera to whoever installed it. This is a personal-safety issue as much as a technical one: if you believe you are being monitored by a current or former partner, plan for your safety before removing it, because removal can alert that person.',
    whatItSteals: 'Your private messages, photos, location history, call logs, and live microphone and camera access',
    immediateActions: [
      'If you are in danger or fear for your safety, contact a support hotline first (in the US: the National Domestic Violence Hotline at 1-800-799-7233; elsewhere, your local service). Technology steps can wait — safety cannot.',
      'Do not confront the person who may have installed it until you have secured the phone — confrontation removes your element of surprise.',
      'Use a different device (a friend\'s phone, a library computer) for sensitive accounts and research until the phone is clean.',
      'Consider turning the phone off when discussing sensitive matters — an active monitor hears what the microphone hears.',
    ],
    recoverySteps: [
      {
        title: 'Get help from a specialist',
        detail:
          'Contact the Coalition Against Stalkerware (coalitionagainststalkerware.org) or a domestic-violence organisation with tech-safety specialists. They can identify known stalkerware on your device type and help you plan removal safely.',
      },
      {
        title: 'Document before you remove',
        detail:
          'Photograph any suspicious apps, configuration profiles, or device-admin entries. If you ever need legal protection, this documentation can matter — then you can remove everything.',
      },
      {
        title: 'Check for hidden profiles and admin apps (Android)',
        detail:
          'Settings > Apps: look for apps with no name, generic icons, "System Update", "Phone Monitor", or battery-optimisation exemptions. Also check Settings > Security > Device admin apps and revoke anything you did not approve. Stalkerware hides here.',
      },
      {
        title: 'Check configuration profiles (iPhone)',
        detail:
          'Settings > General > VPN & Device Management: remove any profile you did not install. Also check Settings > Privacy > Analytics for devices sharing data you do not recognise. A fully up-to-date iPhone cannot be stalkerware-infected unless someone had your passcode — so also change your passcode.',
      },
      {
        title: 'Factory reset and restore carefully',
        detail:
          'The only guaranteed removal is a factory reset (Settings > System > Reset). Before that, note what you need; afterwards, restore from a cloud backup taken before the suspicious period, change your Google/Apple account password, and set a brand-new strong device passcode the other person cannot guess.',
      },
      {
        title: 'Lock down the account behind the device',
        detail:
          'Change your Apple ID / Google account password and enable 2FA — stalkerware often pairs with the installer having your account credentials, and a clean phone with a compromised account is not actually clean.',
      },
    ],
    prevention: [
      'Use a passcode only you know, and never share it — most stalkerware needs physical access and your unlock code.',
      'Review device-admin apps and configuration profiles occasionally, especially after a relationship change.',
      'Enable 2FA on your Apple/Google account so a known passcode alone cannot reinstall monitoring software.',
    ],
    symptoms: [
      'my phone battery drains very fast',
      'phone is warm when i am not using it',
      'my messages are known by someone else',
      'someone seems to know my location and conversations',
      'data usage spiked for no reason',
      'phone restarts or apps crash by themselves',
      'unknown app in my phone i cannot find or delete',
      'my ex or someone knows things only my phone knows',
    ],
  },
];

const REAL_THREATS = THREATS;

export const QUESTIONS: { id: string; label: string; options: string[] }[] = [
  {
    id: 'data',
    label: 'What seems to be affected the most?',
    options: ['My files and documents', 'My accounts and passwords', 'My browser', 'My device speed and behaviour', 'My phone and privacy'],
  },
  {
    id: 'entry',
    label: 'How do you think this started?',
    options: ['An email, message or link', 'A download or free software', 'Someone with physical access to my device', 'I have no idea'],
  },
  {
    id: 'money',
    label: 'Has anyone demanded money or made threats?',
    options: ['Yes, a ransom demand', 'Yes, but not about files', 'No'],
  },
  {
    id: 'others',
    label: 'Have other people been affected or involved?',
    options: ['Yes, my contacts received odd messages', 'Yes, someone knows private information', 'No, it only affects me'],
  },
];

const KEYWORD_HINTS: Record<string, string[]> = {
  ransomware: ['ransom', 'encrypt', 'pay', 'bitcoin', 'locked files', 'decrypt', 'countdown', 'moneypak'],
  phishing: ['email', 'phishing', 'fake', 'clicked', 'login page', 'verify account', 'suspended', 'delivery', 'sms', 'text message', 'bank asked'],
  hijacker: ['browser', 'homepage', 'search engine', 'extension', 'pop-up', 'popup', 'ads', 'new tab', 'redirect'],
  'account-compromise': ['account', 'logged in', 'password changed', 'hacked account', 'sent messages', 'instagram', 'facebook', 'google', 'unexpected login'],
  'malware-spyware': ['slow', 'virus', 'malware', 'antivirus', 'crash', 'overheat', 'pop-up', 'unknown program', 'defender', 'battery'],
  stalkerware: ['phone', 'stalking', 'ex partner', 'spying', 'location', 'listening', 'tracking me', 'monitoring'],
};

export function diagnose(description: string, device: string, answers: Record<string, string>): DiagnosisResult {
  const text = `${description} ${device} ${Object.values(answers).join(' ')}`.toLowerCase();

  const scored = REAL_THREATS.map((threat) => {
    const matchedSymptoms: string[] = [];
    let score = 0;

    for (const symptom of threat.symptoms) {
      const words = symptom.split(/\s+/).filter((w) => w.length > 3);
      const hits = words.filter((w) => text.includes(w)).length;
      if (hits / words.length >= 0.5) {
        matchedSymptoms.push(symptom);
        score += 2;
      }
    }

    for (const kw of KEYWORD_HINTS[threat.id] ?? []) {
      if (text.includes(kw)) score += 1.5;
    }

    const ratio = matchedSymptoms.length / threat.symptoms.length;
    return { threat, score, matchedSymptoms, ratio };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  const runnerUp = scored[1];

  const confidence = Math.min(
    95,
    Math.max(35, Math.round(50 + best.ratio * 30 + (best.score - (runnerUp?.score ?? 0)) * 3))
  );

  return {
    threat: best.threat,
    confidence,
    matchedSymptoms: best.matchedSymptoms,
  };
}
