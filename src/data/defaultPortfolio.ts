import type { PortfolioData } from '../types/portfolio.ts';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    brandName: 'Chukwuma Jefferson Nnaji',
    fullName: 'Chukwuma Jefferson Nnaji',
    title: 'AI Automation Specialist',
    roleLabels: [
      'AI Automation Specialist',
      'Electrical Engineer',
      'n8n · Make.com · Zapier',
    ],
    location: 'Enugu, Nigeria',
    availabilityText: 'Available for remote AI automation roles and projects',
    isAvailable: true,
    portraitUrl: '/assets/aistudio/file_00000000278c8210bf4d393c4bd37190_7eddb0e5.png',
    email: 'nnajichukwumajefferson@gmail.com',
    whatsappUrl: 'https://wa.me/2348168819791',
    whatsappDisplay: '+234 816 881 9791',
    linkedinUrl: 'https://www.linkedin.com/in/nnaji-chukwuma-jefferson',
    linkedinHandle: 'linkedin.com/in/nnaji-chukwuma-jefferson',
    xUrl: 'https://x.com/JeffSwiz',
    xHandle: '@JeffSwiz',
    upworkUrl: 'https://www.upwork.com/freelancers/~01e82a1fafa91bdd12?mp_source=share',
    fiverrUrl: 'https://www.fiverr.com/s/61VYpPX',
    cvUrl: '/assets/aistudio/Chukwuma_Jefferson_Nnaji_CV_a5c446ea.pdf',
    bookingUrl: '',
    bookingButtonLabel: 'Contact Me',
  },
  siteContent: {
    heroHeadline: 'Chukwuma Jefferson Nnaji — AI Automation Specialist',
    heroSupportingText:
      'Enugu, Nigeria · Available for remote AI automation roles and projects',
    aboutHeadline: 'Electrical Engineer turned AI Automation Specialist.',
    aboutBioParagraphs: [
      "I am an Electrical Engineer turned AI Automation Specialist based in Enugu, Nigeria. Since July 2026 I have been building automation workflows with n8n, Make.com and Zapier, connecting forms, spreadsheets, CRMs and messaging apps through APIs and webhooks. I trained at TS Academy and completed an AI Automation (n8n) internship with Big Brains in October 2026. My work focuses on practical systems businesses actually use: capturing and qualifying leads quickly, answering customers from a business's own documents, tracking feedback, and sending daily reports automatically — with error alerts and human review points so workflows do not fail silently.",
    ],
    aboutPillarsTitle: 'What I Focus On',
    aboutPillarsSubtitle: 'Practical systems built and tested with error alerts and human review points.',
    aboutPillars: [
      'Workflow automation with n8n, Make.com & Zapier',
      'Lead capture, validation & qualification flows',
      'AI chatbots & RAG from a business’s own documents',
      'Customer feedback tracking & alert routing',
      'Daily business reporting pipelines',
      'REST APIs, webhooks & JSON transformation',
      'Error notifications & human review checkpoints',
    ],
    timelineHeadline: 'Background & Transition Into AI Automation',
    servicesHeadline: 'Practical Automation Workflows',
    servicesSubtext:
      'Straightforward systems connecting the tools you already use, with error alerts and human review points built in.',
    projectsHeadline: 'Selected Automation Projects',
    projectsSubtext:
      'Six internship, training, and personal projects showing the problem, tools, workflow flow, and n8n screenshots.',
    skillsHeadline: 'Tools & Honest Proficiency',
    skillsSubtext:
      'A clear split between tools I use in practical workflow builds and technologies I am currently learning.',
    credentialsHeadline: 'Training & Internship',
    credentialsSubtext:
      'Completed certificates from TS Academy and Big Brains documenting hands-on workflow training and internship work.',
    faqHeadline: 'Frequently Asked Questions',
    faqSubtext:
      'Straight answers on tools, accounts, error handling, collaboration, and handover.',
    contactHeadline: 'Get in Touch',
    contactSubtext:
      'Available for remote AI automation roles and projects, with US and Europe time-zone overlap and immediate availability. Reach out by email, WhatsApp, or the form.',
    contactFormTitle: 'Send a Message',
    contactFormSubtext:
      'Share the tools you use and the process you want to automate or the role you are hiring for.',
    footerTagline: 'Chukwuma Jefferson Nnaji',
  },
  blueprints: [
    {
      id: 'bp-lead',
      label: 'AI Lead Qualification System',
      stackSummary: 'Google Sheets · n8n · Claude · Gmail',
      triggerSource: 'Scheduled Sheet Check',
      triggerMethod: 'Schedule / Form Webhook',
      inboundText:
        'New lead row received with company details, inquiry notes, and contact fields.',
      triggerMeta: 'Fields normalized · Incomplete rows flagged',
      classification: 'Complete vs. Incomplete · Fit Tier',
      aiModel: 'LLM Structured Output Parser',
      aiActionMeta: 'Scores fit and assigns Hot, Warm, Cold, or Unqualified',
      crmTarget: 'Google Sheets + Email Alerts',
      crmAction: 'Updates lead row with score and rationale; sends alert for Hot leads',
      crmMeta: 'Follow-up nudge for missing fields',
      latencyLabel: 'Internship project',
      outputJson: {
        completeness: 'complete',
        tier: 'Hot',
        sheet_updated: 'true',
        review_step: 'sales_notified',
      },
      features: [
        { label: 'Input Check', value: 'Validates required email & contact fields', statusTag: 'Checked', icon: 'auth' },
        { label: 'Structured Output', value: 'JSON parser enforces expected tier labels', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Error Alert', value: 'Notifies owner if a node or API call fails', statusTag: 'Planned', icon: 'retry' },
        { label: 'Duplicate Guard', value: 'Matches existing rows before writing', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Low-confidence or Hot leads flagged for review', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Status Log', value: 'Tier label and summary saved to sheet', statusTag: 'Logged', icon: 'audit' },
      ],
    },
    {
      id: 'bp-rag',
      label: 'RAG Knowledge Assistant',
      stackSummary: 'n8n · OpenAI/LLMs · Vector Store · Webhooks',
      triggerSource: 'Document & Question Triggers',
      triggerMethod: 'Upload / Query Webhook',
      inboundText:
        'Question asked against uploaded company notes, FAQs, or policy documents.',
      triggerMeta: 'Text extracted & split into chunks',
      classification: 'Context-Grounded Retrieval',
      aiModel: 'RAG Prompt + LLM',
      aiActionMeta: 'Retrieves matching passages before drafting reply',
      crmTarget: 'Knowledge Base + Reply Channel',
      crmAction: 'Returns answer grounded in matched document chunks or fallback note',
      crmMeta: 'No match triggers safe fallback',
      latencyLabel: 'Training project',
      outputJson: {
        mode: 'rag_lookup',
        source_matched: 'true',
        fallback_ready: 'true',
        channel: 'webhook_reply',
      },
      features: [
        { label: 'Document Prep', value: 'Extracts plain text into searchable chunks', statusTag: 'Checked', icon: 'auth' },
        { label: 'Grounding Prompt', value: 'Instructs model to answer only from context', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Fallback Path', value: 'Says when an answer is not in the documents', statusTag: 'Enabled', icon: 'retry' },
        { label: 'Re-indexing', value: 'Re-runs ingestion when source files change', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Unanswered queries flagged for staff follow-up', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Context Log', value: 'Records query alongside matched snippet', statusTag: 'Logged', icon: 'audit' },
      ],
    },
    {
      id: 'bp-bi',
      label: 'Daily Business Intelligence Reporter',
      stackSummary: 'Google Sheets · Airtable · n8n · Slack',
      triggerSource: 'Daily Schedule Trigger',
      triggerMethod: 'Cron Schedule Node',
      inboundText:
        'Pulls daily records from tracking spreadsheets and Airtable tables at cutoff time.',
      triggerMeta: 'Records grouped by date range',
      classification: 'Totals & Summary Briefing',
      aiModel: 'JS Aggregation + LLM Summary',
      aiActionMeta: 'Calculates totals in JavaScript before prose summary',
      crmTarget: 'Slack + Gmail Digest',
      crmAction: 'Posts concise daily digest to Slack channel and email inbox',
      crmMeta: 'Empty-day guard prevents blank sends',
      latencyLabel: 'Training project',
      outputJson: {
        schedule: 'daily',
        totals_via: 'javascript_code',
        delivery: 'slack_and_email',
        empty_check: 'enabled',
      },
      features: [
        { label: 'Schedule Check', value: 'Runs on configured daily cutoff time', statusTag: 'Checked', icon: 'auth' },
        { label: 'Math First', value: 'Totals computed in JS Code node, not LLM', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Error Alert', value: 'Alerts if source sheet cannot be read', statusTag: 'Enabled', icon: 'retry' },
        { label: 'Clean Format', value: 'Structured summary layout for Slack & email', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Raw numbers included beside AI summary', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Run Log', value: 'Digest output archived for reference', statusTag: 'Logged', icon: 'audit' },
      ],
    },
    {
      id: 'bp-swizz-care',
      label: 'Swizz Care Feedback & Service',
      stackSummary: 'Fillout · Make.com/n8n · Airtable · WhatsApp',
      triggerSource: 'Feedback Form Submission',
      triggerMethod: 'Form Webhook',
      inboundText:
        'Customer submits post-service rating and short comment after an interaction.',
      triggerMeta: 'Form fields parsed and validated',
      classification: 'Sentiment & Urgency Routing',
      aiModel: 'LLM Sentiment Classifier',
      aiActionMeta: 'Tags positive, neutral, or urgent negative feedback',
      crmTarget: 'Airtable + Alert Channel',
      crmAction: 'Logs entry in Airtable; alerts team on urgent or negative feedback',
      crmMeta: 'Thank-you message sent to respondent',
      latencyLabel: 'Personal project',
      outputJson: {
        sentiment: 'negative',
        priority: 'needs_review',
        logged_to: 'airtable',
        alert: 'sent_to_team',
      },
      features: [
        { label: 'Form Capture', value: 'Receives structured fields from Fillout/Tally', statusTag: 'Checked', icon: 'auth' },
        { label: 'Category Tag', value: 'Maps comment into topic and urgency tags', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Escalation Rule', value: 'Routes urgent feedback straight to a person', statusTag: 'Enabled', icon: 'retry' },
        { label: 'Airtable Sync', value: 'Stores feedback linked to service record', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Staff reviews and replies to negative entries', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Follow-up Log', value: 'Tracks open vs. resolved feedback items', statusTag: 'Logged', icon: 'audit' },
      ],
    },
    {
      id: 'bp-job',
      label: 'Automated Job Application Tracker',
      stackSummary: 'Gmail · n8n/Zapier · OpenAI · Airtable',
      triggerSource: 'Incoming Email Trigger',
      triggerMethod: 'Gmail Watch Filter',
      inboundText:
        'Application confirmation, interview invite, or status update email received.',
      triggerMeta: 'Filtered by application keywords',
      classification: 'Company, Role & Stage Extraction',
      aiModel: 'LLM Information Extractor',
      aiActionMeta: 'Pulls company, role, status, and action date into JSON',
      crmTarget: 'Airtable / Google Sheets',
      crmAction: 'Updates existing application row or creates a new tracker entry',
      crmMeta: 'Upsert avoids duplicate rows',
      latencyLabel: 'Personal project',
      outputJson: {
        company: 'example_co',
        stage: 'interview',
        action: 'upsert_row',
        duplicate_check: 'passed',
      },
      features: [
        { label: 'Inbox Filter', value: 'Skips unrelated newsletters before LLM call', statusTag: 'Checked', icon: 'auth' },
        { label: 'JSON Schema', value: 'Extracts company, role, date & stage fields', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Error Alert', value: 'Flags unparsed emails for manual check', statusTag: 'Enabled', icon: 'retry' },
        { label: 'Upsert Logic', value: 'Updates matching company/role instead of duplicating', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Keeps link to original email thread', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Tracker Log', value: 'Single table of active applications', statusTag: 'Logged', icon: 'audit' },
      ],
    },
    {
      id: 'bp-travel',
      label: 'Airline Travel Notifications',
      stackSummary: 'Flight API · n8n · Telegram · Gmail',
      triggerSource: 'Scheduled API Poll',
      triggerMethod: 'HTTP GET Request',
      inboundText:
        'Checks active flight records against an external aviation REST API response.',
      triggerMeta: 'Compares latest status to stored state',
      classification: 'Status Change Detection',
      aiModel: 'Conditional Diff Node',
      aiActionMeta: 'Detects delay, gate change, or schedule updates',
      crmTarget: 'Telegram + Email Alert',
      crmAction: 'Sends formatted update only when flight details actually change',
      crmMeta: 'Stored state prevents repeat pings',
      latencyLabel: 'Personal project',
      outputJson: {
        event: 'status_changed',
        diff_detected: 'true',
        notify: 'telegram_gmail',
        repeat_blocked: 'true',
      },
      features: [
        { label: 'API Polling', value: 'Fetches JSON status via HTTP Request node', statusTag: 'Checked', icon: 'auth' },
        { label: 'Field Mapping', value: 'Reads gate, status, and scheduled time safely', statusTag: 'Parsed', icon: 'schema' },
        { label: 'Error Alert', value: 'Flags failed API requests or missing fields', statusTag: 'Enabled', icon: 'retry' },
        { label: 'State Diff', value: 'Blocks repeat messages when nothing changed', statusTag: 'Checked', icon: 'sync' },
        { label: 'Human Review', value: 'Includes raw status link for verification', statusTag: 'Enabled', icon: 'latency' },
        { label: 'Alert Log', value: 'Saves last sent status per flight record', statusTag: 'Logged', icon: 'audit' },
      ],
    },
  ],
  timeline: [
    {
      id: 'tl-1',
      stepNumber: '01',
      title: '2021–Present',
      subtitle: 'Electrical Engineer, Skyline Electricals, Enugu',
      description: 'HND IMT Enugu (2018–2021). Practical engineering work in electrical systems and structured troubleshooting.',
    },
    {
      id: 'tl-2',
      stepNumber: '02',
      title: 'July 2026',
      subtitle: 'Moved into AI Automation',
      description: 'Transitioned into building practical automation workflows connecting everyday business tools.',
    },
    {
      id: 'tl-3',
      stepNumber: '03',
      title: '2026',
      subtitle: 'TS Academy AI & Automation Training',
      description: 'Structured training in n8n, Make.com, Zapier, APIs, webhooks, AI chatbots, and RAG (certificate Oct 2026).',
    },
    {
      id: 'tl-4',
      stepNumber: '04',
      title: 'Oct 2026',
      subtitle: 'Big Brains AI Automation (n8n) Internship',
      description: 'Completed internship focused on n8n workflow design, testing, debugging, and AI lead qualification.',
    },
    {
      id: 'tl-5',
      stepNumber: '05',
      title: 'Now',
      subtitle: 'Remote · US/Europe Overlap · Start Immediately',
      description:
        'n8n, Make.com, Zapier, APIs/webhooks — lead qualification, AI chatbots/RAG, feedback systems, business reporting.',
    },
  ],
  services: [
    {
      id: 'srv-workflow',
      title: 'Workflow Automation',
      icon: 'Workflow',
      shortDescription:
        'Multi-step workflows in n8n, Make.com, and Zapier connecting forms, spreadsheets, CRMs, and messaging tools.',
      capabilities: [
        'n8n, Make.com, and Zapier workflow builds',
        'Webhook triggers, branching logic, and schedules',
        'Error alerts and clear run logs',
      ],
      howItWorks: {
        trigger: 'Form submission, webhook event, email, or scheduled check',
        processing: 'Data validated and reshaped with JSON and JavaScript (n8n Code nodes)',
        output: 'Records updated across connected apps with error alerts if a step fails',
        summary: 'Replaces repetitive copy-pasting with documented workflows you can inspect.',
      },
    },
    {
      id: 'srv-crm',
      title: 'Lead Capture & Qualification',
      icon: 'Users',
      shortDescription:
        'Forms and spreadsheets connected to AI scoring and routing so leads are categorized and followed up consistently.',
      capabilities: [
        'Required-field checks and missing-info follow-ups',
        'LLM scoring into Hot, Warm, Cold, or Unqualified tiers',
        'Alerts to Slack, email, or WhatsApp for priority leads',
      ],
      howItWorks: {
        trigger: 'New inquiry arrives from Fillout, webhook, or Google Sheets row',
        processing: 'Checks data completeness, scores fit via LLM with structured output',
        output: 'Row updated with score and summary; team alerted for human follow-up',
        summary: 'Helps teams spot complete, relevant inquiries without sorting every row manually.',
      },
    },
    {
      id: 'srv-rag',
      title: 'AI Chatbots & Document Q&A (RAG)',
      icon: 'BookOpenCheck',
      shortDescription:
        'Assistants designed to answer customer or team questions from a business’s own documents and FAQs.',
      capabilities: [
        'Document chunking and lookup pipelines in n8n',
        'Grounded prompts that limit guesses when info is missing',
        'Fallback handoff to a person for edge cases',
      ],
      howItWorks: {
        trigger: 'Question arrives via Telegram, WhatsApp, or web webhook',
        processing: 'Retrieves relevant passages from indexed documents before calling the LLM',
        output: 'Drafts a grounded reply or escalates when the answer is not found',
        summary: 'Keeps answers tied to real business documents rather than open-ended model output.',
      },
    },
    {
      id: 'srv-feedback',
      title: 'Feedback & Service Tracking',
      icon: 'MessageSquareText',
      shortDescription:
        'Structured feedback collection that logs every response, tags sentiment or urgency, and flags urgent issues for review.',
      capabilities: [
        'Fillout or Tally feedback forms piped to Airtable or Sheets',
        'Sentiment and topic classification with AI',
        'Alerts to staff when urgent feedback arrives',
      ],
      howItWorks: {
        trigger: 'Customer submits a post-service feedback form',
        processing: 'Classifies tone and topic into structured columns',
        output: 'Logs entry and notifies the right person to follow up on negative feedback',
        summary: 'Makes sure important customer feedback is seen and reviewed instead of sitting in a form.',
      },
    },
    {
      id: 'srv-reporting',
      title: 'Automated Daily Reporting',
      icon: 'DatabaseZap',
      shortDescription:
        'Scheduled workflows that gather numbers from spreadsheets or Airtable, run calculations in JavaScript, and send daily summaries.',
      capabilities: [
        'Scheduled reads from Google Sheets or Airtable',
        'Deterministic totals in JavaScript (n8n Code nodes)',
        'Daily digests sent to Slack or email',
      ],
      howItWorks: {
        trigger: 'Scheduled trigger runs at your chosen cutoff time',
        processing: 'Pulls rows, computes totals in code, then summarizes highlights',
        output: 'Posts a readable briefing alongside the key numbers',
        summary: 'Cuts down manual spreadsheet checking at the end of each day.',
      },
    },
    {
      id: 'srv-api',
      title: 'API & Webhook Integrations',
      icon: 'Plug',
      shortDescription:
        'Connecting tools via REST APIs, HTTP Request nodes, and webhooks when a native connector does not exist.',
      capabilities: [
        'REST API polling and POST webhook listeners',
        'JSON mapping and data cleanup in JavaScript',
        'Failure alerts and retry handling',
      ],
      howItWorks: {
        trigger: 'Webhook push or scheduled HTTP GET request',
        processing: 'Checks status codes, parses JSON payload, and detects changes',
        output: 'Writes clean fields to destination apps and logs failures',
        summary: 'Bridges separate apps reliably without manual exports and re-imports.',
      },
    },
  ],
  projects: [
    {
      id: 'proj-ai-lead-qual-system',
      title: 'AI Lead Qualification System',
      category: 'Lead Qualification',
      status: 'Internship project',
      date: 'Oct 2026',
      featured: true,
      overview:
        'An n8n workflow built and tested during my Big Brains internship to validate incoming lead rows, handle incomplete entries, score qualified leads with structured AI output, and route follow-up notifications.',
      businessProblem:
        'Incoming leads often arrive with missing details and inconsistent notes, forcing manual sorting before anyone knows which inquiries need attention first.',
      solutionImplemented:
        'Built a dual-trigger n8n flow reading leads from Google Sheets, separating complete and incomplete records, running LLM qualification with structured JSON output parsers, and routing Hot, Warm, Cold, and Unqualified tiers with email alerts and human review points.',
      tools: ['n8n', 'Google Sheets', 'Gmail', 'JavaScript (n8n Code nodes)', 'HTTP Requests', 'Claude', 'Structured Output'],
      workflowSteps: [
        'Scheduled triggers read lead rows and pending follow-up queues from Google Sheets',
        'JavaScript Code nodes clean fields and separate complete from incomplete records',
        'LLM chains with Structured Output Parsers assign fit scores and qualification tiers',
        'Switch routing updates sheet rows (Hot, Warm, Cold, Unqualified) and alerts for review',
      ],
      workflowExplanation:
        'Separating data completeness checks from scoring prevents broken records from reaching the LLM. Incomplete leads get a follow-up request, while complete records are scored into consistent JSON fields before updating the sheet and alerting a person to review priority leads.',
      businessValue:
        'Gives a repeatable way to review incoming leads with clear tiers, follow-ups for missing info, and notifications so errors or priority leads are not missed.',
      coverImageUrl: '/assets/aistudio/photo_2026-11-24_12-10-40_8ca6e905.jpg',
    },
    {
      id: 'proj-rag-assistant',
      title: 'RAG-Powered AI Knowledge Assistant',
      category: 'AI Chatbots & RAG',
      status: 'Training project',
      date: 'Oct 2026',
      featured: true,
      overview:
        'A Retrieval-Augmented Generation (RAG) workflow built and tested to answer questions using uploaded reference documents instead of ungrounded model guesses.',
      businessProblem:
        'Answers to recurring questions are often spread across PDFs, notes, and docs, making it easy to give inconsistent replies or waste time searching.',
      solutionImplemented:
        'Built separate n8n flows for document ingestion (extracting and chunking text) and question answering (retrieving matching passages and feeding them to an LLM prompt with a fallback when no match is found).',
      tools: ['n8n', 'OpenAI/LLMs', 'RAG', 'Webhooks', 'JSON', 'Supabase'],
      workflowSteps: [
        'Document upload triggers the text extraction and chunking flow',
        'Chunks are embedded and stored for similarity search',
        'Incoming question retrieves the most relevant document passages',
        'LLM drafts an answer from retrieved context or flags when info is missing',
      ],
      workflowExplanation:
        'Keeping ingestion separate from querying makes it straightforward to re-run updates when documents change. Prompts are instructed to stay within retrieved passages and say when context is missing so a human can step in.',
      businessValue:
        'Demonstrates how a business’s own documents can power grounded Q&A while limiting unsupported answers.',
      coverImageUrl: '/assets/aistudio/IMG-20261020-WA0210_d3a08e76.jpg',
    },
    {
      id: 'proj-daily-bi',
      title: 'Daily Business Intelligence Reporter',
      category: 'Business Reporting',
      status: 'Training project',
      date: '2026',
      featured: true,
      overview:
        'A scheduled reporting workflow that gathers daily records from spreadsheets and Airtable, calculates totals in JavaScript, and sends a structured summary to Slack and email.',
      businessProblem:
        'Checking several sheets and tables every day by hand to see totals and updates takes time and is easy to skip during busy weeks.',
      solutionImplemented:
        'Set up a scheduled trigger in n8n (also explored with Make.com concepts) to pull daily records, compute counts and totals with JavaScript Code nodes, summarize key points via LLM, and deliver the digest to Slack and Gmail.',
      tools: ['n8n', 'Make.com', 'Google Sheets', 'Airtable', 'Slack', 'OpenAI/LLMs', 'JavaScript (n8n Code nodes)'],
      workflowSteps: [
        'Scheduled trigger runs at the configured daily cutoff time',
        'Spreadsheet and Airtable nodes retrieve records for the day',
        'JavaScript Code node calculates totals and checks for empty data',
        'LLM writes a short summary sent to Slack and email alongside raw figures',
      ],
      workflowExplanation:
        'All arithmetic happens deterministically inside a JavaScript Code node before the LLM ever sees the data. Raw totals are included right next to the summary text so readers can verify every number quickly.',
      businessValue:
        'Replaces manual daily checks with a consistent digest containing both readable notes and checkable figures.',
      coverImageUrl: '/assets/aistudio/photo_2026-11-24_11-47-22_d723c3a3.jpg',
    },
    {
      id: 'proj-swizz-care',
      title: 'Swizz Care Feedback & Service System',
      category: 'Feedback Systems',
      status: 'Personal project',
      date: '2026',
      overview:
        'A feedback collection and routing workflow built and tested to capture customer responses, classify tone and urgency, log structured records in Airtable, and alert staff when follow-up is needed.',
      businessProblem:
        'Feedback submitted through standalone forms often sits unread, allowing negative or urgent service issues to slip through without review.',
      solutionImplemented:
        'Connected feedback form webhooks to an AI classification step that tags sentiment and topic, stores every entry in Airtable, sends thank-you notes for general entries, and triggers alerts for urgent negative feedback.',
      tools: ['Make.com', 'n8n', 'Fillout', 'Airtable', 'WhatsApp', 'Webhooks', 'OpenAI/LLMs'],
      workflowSteps: [
        'Customer submits a feedback form via webhook',
        'AI step tags sentiment, topic category, and urgency',
        'Structured row is saved in Airtable for tracking',
        'Urgent or negative entries send an alert for human review and reply',
      ],
      workflowExplanation:
        'Simple branching rules route routine positive entries straight into storage while surfacing negative or urgent responses immediately for human follow-up.',
      businessValue:
        'Organizes feedback in one place and puts urgent service concerns in front of a person instead of burying them in form exports.',
      coverImageUrl: '/assets/aistudio/photo_2026-11-24_11-51-11_02e9300a.jpg',
    },
    {
      id: 'proj-job-tracker',
      title: 'Automated Job Application Tracker',
      category: 'Workflow Automation',
      status: 'Personal project',
      date: '2026',
      overview:
        'An email-triggered tracker built and tested to extract company, role, and application status from incoming messages and update a structured table without duplicate entries.',
      businessProblem:
        'Managing dozens of applications across email threads makes it easy to lose track of confirmations, interview dates, and current stages.',
      solutionImplemented:
        'Connected email triggers to an AI extraction step returning strict JSON fields (company, role, stage, date) and used lookup/upsert logic to update existing rows in Airtable and Google Sheets.',
      tools: ['n8n', 'Zapier', 'Google Sheets', 'Airtable', 'OpenAI/LLMs', 'JSON'],
      workflowSteps: [
        'Incoming email matching application keywords triggers the flow',
        'LLM extracts company name, role title, stage, and key dates into JSON',
        'Lookup checks if a row already exists for that company and role',
        'Creates a new entry or updates the existing stage without duplicating',
      ],
      workflowExplanation:
        'Filtering emails before calling the LLM avoids unnecessary runs on unrelated messages. Upsert checks keep one row per application rather than scattering updates across duplicate entries.',
      businessValue:
        'Keeps a searchable application log up to date with minimal manual spreadsheet maintenance.',
      coverImageUrl: '/assets/aistudio/IMG-20260813-WA0144_114cc1d3.jpg',
    },
    {
      id: 'proj-airline-notify',
      title: 'Airline Travel Notification Automation',
      category: 'APIs & Alerts',
      status: 'Personal project',
      date: '2026',
      overview:
        'A scheduled REST API workflow built and tested to check flight status data, compare changes against stored state, and send alerts on Telegram or email when details change.',
      businessProblem:
        'Checking airline portals repeatedly for schedule shifts or gate updates is tedious and easy to miss.',
      solutionImplemented:
        'Used HTTP Request nodes in n8n to fetch flight status JSON, compared current values against the previously saved state, and routed change notifications to Telegram and email.',
      tools: ['n8n', 'REST APIs', 'Webhooks', 'JSON', 'Telegram'],
      workflowSteps: [
        'Scheduled trigger reads tracked flights from storage',
        'HTTP Request node pulls flight status JSON from an aviation REST API',
        'Conditional check compares latest status and gate against stored state',
        'Sends a Telegram or email alert only when a change is detected',
      ],
      workflowExplanation:
        'Storing the last seen flight state prevents repeated notifications for unchanged statuses. Only real differences trigger outbound messages.',
      businessValue:
        'Shows practical REST API polling, JSON handling, state comparison, and alert delivery in a single clean flow.',
      coverImageUrl: '/assets/aistudio/IMG-20260810-WA0045_bdd1100c.jpg',
    },
  ],
  skillCategories: [
    {
      id: 'cat-automation',
      name: 'Automation Platforms',
      items: [
        { id: 'sk-n8n', name: 'n8n', proficiency: 'Practical Experience' },
        { id: 'sk-make', name: 'Make.com', proficiency: 'Practical Experience' },
        { id: 'sk-zapier', name: 'Zapier', proficiency: 'Practical Experience' },
      ],
    },
    {
      id: 'cat-apis',
      name: 'APIs, Data & Code',
      items: [
        { id: 'sk-webhooks', name: 'Webhooks', proficiency: 'Practical Experience' },
        { id: 'sk-rest', name: 'REST APIs', proficiency: 'Practical Experience' },
        { id: 'sk-json', name: 'JSON', proficiency: 'Practical Experience' },
        { id: 'sk-js', name: 'JavaScript (n8n Code nodes)', proficiency: 'Practical Experience' },
      ],
    },
    {
      id: 'cat-apps',
      name: 'Spreadsheets, Forms & Messaging',
      items: [
        { id: 'sk-sheets', name: 'Google Sheets', proficiency: 'Practical Experience' },
        { id: 'sk-airtable', name: 'Airtable', proficiency: 'Practical Experience' },
        { id: 'sk-fillout', name: 'Fillout', proficiency: 'Practical Experience' },
        { id: 'sk-slack', name: 'Slack', proficiency: 'Practical Experience' },
        { id: 'sk-whatsapp', name: 'WhatsApp', proficiency: 'Practical Experience' },
        { id: 'sk-telegram', name: 'Telegram', proficiency: 'Practical Experience' },
      ],
    },
    {
      id: 'cat-ai-learning',
      name: 'AI & Currently Learning',
      items: [
        { id: 'sk-openai-llms', name: 'OpenAI/LLMs', proficiency: 'Practical Experience' },
        { id: 'sk-rag', name: 'RAG', proficiency: 'Practical Experience' },
        { id: 'sk-postgres', name: 'PostgreSQL', proficiency: 'Learning' },
        { id: 'sk-supabase', name: 'Supabase', proficiency: 'Learning' },
        { id: 'sk-hubspot', name: 'HubSpot', proficiency: 'Learning' },
        { id: 'sk-oauth', name: 'OAuth', proficiency: 'Learning' },
        { id: 'sk-claude', name: 'Claude', proficiency: 'Learning' },
      ],
    },
  ],
  credentials: [
    {
      id: 'cred-ts-academy',
      organization: 'TS Academy',
      roleTitle: 'AI & Automation Training',
      period: '2026',
      summary:
        'Hands-on training covering workflow automation with n8n, Make.com, and Zapier, connecting tools through REST APIs and webhooks, AI chatbots, and RAG-based document Q&A.',
      highlights: [
        'n8n, Make.com & Zapier',
        'REST APIs & Webhooks',
        'AI Chatbots & Prompts',
        'RAG-based Q&A workflows',
        'Forms & spreadsheet flows',
        'Feedback & reporting workflows',
      ],
      certificateTitle: 'Certificate of Completion — AI & Automation',
      certificateId: 'TSEGEZAWBCZUP9',
      issuedDate: 'October 30, 2026 · TS Academy',
      certificateImageUrl: '/assets/aistudio/Screenshot_20261119-152958.Gallery_dc04b7a0.jpg',
      linkedProjectIds: ['proj-rag-assistant', 'proj-daily-bi'],
    },
    {
      id: 'cred-big-brains',
      organization: 'Big Brains',
      roleTitle: 'AI Automation (n8n) Internship',
      period: 'Completed Oct 2026',
      summary:
        'Practical internship focused on building, testing, and debugging n8n workflows — including an AI Lead Qualification System using Google Sheets, structured outputs, and follow-up routing.',
      highlights: [
        'n8n workflow design',
        'AI lead scoring & tiers',
        'Structured JSON outputs',
        'Data validation checks',
        'Testing & debugging',
      ],
      certificateTitle: 'Certificate of Completion — AI Automation Using n8n',
      certificateId: 'BB-B25E8AFF8320',
      issuedDate: 'October 28, 2026 · Big Brains Internship',
      certificateImageUrl: '/assets/aistudio/Screenshot_20261119-153310.Gallery_c5c871b9.png',
      linkedProjectIds: ['proj-ai-lead-qual-system'],
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Which automation tool do you use — n8n, Make.com, or Zapier?',
      answer:
        'Most of my builds use n8n when I need custom JavaScript Code nodes, branching logic, webhooks, or AI/RAG steps. I also work with Make.com for visual multi-app flows and Zapier for straightforward triggers between standard apps.',
    },
    {
      id: 'faq-2',
      question: 'How do you handle errors and edge cases in workflows?',
      answer:
        'I build input checks before AI steps, structured JSON outputs so downstream nodes stay predictable, error alerts (Slack, Telegram, or email) so workflows do not fail silently, and human review points for edge cases.',
    },
    {
      id: 'faq-3',
      question: 'Are you available for remote roles and project work?',
      answer:
        'Yes. I am based in Enugu, Nigeria, available for remote AI automation roles and projects with US and Europe time-zone overlap, and can start immediately.',
    },
    {
      id: 'faq-4',
      question: 'Who owns the accounts and API keys?',
      answer:
        'Everything runs inside your own workspace and API accounts, so you keep full access and control over workflows, data, and usage costs.',
    },
    {
      id: 'faq-5',
      question: 'What is your background before AI automation?',
      answer:
        'I hold an HND from IMT Enugu (2018–2021) and have worked as an Electrical Engineer at Skyline Electricals in Enugu since 2021. That engineering background shapes how I break problems into clear steps, test flows, and check for failure points.',
    },
  ],
};
