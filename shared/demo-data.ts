import {
  User,
  Idea,
  IdeaCategory,
  IdeaStatus,
  WorkflowStage,
  JiraStatus,
  PartnerName,
  Notification,
  ActivityItem,
  DashboardData,
  ApprovalAction,
  Comment,
  StageDate,
} from "./types";

export const demoUsers: User[] = [
  {
    id: "user-pmo-1",
    name: "Manish",
    email: "srilekha.reddy@company.com",
    userId: "sreddy",
    role: "Business PMO",
    department: "Business Operations",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Srilekha",
    isActive: true,

  },
  {
    id: "user-sam-1",
    name: "Archisman Chattaraj",
    email: "archisman.chattaraj@company.com",
    userId: "achattaraj",
    role: "Sales Account Manager",
    department: "Sales - Enterprise",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Archisman",
    isActive: true,

  },
  {
    id: "user-sam-2",
    name: "Chayan Chakraborty",
    email: "chayan.chakraborty@company.com",
    userId: "cchakraborty",
    role: "Sales Account Manager",
    department: "Sales - SMB",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chayan",
    isActive: true,
  },
  {
    id: "user-sam-3",
    name: "Pradipta Ghoshal",
    email: "pradipta.ghoshal@company.com",
    userId: "pghoshal",
    role: "Sales Account Manager",
    department: "Sales - Partner Relations",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pradipta",
    isActive: true,
  },
  {
    id: "user-sam-tl-1",
    name: "Ram",
    email: "ram.samtl@company.com",
    userId: "ram_samtl",
    role: "Sales Account Manager TL",
    department: "Sales - Team Lead",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ram",
    isActive: true,

  },
  {
    id: "user-pmo-tl-1",
    name: "Ayushi",
    email: "ayushi.pmotl@company.com",
    userId: "ayushi_pmotl",
    role: "Business PMO TL",
    department: "Business Operations - Team Lead",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayushi",
    isActive: true,

  },
  {
    id: "user-pmo-2",
    name: "Manoj",
    email: "manoj@company.com",
    userId: "manoj",
    role: "Business PMO",
    department: "Business Operations",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mayur",
    isActive: true,
  },


  {
    id: "user-admin-1",
    name: "Archisman Chattaraj",
    email: "admin.archisman@company.com",
    userId: "admin_achattaraj",
    role: "System Admin",
    department: "IT Administration",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AdminArchisman",
    isActive: true,
  },
];

export const partnerNames: PartnerName[] = [
  "Axis",
  "Bandhan",
  "BFL",
  "Corporate Division",
  "Digital & Wealth Partners",
  "Emerging Banks",
  "Generic",
  "Group",
  "MFI",
  "NBFC",
  "Partnership Distribution",
  "Prime Partnerships",
  "Strategic Alliances",
];

