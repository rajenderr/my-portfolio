
export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  overview: string;
  challenge: string[];
  solution: string[];
  architecture: {
    label: string;
    description: string;
  }[];
  responsibilities: string[];
  decisions: {
    title: string;
    explanation: string;
  }[];
  outcomes: string[];
  technologies: string[];
  statusNote?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "headless-drupal-architecture",
    number: "01",
    title: "Headless Drupal Architecture",
    subtitle: "Decoupling content management from the presentation layer",
    category: "Drupal · Next.js · API Architecture",
    summary:
      "Developing decoupled Drupal applications with custom API endpoints, serializers and a modern Next.js frontend.",
    overview:
      "This work explores how Drupal can operate as a structured content and data platform while a modern JavaScript application handles the presentation layer. The implementation includes custom Drupal API endpoints, serialization logic and frontend integration.",
    challenge: [
      "Expose Drupal content and entity data through structured APIs.",
      "Keep backend content management independent from frontend presentation.",
      "Create a maintainable integration between Drupal and Next.js.",
      "Handle entity-specific serialization and dependency injection correctly.",
    ],
    solution: [
      "Created custom Drupal API routes for frontend consumption.",
      "Implemented dedicated serializers for transportation content.",
      "Connected the Next.js application to Drupal API responses.",
      "Separated content retrieval and serialization concerns from frontend rendering.",
    ],
    architecture: [
      {
        label: "Drupal CMS",
        description: "Content types, fields and editorial management",
      },
      {
        label: "Custom API",
        description: "Drupal routes and controller layer",
      },
      {
        label: "Serialization",
        description: "Entity data transformed into structured JSON",
      },
      {
        label: "Next.js",
        description: "Frontend consumes API data and renders pages",
      },
    ],
    responsibilities: [
      "Drupal backend development and custom module implementation.",
      "API route and controller development.",
      "Serializer implementation and dependency injection configuration.",
      "Next.js integration and API response validation.",
      "Troubleshooting backend/frontend integration issues.",
    ],
    decisions: [
      {
        title: "Separate content from presentation",
        explanation:
          "Drupal remains responsible for content management and structured data, while Next.js owns the frontend experience.",
      },
      {
        title: "Use dedicated serializers",
        explanation:
          "Entity-specific serialization provides control over the data exposed to the frontend and avoids coupling the UI to internal entity structures.",
      },
      {
        title: "Keep API contracts explicit",
        explanation:
          "Defined API responses make the integration easier to test, troubleshoot and evolve.",
      },
    ],
    outcomes: [
      "Established a working Drupal-to-Next.js API integration.",
      "Implemented custom serialization for a transportation content workflow.",
      "Created a foundation for extending the decoupled architecture to additional content types.",
    ],
    technologies: [
      "Drupal 11",
      "PHP",
      "Symfony Services",
      "REST APIs",
      "JSON",
      "Next.js",
      "React",
      "TypeScript",
    ],
    statusNote:
      "The architecture shown is a conceptual representation of the implementation. Add sanitized endpoint examples and screenshots before publication.",
  },
  {
    slug: "drupal-canvas-ai-integration",
    number: "02",
    title: "Drupal Canvas & AI Integration",
    subtitle: "Exploring prompt-driven page creation and AI-assisted workflows",
    category: "Drupal · AI · MCP · Developer Tooling",
    summary:
      "Integrating Drupal Canvas with AI-assisted development workflows, MCP tooling and prompt-based page creation.",
    overview:
      "This initiative explores how AI tools can interact with Drupal Canvas to support component discovery, content generation and page-building workflows. The local development environment uses Drupal Canvas, an MCP server and Codex as the MCP client.",
    challenge: [
      "Make Drupal Canvas components and page-building capabilities discoverable to an AI client.",
      "Connect an MCP client to a locally running Drupal MCP server.",
      "Support prompt-driven content generation using defined prompt keys.",
      "Explore repeatable workflows for creating pages from natural-language instructions.",
    ],
    solution: [
      "Installed and configured Drupal Canvas in a Drupal 11 development environment.",
      "Configured the Canvas MCP server to use STDIO transport.",
      "Connected Codex as an MCP client.",
      "Verified component and target discovery through MCP tools.",
      "Explored AI-assisted content generation and prompt-based page creation.",
    ],
    architecture: [
      {
        label: "User Prompt",
        description: "Page requirements and content instructions",
      },
      {
        label: "AI Client",
        description: "Codex interprets the request",
      },
      {
        label: "MCP Server",
        description: "Exposes Drupal Canvas tools and resources",
      },
      {
        label: "Drupal Canvas",
        description: "Components, templates and page-building targets",
      },
      {
        label: "Drupal Page",
        description: "Page assembled using the available Canvas capabilities",
      },
    ],
    responsibilities: [
      "Drupal Canvas installation and configuration.",
      "Local Drupal 11 environment preparation.",
      "MCP server setup and STDIO transport configuration.",
      "Codex MCP client configuration and troubleshooting.",
      "Testing component discovery and prompt-based workflows.",
    ],
    decisions: [
      {
        title: "Use MCP as the integration boundary",
        explanation:
          "MCP provides a structured way for an AI client to discover and interact with supported Drupal tools rather than relying on ad hoc integrations.",
      },
      {
        title: "Start with local development",
        explanation:
          "A local environment provides a controlled place to validate tool discovery, permissions and page-generation workflows before considering shared environments.",
      },
      {
        title: "Keep page generation grounded in available components",
        explanation:
          "Prompt instructions should guide the AI toward supported Canvas components and templates rather than inventing unsupported page structures.",
      },
    ],
    outcomes: [
      "Configured a working local Drupal Canvas and MCP development environment.",
      "Connected Codex to the Drupal MCP server.",
      "Verified access to Canvas-related tools and resources.",
      "Established a foundation for further prompt-based page-generation experiments.",
    ],
    technologies: [
      "Drupal 11",
      "Drupal Canvas",
      "MCP",
      "Codex",
      "OpenAI",
      "Drush",
      "DDEV",
      "PHP",
    ],
    statusNote:
      "This is an evolving implementation. Describe prompt-generation capabilities as experimental until the complete workflow is validated.",
  },
  {
    slug: "rfq-business-dashboards",
    number: "03",
    title: "RFQ Platform & Business Dashboards",
    subtitle: "Building buyer and supplier workflows in Drupal",
    category: "Drupal · Custom Modules · Business Applications",
    summary:
      "Developing an RFQ submission workflow with role-based buyer and supplier dashboards and business data visualizations.",
    overview:
      "This Drupal application work focuses on a request-for-quotation workflow. Buyers can submit RFQ information, while supplier and buyer users have dedicated dashboard experiences. The implementation uses custom Drupal modules and stores RFQ submissions as Drupal content entities through a dedicated content type.",
    challenge: [
      "Provide a structured RFQ submission workflow.",
      "Store submitted RFQ information in Drupal.",
      "Separate buyer and supplier dashboard experiences.",
      "Display relevant product and request information by user role.",
      "Present dashboard information through charts and summary statistics.",
    ],
    solution: [
      "Developed a custom RFQ module for the submission workflow.",
      "Configured RFQ submissions to be stored as nodes of the rfq_submission content type.",
      "Created a separate dashboard module.",
      "Implemented dedicated supplier and buyer dashboard routes.",
      "Developed a dashboard data service to prepare data for dashboard visualizations.",
      "Worked on role-based login redirection and dashboard presentation.",
    ],
    architecture: [
      {
        label: "Buyer / Supplier",
        description: "Users access role-specific application workflows",
      },
      {
        label: "Drupal Forms",
        description: "RFQ information is captured and validated",
      },
      {
        label: "RFQ Content",
        description: "Submissions are stored as Drupal nodes",
      },
      {
        label: "Dashboard Service",
        description: "Data is prepared for the relevant dashboard",
      },
      {
        label: "Dashboard UI",
        description: "Role-specific summaries, lists and charts",
      },
    ],
    responsibilities: [
      "Custom Drupal module development.",
      "RFQ form and submission workflow implementation.",
      "Drupal node-based data storage.",
      "Buyer and supplier dashboard development.",
      "Role-based routing and dashboard access logic.",
      "Dashboard data preparation and chart integration troubleshooting.",
    ],
    decisions: [
      {
        title: "Use Drupal content entities for submissions",
        explanation:
          "Storing RFQ submissions as nodes allows Drupal entity APIs, field definitions and access-control mechanisms to be used in the workflow.",
      },
      {
        title: "Separate RFQ and dashboard responsibilities",
        explanation:
          "Dedicated modules help keep submission functionality separate from dashboard aggregation and presentation.",
      },
      {
        title: "Build dashboards around user roles",
        explanation:
          "Separate buyer and supplier experiences help present relevant information without mixing unrelated workflows.",
      },
    ],
    outcomes: [
      "Created a Drupal-based RFQ submission workflow.",
      "Established node-based RFQ submission storage.",
      "Developed separate buyer and supplier dashboard routes.",
      "Built the foundation for role-specific business summaries and charts.",
    ],
    technologies: [
      "Drupal 11",
      "PHP",
      "Drupal Forms API",
      "Custom Modules",
      "Content Entities",
      "Entity Query",
      "JavaScript",
      "Charts",
    ],
    statusNote:
      "Confirm the final RFQ fields, dashboard metrics and access-control rules before publishing screenshots or claiming production readiness.",
  },
  {
    slug: "cloud-infrastructure-cicd",
    number: "04",
    title: "Cloud Infrastructure & CI/CD",
    subtitle: "Supporting reliable Drupal deployments and operations",
    category: "AWS · Acquia · DevOps · Cloudflare",
    summary:
      "Working across cloud infrastructure, Drupal deployments, CI/CD pipelines, backup automation and production troubleshooting.",
    overview:
      "This collection of infrastructure and DevOps work covers Drupal application delivery and operations. It includes AWS-hosted application infrastructure, Cloudflare DNS and SSL troubleshooting, S3 backup automation and Acquia Pipelines-based build workflows.",
    challenge: [
      "Support Drupal application deployments across managed and cloud environments.",
      "Automate repeatable build and dependency-installation steps.",
      "Troubleshoot DNS, SSL, web-server and load-balancer connectivity issues.",
      "Maintain application backups and deployment workflows.",
    ],
    solution: [
      "Configured and worked with Acquia Pipelines application and branch settings.",
      "Created a pipeline configuration with Composer validation and installation steps.",
      "Investigated AWS application infrastructure involving EC2, load balancing and Apache.",
      "Worked on Cloudflare DNS and SSL configuration troubleshooting.",
      "Developed database and code backup automation targeting Amazon S3.",
    ],
    architecture: [
      {
        label: "Git",
        description: "Source code and deployment branches",
      },
      {
        label: "CI/CD Pipeline",
        description: "Acquia Pipelines build and validation steps",
      },
      {
        label: "Build",
        description: "Composer validation and dependency installation",
      },
      {
        label: "Hosting",
        description: "Application environment and web server",
      },
      {
        label: "Operations",
        description: "Monitoring, troubleshooting and S3 backups",
      },
    ],
    responsibilities: [
      "Git branching and deployment workflow management.",
      "Acquia Pipelines configuration and execution.",
      "Composer dependency validation and installation.",
      "AWS infrastructure troubleshooting.",
      "Cloudflare DNS and SSL troubleshooting.",
      "Database and code backup automation.",
    ],
    decisions: [
      {
        title: "Automate repeatable build steps",
        explanation:
          "Pipeline configuration makes dependency validation and installation repeatable and reduces reliance on manual deployment steps.",
      },
      {
        title: "Keep infrastructure concerns observable",
        explanation:
          "Troubleshooting DNS, SSL, web-server and load-balancer layers independently helps narrow down production connectivity issues.",
      },
      {
        title: "Maintain off-server backups",
        explanation:
          "Using S3 as a backup destination provides a separate storage location for application and database backup artifacts.",
      },
    ],
    outcomes: [
      "Established a working Acquia Pipelines build workflow.",
      "Validated Composer-based build steps in the pipeline.",
      "Worked through production infrastructure and SSL troubleshooting.",
      "Implemented backup automation targeting S3 storage.",
    ],
    technologies: [
      "AWS EC2",
      "AWS S3",
      "Application Load Balancer",
      "Cloudflare",
      "Apache",
      "Linux",
      "Acquia Pipelines",
      "Composer",
      "Git",
      "Drupal",
    ],
    statusNote:
      "These are separate infrastructure and delivery workstreams grouped into one portfolio case study. Publish only sanitized configurations and diagrams; never expose hostnames, IP addresses, credentials or client infrastructure details.",
  },
];