export const demoIdeas: Idea[] = [
  {
    id: "idea-001",
    interactionId: "INT-2024-001",
    title: "Automated Policy Renewal Integration with TechCorp",
    category: "Process Integration with Partner",
    partnerName: "TechCorp Solutions",
    roi: "Streamline policy renewal process to reduce manual intervention and improve customer satisfaction by 40%",
    roiOfIdea:
      "Implement automated workflow that integrates with TechCorp's system for policy renewals. The system will send renewal notifications 60, 30, and 7 days before expiration, process payments automatically, and generate new policy documents.",
    specialNotes:
      "Requires API integration with TechCorp's existing CRM system and compliance with their security protocols.",
    freezePoint: "API Integration Complete",
    expectedDateOfDelivery: new Date("2024-03-15"),
    benefitDescription:
      "Streamline policy renewal process to reduce manual intervention and improve customer satisfaction by 40%",
    detailedDescription:
      "Implement automated workflow that integrates with TechCorp's system for policy renewals. The system will send renewal notifications 60, 30, and 7 days before expiration, process payments automatically, and generate new policy documents.",
    additionalRequirements:
      "Requires API integration with TechCorp's existing CRM system and compliance with their security protocols.",
    expectedEndDate: new Date("2024-03-15"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-10"),
        endDate: new Date("2024-01-10"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-11"),
        endDate: new Date("2024-01-15"),
      },
      Signoff: {
        startDate: new Date("2024-01-16"),
        endDate: new Date("2024-01-18"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-01-19"),
        endDate: new Date("2024-01-19"),
      },
      "CR Tracking": {
        startDate: new Date("2024-01-20"),
      },
    },
    jiraTicketId: "PROJ-1001",
    jiraStatus: "SIT in Progress",
    jiraAssignee: "dev-team-alpha",
    jiraCreateDate: new Date("2024-01-19"),
    approachNote: {
      content:
        "Comprehensive approach note detailing API integration strategy, security measures, and timeline for TechCorp policy renewal automation.",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-01-15"),
      sentForSignoffAt: new Date("2024-01-16"),
      attachments: [
        {
          id: "file-idea-001-1",
          name: "TechCorp-Integration.pdf",
          size: 182345,
          type: "application/pdf",
          uploadProgress: 100,
          status: "completed",
          url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          uploadedAt: new Date("2024-01-15"),
          uploadedBy: "user-pmo-1",
          ownerRole: "Business PMO",
        },
      ],
    },
    comments: [
      {
        id: "comment-001",
        text: "Great initiative! This will significantly improve our operational efficiency.",
        createdBy: "user-pmo-1",
        createdAt: new Date("2024-01-12"),
        type: "comment",
      },
    ],
    approvalHistory: [
      {
        id: "approval-001",
        action: "approved",
        comment: "Approved for implementation. Timeline looks realistic.",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-01-18"),
        approachNoteVersion: 1,
      },
    ],
  },
  // Demo idea matching screenshot: Test 1 (INT-2024-1480)
  {
    id: "idea-1480",
    interactionId: "INT-2024-1480",
    title: "Test 1",
    category: "Compliance & KYC Requirements",
    partnerName: "Digital & Wealth Partners",
    roi: "asd asd asdas dasd asdas d",
    roiOfIdea: "a sdasd asdas asd asdas dasdasd asd adas dasd asd asdasd",
    specialNotes: "",
    expectedDateOfDelivery: new Date(),
    expectedEndDate: new Date(),
    status: "Approach Notes Awaited",
    currentStage: "Review & Approach Note Creation",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": { startDate: new Date(), endDate: new Date() },
      "Review & Approach Note Creation": { startDate: new Date() },
    },
    comments: [],
    approvalHistory: [],
    // No approachNote content yet, but include a stage attachment to show files
    stageAttachments: [
      {
        stage: "Review & Approach Note Creation",
        files: [
          {
            id: "file-1480-1",
            name: "Test-1-Overview.pdf",
            size: 45321,
            type: "application/pdf",
            uploadProgress: 100,
            status: "completed",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            uploadedAt: new Date(),
            uploadedBy: "user-pmo-1",
            ownerRole: "Business PMO",
          },
          {
            id: "file-1480-2",
            name: "Test-1-Data.xlsx",
            size: 123456,
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            uploadProgress: 100,
            status: "completed",
            url: "https://file-examples-com.github.io/uploads/2017/02/file_example_XLSX_10.xlsx",
            uploadedAt: new Date(),
            uploadedBy: "user-pmo-1",
            ownerRole: "Business PMO",
          },
        ],
        addedAt: new Date(),
        addedBy: "user-pmo-1",
        ownerLabel: "PMO",
      },
    ],
  },
  {
    id: "idea-002",
    interactionId: "INT-2024-002",
    title: "Real-time Claims Dashboard for Global Insurance Partners",
    category: "Policy Issuance & Claims",
    partnerName: "Global Insurance Partners",
    roi: "Provide customers with real-time visibility into claims processing status, reducing support calls by 35%",
    roiOfIdea:
      "Create a customer-facing dashboard integrated with Global Insurance Partners that shows real-time status of claims including submission, review, approval, and payment stages with estimated processing times.",
    specialNotes: "Dashboard integration with real-time data feeds required",
    freezePoint: "Dashboard Development Complete",
    expectedDateOfDelivery: new Date("2024-04-20"),
    benefitDescription:
      "Provide customers with real-time visibility into claims processing status, reducing support calls by 35%",
    detailedDescription:
      "Create a customer-facing dashboard integrated with Global Insurance Partners that shows real-time status of claims including submission, review, approval, and payment stages with estimated processing times.",
    expectedEndDate: new Date("2024-04-20"),
    status: "Approval Pending",
    currentStage: "Signoff",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-20"),
        endDate: new Date("2024-01-20"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-21"),
        endDate: new Date("2024-01-28"),
      },
      Signoff: {
        startDate: new Date("2024-01-29"),
      },
    },
    approachNote: {
      content:
        "Detailed approach for implementing real-time claims dashboard with Global Insurance Partners API integration. This solution will provide real-time status updates for claims processing, enabling partners to track claim progress and receive automated notifications. The dashboard will include claim status tracking, automated approval workflows, and integration with partner systems through secure APIs. Implementation includes data validation, security protocols, and comprehensive testing phases.",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-01-28"),
      sentForSignoffAt: new Date("2024-01-29"),
    },
    // Example stageAttachments to demonstrate per-stage files
    stageAttachments: [
      {
        stage: "Review & Approach Note Creation",
        files: [
          {
            id: "file-idea-002-1",
            name: "Claims-Dashboard-Specs.pdf",
            size: 54321,
            type: "application/pdf",
            uploadProgress: 100,
            status: "completed",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            uploadedAt: new Date("2024-01-28"),
            uploadedBy: "user-pmo-1",
            ownerRole: "Business PMO",
          },
        ],
        addedAt: new Date("2024-01-28"),
        addedBy: "user-pmo-1",
        ownerLabel: "PMO",
      },
    ],
    comments: [],
    approvalHistory: [
      {
        id: "approval-001",
        action: "approved",
        comment:
          "Excellent approach note. The integration plan with Global Insurance Partners is comprehensive and well-structured. The real-time dashboard functionality will significantly improve partner satisfaction. Proceed with JIRA CR creation immediately.",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-01-30"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-003",
    interactionId: "INT-2024-003",
    title: "Enhanced KYC Verification with SecureAuth",
    category: "Compliance & KYC Requirements",
    partnerName: "SecureAuth Solutions",
    roi: "Implement AI-powered document verification to reduce KYC processing time from 3 days to same-day",
    roiOfIdea:
      "Deploy machine learning algorithms through SecureAuth Solutions to automatically verify identity documents, including fraud detection capabilities and compliance with regulatory requirements.",
    specialNotes:
      "Compliance approval from regulatory team required, integration with SecureAuth API, and staff training on new process.",
    freezePoint: "AI Model Training Complete",
    expectedDateOfDelivery: new Date("2024-05-30"),
    benefitDescription:
      "Implement AI-powered document verification to reduce KYC processing time from 3 days to same-day",
    detailedDescription:
      "Deploy machine learning algorithms through SecureAuth Solutions to automatically verify identity documents, including fraud detection capabilities and compliance with regulatory requirements.",
    additionalRequirements:
      "Compliance approval from regulatory team required, integration with SecureAuth API, and staff training on new process.",
    expectedEndDate: new Date("2024-05-30"),
    status: "Approach Notes Awaited",
    currentStage: "Review & Approach Note Creation",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-25"),
        endDate: new Date("2024-01-25"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-26"),
      },
    },
    comments: [
      {
        id: "comment-002",
        text: "This is a high-priority item due to regulatory requirements.",
        createdBy: "user-pmo-2",
        createdAt: new Date("2024-01-27"),
        type: "comment",
      },
    ],
    approvalHistory: [],
  },
  {
    id: "idea-004",
    interactionId: "INT-2024-004",
    title: "Mobile Payment Integration with FinanceFlow",
    category: "Payments & Finance",
    partnerName: "FinanceFlow Corp",
    roi: "Enable premium payments through mobile wallets, increasing payment conversion rates by 25%",
    roiOfIdea:
      "Integrate with FinanceFlow Corp payment gateway to allow customers to pay premiums through popular mobile payment platforms including Google Pay, Apple Pay, and other digital wallets.",
    specialNotes:
      "PCI DSS compliance validation required for payment processing",
    freezePoint: "Payment Gateway Integration Complete",
    expectedDateOfDelivery: new Date("2024-03-30"),
    benefitDescription:
      "Enable premium payments through mobile wallets, increasing payment conversion rates by 25%",
    detailedDescription:
      "Integrate with FinanceFlow Corp payment gateway to allow customers to pay premiums through popular mobile payment platforms including Google Pay, Apple Pay, and other digital wallets.",
    expectedEndDate: new Date("2024-03-30"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-08"),
        endDate: new Date("2024-01-08"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-09"),
        endDate: new Date("2024-01-12"),
      },
      Signoff: {
        startDate: new Date("2024-01-13"),
        endDate: new Date("2024-01-15"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-01-16"),
        endDate: new Date("2024-01-16"),
      },
      "CR Tracking": {
        startDate: new Date("2024-01-17"),
      },
    },
    jiraTicketId: "PROJ-1002",
    jiraStatus: "Ready for Deployment",
    jiraAssignee: "dev-team-beta",
    jiraCreateDate: new Date("2024-01-16"),
    approachNote: {
      content:
        "Technical approach for FinanceFlow Corp mobile payment integration including security protocols and testing strategy.",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-01-12"),
      sentForSignoffAt: new Date("2024-01-13"),
      attachments: [
        {
          id: "file-idea-004-1",
          name: "FinanceFlow-API-Spec.docx",
          size: 98765,
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          uploadProgress: 100,
          status: "completed",
          url: "https://file-examples-com.github.io/uploads/2017/02/file-sample_100kB.doc",
          uploadedAt: new Date("2024-01-12"),
          uploadedBy: "user-pmo-2",
          ownerRole: "Business PMO",
        },
      ],
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-002",
        action: "approved",
        createdBy: "user-sam-2",
        createdAt: new Date("2024-01-15"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-005",
    interactionId: "INT-2024-005",
    title: "Customer Support Chatbot with DataFlow Systems",
    category: "Customer Service & CRM (BALIC & Partner)",
    partnerName: "DataFlow Systems",
    roi: "Provide 24/7 customer support through AI-powered chatbot, reducing support costs by 30%",
    roiOfIdea:
      "Deploy intelligent chatbot integrated with DataFlow Systems that can handle common customer queries, policy information requests, and basic troubleshooting with escalation to human agents.",
    specialNotes: "Natural language processing training data required",
    freezePoint: "Chatbot Training Complete",
    expectedDateOfDelivery: new Date("2024-04-15"),
    benefitDescription:
      "Provide 24/7 customer support through AI-powered chatbot, reducing support costs by 30%",
    detailedDescription:
      "Deploy intelligent chatbot integrated with DataFlow Systems that can handle common customer queries, policy information requests, and basic troubleshooting with escalation to human agents.",
    expectedEndDate: new Date("2024-04-15"),
    status: "Ideas in Conceptualization",
    currentStage: "Idea Creation",
    createdBy: "user-sam-3",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-30"),
        endDate: new Date("2024-01-30"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-006",
    interactionId: "INT-2024-006",
    title: "Document Management System with CloudTech",
    category: "Document Handling",
    partnerName: "CloudTech Partners",
    roi: "Centralized digital storage and management of all policy documents with 99.9% uptime",
    roiOfIdea:
      "Create comprehensive document management system with CloudTech Partners featuring version control, digital signatures, automated archival, and easy retrieval capabilities.",
    specialNotes:
      "Data migration strategy needed for existing documents, staff training required.",
    freezePoint: "Document Migration Complete",
    expectedDateOfDelivery: new Date("2024-06-30"),
    benefitDescription:
      "Centralized digital storage and management of all policy documents with 99.9% uptime",
    detailedDescription:
      "Create comprehensive document management system with CloudTech Partners featuring version control, digital signatures, automated archival, and easy retrieval capabilities.",
    additionalRequirements:
      "Data migration strategy needed for existing documents, staff training required.",
    expectedEndDate: new Date("2024-06-30"),
    status: "Rework Required",
    currentStage: "Review & Approach Note Creation",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-18"),
        endDate: new Date("2024-01-18"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-19"),
        endDate: new Date("2024-01-25"), // First completion
        // Will be overwritten when rework is completed
      },
      Signoff: {
        startDate: new Date("2024-01-26"),
        endDate: new Date("2024-01-28"), // When rework was requested
      },
    },
    approachNote: {
      content:
        "Initial approach for CloudTech document management integration.",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-01-25"),
      sentForSignoffAt: new Date("2024-01-26"),
    },
    comments: [
      {
        id: "comment-003",
        text: "Approach note needs more detail on data migration strategy.",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-01-28"),
        type: "comment",
      },
    ],
    approvalHistory: [
      {
        id: "approval-003",
        action: "rework_requested",
        comment:
          "Please provide more detailed migration plan and cost analysis.",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-01-28"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-007",
    interactionId: "INT-2024-007",
    title: "AI-Powered Risk Assessment Engine",
    category: "Process Integration with Partner",
    partnerName: "SecureAuth Solutions",
    roi: "Implement machine learning algorithms to assess insurance risks automatically, reducing underwriting time by 60%",
    roiOfIdea:
      "Deploy AI-driven risk assessment that analyzes customer data, credit scores, and external factors to provide instant risk ratings for policy underwriting.",
    specialNotes:
      "Integration with external credit agencies and compliance validation required",
    freezePoint: "Risk Model Training Complete",
    expectedDateOfDelivery: new Date("2024-04-25"),
    benefitDescription:
      "Implement machine learning algorithms to assess insurance risks automatically, reducing underwriting time by 60%",
    detailedDescription:
      "Deploy AI-driven risk assessment that analyzes customer data, credit scores, and external factors to provide instant risk ratings for policy underwriting.",
    additionalRequirements:
      "Integration with external credit agencies and compliance validation required",
    expectedEndDate: new Date("2024-04-25"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-01"),
        endDate: new Date("2024-02-01"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-02"),
        endDate: new Date("2024-02-08"),
      },
      Signoff: {
        startDate: new Date("2024-02-09"),
        endDate: new Date("2024-02-12"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-13"),
        endDate: new Date("2024-02-13"),
      },
      "CR Tracking": { startDate: new Date("2024-02-14") },
    },
    jiraTicketId: "PROJ-1003",
    jiraStatus: "BRD Walkthrough",
    jiraAssignee: "dev-team-gamma",
    jiraCreateDate: new Date("2024-02-13"),
    approachNote: {
      content: "AI risk assessment approach with machine learning integration",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-02-08"),
      sentForSignoffAt: new Date("2024-02-09"),
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-007",
        action: "approved",
        createdBy: "user-sam-2",
        createdAt: new Date("2024-02-12"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-008",
    interactionId: "INT-2024-008",
    title: "Blockchain-Based Claims Verification",
    category: "Policy Issuance & Claims",
    partnerName: "TechCorp Solutions",
    roi: "Implement blockchain technology for transparent and immutable claims verification, reducing fraud by 45%",
    roiOfIdea:
      "Create a distributed ledger system for claims processing that provides transparency, prevents fraud, and enables automatic verification of claim authenticity.",
    specialNotes:
      "Blockchain infrastructure setup and regulatory approval needed",
    freezePoint: "Blockchain Network Setup",
    expectedDateOfDelivery: new Date("2024-06-15"),
    benefitDescription:
      "Implement blockchain technology for transparent and immutable claims verification, reducing fraud by 45%",
    detailedDescription:
      "Create a distributed ledger system for claims processing that provides transparency, prevents fraud, and enables automatic verification of claim authenticity.",
    additionalRequirements:
      "Blockchain infrastructure setup and regulatory approval needed",
    expectedEndDate: new Date("2024-06-15"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-1",
    jiraTicketId: "PROJ-1008",
    jiraStatus: "Production Deployment Complete",
    jiraAssignee: "dev-team-blockchain",
    jiraCreateDate: new Date("2024-02-10"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-05"),
        endDate: new Date("2024-02-05"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-06"),
        endDate: new Date("2024-02-08"),
      },
      Signoff: {
        startDate: new Date("2024-02-09"),
        endDate: new Date("2024-02-09"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-10"),
        endDate: new Date("2024-02-10"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-11"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-009",
    interactionId: "INT-2024-009",
    title: "Voice-Activated Policy Search",
    category: "Customer Service & CRM (BALIC & Partner)",
    partnerName: "DataFlow Systems",
    roi: "Enable customers to search and access policy information using voice commands, improving accessibility by 50%",
    roiOfIdea:
      "Develop voice recognition system integrated with policy database allowing customers to query policy details, coverage, and status using natural language.",
    specialNotes:
      "Voice recognition training and multi-language support required",
    freezePoint: "Voice Model Training Complete",
    expectedDateOfDelivery: new Date("2024-05-20"),
    benefitDescription:
      "Enable customers to search and access policy information using voice commands, improving accessibility by 50%",
    detailedDescription:
      "Develop voice recognition system integrated with policy database allowing customers to query policy details, coverage, and status using natural language.",
    additionalRequirements:
      "Voice recognition training and multi-language support required",
    expectedEndDate: new Date("2024-05-20"),
    status: "Ideas in Conceptualization",
    currentStage: "Idea Creation",
    createdBy: "user-sam-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-10"),
        endDate: new Date("2024-02-10"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-010",
    interactionId: "INT-2024-010",
    title: "Predictive Analytics for Premium Pricing",
    category: "Process Integration with Partner",
    partnerName: "InsureTech Innovations",
    roi: "Use predictive analytics to optimize premium pricing based on risk factors, increasing profitability by 25%",
    roiOfIdea:
      "Implement machine learning models that analyze customer behavior, market trends, and risk factors to automatically suggest optimal premium prices for different policy types.",
    specialNotes:
      "Historical data analysis and market research integration required",
    freezePoint: "Analytics Model Validation",
    expectedDateOfDelivery: new Date("2024-05-30"),
    benefitDescription:
      "Use predictive analytics to optimize premium pricing based on risk factors, increasing profitability by 25%",
    detailedDescription:
      "Implement machine learning models that analyze customer behavior, market trends, and risk factors to automatically suggest optimal premium prices for different policy types.",
    additionalRequirements:
      "Historical data analysis and market research integration required",
    expectedEndDate: new Date("2024-05-30"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-2",
    jiraTicketId: "PROJ-1010",
    jiraStatus: "Ready for Deployment",
    jiraAssignee: "dev-team-analytics",
    jiraCreateDate: new Date("2024-02-15"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-03"),
        endDate: new Date("2024-02-03"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-04"),
        endDate: new Date("2024-02-10"),
      },
      Signoff: {
        startDate: new Date("2024-02-11"),
        endDate: new Date("2024-02-13"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-14"),
        endDate: new Date("2024-02-14"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-15"),
      },
    },
    approachNote: {
      content: "Predictive analytics approach for premium pricing optimization",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-02-10"),
      sentForSignoffAt: new Date("2024-02-11"),
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-011",
    interactionId: "INT-2024-011",
    title: "Automated Quote Generation System",
    category: "Policy Issuance & Claims",
    partnerName: "ProcessPro Systems",
    roi: "Automate insurance quote generation process, reducing quote turnaround time from 24 hours to 5 minutes",
    roiOfIdea:
      "Create an intelligent system that automatically generates insurance quotes based on customer inputs, risk assessment, and current market conditions.",
    specialNotes:
      "Integration with existing CRM and policy management systems required",
    freezePoint: "Quote Engine Development Complete",
    expectedDateOfDelivery: new Date("2024-04-10"),
    benefitDescription:
      "Automate insurance quote generation process, reducing quote turnaround time from 24 hours to 5 minutes",
    detailedDescription:
      "Create an intelligent system that automatically generates insurance quotes based on customer inputs, risk assessment, and current market conditions.",
    additionalRequirements:
      "Integration with existing CRM and policy management systems required",
    expectedEndDate: new Date("2024-04-10"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-25"),
        endDate: new Date("2024-01-25"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-26"),
        endDate: new Date("2024-02-01"),
      },
      Signoff: {
        startDate: new Date("2024-02-02"),
        endDate: new Date("2024-02-05"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-06"),
        endDate: new Date("2024-02-06"),
      },
      "CR Tracking": { startDate: new Date("2024-02-07") },
    },
    jiraTicketId: "PROJ-1004",
    jiraStatus: "SIT in Progress",
    jiraAssignee: "dev-team-delta",
    jiraCreateDate: new Date("2024-02-06"),
    approachNote: {
      content: "Automated quote generation system approach",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-02-01"),
      sentForSignoffAt: new Date("2024-02-02"),
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-011",
        action: "approved",
        createdBy: "user-sam-2",
        createdAt: new Date("2024-02-05"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-012",
    interactionId: "INT-2024-012",
    title: "Multi-Channel Customer Communication Hub",
    category: "Customer Service & CRM (BALIC & Partner)",
    partnerName: "CloudTech Partners",
    roi: "Centralize customer communications across email, SMS, chat, and phone, improving response time by 40%",
    roiOfIdea:
      "Build unified communication platform that manages all customer interactions across multiple channels with automatic routing and response tracking.",
    specialNotes: "Multi-channel API integrations and staff training required",
    freezePoint: "Communication Hub Integration Complete",
    expectedDateOfDelivery: new Date("2024-07-15"),
    benefitDescription:
      "Centralize customer communications across email, SMS, chat, and phone, improving response time by 40%",
    detailedDescription:
      "Build unified communication platform that manages all customer interactions across multiple channels with automatic routing and response tracking.",
    additionalRequirements:
      "Multi-channel API integrations and staff training required",
    expectedEndDate: new Date("2024-07-15"),
    status: "Rework Required",
    currentStage: "Review & Approach Note Creation",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-28"),
        endDate: new Date("2024-01-28"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-29"),
        endDate: new Date("2024-02-05"),
      },
      Signoff: {
        startDate: new Date("2024-02-06"),
        endDate: new Date("2024-02-08"),
      },
    },
    approachNote: {
      content: "Multi-channel communication hub approach",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-02-05"),
      sentForSignoffAt: new Date("2024-02-06"),
    },
    comments: [
      {
        id: "comment-012",
        text: "Need more details on API integration costs",
        createdBy: "user-sam-3",
        createdAt: new Date("2024-02-08"),
        type: "comment",
      },
    ],
    approvalHistory: [
      {
        id: "approval-012",
        action: "rework_requested",
        comment: "Please provide detailed cost analysis for API integrations",
        createdBy: "user-sam-3",
        createdAt: new Date("2024-02-08"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-013",
    interactionId: "INT-2024-013",
    title: "Smart Contract for Policy Automation",
    category: "Process Integration with Partner",
    partnerName: "SecureAuth Solutions",
    roi: "Implement smart contracts for automatic policy execution and claims processing, reducing processing time by 70%",
    roiOfIdea:
      "Develop blockchain-based smart contracts that automatically execute policy terms, process claims, and trigger payments based on predefined conditions.",
    specialNotes:
      "Blockchain development expertise and legal framework validation required",
    freezePoint: "Smart Contract Testing Complete",
    expectedDateOfDelivery: new Date("2024-08-30"),
    benefitDescription:
      "Implement smart contracts for automatic policy execution and claims processing, reducing processing time by 70%",
    detailedDescription:
      "Develop blockchain-based smart contracts that automatically execute policy terms, process claims, and trigger payments based on predefined conditions.",
    additionalRequirements:
      "Blockchain development expertise and legal framework validation required",
    expectedEndDate: new Date("2024-08-30"),
    status: "Ideas in Conceptualization",
    currentStage: "Idea Creation",
    createdBy: "user-sam-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-12"),
        endDate: new Date("2024-02-12"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-014",
    interactionId: "INT-2024-014",
    title: "IoT Device Integration for Health Monitoring",
    category: "Compliance & KYC Requirements",
    partnerName: "InsureTech Innovations",
    roi: "Integrate IoT health devices for real-time health monitoring, enabling personalized health insurance premiums",
    roiOfIdea:
      "Connect wearable devices and health sensors to insurance platform for continuous health monitoring and dynamic premium adjustments based on health metrics.",
    specialNotes:
      "Privacy regulations compliance and device certification required",
    freezePoint: "IoT Integration Platform Ready",
    expectedDateOfDelivery: new Date("2024-06-20"),
    benefitDescription:
      "Integrate IoT health devices for real-time health monitoring, enabling personalized health insurance premiums",
    detailedDescription:
      "Connect wearable devices and health sensors to insurance platform for continuous health monitoring and dynamic premium adjustments based on health metrics.",
    additionalRequirements:
      "Privacy regulations compliance and device certification required",
    expectedEndDate: new Date("2024-06-20"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-1",
    jiraTicketId: "PROJ-1014",
    jiraStatus: "Ready for Deployment",
    jiraAssignee: "dev-team-iot",
    jiraCreateDate: new Date("2024-02-12"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-07"),
        endDate: new Date("2024-02-07"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-08"),
        endDate: new Date("2024-02-10"),
      },
      Signoff: {
        startDate: new Date("2024-02-11"),
        endDate: new Date("2024-02-11"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-12"),
        endDate: new Date("2024-02-12"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-13"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-015",
    interactionId: "INT-2024-015",
    title: "Augmented Reality Claims Investigation",
    category: "Policy Issuance & Claims",
    partnerName: "TechCorp Solutions",
    roi: "Use AR technology for remote claims investigation, reducing on-site visit costs by 60%",
    roiOfIdea:
      "Implement augmented reality tools that allow claims adjusters to investigate damages remotely using customer smartphone cameras with AR overlay guidance.",
    specialNotes: "AR development platform and mobile app integration required",
    freezePoint: "AR Application Development Complete",
    expectedDateOfDelivery: new Date("2024-07-10"),
    benefitDescription:
      "Use AR technology for remote claims investigation, reducing on-site visit costs by 60%",
    detailedDescription:
      "Implement augmented reality tools that allow claims adjusters to investigate damages remotely using customer smartphone cameras with AR overlay guidance.",
    additionalRequirements:
      "AR development platform and mobile app integration required",
    expectedEndDate: new Date("2024-07-10"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-2",
    jiraTicketId: "PROJ-1015",
    jiraStatus: "Production Deployment Complete",
    jiraAssignee: "dev-team-ar",
    jiraCreateDate: new Date("2024-02-12"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-30"),
        endDate: new Date("2024-01-30"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-31"),
        endDate: new Date("2024-02-07"),
      },
      Signoff: {
        startDate: new Date("2024-02-08"),
        endDate: new Date("2024-02-10"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-11"),
        endDate: new Date("2024-02-11"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-12"),
      },
    },
    approachNote: {
      content: "AR-based claims investigation approach",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-02-07"),
      sentForSignoffAt: new Date("2024-02-08"),
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-016",
    interactionId: "INT-2024-016",
    title: "Machine Learning Fraud Detection",
    category: "Compliance & KYC Requirements",
    partnerName: "DataFlow Systems",
    roi: "Deploy ML algorithms to detect fraudulent claims automatically, reducing fraud losses by 55%",
    roiOfIdea:
      "Create machine learning system that analyzes claim patterns, customer behavior, and historical data to identify potentially fraudulent claims in real-time.",
    specialNotes: "Historical fraud data analysis and model training required",
    freezePoint: "ML Model Validation Complete",
    expectedDateOfDelivery: new Date("2024-05-15"),
    benefitDescription:
      "Deploy ML algorithms to detect fraudulent claims automatically, reducing fraud losses by 55%",
    detailedDescription:
      "Create machine learning system that analyzes claim patterns, customer behavior, and historical data to identify potentially fraudulent claims in real-time.",
    additionalRequirements:
      "Historical fraud data analysis and model training required",
    expectedEndDate: new Date("2024-05-15"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-22"),
        endDate: new Date("2024-01-22"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-23"),
        endDate: new Date("2024-01-29"),
      },
      Signoff: {
        startDate: new Date("2024-01-30"),
        endDate: new Date("2024-02-02"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-03"),
        endDate: new Date("2024-02-03"),
      },
      "CR Tracking": { startDate: new Date("2024-02-04") },
    },
    jiraTicketId: "PROJ-1005",
    jiraStatus: "Ready for Deployment",
    jiraAssignee: "dev-team-epsilon",
    jiraCreateDate: new Date("2024-02-03"),
    approachNote: {
      content: "Machine learning fraud detection system approach",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-01-29"),
      sentForSignoffAt: new Date("2024-01-30"),
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-016",
        action: "approved",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-02-02"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-017",
    interactionId: "INT-2024-017",
    title: "Digital Identity Verification Platform",
    category: "Compliance & KYC Requirements",
    partnerName: "SecureAuth Solutions",
    roi: "Implement advanced digital identity verification reducing KYC completion time from 2 days to 30 minutes",
    roiOfIdea:
      "Deploy biometric verification, document scanning, and identity validation system that verifies customer identity digitally with high accuracy.",
    specialNotes:
      "Biometric technology integration and privacy compliance required",
    freezePoint: "Identity Platform Setup Complete",
    expectedDateOfDelivery: new Date("2024-06-05"),
    benefitDescription:
      "Implement advanced digital identity verification reducing KYC completion time from 2 days to 30 minutes",
    detailedDescription:
      "Deploy biometric verification, document scanning, and identity validation system that verifies customer identity digitally with high accuracy.",
    additionalRequirements:
      "Biometric technology integration and privacy compliance required",
    expectedEndDate: new Date("2024-06-05"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    jiraTicketId: "PROJ-1017",
    jiraStatus: "BRD Walkthrough",
    jiraAssignee: "dev-team-identity",
    jiraCreateDate: new Date("2024-02-19"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-14"),
        endDate: new Date("2024-02-14"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-15"),
        endDate: new Date("2024-02-17"),
      },
      Signoff: {
        startDate: new Date("2024-02-18"),
        endDate: new Date("2024-02-18"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-19"),
        endDate: new Date("2024-02-19"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-20"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-018",
    interactionId: "INT-2024-018",
    title: "Automated Underwriting Workflow",
    category: "Process Integration with Partner",
    partnerName: "ProcessPro Systems",
    roi: "Automate 80% of underwriting decisions through rule-based engine, reducing underwriting time by 75%",
    roiOfIdea:
      "Create intelligent underwriting system that automatically processes applications based on predefined rules, risk scores, and policy guidelines.",
    specialNotes: "Regulatory approval and risk model validation required",
    freezePoint: "Underwriting Engine Testing Complete",
    expectedDateOfDelivery: new Date("2024-05-25"),
    benefitDescription:
      "Automate 80% of underwriting decisions through rule-based engine, reducing underwriting time by 75%",
    detailedDescription:
      "Create intelligent underwriting system that automatically processes applications based on predefined rules, risk scores, and policy guidelines.",
    additionalRequirements:
      "Regulatory approval and risk model validation required",
    expectedEndDate: new Date("2024-05-25"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-1",
    jiraTicketId: "PROJ-1018",
    jiraStatus: "BRD Walkthrough",
    jiraAssignee: "dev-team-underwriting",
    jiraCreateDate: new Date("2024-02-13"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-01"),
        endDate: new Date("2024-02-01"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-02"),
        endDate: new Date("2024-02-09"),
      },
      Signoff: {
        startDate: new Date("2024-02-10"),
        endDate: new Date("2024-02-11"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-12"),
        endDate: new Date("2024-02-12"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-13"),
      },
    },
    approachNote: {
      content: "Automated underwriting workflow approach",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-02-09"),
      sentForSignoffAt: new Date("2024-02-10"),
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-019",
    interactionId: "INT-2024-019",
    title: "Social Media Sentiment Analysis for Pricing",
    category: "MIS, Data Requirement & Reporting Parameters",
    partnerName: "DataFlow Systems",
    roi: "Analyze social media sentiment to adjust marketing strategies and pricing, improving customer acquisition by 30%",
    roiOfIdea:
      "Implement sentiment analysis system that monitors social media mentions and customer feedback to optimize pricing strategies and marketing campaigns.",
    specialNotes:
      "Social media API integrations and sentiment analysis engine required",
    freezePoint: "Sentiment Analysis Engine Ready",
    expectedDateOfDelivery: new Date("2024-07-20"),
    benefitDescription:
      "Analyze social media sentiment to adjust marketing strategies and pricing, improving customer acquisition by 30%",
    detailedDescription:
      "Implement sentiment analysis system that monitors social media mentions and customer feedback to optimize pricing strategies and marketing campaigns.",
    additionalRequirements:
      "Social media API integrations and sentiment analysis engine required",
    expectedEndDate: new Date("2024-07-20"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-1",
    jiraTicketId: "PROJ-1019",
    jiraStatus: "Ready for Deployment",
    jiraAssignee: "dev-team-social",
    jiraCreateDate: new Date("2024-02-20"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-15"),
        endDate: new Date("2024-02-15"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-16"),
        endDate: new Date("2024-02-18"),
      },
      Signoff: {
        startDate: new Date("2024-02-19"),
        endDate: new Date("2024-02-19"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-20"),
        endDate: new Date("2024-02-20"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-21"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-020",
    interactionId: "INT-2024-020",
    title: "Telemedicine Integration for Health Insurance",
    category: "Policy Issuance & Claims",
    partnerName: "InsureTech Innovations",
    roi: "Integrate telemedicine services with health insurance policies, reducing healthcare costs by 35%",
    roiOfIdea:
      "Connect telemedicine platform with insurance system to provide covered virtual consultations and reduce traditional healthcare visit costs.",
    specialNotes:
      "Healthcare provider partnerships and medical licensing compliance required",
    freezePoint: "Telemedicine Platform Integration Complete",
    expectedDateOfDelivery: new Date("2024-08-15"),
    benefitDescription:
      "Integrate telemedicine services with health insurance policies, reducing healthcare costs by 35%",
    detailedDescription:
      "Connect telemedicine platform with insurance system to provide covered virtual consultations and reduce traditional healthcare visit costs.",
    additionalRequirements:
      "Healthcare provider partnerships and medical licensing compliance required",
    expectedEndDate: new Date("2024-08-15"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    assignedToPMO: "user-pmo-2",
    jiraTicketId: "PROJ-1020",
    jiraStatus: "SIT in Progress",
    jiraAssignee: "dev-team-telemedicine",
    jiraCreateDate: new Date("2024-02-14"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-09"),
        endDate: new Date("2024-02-09"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-10"),
        endDate: new Date("2024-02-12"),
      },
      Signoff: {
        startDate: new Date("2024-02-13"),
        endDate: new Date("2024-02-13"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-14"),
        endDate: new Date("2024-02-14"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-15"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-021",
    interactionId: "INT-2024-021",
    title: "Quantum Encryption for Data Security",
    category: "Configuration Changes",
    partnerName: "SecureAuth Solutions",
    roi: "Implement quantum encryption to secure customer data with unbreakable security, ensuring 100% data protection",
    roiOfIdea:
      "Deploy quantum cryptography system for ultimate data security that is theoretically unbreakable by current and future computing systems.",
    specialNotes:
      "Quantum technology infrastructure and specialized hardware required",
    freezePoint: "Quantum Security Implementation Complete",
    expectedDateOfDelivery: new Date("2024-12-31"),
    benefitDescription:
      "Implement quantum encryption to secure customer data with unbreakable security, ensuring 100% data protection",
    detailedDescription:
      "Deploy quantum cryptography system for ultimate data security that is theoretically unbreakable by current and future computing systems.",
    additionalRequirements:
      "Quantum technology infrastructure and specialized hardware required",
    expectedEndDate: new Date("2024-12-31"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-1",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-15"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-16"),
        endDate: new Date("2024-01-25"),
      },
      Signoff: {
        startDate: new Date("2024-01-26"),
        endDate: new Date("2024-01-30"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-01-31"),
        endDate: new Date("2024-01-31"),
      },
      "CR Tracking": { startDate: new Date("2024-02-01") },
    },
    jiraTicketId: "PROJ-1006",
    jiraStatus: "Production Deployment Complete",
    jiraAssignee: "dev-team-security",
    jiraCreateDate: new Date("2024-01-31"),
    approachNote: {
      content: "Quantum encryption implementation approach",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-01-25"),
      sentForSignoffAt: new Date("2024-01-26"),
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-021",
        action: "approved",
        createdBy: "user-sam-3",
        createdAt: new Date("2024-01-30"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-022",
    interactionId: "INT-2024-022",
    title: "Drone-Based Property Assessment",
    category: "Policy Issuance & Claims",
    partnerName: "TechCorp Solutions",
    roi: "Use drones for property assessment and damage evaluation, reducing assessment time by 80%",
    roiOfIdea:
      "Deploy drone technology with AI-powered image analysis for remote property assessment, damage evaluation, and risk analysis.",
    specialNotes:
      "Drone operation licenses and AI image analysis system required",
    freezePoint: "Drone Assessment Platform Ready",
    expectedDateOfDelivery: new Date("2024-06-30"),
    benefitDescription:
      "Use drones for property assessment and damage evaluation, reducing assessment time by 80%",
    detailedDescription:
      "Deploy drone technology with AI-powered image analysis for remote property assessment, damage evaluation, and risk analysis.",
    additionalRequirements:
      "Drone operation licenses and AI image analysis system required",
    expectedEndDate: new Date("2024-06-30"),
    status: "Rework Required",
    currentStage: "Review & Approach Note Creation",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-04"),
        endDate: new Date("2024-02-04"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-05"),
        endDate: new Date("2024-02-12"),
      },
      Signoff: {
        startDate: new Date("2024-02-13"),
        endDate: new Date("2024-02-15"),
      },
    },
    approachNote: {
      content: "Drone-based property assessment approach",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-02-12"),
      sentForSignoffAt: new Date("2024-02-13"),
    },
    comments: [
      {
        id: "comment-022",
        text: "Need more details on regulatory compliance for drone operations",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-02-15"),
        type: "comment",
      },
    ],
    approvalHistory: [
      {
        id: "approval-022",
        action: "rework_requested",
        comment:
          "Please add regulatory compliance details for drone operations",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-02-15"),
        approachNoteVersion: 1,
      },
    ],
  },
  {
    id: "idea-023",
    interactionId: "INT-2024-023",
    title: "Virtual Reality Training Platform",
    category: "Customer Service & CRM (BALIC & Partner)",
    partnerName: "CloudTech Partners",
    roi: "Implement VR training for employees and customers, improving training effectiveness by 90%",
    roiOfIdea:
      "Create immersive VR training modules for employee onboarding, customer education, and scenario-based learning for insurance processes.",
    specialNotes: "VR hardware procurement and content development required",
    freezePoint: "VR Training Platform Complete",
    expectedDateOfDelivery: new Date("2024-09-15"),
    benefitDescription:
      "Implement VR training for employees and customers, improving training effectiveness by 90%",
    detailedDescription:
      "Create immersive VR training modules for employee onboarding, customer education, and scenario-based learning for insurance processes.",
    additionalRequirements:
      "VR hardware procurement and content development required",
    expectedEndDate: new Date("2024-09-15"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-2",
    jiraTicketId: "PROJ-1023",
    jiraStatus: "BRD Walkthrough",
    jiraAssignee: "dev-team-vr",
    jiraCreateDate: new Date("2024-02-21"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-16"),
        endDate: new Date("2024-02-16"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-17"),
        endDate: new Date("2024-02-19"),
      },
      Signoff: {
        startDate: new Date("2024-02-20"),
        endDate: new Date("2024-02-20"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-21"),
        endDate: new Date("2024-02-21"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-22"),
      },
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-024",
    interactionId: "INT-2024-024",
    title: "API Marketplace for Insurance Services",
    category: "Process Integration with Partner",
    partnerName: "ProcessPro Systems",
    roi: "Create API marketplace for third-party integrations, generating additional revenue streams worth $2M annually",
    roiOfIdea:
      "Build comprehensive API marketplace that allows external developers to integrate with insurance services, creating new revenue opportunities.",
    specialNotes: "API security framework and developer portal required",
    freezePoint: "API Marketplace Platform Live",
    expectedDateOfDelivery: new Date("2024-08-20"),
    benefitDescription:
      "Create API marketplace for third-party integrations, generating additional revenue streams worth $2M annually",
    detailedDescription:
      "Build comprehensive API marketplace that allows external developers to integrate with insurance services, creating new revenue opportunities.",
    additionalRequirements:
      "API security framework and developer portal required",
    expectedEndDate: new Date("2024-08-20"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-3",
    assignedToPMO: "user-pmo-1",
    jiraTicketId: "PROJ-1024",
    jiraStatus: "SIT in Progress",
    jiraAssignee: "dev-team-api",
    jiraCreateDate: new Date("2024-02-17"),
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-02-06"),
        endDate: new Date("2024-02-06"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-02-07"),
        endDate: new Date("2024-02-14"),
      },
      Signoff: {
        startDate: new Date("2024-02-15"),
        endDate: new Date("2024-02-16"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-17"),
        endDate: new Date("2024-02-17"),
      },
      "CR Tracking": {
        startDate: new Date("2024-02-18"),
      },
    },
    approachNote: {
      content: "API marketplace development approach",
      version: 1,
      createdBy: "user-pmo-1",
      createdAt: new Date("2024-02-14"),
      sentForSignoffAt: new Date("2024-02-15"),
    },
    comments: [],
    approvalHistory: [],
  },
  {
    id: "idea-025",
    interactionId: "INT-2024-025",
    title: "Climate Risk Assessment Tool",
    category: "Compliance & KYC Requirements",
    partnerName: "InsureTech Innovations",
    roi: "Develop climate risk assessment for property insurance, improving risk accuracy by 65%",
    roiOfIdea:
      "Create advanced tool that analyzes climate data, weather patterns, and environmental factors to assess property insurance risks related to climate change.",
    specialNotes:
      "Climate data API integrations and meteorological expertise required",
    freezePoint: "Climate Assessment Tool Ready",
    expectedDateOfDelivery: new Date("2024-07-25"),
    benefitDescription:
      "Develop climate risk assessment for property insurance, improving risk accuracy by 65%",
    detailedDescription:
      "Create advanced tool that analyzes climate data, weather patterns, and environmental factors to assess property insurance risks related to climate change.",
    additionalRequirements:
      "Climate data API integrations and meteorological expertise required",
    expectedEndDate: new Date("2024-07-25"),
    status: "Conceptualization Completed",
    currentStage: "CR Tracking",
    createdBy: "user-sam-1",
    assignedToPMO: "user-pmo-2",
    stageHistory: {
      "Idea Creation": {
        startDate: new Date("2024-01-20"),
        endDate: new Date("2024-01-20"),
      },
      "Review & Approach Note Creation": {
        startDate: new Date("2024-01-21"),
        endDate: new Date("2024-01-28"),
      },
      Signoff: {
        startDate: new Date("2024-01-29"),
        endDate: new Date("2024-02-01"),
      },
      "JIRA CR Creation": {
        startDate: new Date("2024-02-02"),
        endDate: new Date("2024-02-02"),
      },
      "CR Tracking": { startDate: new Date("2024-02-03") },
    },
    jiraTicketId: "PROJ-1007",
    jiraStatus: "BRD Walkthrough",
    jiraAssignee: "dev-team-climate",
    jiraCreateDate: new Date("2024-02-02"),
    approachNote: {
      content: "Climate risk assessment tool approach",
      version: 1,
      createdBy: "user-pmo-2",
      createdAt: new Date("2024-01-28"),
      sentForSignoffAt: new Date("2024-01-29"),
    },
    comments: [],
    approvalHistory: [
      {
        id: "approval-025",
        action: "approved",
        createdBy: "user-sam-1",
        createdAt: new Date("2024-02-01"),
        approachNoteVersion: 1,
      },
    ],
  },
];

export const demoNotifications: Notification[] = [
  {
    id: "notif-001",
    userId: "user-sam-1",
    title: "Idea Approved",
    message:
      'Your idea "Automated Policy Renewal Integration" has been approved and JIRA CR created',
    type: "jira_cr_creation",
    read: false,
    createdAt: new Date("2024-01-19"),
    interactionId: "INT-2024-001",
    actionUrl: "/jira/PROJ-1001",
  },
  {
    id: "notif-002",
    userId: "user-sam-2",
    title: "Signoff Required",
    message:
      'Approach note for "Real-time Claims Dashboard" is ready for your review',
    type: "signoff_request",
    read: false,
    createdAt: new Date("2024-01-29"),
    interactionId: "INT-2024-002",
    actionUrl: "/ideas/idea-002",
  },
  {
    id: "notif-003",
    userId: "user-pmo-1",
    title: "Rework Requested",
    message:
      'SAM has requested rework on "Document Management System" approach note',
    type: "status_update",
    read: true,
    createdAt: new Date("2024-01-28"),
    interactionId: "INT-2024-006",
  },
  {
    id: "notif-004",
    userId: "user-sam-2",
    title: "JIRA Status Update",
    message: 'Mobile Payment Integration moved to "Ready for Deployment"',
    type: "status_update",
    read: true,
    createdAt: new Date("2024-01-30"),
    interactionId: "INT-2024-004",
    actionUrl: "/jira/PROJ-1002",
  },
];

// Helper functions to get user-specific data
export const getUserById = (id: string): User | undefined => {
  return demoUsers.find((user) => user.id === id);
};

export const getUserByUserId = (userId: string): User | undefined => {
  return demoUsers.find((user) => user.userId === userId);
};

export const getIdeasByUser = (userId: string): Idea[] => {
  return demoIdeas
    .filter((idea) => idea.createdBy === userId)
    .map((idea) => ({
      ...idea,
      // Ensure dates are Date objects
      expectedEndDate:
        idea.expectedEndDate instanceof Date
          ? idea.expectedEndDate
          : new Date(idea.expectedEndDate),
      stageHistory: Object.fromEntries(
        Object.entries(idea.stageHistory).map(([stage, dates]) => [
          stage,
          {
            startDate:
              dates.startDate instanceof Date
                ? dates.startDate
                : new Date(dates.startDate),
            endDate: dates.endDate
              ? dates.endDate instanceof Date
                ? dates.endDate
                : new Date(dates.endDate)
              : undefined,
          },
        ]),
      ),
    }));
};

export const getIdeasAssignedToPMO = (pmoUserId: string): Idea[] => {
  return demoIdeas
    .filter((idea) => idea.assignedToPMO === pmoUserId)
    .map((idea) => ({
      ...idea,
      // Ensure dates are Date objects
      expectedEndDate:
        idea.expectedEndDate instanceof Date
          ? idea.expectedEndDate
          : new Date(idea.expectedEndDate),
      stageHistory: Object.fromEntries(
        Object.entries(idea.stageHistory).map(([stage, dates]) => [
          stage,
          {
            startDate:
              dates.startDate instanceof Date
                ? dates.startDate
                : new Date(dates.startDate),
            endDate: dates.endDate
              ? dates.endDate instanceof Date
                ? dates.endDate
                : new Date(dates.endDate)
              : undefined,
          },
        ]),
      ),
    }));
};

export const getNotificationsForUser = (userId: string): Notification[] => {
  return demoNotifications.filter((notif) => notif.userId === userId);
};

// Dashboard data generation for specific user
export const getDashboardDataForUser = (userId: string): DashboardData => {
  const userIdeas = getIdeasByUser(userId);
  const assignedIdeas = getIdeasAssignedToPMO(userId);
  const allUserIdeas = [...userIdeas, ...assignedIdeas];

  // Filter ideas based on status for dashboard sections
  const ideasInConceptualization = allUserIdeas.filter(
    (idea) => idea.status === "Ideas in Conceptualization",
  );

  const approachNotesAwaited = allUserIdeas.filter(
    (idea) => idea.status === "Approach Notes Awaited",
  );

  // Align approval pending logic with the ApprovalsPending page:
  // - include ideas in 'Approval Pending' status
  // - visible if the user created the idea
  // - OR if the user is SAM or PMO and the idea has an approach note (ready for review)
  const approvalPending = allUserIdeas.filter((idea) =>
    idea.status === "Approval Pending" &&
    (
      idea.createdBy === userId ||
      ((getUserById(userId)?.role === "Sales Account Manager" || getUserById(userId)?.role === "Business PMO") && idea.approachNote)
    ),
  );

  const conceptualizationCompleted = allUserIdeas.filter(
    (idea) => idea.status === "Conceptualization Completed",
  );

  // Generate recent activity (latest 5 items)
  const recentActivity: ActivityItem[] = allUserIdeas
    .flatMap((idea) => {
      const activities: ActivityItem[] = [];
      Object.entries(idea.stageHistory).forEach(([stage, dates]) => {
        if (dates?.endDate) {
          const endDate =
            dates.endDate instanceof Date
              ? dates.endDate
              : new Date(dates.endDate);
          activities.push({
            id: `activity-${idea.id}-${stage}`,
            interactionId: idea.interactionId,
            title: idea.title,
            action: `Completed ${stage}`,
            timestamp: endDate,
            stage: stage as WorkflowStage,
            status: idea.status,
          });
        }
      });
      return activities;
    })
    .sort((a, b) => {
      const aTime =
        a.timestamp instanceof Date
          ? a.timestamp.getTime()
          : new Date(a.timestamp).getTime();
      const bTime =
        b.timestamp instanceof Date
          ? b.timestamp.getTime()
          : new Date(b.timestamp).getTime();
      return bTime - aTime;
    })
    .slice(0, 5);

  return {
    userId,
    ideasInConceptualization,
    approachNotesAwaited,
    approvalPending,
    conceptualizationCompleted,
    recentActivity,
  };
};

// Get ideas with JIRA tickets for tracking page
export const getJiraIdeas = () => {
  return demoIdeas
    .filter((idea) => idea.jiraTicketId)
    .map((idea) => ({
      ...idea,
      // Ensure dates are Date objects
      expectedEndDate:
        idea.expectedEndDate instanceof Date
          ? idea.expectedEndDate
          : new Date(idea.expectedEndDate),
      jiraCreateDate: idea.jiraCreateDate
        ? idea.jiraCreateDate instanceof Date
          ? idea.jiraCreateDate
          : new Date(idea.jiraCreateDate)
        : undefined,
      stageHistory: Object.fromEntries(
        Object.entries(idea.stageHistory).map(([stage, dates]) => [
          stage,
          {
            startDate:
              dates.startDate instanceof Date
                ? dates.startDate
                : new Date(dates.startDate),
            endDate: dates.endDate
              ? dates.endDate instanceof Date
                ? dates.endDate
                : new Date(dates.endDate)
              : undefined,
          },
        ]),
      ),
    }));
};

// Get all ideas for data context
export const getAllIdeas = (): Idea[] => {
  return demoIdeas.map((idea) => ({
    ...idea,
    // Ensure dates are Date objects
    expectedEndDate:
      idea.expectedEndDate instanceof Date
        ? idea.expectedEndDate
        : new Date(idea.expectedEndDate),
    stageHistory: Object.fromEntries(
      Object.entries(idea.stageHistory).map(([stage, dates]) => [
        stage,
        {
          startDate:
            dates.startDate instanceof Date
              ? dates.startDate
              : new Date(dates.startDate),
          endDate: dates.endDate
            ? dates.endDate instanceof Date
              ? dates.endDate
              : new Date(dates.endDate)
            : undefined,
        },
      ]),
    ),
  }));
};

// Get all users
export const getAllUsers = (): User[] => {
  return demoUsers;
};

// Get all activities (generated from ideas)
export const getAllActivities = (): ActivityItem[] => {
  return demoIdeas
    .flatMap((idea) => {
      const activities: ActivityItem[] = [];
      Object.entries(idea.stageHistory).forEach(([stage, dates]) => {
        if (dates?.endDate) {
          const endDate =
            dates.endDate instanceof Date
              ? dates.endDate
              : new Date(dates.endDate);
          activities.push({
            id: `activity-${idea.id}-${stage}`,
            interactionId: idea.interactionId,
            title: idea.title,
            action: `Completed ${stage}`,
            timestamp: endDate,
            stage: stage as WorkflowStage,
            status: idea.status,
          });
        }
      });
      return activities;
    })
    .sort((a, b) => {
      const aTime =
        a.timestamp instanceof Date
          ? a.timestamp.getTime()
          : new Date(a.timestamp).getTime();
      const bTime =
        b.timestamp instanceof Date
          ? b.timestamp.getTime()
          : new Date(b.timestamp).getTime();
      return bTime - aTime;
    });
};
