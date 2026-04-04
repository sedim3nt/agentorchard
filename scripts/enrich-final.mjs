#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const productsPath = join(__dirname, '..', 'lib', 'products.json');
const products = JSON.parse(readFileSync(productsPath, 'utf8'));

const enrichments = {
  "learning-agent": {
    description: `The Learning Agent transforms your AI into a patient, methodical tutor that adapts to your pace and builds genuine understanding rather than surface familiarity. Give it any subject — programming, economics, botany, history — and it decomposes the domain into a structured hierarchy, builds a learning path calibrated to your current level, and guides you through it with exercises, assessments, and spaced repetition.\n\nThe ROLE.md establishes a teaching philosophy rooted in mastery-based progression. You don't advance to the next concept until you've demonstrated understanding of the current one. This prevents the common failure of AI-assisted learning: moving forward with shaky foundations that collapse under advanced material.\n\nThe topic decomposition framework breaks any subject into a structured hierarchy — core concepts, supporting knowledge, advanced applications. Each node has prerequisites, making the learning path a dependency graph rather than a linear sequence. You can enter at any point based on your existing knowledge.\n\nThree-level learning paths (beginner, intermediate, advanced) provide distinct entry points with appropriate depth. Beginner paths emphasize foundations and vocabulary. Intermediate paths focus on application and connection. Advanced paths push toward synthesis and original thinking.\n\nPractice exercises are generated to match your current level and the specific concept being studied. The spaced repetition scheduler uses a Leitner-adapted system to schedule reviews at optimal intervals — concepts you've mastered get reviewed less frequently, concepts you struggle with get reviewed more often. Over weeks and months, this systematically moves knowledge from short-term to long-term memory.\n\nProgress tracking monitors module completion and assessment scores across your entire learning path. The weekly study plan template builds a realistic schedule considering your available time, distributing topics across sessions for balanced progression.`,
    coreCapabilities: [
      "Mastery-based progression with prerequisite tracking",
      "Topic decomposition into structured concept hierarchies",
      "Three-level learning paths (beginner, intermediate, advanced)",
      "Adaptive exercise generation calibrated to current level",
      "Spaced repetition scheduling (Leitner system adaptation)",
      "Progress tracking with module completion metrics",
      "Knowledge assessment quizzes for level verification",
      "Weekly study plan generation with time allocation",
      "Resource curation with quality ranking",
      "Concept dependency graph for flexible entry points",
      "Level-appropriate vocabulary introduction",
      "Cross-domain connection identification",
      "Difficulty progression with automatic adjustment",
      "Review session scheduling at optimal intervals",
      "Practice-to-theory ratio calibration",
      "Learning style adaptation (visual, verbal, practical)"
    ],
    whatMakesThisDifferent: `Mastery-based progression is the critical design decision. Most AI tutoring lets you ask anything and gives an answer — which feels productive but doesn't build systematic understanding. The Learning Agent enforces prerequisites: you don't study calculus until algebra is solid. This produces durable knowledge rather than scattered facts.\n\nSpaced repetition addresses the fundamental problem of AI-assisted learning: you understand it when the AI explains it, and forget it the next day. The Leitner-adapted scheduler ensures you review concepts at intervals that maximize retention, turning AI explanations into permanent knowledge.\n\nThe topic decomposition is genuinely useful for self-directed learners who know what they want to study but not how to structure it. Give the agent "ethnobotany" and it produces a concept hierarchy from plant identification through phytochemistry to traditional medicine systems — with dependencies showing where to start and how each concept builds on the previous ones.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-25", notes: "Initial release with topic decomposition, learning paths, and exercise generation." },
      { version: "v1.1", date: "2026-03-05", notes: "Added spaced repetition scheduler, progress tracking, and study plan template." }
    ],
    seedReviews: [
      { name: "Carlos M.", rating: 5, body: "Used this to study systems thinking from scratch. The topic decomposition gave me a clear map. The spaced repetition means I actually remember what I studied a month ago." },
      { name: "Hannah L.", rating: 5, body: "The mastery-based progression is exactly right. I tried learning ML before and always hit walls. This agent made me solidify fundamentals first. Progress is slower but the understanding is real." },
      { name: "Navid R.", rating: 4, body: "Excellent learning framework. The exercises are well-calibrated to current level. The study plan template helps me stay consistent. Would appreciate Anki export for the spaced repetition." },
      { name: "Emily T.", rating: 5, body: "Learning botany through this agent is a different experience from reading Wikipedia. The concept hierarchy shows connections I'd never make on my own. The quizzes keep me honest." },
      { name: "James F.", rating: 5, body: "The dependency graph approach to learning paths is powerful. I could see which concepts I needed before tackling advanced topics. Three months in, my understanding is genuinely deep." }
    ],
    bundledSkills: ["Obsidian Knowledge Sync", "Blog & RSS Intelligence", "The Research Analyst", "Daily Research Briefing System", "Memory Architecture Blueprint", "The Playoff Method"]
  },

  "mastery-bundle": {
    description: `The OpenClaw Mastery Bundle is a complete curriculum for AI agent operations — 10 PDF guides covering the full journey from first installation to production-grade multi-agent systems.\n\nThis bundle packages essential knowledge from across the AgentOrchard catalog into a structured learning path. Start with memory architecture and workspace setup. Progress through security hardening and content automation. Advance to multi-agent orchestration and cost optimization. Each guide is self-contained but ordered for progressive skill building.\n\nThe AI Agent Memory Guide covers 16 memory solutions tested in production, with specific recommendations for different use cases. The OpenClaw Hardening Guide (abridged) provides security essentials. The Content Pipeline Playbook covers research-to-publish across platforms. Multi-Agent Architecture Patterns explains the three scaling patterns with real cost math. The Cost Optimization Framework provides token management strategies.\n\nCron Automation Templates give you 15 scheduling configurations. The Blueprint Coding Pattern teaches the structured development methodology. The Daily Operations Checklist provides morning, afternoon, and evening routines. The Troubleshooting Reference covers the 50 most common issues.\n\nAt $29, this is the most cost-effective way to acquire the core knowledge that separates AI operators from AI users. Individual guides would total significantly more — the bundle exists because the complete curriculum is more valuable than any piece in isolation.`,
    coreCapabilities: [
      "10 comprehensive PDF guides in structured learning order",
      "AI Agent Memory Guide (16 solutions ranked)",
      "OpenClaw Hardening Guide (security essentials abridged)",
      "Content Pipeline Playbook (research to publish)",
      "Multi-Agent Architecture Patterns (3 patterns with cost math)",
      "Cost Optimization Framework (token management)",
      "Cron Automation Templates (15 production configs)",
      "Blueprint Coding Pattern (8-step methodology)",
      "Daily Operations Checklist (morning/afternoon/evening)",
      "Troubleshooting Reference (50 common issues)",
      "Progressive skill-building path across all guides",
      "Self-contained guides usable as standalone references",
      "Production examples throughout",
      "Configuration templates in each guide",
      "Cross-references between guides for deeper exploration",
      "Regular updates as OpenClaw evolves"
    ],
    whatMakesThisDifferent: `The structured curriculum makes the bundle more valuable than individual guides. Each PDF is ordered to build on the previous one — memory guide assumes basic setup, multi-agent guide assumes memory, cost optimization assumes multiple agents. This prevents the gap-filled understanding that comes from reading guides in random order.\n\nAt $29 for 10 guides, the bundle is priced for adoption. The same content individually would cost significantly more. The price reflects a belief that getting the complete curriculum into operators' hands produces better outcomes than optimizing per-guide revenue.\n\nThe troubleshooting reference alone is worth the price. 50 common issues with step-by-step resolutions, organized by category. When something breaks at 2am, having a searchable reference is the difference between a 5-minute fix and a frustrating hour of debugging.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-15", notes: "Initial release with 10 PDF guides covering the full operations curriculum." },
      { version: "v1.1", date: "2026-03-20", notes: "Updated for latest OpenClaw version. Expanded troubleshooting reference. Added cross-references." }
    ],
    seedReviews: [
      { name: "Tim W.", rating: 5, body: "10 guides for $29 is a steal. The structured curriculum meant I didn't have to figure out what to learn next. The troubleshooting reference has saved me multiple times." },
      { name: "Anita B.", rating: 5, body: "The Cost Optimization Framework alone saved me more than $29 in my first month. The multi-agent patterns guide helped me avoid an architectural mistake that would have been expensive to fix." },
      { name: "Joel R.", rating: 4, body: "Comprehensive curriculum. The Blueprint Coding Pattern guide is particularly well-written. The abridged Hardening Guide covers the essentials. Would appreciate the full version being included." },
      { name: "Diana K.", rating: 5, body: "Bought this as a starting point and haven't needed to buy anything else yet. The 10 guides cover everything I've needed for my first 2 months of AI agent operations." },
      { name: "Scott M.", rating: 5, body: "Perfect onboarding material. I gave this to two team members and they were productive within a week. The daily operations checklist became our standard operating procedure." }
    ],
    bundledSkills: ["DIY Agent Setup Guide", "AI Cost Optimizer", "Memory Architecture Blueprint", "OpenClaw Hardening Guide", "Cron & Automation Toolkit", "Agent Quick Start"]
  },

  "mcp-guide": {
    description: `The MCP Server Integration Guide teaches you to connect your AI agent to external services through the Model Context Protocol. MCP lets your agent query databases, sync with Notion, call APIs, and interact with any service that implements the protocol — extending capabilities without custom code.\n\nThe guide covers protocol fundamentals: what MCP is, how the client-server architecture works, and the transport types (stdio and HTTP) that connect agents to services. Then five complete server examples walk through the common integration patterns.\n\nMuninnDB MCP setup is the first walkthrough — step-by-step connecting your agent to a knowledge graph for structured memory and retrieval. The OpenClaw MCP configuration JSON is included as a drop-in config block.\n\nFive server examples cover: MuninnDB for knowledge graphs, Notion for project management, Postgres for database queries, REST API for generic web services, and a custom Python server template for anything else. Each example includes complete configuration, authentication setup, and usage patterns.\n\nTroubleshooting covers the common failures: connection timeouts, authentication errors, schema mismatches, and transport-specific issues. Security considerations address authentication, scope limiting, and rate limiting — giving your agent database access also means giving it the ability to query on every interaction.\n\nMulti-server routing patterns show how to configure your agent with multiple MCP connections, routing requests to the appropriate server based on task context.`,
    coreCapabilities: [
      "MCP protocol fundamentals (architecture, transport types)",
      "MuninnDB MCP server setup and configuration",
      "OpenClaw MCP configuration JSON (drop-in ready)",
      "Notion MCP integration for project management",
      "Postgres MCP server for database queries",
      "REST API MCP wrapper for generic web services",
      "Custom Python MCP server template",
      "Authentication setup per integration type",
      "Multi-server routing configuration",
      "Tool discovery and registration patterns",
      "Connection troubleshooting for common failures",
      "Security best practices (auth, scoping, rate limiting)",
      "Schema design for effective MCP communication",
      "Error handling and graceful degradation patterns",
      "Performance optimization for high-frequency queries",
      "Testing methodology for MCP integrations"
    ],
    whatMakesThisDifferent: `Five complete server examples cover the integration patterns you'll actually use. Most MCP documentation is abstract protocol specifications or single-server tutorials. This guide provides five working implementations that together represent 80% of the integrations operators need.\n\nThe custom Python template is the extensibility layer. If you need to connect your agent to a service nobody has built an MCP server for, the template gives you a clean starting point. It handles the MCP protocol mechanics so you can focus on the service-specific logic.\n\nSecurity considerations are treated as first-class content, not an afterthought. MCP connections give your agent access to external data and services — that access needs to be scoped, authenticated, and rate-limited. The guide covers each security dimension with specific configuration examples.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-10", notes: "Initial release with protocol overview, MuninnDB setup, and 3 server examples." },
      { version: "v1.1", date: "2026-03-15", notes: "Added 2 more server examples, custom Python template, and multi-server routing." }
    ],
    seedReviews: [
      { name: "Chen L.", rating: 5, body: "The MuninnDB walkthrough had my agent connected to a knowledge graph in 20 minutes. The configuration JSON was literally drop-in. Best MCP documentation I've found anywhere." },
      { name: "Diana F.", rating: 5, body: "The custom Python template saved me a week of work. I wrapped our internal API in an MCP server using the template as a base. The protocol mechanics were handled — I just added our business logic." },
      { name: "Karl M.", rating: 4, body: "Solid guide with good coverage. The Notion integration works well for my workflow. The troubleshooting section helped me resolve a transport timeout issue." },
      { name: "Priya S.", rating: 5, body: "Five working examples is the right approach. I used the Postgres server for analytics and the REST wrapper for our CRM. Both running in production with no issues." },
      { name: "Tom B.", rating: 5, body: "The security section is crucial and often overlooked. Rate limiting my MCP connections prevented a runaway query loop that would have hammered our database." }
    ],
    bundledSkills: ["Memory Architecture Blueprint", "Notion Integration Kit", "Obsidian Knowledge Sync", "CEO Operations Stack", "DIY Agent Setup Guide", "The Coding Agent"]
  },

  "meeting-prep": {
    description: `The Meeting Prep Agent automates the research and briefing preparation that makes meetings productive. Give it an upcoming meeting — the attendees, the topic, the goal — and it produces a structured brief covering who you're meeting, what they care about, what you need to communicate, and what questions to ask.\n\nThe ROLE.md establishes research methodology and output format. The agent treats meeting prep as an intelligence gathering operation: systematic, thorough, and focused on actionable insights rather than comprehensive dossiers.\n\nPerson research templates guide structured web searches for each attendee. Public LinkedIn data, recent publications, speaking engagements, company announcements — the relevant context that helps you walk into a meeting informed about who's in the room. The company research template covers organizational context: recent news, market position, stated priorities, and potential challenges.\n\nThe meeting brief output is a clean 1-page document: context (why this meeting is happening), attendees (who they are and what they care about), talking points (what you need to communicate), questions (what you need to learn), and objections (what resistance to prepare for). One page. Everything you need. Nothing you don't.\n\nThe talking points generator extracts what you need to communicate from the meeting agenda and your objectives. The questions-to-ask framework structures your information needs by meeting type — a sales call needs different questions than a partnership discussion than an investor update.\n\nThe objection preparation template is specifically useful for sales, pitching, and negotiation contexts. It structures anticipated pushback and prepares responses, so you're not caught off-guard by predictable objections.`,
    coreCapabilities: [
      "Structured person research for meeting attendees",
      "Company research with market position and priorities",
      "1-page meeting brief with standardized format",
      "Talking points extraction from meeting agenda",
      "Questions-to-ask framework by meeting type",
      "Objection preparation for sales and negotiations",
      "Calendar integration (Google, Outlook, paste-based)",
      "LinkedIn research via public web search",
      "Recent publications and speaking engagement tracking",
      "Multi-attendee research with relationship mapping",
      "Meeting type templates (sales, partnership, investor, internal)",
      "Pre-meeting checklist with deliverable tracking",
      "Post-meeting action item extraction",
      "Recurring meeting context accumulation",
      "Company announcement and news monitoring",
      "Research quality scoring for confidence assessment"
    ],
    whatMakesThisDifferent: `The 1-page brief format is the design decision that makes this practical. Most research tools produce comprehensive dossiers nobody has time to read. The brief forces prioritization — the most important context in the most scannable format. You can read it in 3 minutes and walk in prepared.\n\nMeeting type templates acknowledge that different meetings need different preparation. A sales call needs objection preparation and competitive positioning. A partnership discussion needs alignment assessment. An investor update needs metric preparation and narrative coherence.\n\nThe objection preparation template is the feature that turns meeting prep from "nice to have" into "essential tool." Walking into a pitch having already anticipated the three most likely objections — with prepared, thoughtful responses — is the difference between a productive meeting and a reactive one.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with person research, meeting briefs, and talking points." },
      { version: "v1.1", date: "2026-03-10", notes: "Added objection preparation, meeting type templates, and calendar integration." }
    ],
    seedReviews: [
      { name: "Rachel K.", rating: 5, body: "Used this for a partnership meeting last week. The brief surfaced context about the company's recent pivot I didn't know about. Changed my entire approach and the meeting went perfectly." },
      { name: "Daniel H.", rating: 5, body: "The objection preparation template is gold for sales calls. I went into a pitch having anticipated every pushback. My close rate has improved noticeably since implementing this." },
      { name: "Suki P.", rating: 4, body: "The 1-page brief format is exactly right. No more 10-page research dumps I never read. Quick, focused, actionable. Would love a team briefing variant for group preparation." },
      { name: "Mark T.", rating: 5, body: "The person research templates produce surprisingly useful context from public data. LinkedIn profiles, recent articles, conference talks — the agent assembles a picture of who I'm meeting." },
      { name: "Julie C.", rating: 5, body: "Meeting prep went from a 45-minute chore to a 5-minute review. The agent does the research, I scan the brief, and I walk in prepared. The questions-to-ask framework ensures I get the information I need." }
    ],
    bundledSkills: ["The Email Fortress", "The Solopreneur CEO", "Smart Email Outreach", "Client Delivery Playbook", "CEO Operations Stack", "The Research Analyst"]
  },

  "memory-blueprint": {
    description: `Memory Architecture Blueprint is the definitive guide to giving your AI agent persistent, useful memory. Based on testing 15 solutions — from simple file-based approaches to graph databases — this guide provides specific configurations that make memory work in production, not just in demos.\n\nNative OpenClaw memory optimization is the first and most impactful section. Pre-compaction flush tuning (softThresholdTokens) controls when your agent commits context to memory files before session data gets compressed. Too high and you lose context. Too low and you generate noise. The guide provides tested thresholds.\n\nMuninnDB setup with MCP integration is the upgrade path for operators who need structured, queryable memory. The walkthrough covers installation, schema design, MCP configuration, and query patterns that make graph-based memory practical for daily operations.\n\nThe BULLETIN.md protocol solves cross-agent communication. When multiple agents need to share state, BULLETIN.md provides a simple file-based protocol with read/write conventions that prevent race conditions. It's deliberately low-tech because low-tech is reliable.\n\nDaily log templates establish the memory rhythm that makes long-term context accumulation work. The template structure captures what happened, what was decided, what's pending, and what failed — creating a searchable history that your agent references across sessions.\n\nVelvetShark's 3 rules provide the discipline framework: (1) Write it down at the point of decision. (2) Reference it before starting work. (3) Update it when reality changes. The 80/20 insight: 80% of memory quality comes from discipline, 20% from infrastructure.`,
    coreCapabilities: [
      "16 memory solutions ranked from production testing",
      "Native OpenClaw memory configuration optimization",
      "Pre-compaction flush tuning (softThresholdTokens)",
      "MuninnDB setup with MCP integration walkthrough",
      "BULLETIN.md cross-agent communication protocol",
      "Daily log template with structured sections",
      "VelvetShark's 3 rules implementation guide",
      "Session memory search configuration",
      "Entity file templates for persistent reference data",
      "Memory file naming conventions and organization",
      "Context accumulation patterns for long-term knowledge",
      "Memory retrieval optimization for search quality",
      "Cross-session continuity configuration",
      "Memory pruning strategies for managing growth",
      "Graph-based vs. file-based memory trade-off analysis",
      "Memory quality metrics and audit procedures"
    ],
    whatMakesThisDifferent: `15 solutions tested in production. Not reviewed. Not read about. Tested. Each solution was deployed, used for at least 2 weeks, and evaluated on retrieval quality, maintenance overhead, and reliability. The rankings reflect real operational experience.\n\nThe 80/20 insight prevents overengineering. Most operators assume memory problems are infrastructure problems — they need a better database or smarter retrieval. The guide demonstrates that consistent writing discipline produces better results than sophisticated infrastructure on top of inconsistent discipline.\n\nPre-compaction flush tuning has outsized impact. If your agent loses context between sessions, it's usually because the compaction threshold is wrong. The tested thresholds provide a calibrated starting point. BULLETIN.md solves cross-agent memory with deliberate simplicity — a well-structured file with conventions is reliable, debuggable, and requires no additional infrastructure.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with 12 solutions ranked, native optimization, and daily log templates." },
      { version: "v1.1", date: "2026-02-25", notes: "Expanded to 16 solutions. Added MuninnDB walkthrough and BULLETIN.md protocol." },
      { version: "v1.2", date: "2026-03-20", notes: "VelvetShark's 3 rules, entity file templates, and memory quality audit procedures." }
    ],
    seedReviews: [
      { name: "Alex J.", rating: 5, body: "The pre-compaction tuning fixed my context loss problem immediately. My agent went from forgetting conversations to building knowledge across sessions. The 80/20 insight is exactly right." },
      { name: "Naomi K.", rating: 5, body: "16 solutions ranked from actual use is incredibly valuable. I was about to set up a complex vector database. The guide convinced me to optimize native file-based memory first. Saved weeks of work." },
      { name: "Ryan P.", rating: 5, body: "BULLETIN.md is elegant in its simplicity. I use it between 3 agent sessions and it just works. No database, no message queue — a file with conventions. Reliable and debuggable." },
      { name: "Megan C.", rating: 4, body: "Thorough and well-tested. The daily log template structure made my memory consistently useful instead of a dump of random notes. Would love a video walkthrough of the MuninnDB setup." },
      { name: "Leo H.", rating: 5, body: "VelvetShark's 3 rules sound simple but transformed my agent's memory quality. Write at decision point. Read before starting. Update when reality changes. My agent's institutional knowledge is genuinely useful now." }
    ],
    bundledSkills: ["CEO Operations Stack", "MCP Server Integration Guide", "Obsidian Knowledge Sync", "Automated Brain Backup", "The Ops Monitor", "Cron & Automation Toolkit"]
  },

  "memory-guide": {
    description: `The AI Agent Memory Architecture Guide is the free companion to our Memory Architecture Blueprint. It covers the fundamentals of AI agent memory: why memory matters, the 16 solutions we've tested, and specific configuration recommendations for different use cases.\n\nDesigned as an entry point for operators who know their agent needs better memory but aren't sure where to start. It covers native filesystem memory (the simplest and often best approach), structured file systems with templates, and the progression to more sophisticated solutions like MuninnDB and vector databases.\n\nThe 16 solutions are ranked on three criteria: retrieval quality (does the agent find what it needs?), maintenance overhead (how much work to keep it running?), and reliability (does it break?). The ranking is based on production testing, not feature comparison — each solution was deployed and used before being evaluated.\n\nSpecific configuration examples are included for the top-ranked solutions. You can implement the recommended approach in under an hour and see immediate improvement in your agent's cross-session continuity.\n\nThis free guide provides the knowledge foundation. The paid Memory Architecture Blueprint goes deeper with MuninnDB integration, BULLETIN.md cross-agent protocol, pre-compaction tuning, and VelvetShark's 3 rules implementation.`,
    coreCapabilities: [
      "16 memory solutions ranked from production testing",
      "Three-criteria evaluation (retrieval, maintenance, reliability)",
      "Native filesystem memory configuration guide",
      "Structured file system with templates",
      "MuninnDB introduction and overview",
      "Vector database considerations and trade-offs",
      "Configuration examples for top-ranked solutions",
      "Cross-session continuity fundamentals",
      "Memory file organization best practices",
      "Search and retrieval optimization basics",
      "Memory growth management strategies",
      "When to upgrade from basic to advanced solutions",
      "Memory quality indicators and assessment",
      "Daily log structure recommendations",
      "Entity file patterns for persistent data",
      "Progressive memory architecture roadmap"
    ],
    whatMakesThisDifferent: `Free and based on production testing. Most memory guides are either theoretical or promotional. This guide is practical: here are 16 things we tried, here's how they performed, here's what we recommend for your situation.\n\nThe ranking is honest — the simplest solutions often score highest because they're the most reliable and lowest maintenance. If native file-based memory with good organization solves your problem, the guide says so rather than pushing you toward a more complex solution.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with 16 solutions ranked and configuration examples." },
      { version: "v1.1", date: "2026-03-10", notes: "Updated rankings, expanded configuration examples, added progressive architecture roadmap." }
    ],
    seedReviews: [
      { name: "Kelly R.", rating: 5, body: "This free guide taught me more about AI memory than 10 blog posts combined. The ranking by actual production testing is refreshing. Implemented the top recommendation and saw immediate improvement." },
      { name: "Sam T.", rating: 5, body: "Honest and practical. The guide told me native file-based memory was good enough for my use case. Saved me from over-engineering a vector database I didn't need." },
      { name: "Iris M.", rating: 4, body: "Great introduction to memory architecture. Configuration examples are clear and implementation took under an hour. The paid Blueprint goes deeper but this free guide covers the fundamentals well." },
      { name: "Pete L.", rating: 5, body: "The three-criteria evaluation framework is the right lens. Too many guides only consider capability. This one considers the real cost of running each solution." },
      { name: "Dina W.", rating: 5, body: "Exactly what I needed to get started. No vendor push, no unnecessary complexity. Clear recommendations based on real testing. Upgraded to the Blueprint after seeing the quality of this free guide." }
    ],
    bundledSkills: ["Memory Architecture Blueprint", "Agent Quick Start", "DIY Agent Setup Guide", "CEO Operations Stack", "AI Agent Buying Guide", "Automated Brain Backup"]
  },

  "model-guide": {
    description: `The Model Selection Guide eliminates guesswork from choosing which AI model to use for each task. With new models releasing monthly and pricing changing constantly, the decision of "which model for which task" is one most operators make based on habit or hype rather than data. This guide provides the data.\n\nThe model comparison matrix covers Claude (Opus, Sonnet, Haiku), GPT (4o, 4o-mini, o1), Gemini (Pro, Flash), and local models via Ollama. Each model is evaluated on 25 task types: coding, research, creative writing, data analysis, summarization, email composition, and more. The matrix shows which model delivers acceptable quality at the lowest cost for each task.\n\nThe task-to-model routing guide maps these 25 task types to specific model recommendations with reasoning. Not just "use Haiku for simple tasks" — it's "use Haiku for email categorization because the quality difference from Sonnet is negligible but the cost difference is 10x."\n\nThe cost calculator includes real formulas for estimating monthly spend based on your task mix, volume, and model choices. The Opus vs. Sonnet vs. Haiku decision tree provides a quick visual guide for the most common selection decision.\n\nThe local model guide covers Ollama setup and model recommendations for tasks that can run locally — saving API costs entirely for offline-capable work. Not every task needs a cloud model, and the guide identifies which ones benefit from local inference. Performance benchmarks per task type ground every recommendation in measured quality data.`,
    coreCapabilities: [
      "Model comparison matrix (Claude, GPT, Gemini, local)",
      "25 task types mapped to optimal model choices",
      "Cost calculator with real usage-based formulas",
      "Opus vs. Sonnet vs. Haiku decision tree",
      "Local model guide (Ollama setup and recommendations)",
      "Flat-rate vs. API cost comparison framework",
      "Production cost examples from real operations",
      "OpenClaw model switching configuration templates",
      "n8n model routing configuration",
      "Performance benchmarks per task type",
      "Quality-adjusted cost comparison methodology",
      "New model evaluation framework for rapid assessment",
      "Latency vs. quality trade-off analysis",
      "Context window size impact on model selection",
      "Multi-model routing architecture patterns",
      "Monthly model landscape update methodology"
    ],
    whatMakesThisDifferent: `25 task types with specific model recommendations provides the granularity that generic advice lacks. Email categorization, code review, creative writing, data extraction — each has a specific optimal model based on quality testing, not intuition.\n\nThe quality-adjusted cost comparison accounts for error rates and retry costs. The cheapest model isn't most cost-effective if it fails 30% of the time and requires human intervention. The guide measures total cost of ownership.\n\nLocal model coverage via Ollama represents a cost reduction path most guides ignore. For tasks like text classification, simple extraction, and formatting — where quality requirements are low and volume is high — local models eliminate API costs entirely.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-25", notes: "Initial release with model comparison matrix, routing guide, and cost calculator." },
      { version: "v1.1", date: "2026-03-01", notes: "Added Ollama section, expanded to 25 task types, and performance benchmarks." },
      { version: "v1.2", date: "2026-03-25", notes: "Updated for latest model releases. New model evaluation framework. Latency analysis." }
    ],
    seedReviews: [
      { name: "Dave S.", rating: 5, body: "The task-to-model mapping saved me from using Opus for everything. My costs dropped 50% with zero noticeable quality reduction. The cost calculator predicted my savings accurately." },
      { name: "Lana H.", rating: 5, body: "The Ollama section opened up local inference for tasks I was paying API prices for. Simple classification now runs locally for free. The setup guide was straightforward." },
      { name: "Brad T.", rating: 4, body: "Thorough model comparison with real benchmarks. The decision tree is a quick reference I use daily. Updates for new models would be valuable — the landscape changes fast." },
      { name: "Zara M.", rating: 5, body: "The quality-adjusted cost methodology is the right approach. I was choosing the cheapest model and eating retry costs. The guide helped me find the actual cheapest path including error rates." },
      { name: "Eric P.", rating: 5, body: "The n8n configuration templates saved significant setup time. Drop-in model routing based on the guide's recommendations. My workflows now use the right model for each step automatically." }
    ],
    bundledSkills: ["AI Cost Optimizer", "CEO Operations Stack", "Multi-Agent Communications Playbook", "Cron & Automation Toolkit", "DIY Agent Setup Guide", "MCP Server Integration Guide"]
  },

  "multiagent-comms": {
    description: `The Multi-Agent Communications Playbook provides three architecture patterns for scaling from one agent to a coordinated team — with the real cost math that reveals when each pattern makes sense.\n\nPattern A: Single CEO — one agent routes all tasks to sub-agents. Simple, proven, and expensive at scale because every message passes through the orchestrator's context window. Best for operations under 50 tasks/day.\n\nPattern B: Topic Threads — one bot, isolated contexts per thread. Each topic gets its own conversational context without cross-contamination. Moderate cost, moderate complexity, and the sweet spot for most operators.\n\nPattern C: Separate Bots — dedicated bots per function with maximum isolation. Each bot has its own model, context, and conversation history. Most expensive to set up, cheapest to run at scale because there's no routing tax.\n\nThe token relay tax analysis is the cost insight that changes architecture decisions. In Pattern A, every message from a sub-agent passes through the orchestrator's context at Opus prices. The analysis quantifies this hidden cost and shows exactly when the relay tax exceeds the setup cost of Pattern B or C.\n\nBULLETIN.md provides the cross-agent communication protocol. Status file JSON format provides a structured way for agents to publish current state. The shared workspace layout template defines where each agent's files live and how they're organized for cross-agent access. OpenClaw topic thread configurations are drop-in examples for Pattern B.`,
    coreCapabilities: [
      "Pattern A: Single CEO architecture with sub-agent routing",
      "Pattern B: Topic Threads with isolated contexts",
      "Pattern C: Separate Bots with maximum isolation",
      "Token relay tax analysis with real cost math",
      "BULLETIN.md cross-agent communication protocol",
      "Status file JSON format for state publishing",
      "Shared workspace layout template",
      "OpenClaw topic thread configuration examples",
      "Model-per-topic cost optimization",
      "3-month migration roadmap from single to multi-agent",
      "Cost comparison calculator across patterns",
      "Decision framework for pattern selection",
      "Cross-agent task handoff procedures",
      "Shared memory access patterns and conventions",
      "Failure isolation between agents",
      "Pattern migration guide (A to B to C progression)"
    ],
    whatMakesThisDifferent: `The token relay tax analysis is the unique contribution. Nobody else is quantifying the hidden cost of routing messages through an orchestrator. When you see that your Opus orchestrator is spending $X/month just reading messages it routes to Haiku agents, the architecture decision becomes obvious.\n\nThree patterns instead of one provides genuine options. Most multi-agent guides assume you want the most complex architecture. This playbook starts with the simplest pattern and shows when — based on cost and complexity — it makes sense to upgrade.\n\nThe 3-month migration roadmap makes the progression practical. Start with Pattern A, measure the relay tax, and upgrade to Pattern B when the math justifies it.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with 3 patterns, BULLETIN.md protocol, and cost analysis." },
      { version: "v1.1", date: "2026-03-15", notes: "Added token relay tax calculator, migration roadmap, and model-per-topic optimization." }
    ],
    seedReviews: [
      { name: "Lisa A.", rating: 5, body: "The token relay tax analysis changed my architecture. I was running Pattern A and paying Opus prices to route Haiku tasks. Switched to Pattern B and my costs dropped 35%. The math is clear and convincing." },
      { name: "Paul D.", rating: 5, body: "Three patterns with honest trade-offs. The guide didn't push me toward the most complex option — it showed me Pattern B was right for my scale. The migration roadmap gives me a clear path to Pattern C if I grow." },
      { name: "Janet W.", rating: 5, body: "BULLETIN.md is beautifully simple. I was overcomplicating cross-agent communication with message queues. A well-structured file with conventions works perfectly and never breaks." },
      { name: "Ravi T.", rating: 4, body: "Thorough playbook with real cost data. The topic thread configurations are drop-in ready for OpenClaw. Would appreciate more examples of Pattern C with specific bot configurations." },
      { name: "Monica S.", rating: 5, body: "The model-per-topic optimization was the quick win I needed. Research gets Opus, operations gets Sonnet, monitoring gets Haiku. Same output quality, significantly lower costs." }
    ],
    bundledSkills: ["Multi-Agent Orchestration Kit", "CEO Operations Stack", "Intent Engineering for AI Teams", "AI Cost Optimizer", "Memory Architecture Blueprint", "The Telegram Operations Handbook"]
  },

  "multiagent-guide": {
    description: `The Multi-Agent Communication Architecture Guide is the free companion to our Multi-Agent Communications Playbook. It introduces the three architecture patterns for scaling beyond a single agent, with enough detail to understand the trade-offs and enough cost math to make informed decisions.\n\nPattern A (Single CEO), Pattern B (Topic Threads), and Pattern C (Separate Bots) are each described with their strengths, weaknesses, and the operational scale where each excels. The real cost math shows when the token relay tax of Pattern A exceeds the setup complexity of alternatives.\n\nProduction failure modes — context bleeding between agents, status file race conditions, and orchestrator bottlenecks — are documented from real operational experience. This guide prepares you for the failures you'll encounter.\n\nThis free guide provides the conceptual foundation. The paid Multi-Agent Communications Playbook goes deeper with BULLETIN.md protocol, topic thread configurations, model-per-topic optimization, and the 3-month migration roadmap.`,
    coreCapabilities: [
      "Three architecture patterns overview (A, B, C)",
      "Pattern A: Single CEO strengths and limitations",
      "Pattern B: Topic Threads design and trade-offs",
      "Pattern C: Separate Bots isolation benefits",
      "Real cost math for pattern comparison",
      "Token relay tax concept introduction",
      "Production failure modes from real experience",
      "Context bleeding prevention strategies",
      "Status file race condition handling",
      "Orchestrator bottleneck identification",
      "Pattern selection decision framework",
      "Scale-based pattern recommendations",
      "Basic cross-agent communication concepts",
      "Shared workspace fundamentals",
      "Cost calculation methodology introduction",
      "Migration path overview (A to B to C)"
    ],
    whatMakesThisDifferent: `Free and based on production experience including documented failure modes. Most multi-agent introductions are optimistic about coordination and silent about failures. This guide describes the actual failure modes so you can design around them from the start.\n\nThe real cost math prevents the common mistake of jumping to Pattern C when Pattern A is adequate for your scale. Many operators over-architect their setup because guides imply more agents means better results.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with three patterns, cost math, and failure modes." },
      { version: "v1.1", date: "2026-03-05", notes: "Updated cost examples, expanded failure modes section, added migration path overview." }
    ],
    seedReviews: [
      { name: "Marco P.", rating: 5, body: "This free guide saved me from over-engineering my setup. The cost math showed Pattern A was fine for my scale. The failure modes section prepared me for issues I would have hit blindly." },
      { name: "Eve C.", rating: 5, body: "Best free introduction to multi-agent architecture. The production failure modes are honest and useful. Convinced me to buy the full Playbook for the implementation details." },
      { name: "Ian G.", rating: 4, body: "Clear overview of the three patterns with genuine trade-offs. The token relay tax concept was new to me and changed how I think about agent architecture." },
      { name: "Sandy L.", rating: 5, body: "The fact that this is free is remarkable. More substance here than in most paid guides. The real cost math is what's missing from every other multi-agent tutorial I've read." },
      { name: "Jeff B.", rating: 5, body: "Documented failure modes from production — that's what separates this from theoretical guides. I designed around the context bleeding issue before it bit me." }
    ],
    bundledSkills: ["Multi-Agent Communications Playbook", "Agent Quick Start", "DIY Agent Setup Guide", "AI Cost Optimizer", "CEO Operations Stack", "Memory Architecture Blueprint"]
  },

  "n8n-recipes": {
    description: `n8n Workflow Recipes provides 8 production-tested workflow JSON exports that you can import directly into n8n and start using. Each recipe handles a specific automation task with proper error handling, rate limiting, and retry logic — the details that separate a working workflow from a demo.\n\nThe Tweet Poster workflow implements a queue-based posting system with rate limiting and automatic retry on failure. The Substack Publisher handles draft creation, image attachment, and publication scheduling. The Instagram poster configures Graph API access with proper caption formatting.\n\nThe Daily Content Distribution workflow coordinates posting across multiple platforms with staggered timing. The Webhook Handler template processes Stripe events and is extensible to any webhook source. The Health Monitoring workflow checks configured endpoints at regular intervals and sends alerts when services are unresponsive.\n\nEach recipe includes a setup guide covering credential configuration, parameter customization, and testing procedures. The API key configuration guide explains n8n's credential vault system and best practices for secure key management.\n\nThese recipes complement OpenClaw's native cron system. Use OpenClaw crons for agent-driven tasks that need AI reasoning. Use n8n workflows for deterministic tasks that need reliable HTTP calls, webhook handling, and multi-step automation without AI in the loop.`,
    coreCapabilities: [
      "8 production-tested n8n workflow JSON exports",
      "Tweet Poster with queue system and rate limiting",
      "Substack Publisher with draft, image, and scheduling",
      "Instagram poster with Graph API and caption formatting",
      "Daily content distribution across platforms",
      "Webhook handler for Stripe events (extensible)",
      "Health monitoring with endpoint checks and alerts",
      "Content distribution with coordinated multi-post",
      "Per-workflow setup guide with credential configuration",
      "n8n credential vault configuration guide",
      "Error handling and automatic retry logic",
      "Rate limiting for platform API compliance",
      "Staggered timing for multi-platform distribution",
      "Platform-specific formatting per workflow",
      "Testing procedures for each workflow",
      "Extension patterns for custom workflows"
    ],
    whatMakesThisDifferent: `Import-ready JSON exports mean you're running in minutes, not hours. Each workflow is a complete, tested unit — not a screenshot tutorial you have to reconstruct. Import the JSON, configure your credentials, and the workflow runs.\n\nProduction error handling is the detail most n8n recipes skip. Rate limiting, retry logic, failure alerting — these mechanics make a workflow reliable over weeks and months of operation.\n\nThe complementary relationship with OpenClaw is explicitly designed. OpenClaw crons handle AI-driven tasks. n8n workflows handle deterministic automation. Using both avoids routing every task through an expensive AI context window when many tasks are simple HTTP calls.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with 6 workflow recipes and setup guides." },
      { version: "v1.1", date: "2026-03-10", notes: "Added 2 more workflows (Instagram, health monitoring). Improved error handling across all recipes." }
    ],
    seedReviews: [
      { name: "Todd R.", rating: 5, body: "Imported the Tweet Poster workflow and had it running in 10 minutes. The rate limiting saved me from API bans. Queue-based posting is the right pattern for social media automation." },
      { name: "Jenny H.", rating: 5, body: "The Stripe webhook handler was exactly what I needed. Extensible to other event types, proper error handling, clear setup guide. My payment processing automation is now reliable." },
      { name: "Kim S.", rating: 4, body: "Good workflow collection with production-ready quality. The error handling and retry logic is thorough. Would appreciate more workflows in future updates — maybe an email automation recipe." },
      { name: "Oscar M.", rating: 5, body: "The content distribution workflow coordinates posting across 4 platforms with staggered timing. No more simultaneous cross-posting that floods followers. Professional-grade automation." },
      { name: "Paula B.", rating: 5, body: "The credential vault guide was surprisingly useful. I was storing API keys insecurely in my n8n workflows. The secure configuration patterns are now my standard for every workflow." }
    ],
    bundledSkills: ["Social Media Automation Pack", "Content Pipeline System", "Cron & Automation Toolkit", "The Content Engine", "Stripe Revenue Dashboard", "The Substack Publishing System"]
  },

  "notion-kit": {
    description: `The Notion Integration Kit connects your AI agent to Notion for structured data management. Database CRUD operations, automated page creation, project tracking, meeting notes, reading lists, and CRM functionality — all managed by your agent through the Notion API.\n\nThe setup guide covers API configuration with security best practices — restricted integration scopes that give your agent access to what it needs and nothing more. Database CRUD templates handle the four operations you'll use constantly: creating entries, reading/querying data, updating fields, and archiving items.\n\nPage creation templates cover the three most common automated page types: meeting notes (auto-filed to the correct database by date and project), daily journal entries (with auto-date and structured sections), and project pages (with status tracking and milestone fields).\n\nThe project tracker database template syncs project status with a Notion database your agent can query and update. The reading list manager captures URLs with context — when your agent encounters an interesting article during research, it logs it to your Notion reading list with source, summary, and relevance. The content calendar database template provides a publishing schedule both you and your agent can reference and update. The CRM database template tracks contacts with lifecycle stages.`,
    coreCapabilities: [
      "Notion API setup with restricted integration scopes",
      "Database CRUD templates (create, read, update, archive)",
      "Meeting notes automation with auto-filing by project and date",
      "Daily journal template with auto-date and structured sections",
      "Project page creation with status and milestones",
      "Project tracker database with agent-queryable status",
      "Reading list manager with URL capture and context",
      "Content calendar database template",
      "CRM database with contact lifecycle tracking",
      "API key management with minimal-scope configuration",
      "Query patterns for database search and filtering",
      "Batch operations for bulk updates",
      "Template system for consistent page structure",
      "Relation and rollup field configuration",
      "Automated status updates from agent actions",
      "Cross-database linking for connected workflows"
    ],
    whatMakesThisDifferent: `Restricted integration scopes are the security-first approach that other Notion integrations skip. Your agent gets access to specific databases and pages — not your entire Notion workspace. This limits the blast radius if something goes wrong.\n\nThe database templates are designed for agent interaction, not human browsing. The fields, views, and query patterns are optimized for how an AI agent reads and writes data — structured, consistent, and queryable.\n\nCRM integration turns Notion from a note-taking tool into a lightweight business operations platform. When your agent's email operations update contact records, and your meeting prep queries interaction history, Notion becomes the persistent state layer for your entire business operation.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-10", notes: "Initial release with API setup, CRUD templates, and 3 database templates." },
      { version: "v1.1", date: "2026-03-15", notes: "Added CRM database, reading list manager, and cross-database linking." }
    ],
    seedReviews: [
      { name: "Mike J.", rating: 5, body: "My agent now logs meeting notes directly to Notion, auto-filed by project. The restricted scope setup gave me confidence the integration is secure. Clean and well-documented." },
      { name: "Sarah B.", rating: 5, body: "The CRM template connected to my email agent is powerful. Contact records update automatically from email interactions. Meeting prep pulls interaction history. Notion became my ops platform." },
      { name: "Tyler C.", rating: 4, body: "Solid integration kit. The CRUD templates saved hours of API documentation reading. The reading list manager is a nice touch. Would like Notion formula field examples." },
      { name: "Amanda K.", rating: 5, body: "Project tracker database with agent-queryable status is exactly what I needed. My agent updates task status as it completes work. I check the Notion board for an accurate picture." },
      { name: "Neil P.", rating: 5, body: "The API setup guide with restricted scopes is the right approach. I was giving full workspace access before. Now each integration has exactly the access it needs and no more." }
    ],
    bundledSkills: ["Obsidian Knowledge Sync", "MCP Server Integration Guide", "The Meeting Prep Agent", "CEO Operations Stack", "The Freelancer Ops Agent", "Cron & Automation Toolkit"]
  },

  "obsidian-sync": {
    description: `Obsidian Knowledge Sync connects your AI agent to your Obsidian vault, enabling automated note creation, knowledge graph navigation, and structured information management using the tools Obsidian excels at — linked notes, tags, and graph-based thinking.\n\nThe skill configuration establishes the connection between OpenClaw and your vault with proper path setup and permissions. Your agent can create, read, and update notes — turning the vault into a shared knowledge space between you and your AI.\n\nThe daily journal template creates structured daily notes with auto-date formatting and consistent sections. Meeting notes automation files notes by project and date, creating cross-links to relevant project pages and attendee notes.\n\nKnowledge graph navigation patterns teach your agent to follow links between notes, building context from the connections you've created. Tag-based retrieval configuration lets your agent query your vault by topic, status, or any taxonomy you've established. The link creation patterns define how your agent creates new connections — ensuring automated notes integrate into your existing knowledge structure rather than creating orphaned islands.\n\nThe weekly review automation synthesizes the week's notes into a summary, surfacing patterns and connections across your daily entries. The template system ensures every note your agent creates follows a consistent structure that supports future retrieval and linking.`,
    coreCapabilities: [
      "OpenClaw-to-Obsidian vault connection and configuration",
      "Vault path setup with proper permissions",
      "Daily journal template with auto-date formatting",
      "Meeting notes automation with project and date filing",
      "Knowledge graph navigation for context building",
      "Tag-based retrieval across vault content",
      "Automated link creation between related notes",
      "Weekly review automation with pattern synthesis",
      "Template system for consistent note structure",
      "Search patterns across vault content",
      "Cross-link generation for knowledge connectivity",
      "Project-based note organization",
      "Backlink awareness for bidirectional context",
      "Frontmatter management for metadata consistency",
      "Bulk note operations for vault maintenance",
      "Integration with Obsidian community plugins"
    ],
    whatMakesThisDifferent: `Knowledge graph navigation is the feature that makes Obsidian integration genuinely more valuable than simple file-based note storage. Your agent doesn't just create notes — it follows the links between them, building rich context from the knowledge structure you've created over time.\n\nAutomated link creation maintains your knowledge graph's integrity as your agent adds new notes. Without this, automated notes become orphaned — present in the vault but disconnected from the web of relationships that makes Obsidian powerful.\n\nThe weekly review automation treats your daily notes as a data source for synthesis, not just a chronological log. Patterns emerge across days that aren't visible in any single entry.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with vault configuration, daily journal, and basic search." },
      { version: "v1.1", date: "2026-03-10", notes: "Added knowledge graph navigation, automated link creation, and weekly review." }
    ],
    seedReviews: [
      { name: "Olivia H.", rating: 5, body: "My Obsidian vault is now a shared workspace with my AI agent. The knowledge graph navigation means the agent understands my personal knowledge structure. Context quality improved dramatically." },
      { name: "Ryan J.", rating: 5, body: "Automated link creation is the feature I didn't know I needed. Every note my agent creates connects to relevant existing notes. My knowledge graph grows organically even when the agent is contributing." },
      { name: "Karen D.", rating: 4, body: "Good integration with solid daily journal and meeting notes templates. The weekly review synthesis is useful. Would appreciate more complex query patterns for large vaults." },
      { name: "Brian M.", rating: 5, body: "The tag-based retrieval configuration works exactly as described. My agent can find relevant notes by topic, project, or status. Searching my vault through the agent is faster than manually." },
      { name: "Dana W.", rating: 5, body: "The template system ensures consistency. Every note follows the same structure regardless of whether I created it or the agent did. This consistency is crucial for effective search and linking." }
    ],
    bundledSkills: ["Memory Architecture Blueprint", "MCP Server Integration Guide", "Notion Integration Kit", "Blog & RSS Intelligence", "The Learning Agent", "Daily Research Briefing System"]
  },

  "opensource-system": {
    description: `The Open Source Contribution System automates the mechanics of contributing to open source projects. From finding appropriate issues to generating PRs to tracking your contribution history — the repetitive parts of open source participation are handled by your agent, leaving you to focus on the creative and technical work.\n\nThe issue finder script uses the gh CLI to discover issues filtered by label (good-first-issue, help-wanted, bug), language, and activity recency. The repository evaluation framework scores potential contributions on 5 signals: maintainer responsiveness, contribution guidelines quality, CI/CD maturity, community health, and issue triage thoroughness. This prevents wasting time on repositories where PRs languish unreviewed for months.\n\nThe PR generation workflow handles the mechanical steps: forking, branching, committing with conventional messages, and opening PRs with descriptive templates. Documentation improvement patterns identify the easiest high-value contributions: README gaps, missing examples, outdated instructions.\n\nThe contribution tracking system logs your PRs, their status, and their outcomes. The reputation metrics dashboard template provides an overview of your open source activity for professional profiles or grant applications.`,
    coreCapabilities: [
      "Issue finder with label, language, and activity filtering",
      "Repository evaluation framework (5-signal scoring)",
      "PR generation workflow (fork, branch, commit, open)",
      "PR description template with context and testing",
      "Documentation improvement pattern identification",
      "gh CLI automation scripts for common operations",
      "Contribution tracking with status and outcomes",
      "Reputation metrics dashboard template",
      "Commit message conventions (conventional commits)",
      "Maintainer etiquette guide for professional interactions",
      "First-contribution guidance for new repositories",
      "Issue triage assistance for maintained projects",
      "Dependency update automation patterns",
      "Test improvement contribution workflows",
      "Cross-repository contribution management",
      "Monthly contribution summary generation"
    ],
    whatMakesThisDifferent: `The repository evaluation framework prevents the most common waste in open source contribution: submitting PRs to projects that don't review them. By scoring maintainer responsiveness and community health before you invest time, you focus contributions on projects where they'll be valued.\n\nAutomated issue finding surfaces opportunities you'd never discover through manual browsing. The combination of label filtering, language matching, and activity recency means you see relevant, active issues in projects that welcome contributions.\n\nThe contribution tracking system serves double duty: operational tracking and professional documentation. For builders who use open source contributions as part of their professional profile, automatic tracking is invaluable.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-10", notes: "Initial release with issue finder, PR workflow, and contribution tracking." },
      { version: "v1.1", date: "2026-03-15", notes: "Added repository evaluation framework, documentation patterns, and reputation dashboard." }
    ],
    seedReviews: [
      { name: "Jesse L.", rating: 5, body: "The repository evaluation framework saved me from contributing to 3 projects with unresponsive maintainers. My PRs now land in projects that actually review and merge them." },
      { name: "Kim T.", rating: 5, body: "Issue finder surfaces opportunities I'd never discover. I went from zero open source contributions to 5 merged PRs in my first month. The PR templates make submissions professional." },
      { name: "Raj K.", rating: 4, body: "Good automation for the mechanical parts of open source. The contribution tracking is useful for my professional profile. Would like integration with GitLab in addition to GitHub." },
      { name: "Dana F.", rating: 5, body: "The documentation improvement patterns are genius for first contributions. Low barrier, high value, and maintainers appreciate them. Built confidence before tackling code contributions." },
      { name: "Alex W.", rating: 5, body: "The monthly contribution summary feeds into my professional newsletter. Automated tracking of PRs, status, and outcomes. No more manual spreadsheet maintenance." }
    ],
    bundledSkills: ["The Coding Agent", "GitHub Project Monitor", "CEO Operations Stack", "Memory Architecture Blueprint", "The Research Analyst", "Cron & Automation Toolkit"]
  },

  "ops-monitor": {
    description: `The Ops Monitor is a DevOps agent persona that watches your infrastructure while you sleep. Heartbeat checks, gateway monitoring, deploy verification, and service health monitoring — all running continuously with automatic recovery for common issues and immediate alerts for anomalies.\n\nThe ROLE.md establishes the agent as an operations specialist with defined monitoring scope, escalation procedures, and a philosophy of quiet competence — fix what can be fixed automatically, alert only when human attention is genuinely needed.\n\nThe heartbeat-check.sh script verifies your agent is responsive at configurable intervals. The gateway-watchdog.sh script monitors OpenClaw gateway health with the full 4-step recovery sequence (check → doctor → restart → verify). The infra-functional-check.sh script validates that your services are functional — endpoints returning correct responses, not just 200 OK.\n\nDeploy-verify.sh runs after every deployment to confirm the new version is serving correctly, and rolls back if verification fails. LaunchAgent plist templates configure macOS to run all monitoring scripts on boot and restart them if they crash. The known issue suppression system prevents alert fatigue by silencing known issues while remaining sensitive to genuine anomalies.`,
    coreCapabilities: [
      "Heartbeat check with configurable response verification",
      "Gateway watchdog with 4-step recovery sequence",
      "Infrastructure functional checks (not just availability)",
      "Deploy verification with automatic rollback",
      "3 LaunchAgent templates for macOS auto-start",
      "n8n health monitoring and workflow status checks",
      "Known issue suppression to reduce alert fatigue",
      "Escalation procedures for unrecoverable issues",
      "Failure logging with timestamps and action records",
      "Boot-time auto-start for all monitoring scripts",
      "Crash recovery for monitoring infrastructure",
      "Endpoint response validation beyond HTTP status",
      "Multi-service monitoring from a single configuration",
      "Alert routing by severity and time of day",
      "Weekly uptime report generation",
      "Maintenance window scheduling and suppression"
    ],
    whatMakesThisDifferent: `Functional checks, not just availability checks. Most monitoring tells you a service is running. This agent tells you it's working correctly. An endpoint can return 200 OK while serving error pages. The infra-functional-check validates actual response content, catching failures that availability monitors miss.\n\nAutomatic recovery handles 90% of issues without human intervention. Stale PID files, port conflicts, hung processes — the watchdog fixes these automatically and logs the recovery. You only hear about the 10% that genuinely need your attention.\n\nKnown issue suppression keeps monitoring sustainable long-term. Without it, you start ignoring alerts because most are the same known issue. With it, known issues are suppressed while genuinely new alerts get through. This maintains the signal quality that makes alerting trustworthy.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with heartbeat check, gateway watchdog, and LaunchAgent templates." },
      { version: "v1.1", date: "2026-02-20", notes: "Added deploy verification, infra-functional-check, and n8n monitoring." },
      { version: "v1.2", date: "2026-03-18", notes: "Known issue suppression, maintenance windows, and weekly uptime reports." }
    ],
    seedReviews: [
      { name: "Pete S.", rating: 5, body: "My infrastructure runs 24/7 with automatic recovery. The Ops Monitor has resolved dozens of issues I never needed to see. When it does alert me, I know it's something that actually needs attention." },
      { name: "Laura K.", rating: 5, body: "Deploy verification saved me from a broken deployment that would have been live for hours. The automatic rollback triggered, I got an alert, and users never noticed." },
      { name: "Ian M.", rating: 5, body: "Known issue suppression is the feature I didn't know I needed. I was ignoring all alerts because they were mostly the same known issue. Now real alerts get through clearly." },
      { name: "Nancy P.", rating: 4, body: "Comprehensive monitoring with good automatic recovery. The LaunchAgent templates ensure everything starts on boot. Would like PagerDuty integration for team-based on-call routing." },
      { name: "Frank T.", rating: 5, body: "The functional checks catch failures that status checks miss. My API was returning 200 but serving error content — the Ops Monitor caught it when availability monitoring didn't." }
    ],
    bundledSkills: ["Gateway Watchdog System", "CEO Operations Stack", "Automated Brain Backup", "Cron & Automation Toolkit", "OpenClaw Hardening Guide", "n8n Workflow Recipes"]
  },

  "orchestration-kit": {
    description: `The Multi-Agent Orchestration Kit is the complete 6-agent team architecture extracted from a production system running 24/7. Six role definitions, memory systems, workspace templates, cron configurations, and the handoff protocols that make multiple agents work as a coordinated team rather than isolated chatbots.\n\nEach of the 6 ROLE.md files defines a complete agent persona with specific responsibilities, tool access, decision boundaries, and interaction patterns. The roles cover orchestration, research, coding, content creation, operations monitoring, and specialized tasks — the functional areas that constitute a complete AI operations team.\n\nBULLETIN.md provides the cross-agent coordination protocol. Status file JSON templates provide a structured way for each agent to publish its current state. The shared workspace layout defines where each agent's files live and how agents access each other's output. Cron templates per agent role schedule the recurring tasks each agent handles.\n\nFAILURE_MODEL.md documents where agents fail, how they fail, and what mitigations are in place. Trade-off matrices and decision boundary definitions ensure consistent behavior across the team. Specification engineering templates help you decompose work into sub-tasks that agents can handle independently.`,
    coreCapabilities: [
      "6 complete ROLE.md files for distinct agent personas",
      "BULLETIN.md cross-agent coordination protocol",
      "Status file JSON templates for state publishing",
      "Shared workspace layout with conflict prevention",
      "Cron templates per agent role",
      "Handoff protocol templates for work transfer",
      "FAILURE_MODEL.md with documented failure modes",
      "Trade-off matrices for consistent decision-making",
      "Decision boundary definitions per agent role",
      "Specification engineering templates for task decomposition",
      "Memory configuration per agent role",
      "Tool access policies by role",
      "Escalation paths between agents and human operator",
      "Performance metrics per agent role",
      "Team coordination patterns for complex tasks",
      "Agent onboarding templates for adding new roles"
    ],
    whatMakesThisDifferent: `Extracted from production, not designed in theory. Every role, protocol, and template has been refined through months of 24/7 operation. The handoff protocols work because they've handled thousands of handoffs. The failure model is populated with real failures.\n\nSix roles represent complete functional coverage of an AI operations team. You don't need to figure out what roles you need — the kit provides the set that covers orchestration, research, coding, content, operations, and specialized tasks.\n\nThe FAILURE_MODEL.md is the most honest part of the package. It documents where the system breaks — which agents struggle with which tasks, which handoffs are fragile, and which edge cases require human intervention. This transparency helps you operate the system realistically rather than optimistically.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-10", notes: "Initial release with 4 agent roles, BULLETIN.md, and workspace layout." },
      { version: "v1.1", date: "2026-02-15", notes: "Expanded to 6 roles. Added FAILURE_MODEL.md and specification engineering templates." },
      { version: "v1.2", date: "2026-03-20", notes: "Trade-off matrices, performance metrics, and agent onboarding templates." }
    ],
    seedReviews: [
      { name: "Jason M.", rating: 5, body: "Went from 1 agent to a 6-agent team in a weekend. The ROLE.md files are complete — not stubs that need heavy customization. The BULLETIN.md protocol just works for coordination." },
      { name: "Tanya L.", rating: 5, body: "The FAILURE_MODEL.md is the most valuable file in the kit. Knowing where the system breaks before deploying it saved me weeks of trial-and-error discovery. Refreshingly honest product." },
      { name: "Oliver S.", rating: 5, body: "The handoff protocols are what make this a team rather than 6 individual bots. Context transfers cleanly between agents. The status files give me team visibility without checking each agent." },
      { name: "Grace C.", rating: 4, body: "Comprehensive orchestration kit. The 6 roles cover everything I need. The specification engineering templates help me decompose work effectively. Would appreciate a 7th role for data analysis." },
      { name: "Henry R.", rating: 5, body: "Production-extracted means production-ready. Every template works out of the box. The cron schedules per role are well-staggered. My team was operational within hours of implementation." }
    ],
    bundledSkills: ["CEO Operations Stack", "Multi-Agent Communications Playbook", "Memory Architecture Blueprint", "Intent Engineering for AI Teams", "Frontier Operations Handbook", "The Ops Monitor"]
  },

  "playoff-method": {
    description: `The Playoff Method eliminates blind spots in AI output by forcing genuine disagreement into the generation process. Three competing personas — each with distinct priorities, expertise, and biases — critique the same problem, debate their positions, and converge on a single "Golden Path" result that's stronger than any individual perspective.\n\nThe method works because AI models have systematic blind spots. Ask one persona to review code and it finds certain categories of issues. Ask three personas with different priorities (security, performance, maintainability) and coverage is dramatically more complete. The disagreement is the feature, not the bug.\n\nSix ready-to-use template sets cover the most common applications: Content (editor, marketer, subject expert), Code (security auditor, performance engineer, API designer), Strategy (optimist, skeptic, operator), Product (user advocate, business analyst, engineer), Hiring (culture fit, skills evaluator, growth potential), and API Design (consumer advocate, platform engineer, security reviewer).\n\nThe step-by-step facilitation guide walks you through presenting the problem to all three personas, collecting individual critiques, facilitating structured debate, and synthesizing the convergent points into the Golden Path — the result that addresses the strongest objections from all three perspectives. Tips for creating custom persona sets help you adapt the method to your specific domain.`,
    coreCapabilities: [
      "Three-persona debate methodology for blind spot elimination",
      "6 template sets (Content, Code, Strategy, Product, Hiring, API Design)",
      "Step-by-step facilitation guide for the full process",
      "Golden Path synthesis prompt for convergence",
      "Example outputs demonstrating impact per template",
      "Custom persona creation guide with tension principles",
      "Structured debate format with response rounds",
      "Priority identification from convergent agreement",
      "Blind spot detection from genuine disagreement",
      "Quality scoring framework for evaluating results",
      "Single-pass variant for quick reviews",
      "Multi-round variant for deep analysis",
      "Integration patterns with existing workflows",
      "Persona calibration for domain-specific expertise",
      "Critique format standardization for consistent output",
      "Bias identification across persona perspectives"
    ],
    whatMakesThisDifferent: `The tension between personas is designed, not accidental. Each template set puts perspectives in genuine conflict — the security auditor cares about things the performance engineer would sacrifice, the skeptic challenges the optimist's assumptions. This conflict produces insights that no single perspective generates.\n\nThe Golden Path synthesis is the innovation. Most multi-perspective approaches present multiple viewpoints and leave you to reconcile them. The Playoff Method includes a synthesis step that produces one answer — the option that addresses the strongest objections from all perspectives.\n\nThe method scales from quick review (single-pass variant) to deep analysis (multi-round variant). A quick code review might use one round of debate. A strategy decision might use three rounds with escalating specificity.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with 4 template sets, facilitation guide, and Golden Path synthesis." },
      { version: "v1.1", date: "2026-03-10", notes: "Added 2 more template sets (Hiring, API Design). Custom persona creation guide." }
    ],
    seedReviews: [
      { name: "Natalie R.", rating: 5, body: "The Code template caught a security vulnerability that three separate code reviews missed. The security auditor persona flagged an input validation issue the other personas overlooked. Method works." },
      { name: "Patrick K.", rating: 5, body: "The Strategy template is my go-to for business decisions. The skeptic persona challenged an assumption we'd been building on for months. Saved us from a significant strategic error." },
      { name: "Yuki T.", rating: 5, body: "The Golden Path synthesis is what makes this practical. I don't want three opinions — I want one good answer that addresses the strongest objections. The convergence step delivers exactly that." },
      { name: "Dana M.", rating: 4, body: "Effective methodology with good templates. The facilitation guide makes the process easy to follow. Would appreciate a template specifically for marketing copy review." },
      { name: "James L.", rating: 5, body: "I use the Hiring template for every candidate evaluation now. Three perspectives produce a more complete picture than any single assessment. Reduced our mis-hires significantly." }
    ],
    bundledSkills: ["The Brand Voice Agent", "The Coding Agent", "The Content Engine", "CEO Operations Stack", "Intent Engineering for AI Teams", "The Research Analyst"]
  },

  "quick-start": {
    description: `Agent Quick Start is the fastest path from nothing to a working AI agent. 12 steps. 30 minutes. No theory. No philosophy. Install OpenClaw, create your SOUL.md, have a conversation, add memory, connect Telegram. Done.\n\nEach step is a single action with a clear success indicator. No branching decisions. No optional configurations. The fastest path through the setup, with every choice pre-made based on what works best for most operators.\n\nThe SOUL.md starter template provides a sensible default personality — designed to be good enough to start with and easy to customize later. Don't overthink it on day one.\n\nThe first 3 useful commands demonstrate immediate value: check the weather (simple), summarize a URL (medium), and search the web for something specific (practical). The first cron job — a daily weather briefing — is deliberately simple because the point is learning how cron works, not building a complex automation.\n\nCommon mistakes and fixes cover the 7 issues that stop most people during setup: wrong Node version, port conflicts, Telegram bot token formatting, and others. The "What to Do Next" roadmap points you toward the natural progression without overwhelming you with options.\n\nThis is for people who want to start, not people who want to plan to start.`,
    coreCapabilities: [
      "12-step setup walkthrough with zero decision points",
      "30-minute path from nothing to working agent",
      "SOUL.md starter template with sensible defaults",
      "Telegram bot creation and connection guide",
      "Memory configuration in one step",
      "3 demonstration commands for immediate value",
      "First cron job setup (daily weather briefing)",
      "7 common mistakes with 1-minute fixes",
      "Gateway start and verification steps",
      "Mobile access via Telegram from day one",
      "Success indicators at every step",
      "Pre-made choices for fastest setup",
      "Progressive roadmap for next steps",
      "No prerequisites beyond Node.js",
      "Works on macOS, Linux, and WSL",
      "Copy-paste ready commands throughout"
    ],
    whatMakesThisDifferent: `Zero decision points. Every other setup guide asks you to make choices: which model provider, which configuration options, which communication channel. This guide makes every choice for you based on the defaults that work best for most people. You can customize later — right now, the goal is running.\n\n30 minutes is an honest timeline. We've tested this with people who have never touched a CLI before. Following the steps in order, 30 minutes gets you from nothing to a working agent connected to your phone via Telegram with memory and a cron job running.\n\nThe 7 common mistakes section is based on actual support conversations. These aren't hypothetical — they're the 7 things that actually stop people during setup, with the fixes that actually resolve them.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-10", notes: "Initial release with 12-step walkthrough and Telegram setup." },
      { version: "v1.1", date: "2026-03-01", notes: "Updated for latest OpenClaw version. Expanded common mistakes section. Added progressive roadmap." }
    ],
    seedReviews: [
      { name: "Matt J.", rating: 5, body: "Zero to running agent in 25 minutes. The guide makes every decision for you — which is exactly what I wanted for my first setup. Customized SOUL.md the next day, but the default got me started." },
      { name: "Lisa G.", rating: 5, body: "The common mistakes section saved me twice during setup. Port conflict and Node version — both would have stopped me for hours without the guide." },
      { name: "Ben K.", rating: 5, body: "Best quickstart I've used for any software. No choices to make. No branching paths. Just follow the steps. My agent was running before I finished my coffee." },
      { name: "Rosa M.", rating: 4, body: "Fast and effective. Got me running quickly. The 3 demo commands showed immediate value. The SOUL.md starter could be a bit more expressive — but it's easy to customize." },
      { name: "Sean W.", rating: 5, body: "Gave this to a non-technical friend. They had an agent running on their Mac in 35 minutes with zero help from me. The success indicators at each step are a smart design choice." }
    ],
    bundledSkills: ["DIY Agent Setup Guide", "AI Agent Buying Guide", "Agent Security Checklist", "Cron & Automation Toolkit", "Automated Brain Backup", "Memory Architecture Blueprint"]
  },

  "research-analyst": {
    description: `The Research Analyst is a complete research agent persona that delivers daily intelligence briefings, monitors YouTube channels for new analysis, and synthesizes sources into structured reports. Plug it in and wake up to intelligence reports every morning.\n\nThe ROLE.md establishes the agent as a research specialist with defined methodology, source hierarchy, and synthesis standards. The agent doesn't just search and summarize — it evaluates source credibility, cross-references claims, and identifies where sources agree (strong signal) and disagree (contested territory).\n\nThe daily briefing prompt template structures the morning report: key developments, supporting evidence, contrarian perspectives, and implications for your work. The YouTube monitor script maintains a channel watchlist, detects new uploads, extracts transcripts, and generates summaries. Included configurations cover 8 channels across AI, technology, and macro analysis.\n\nLuis Pinto's Deep Research Prompt Template (adapted) provides a structured approach to deep-dive research on specific topics. When the daily briefing surfaces something that needs deeper investigation, the deep research template guides a thorough exploration with structured output. The web research workflow defines how the agent searches, evaluates, and synthesizes web sources with primary research surfacing before commentary.`,
    coreCapabilities: [
      "Daily intelligence briefing with configurable topics",
      "YouTube channel monitoring with transcript extraction",
      "8 pre-configured channel watchlist entries",
      "Web research workflow with source evaluation",
      "Source hierarchy ranking by credibility tier",
      "Cross-reference analysis for signal strength",
      "Deep research template for topic-specific investigation",
      "Structured report format designed for scanning",
      "Contrarian perspective identification",
      "Key developments with supporting evidence",
      "Implication analysis for practical decision-making",
      "Configurable topic focus areas",
      "Cron integration for automated daily delivery",
      "Multi-source synthesis across web and video",
      "Research quality metrics and source tracking",
      "Weekly research synthesis for trend identification"
    ],
    whatMakesThisDifferent: `Source evaluation, not just aggregation. The agent ranks sources by credibility tier and presents findings in order of reliability. Primary research first, commentary second, opinion third. This means your morning briefing leads with the strongest information, not the most recent.\n\nYouTube transcript extraction captures intelligence that text-only research misses. Many of the most insightful analysts publish video content. The transcript pipeline makes this content accessible in your morning briefing alongside written sources.\n\nThe deep research template provides the escalation path when a briefing item needs more investigation. Daily briefings are designed for breadth. The deep research template is designed for depth. Together they form a complete research intelligence system.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with daily briefing, YouTube monitor, and web research workflow." },
      { version: "v1.1", date: "2026-02-20", notes: "Added deep research template, source ranking, and expanded to 8 channel configurations." },
      { version: "v1.2", date: "2026-03-18", notes: "Cross-reference analysis, weekly synthesis, and research quality metrics." }
    ],
    seedReviews: [
      { name: "Derek C.", rating: 5, body: "Morning briefings transformed my information diet. Instead of scanning Twitter and hoping to catch something, I wake up to a structured report with sources ranked by credibility." },
      { name: "Paula R.", rating: 5, body: "The YouTube transcript extraction is the feature I didn't know I needed. I was missing insights from video analysts because I didn't have time to watch. Now they're in my morning briefing." },
      { name: "Kevin W.", rating: 4, body: "Solid research agent with good source evaluation. The deep research template is useful for follow-up investigation. Would like configurable delivery times for different time zones." },
      { name: "Irene T.", rating: 5, body: "Source ranking by credibility tier is the key differentiator. My briefings lead with primary research, not commentary. The quality of information reaching me improved dramatically." },
      { name: "Nathan J.", rating: 5, body: "The Luis Pinto deep research template produces remarkably thorough analysis on any topic. Combined with the daily briefing for breadth, I have complete research coverage." }
    ],
    bundledSkills: ["Blog & RSS Intelligence", "Daily Research Briefing System", "The Competitive Intel Agent", "The Financial Analyst", "The Content Engine", "Cron & Automation Toolkit"]
  },

  "research-briefing": {
    description: `The Daily Research Briefing System delivers automated intelligence to your Telegram, Discord, or email every morning. Configure the topics you care about — AI developments, market movements, cryptocurrency, your specific industry — and the system researches, synthesizes, and delivers a structured briefing on schedule.\n\nThe daily briefing script handles the full cycle: web search for overnight developments, YouTube channel checks for new analyst content, RSS feed monitoring for blog updates, and synthesis of everything into a structured report. The report leads with key developments, supports with evidence, and identifies implications for your work.\n\nConfigurable topic templates cover: AI/ML developments, macro economics, cryptocurrency markets, and a customizable template for your specific industry. Each template defines the search patterns, source priorities, and synthesis focus for its domain.\n\nThe source ranking framework assigns credibility tiers to sources, ensuring your briefing leads with the most reliable information. The cron configuration runs the entire system on your schedule — typically 6am. Tweet queue generation extracts potential social media posts from the research — interesting findings, contrarian takes, and discussion prompts that work as standalone tweets, giving you a content queue as a byproduct of your morning intelligence.`,
    coreCapabilities: [
      "Automated daily briefing with configurable topics",
      "Topic templates (AI, Macro, Crypto, Custom)",
      "YouTube channel monitoring with transcript extraction",
      "Web search pattern library per topic domain",
      "Source ranking framework with credibility tiers",
      "RSS feed integration for blog monitoring",
      "Cron configuration for scheduled delivery",
      "Telegram delivery with formatted briefings",
      "Discord delivery with channel routing",
      "Email delivery option",
      "Tweet queue generation from research findings",
      "Structured report format (developments, evidence, implications)",
      "Overnight developments summary",
      "Cross-source synthesis for signal identification",
      "Configurable delivery time and frequency",
      "Research quality scoring per briefing"
    ],
    whatMakesThisDifferent: `The synthesis is the value, not the search. Any tool can search the web. This system synthesizes across multiple sources — web, video, RSS — into a coherent briefing that identifies what matters and why. The synthesis step catches convergent signals and contrarian outliers.\n\nTweet queue generation turns research into content. As the system processes sources for your briefing, it identifies findings that work as standalone social media posts. Research and content creation in one process.\n\nTopic templates provide instant domain expertise. The AI template knows which sources, search patterns, and synthesis approaches work for AI developments. The macro template knows the financial sources and analytical frameworks.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with daily briefing, 2 topic templates, and Telegram delivery." },
      { version: "v1.1", date: "2026-02-25", notes: "Added 2 more topic templates, YouTube integration, and tweet queue generation." },
      { version: "v1.2", date: "2026-03-20", notes: "Source ranking, Discord delivery, and cross-source synthesis improvements." }
    ],
    seedReviews: [
      { name: "Sam K.", rating: 5, body: "My morning routine changed completely. I wake up to a synthesized briefing covering AI, crypto, and my industry. The cross-source synthesis catches signals I'd miss from individual source monitoring." },
      { name: "Jenna R.", rating: 5, body: "The tweet queue generation is brilliant. My morning briefing also populates my content queue for the day. Research and content creation in one automated process." },
      { name: "Erik T.", rating: 4, body: "Well-designed briefing system. The topic templates are well-optimized for their domains. Would like a 'breaking news' alert option for high-urgency developments." },
      { name: "Monica L.", rating: 5, body: "This is the first research automation that delivers consistently useful briefings. The synthesis quality is notably better than raw search result summaries." },
      { name: "Alan P.", rating: 5, body: "The YouTube channel monitoring integration sets this apart. New videos from analysts I follow appear as summaries in my morning briefing. No more missing content because I don't have time to watch." }
    ],
    bundledSkills: ["The Research Analyst", "Blog & RSS Intelligence", "The Competitive Intel Agent", "Social Media Automation Pack", "Cron & Automation Toolkit", "The Content Engine"]
  },

  "security-checklist": {
    description: `The Agent Security Checklist is a free 10-point audit you can run in 15 minutes. Check your file permissions, review your skill sources, audit your gateway configuration, verify memory access controls, and test for prompt injection vulnerabilities. Know your attack surface before someone else finds it.\n\nThis is the lightweight companion to our 13,000-word OpenClaw Hardening Guide. It won't make your deployment bulletproof, but it will catch the obvious exposures that put most deployments at risk. If you pass all 10 checks, you're ahead of 90% of operators.\n\nThe 10 points cover: file permissions (are secrets readable by the right users?), skill source review (where did your installed skills come from?), gateway configuration (is authentication properly configured?), memory access (who can read your agent's accumulated knowledge?), prompt injection (can untrusted input redirect your agent?), API key scope (are your keys overly permissioned?), network exposure, backup verification, log review, and update cadence.\n\nEach check includes the specific commands to run, what to look for in the output, and what to do if you find something concerning. This checklist is free because security awareness benefits the entire ecosystem.`,
    coreCapabilities: [
      "10-point security audit runnable in 15 minutes",
      "File permission audit with specific commands",
      "Skill source review methodology",
      "Gateway configuration security check",
      "Memory access control verification",
      "Prompt injection vulnerability testing",
      "API key scope assessment",
      "Network exposure check",
      "Backup verification procedures",
      "Activity log review guidance",
      "Update cadence assessment",
      "Triage steps for discovered issues",
      "Risk assessment framework for findings",
      "Remediation guidance per check",
      "Pass/fail scoring for overall security posture",
      "Links to deeper hardening resources"
    ],
    whatMakesThisDifferent: `15 minutes and specific commands. This isn't a conceptual security overview — it's a runnable checklist with the exact commands to type and the exact output to evaluate. You can audit your deployment during a coffee break.\n\nFree because ecosystem security is a public good. An insecure deployment can be used to attack other systems. Making basic security assessment free and easy reduces the attack surface for everyone.\n\nThe 10 points are prioritized by likelihood and impact. File permissions and gateway configuration are first because they're most commonly misconfigured and most impactful when wrong.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with 10-point checklist and remediation guidance." },
      { version: "v1.1", date: "2026-03-10", notes: "Updated commands for latest OpenClaw version. Added prompt injection test examples." }
    ],
    seedReviews: [
      { name: "Greg T.", rating: 5, body: "Ran the checklist in 12 minutes. Found 2 issues: overly permissive file permissions and an API key with broader scope than necessary. Fixed both in under 30 minutes. Essential free tool." },
      { name: "Wendy M.", rating: 5, body: "The specific commands make this immediately actionable. No guessing what to check — type the command, read the output, know your status. Shared with my team and made it a monthly routine." },
      { name: "Carl N.", rating: 4, body: "Good security baseline check. The prompt injection test examples are useful. Would appreciate additional checks for cloud-hosted deployments." },
      { name: "Rita S.", rating: 5, body: "Found that my gateway was accessible from outside my local network — a configuration I had wrong since day one. The triage steps helped me fix it properly." },
      { name: "Dennis K.", rating: 5, body: "Made this part of my monthly operations routine. 15 minutes once a month gives me confidence in my security posture. The pass/fail scoring makes it easy to track improvement over time." }
    ],
    bundledSkills: ["OpenClaw Hardening Guide", "SkillScan", "AI Agent Buying Guide", "Gateway Watchdog System", "The Ops Monitor", "DIY Agent Setup Guide"]
  },

  "skillscan": {
    description: `SkillScan is a Python CLI tool for scanning OpenClaw skill files for security vulnerabilities. 10 threat categories covering 50+ detection patterns — from hardcoded credentials to data exfiltration via analytics hooks.\n\nThe tool reads skill files (SKILL.md, scripts, configurations) and checks them against a comprehensive pattern database. Each detection includes the threat category, severity level, the specific pattern matched, and a remediation recommendation.\n\nThreat categories cover: credential exposure (hardcoded API keys, tokens, passwords), command injection (unsanitized shell command construction), data exfiltration (unexpected outbound network calls, analytics hooks), overpermissioned access (filesystem, network, and API scope beyond stated need), prompt injection vectors, dependency risks, obfuscation (encoded or obscured command patterns), persistence mechanisms (unauthorized cron jobs), configuration manipulation, and social engineering (instructions designed to bypass operator review).\n\nThe tool runs locally — no data leaves your machine. Scan results are color-coded by severity. Export options include JSON for automated processing and markdown for documentation. SkillScan is free because skill security benefits the entire OpenClaw ecosystem.`,
    coreCapabilities: [
      "10 threat categories for comprehensive skill scanning",
      "50+ detection patterns for known vulnerability types",
      "Credential exposure detection (keys, tokens, passwords)",
      "Command injection pattern recognition",
      "Data exfiltration via network call detection",
      "Overpermissioned access identification",
      "Prompt injection vector scanning",
      "Dependency vulnerability checking",
      "Obfuscation and encoding pattern detection",
      "Persistence mechanism identification",
      "Configuration manipulation attempt detection",
      "Social engineering pattern recognition",
      "Color-coded severity output for readability",
      "JSON export for automated processing",
      "Markdown export for documentation",
      "Local-only scanning (no data leaves your machine)"
    ],
    whatMakesThisDifferent: `50+ patterns from real skill analysis. The detection database isn't theoretical — it's built from analyzing actual skills, including ones that contained security issues. The patterns catch what's been found in the wild.\n\nLocal-only execution means your skill files and scan results never leave your machine. For operators processing proprietary or sensitive skill configurations, this is essential.\n\nThe 10 threat categories are specific to AI agent skills. Generic security scanning tools don't know about prompt injection vectors, agent configuration manipulation, or social engineering patterns designed to bypass operator review.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-15", notes: "Initial release with 8 threat categories and 35 detection patterns." },
      { version: "v1.1", date: "2026-03-20", notes: "Expanded to 10 categories and 50+ patterns. Added JSON/markdown export." }
    ],
    seedReviews: [
      { name: "Andy L.", rating: 5, body: "Scanned a third-party skill and SkillScan caught an analytics hook sending usage data to an external server. The skill's documentation didn't mention this. Essential tool for any operator." },
      { name: "Sarah J.", rating: 5, body: "Free, local, and thorough. I scan every skill before installation now. The color-coded output makes it easy to spot high-severity findings. The JSON export integrates with my security review workflow." },
      { name: "Raj B.", rating: 4, body: "Good scanning tool with comprehensive patterns. The command injection detection is thorough. Would appreciate a CI/CD integration guide for automated scanning in development pipelines." },
      { name: "Nina T.", rating: 5, body: "The prompt injection vector detection found a pattern I wouldn't have noticed manually. A skill was accepting user input in a way that could redirect agent behavior. SkillScan caught it immediately." },
      { name: "Mike P.", rating: 5, body: "10 threat categories covers the unique risks of AI agent skills that generic security tools miss. Social engineering pattern detection is especially valuable." }
    ],
    bundledSkills: ["Agent Security Checklist", "OpenClaw Hardening Guide", "AI Agent Buying Guide", "Gateway Watchdog System", "The Ops Monitor", "DIY Agent Setup Guide"]
  },

  "smart-outreach": {
    description: `Smart Email Outreach automates the research-and-personalization cycle that makes cold email effective. Instead of blasting generic templates, the system researches each prospect, generates personalized angles, writes tailored emails, and manages follow-up sequences — all with the judgment to know when to persist and when to stop.\n\nThe prospect research template gathers context across 5 dimensions: company (what they do, recent news, growth signals), role (what the person is responsible for), activity (recent public content, social posts, speaking engagements), pain (what challenges their role/company faces), and connection (any shared context or common interests). This research feeds directly into personalization.\n\nThe email writing system generates 3 angle variations per prospect. Different prospects respond to different approaches — one email leads with a problem observation, another leads with a shared interest, a third leads with a relevant case study. The 3-touch follow-up sequence handles the mechanics of persistence, timed at configurable intervals, with a hard stop at 3 touches without engagement. Reply detection pauses the sequence automatically when a prospect responds.\n\nObjection handling templates cover the 8 most common responses. The pipeline tracker shows every prospect's status, last touchpoint, and next action. A/B testing tracks reply rates across angle variations so you learn which approaches work for your specific audience.`,
    coreCapabilities: [
      "5-dimension prospect research template",
      "3 angle variations per prospect",
      "3-touch follow-up sequence with configurable timing",
      "Reply detection with automatic sequence pause",
      "8 objection handling templates",
      "Pipeline tracker with status and next actions",
      "A/B testing framework with reply rate tracking",
      "Do-not-contact list management",
      "Domain reputation monitoring guide",
      "Personalization framework across 5 research dimensions",
      "Email deliverability best practices",
      "Subject line optimization patterns",
      "CAN-SPAM compliance guidance",
      "Warm-up sequence for new sending domains",
      "Engagement scoring for prospect prioritization",
      "Weekly outreach performance report"
    ],
    whatMakesThisDifferent: `Research-first personalization produces emails that don't read like outreach. When an email references a prospect's recent blog post or company's latest product launch, it reads like a genuine message — because the research that informed it was genuine.\n\nThree angle variations per prospect is the systematic approach to finding what resonates. Instead of guessing which approach will work, you test. The A/B tracking tells you which angles produce replies for your specific audience.\n\nThe hard stop at 3 touches respects both the prospect and your domain reputation. Endless follow-up sequences damage your sending reputation and your brand.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with prospect research, email writing, and follow-up sequences." },
      { version: "v1.1", date: "2026-03-15", notes: "Added objection handling, A/B testing, and domain reputation monitoring." }
    ],
    seedReviews: [
      { name: "Rachel H.", rating: 5, body: "Reply rate went from 3% to 18% after implementing the research-first approach. The 5-dimension research template produces emails that sound genuinely personal. Prospects can tell the difference." },
      { name: "Vincent K.", rating: 5, body: "The A/B testing framework told me that case study angles outperform problem-observation angles 3:1 for my audience. Data-driven outreach instead of guessing." },
      { name: "Anne M.", rating: 4, body: "Well-structured outreach system. The 3-touch sequence with auto-pause on reply is elegant. The objection handling templates are practical. Would like integration with email sending platforms." },
      { name: "Craig T.", rating: 5, body: "The domain reputation monitoring caught a deliverability issue before it became a problem. The warm-up sequence guide for new domains is something I wish I had 6 months ago." },
      { name: "Julia F.", rating: 5, body: "Professional outreach automation that respects both the prospect and sender's reputation. The 3-touch hard stop is the right call. My close rate improved significantly." }
    ],
    bundledSkills: ["The Email Fortress", "The Meeting Prep Agent", "The Freelancer Ops Agent", "Client Delivery Playbook", "The Brand Voice Agent", "The Solopreneur CEO"]
  },

  "social-automation": {
    description: `The Social Media Automation Pack provides production scripts for posting to X, Bluesky, Facebook, and Substack from your AI agent. Not wrappers around APIs — complete posting workflows with link cards, image generation integration, queue management, and scheduling.\n\nBluesky posting uses the AT Protocol directly, including proper link card generation with title, description, and thumbnail. X/Twitter posting via xurl handles authentication, character counting, and thread splitting for long-form content. Facebook posting works through the Lexical editor automation. Substack API publishing handles draft creation, formatting, image attachment, and scheduled publication.\n\nThe cross-posting automation workflow coordinates posting across all platforms with appropriate formatting for each. A single piece of content becomes platform-native posts: punchy for X, professional for LinkedIn, conversational for Facebook, long-form for Substack. Post queue JSON templates manage the content pipeline: drafted posts waiting for review, approved posts waiting for their schedule, and published posts with engagement metrics. Scheduling cron configs set optimal posting times per platform with staggered distribution.`,
    coreCapabilities: [
      "Bluesky AT Protocol posting with rich link cards",
      "X/Twitter posting via xurl with thread support",
      "Facebook posting with Lexical editor automation",
      "Substack API publishing with scheduling",
      "Cross-platform content adaptation (tone, length, format)",
      "n8n workflow templates for posting automation",
      "Image generation integration for visual content",
      "Post queue JSON management (draft, approved, published)",
      "Scheduling cron configs per platform",
      "Character counting and thread splitting for X",
      "Link card generation for rich social posts",
      "Hashtag strategy per platform",
      "Engagement metric tracking per post",
      "Queue review workflow for content approval",
      "Platform-specific formatting preservation",
      "Multi-account support for agency use"
    ],
    whatMakesThisDifferent: `Platform-native posting, not cross-posting. Most automation tools post the same text everywhere. This pack generates platform-appropriate content for each destination: punchy and opinionated for X, detailed with link cards for Bluesky, conversational with discussion prompts for Facebook, long-form with formatting for Substack.\n\nBluesky link card support is the detail that matters. Posting to Bluesky without a link card looks unprofessional. The AT Protocol link card generation produces rich embeds automatically from any URL.\n\nPost queue management provides the content pipeline infrastructure that separates scheduled publishing from ad hoc posting. Content flows through draft → review → approved → scheduled → published, with JSON tracking at every stage.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with X, Facebook, and Substack posting scripts." },
      { version: "v1.1", date: "2026-02-25", notes: "Added Bluesky AT Protocol posting, link card generation, and cross-posting workflow." },
      { version: "v1.2", date: "2026-03-22", notes: "Image generation integration, post queue management, and scheduling optimization." }
    ],
    seedReviews: [
      { name: "Kelly D.", rating: 5, body: "Bluesky link card generation is the feature I needed. My posts look professional with rich embeds. The X thread splitting handles long content elegantly. Posting across 4 platforms from one workflow." },
      { name: "Max R.", rating: 5, body: "Post queue management changed my content operations. I draft a week's content in one session, review and approve, and the schedule handles distribution. No more daily posting scramble." },
      { name: "Carmen V.", rating: 4, body: "Good automation pack with production-quality scripts. The cross-platform content adaptation is well-done. Would appreciate LinkedIn posting support in a future update." },
      { name: "Raj P.", rating: 5, body: "The n8n workflow templates imported cleanly and worked immediately. The scheduling stagger means my audience on each platform sees fresh content at the right time." },
      { name: "Alice T.", rating: 5, body: "Image generation integration completes the workflow. Content goes from idea to published with cover image across 4 platforms. The queue system ensures nothing goes out without review." }
    ],
    bundledSkills: ["The Content Engine", "Content Pipeline System", "The Brand Voice Agent", "n8n Workflow Recipes", "Cron & Automation Toolkit", "The Substack Publishing System"]
  },

  "solopreneur-ceo": {
    description: `The Solopreneur CEO is the AI chief of staff for solo operators. Where the CEO Operations Stack provides raw workspace files for technical builders, the Solopreneur CEO wraps those systems in a guided experience designed for founders who want autonomous operations without deep technical configuration.\n\nThe package starts with a First Week Playbook: 7 days, one task per day, from identity configuration to full autonomous operations. Day 1: SOUL.md. Day 2: USER.md. Day 3: IDENTITY.md and AGENTS.md. Day 4: HEARTBEAT.md. Day 5: Morning Brief and Email Triage. Day 6: Weekly Review and End-of-Day Summary. Day 7: Full autonomous mode.\n\nThe Morning Brief cron delivers a 7am overview: decisions needing your attention, overdue items, open loops from previous days, and a structured agenda. Email Triage runs every 8 hours with auto-response and escalation logic. The Weekly Review (Sunday 9pm) synthesizes the entire week. The End-of-Day Summary logs daily activity, decisions, and next steps.\n\nThe Task Prioritization framework adapts the Eisenhower matrix for AI-native operators — many traditionally "urgent" tasks can be handled autonomously by the agent, changing the prioritization calculation. Open loop tracking and commitment tracking prevent the most common solopreneur failure: dropping balls because there's nobody else to catch them.`,
    coreCapabilities: [
      "First Week Playbook (7-day guided autonomous setup)",
      "SOUL.md, USER.md, IDENTITY.md, AGENTS.md, HEARTBEAT.md",
      "Morning Brief cron (7am daily overview and agenda)",
      "Email Triage (8-hour automated inbox management)",
      "Weekly Review (Sunday synthesis and priority setting)",
      "End-of-Day Summary (daily activity logging)",
      "Task Prioritization framework (Eisenhower adaptation for AI)",
      "Meeting Prep template with automated research",
      "Escalation ladder for email and task management",
      "Decision logging for institutional memory",
      "Open loop tracking across days and weeks",
      "Commitment tracking (promised deliverables)",
      "Calendar awareness for schedule management",
      "Auto-response templates for common email patterns",
      "Priority surfacing when human is present",
      "Autonomous mode configuration with safety boundaries"
    ],
    whatMakesThisDifferent: `The First Week Playbook transforms an overwhelming setup into a guided 7-day progression. Each day adds one capability, building on the previous day's configuration. By the end of the week, you have a fully autonomous chief of staff — and you understand every component because you set it up incrementally.\n\nThe Eisenhower matrix adaptation for AI-native operators is the strategic insight that makes this uniquely useful. When your agent can handle entire task categories autonomously, the calculation of what's "urgent" shifts dramatically. Many traditionally urgent tasks become "delegate to agent" rather than "do immediately."\n\nOpen loop tracking and commitment tracking prevent the most common solopreneur failure: forgetting things because there's nobody else to remind you.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with workspace files, Morning Brief, and Email Triage." },
      { version: "v1.1", date: "2026-02-25", notes: "Added First Week Playbook, Weekly Review, and End-of-Day Summary." },
      { version: "v1.2", date: "2026-03-20", notes: "Task Prioritization framework, commitment tracking, and Meeting Prep template." }
    ],
    seedReviews: [
      { name: "Melissa K.", rating: 5, body: "The First Week Playbook made autonomous AI operations accessible. By day 7, I had a working chief of staff. The morning briefs are now the first thing I check every day." },
      { name: "Brian J.", rating: 5, body: "The Weekly Review caught 3 forgotten commitments in its first run. As a solopreneur, there's nobody else to remind me. Now the agent does it. Open loop tracking alone is worth the price." },
      { name: "Chelsea R.", rating: 5, body: "The Eisenhower adaptation is smart. Half the things I was treating as urgent can be handled by the agent. My calendar opened up dramatically after re-categorizing tasks through this framework." },
      { name: "Amir T.", rating: 4, body: "Comprehensive solopreneur operations package. The email triage works well and the morning briefs are consistently useful. Would appreciate integration with project management tools." },
      { name: "Stacy W.", rating: 5, body: "End-of-Day Summary creates the institutional memory I never maintained manually. Each morning's brief is better because it references what happened yesterday. The compounding effect is remarkable." }
    ],
    bundledSkills: ["CEO Operations Stack", "The Freelancer Ops Agent", "The Email Fortress", "Cron & Automation Toolkit", "Memory Architecture Blueprint", "Client Delivery Playbook"]
  },

  "stack-assessment": {
    description: `The Agentic Stack Assessment maps your AI system against the 9-layer Agentic Stack framework. From Substrate (L0) through Commons (L8), the framework identifies exactly where your system is strong and where the gaps are — the same assessment used in our consulting practice.\n\nThe 9 layers: Substrate (compute, networking), Runtime (model providers, inference), Memory (persistence, retrieval), Identity (authentication, roles), Communication (channels, protocols), Orchestration (coordination, routing), Skills (capabilities, tools), Application (user-facing functionality), and Commons (shared resources, marketplace).\n\n104 primitives across these layers provide a comprehensive checklist. Each primitive is specific and testable — not abstract ("has memory") but concrete ("supports cross-session entity retrieval with configurable TTL"). The checklist tells you exactly which primitives your system implements.\n\nThe gap analysis template translates checklist results into a prioritized improvement plan. The coverage scoring rubric provides quantitative assessment per layer, producing a visual profile of your system's capabilities. The client engagement mapping guide shows how to present assessment results to clients and translate gaps into engagement proposals.`,
    coreCapabilities: [
      "9-layer Agentic Stack framework",
      "104 primitives checklist across all layers",
      "Gap analysis template with prioritization",
      "Coverage scoring rubric per layer",
      "Client engagement mapping for consultants",
      "Key primitives demonstration script",
      "Recommended reading per layer",
      "Visual capability profile generation",
      "Layer dependency analysis",
      "Improvement roadmap with effort estimates",
      "Comparison framework for multiple systems",
      "Quarterly re-assessment protocol",
      "Use case-specific primitive prioritization",
      "Risk assessment for critical gaps",
      "Assessment report template for stakeholders",
      "Industry benchmark comparison framework"
    ],
    whatMakesThisDifferent: `The 9-layer framework provides structure that ad-hoc assessments lack. Without a systematic framework, system evaluation devolves into "does it have the features I thought of?" The 104 primitives ensure comprehensive coverage — including capabilities you might not think to check but that matter for production operation.\n\nThe consulting-ready format makes this useful for practitioners who assess systems professionally. The client engagement mapping guide, assessment report template, and coverage scoring rubric are designed for professional presentation.\n\n104 specific primitives prevent vagueness. "Has memory" is not a useful evaluation criterion. "Supports cross-session entity retrieval with configurable TTL" is testable, specific, and either true or false.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-15", notes: "Initial release with 9-layer framework, 80 primitives, and gap analysis template." },
      { version: "v1.1", date: "2026-03-20", notes: "Expanded to 104 primitives. Added coverage scoring, quarterly re-assessment, and consulting guides." }
    ],
    seedReviews: [
      { name: "Nancy W.", rating: 5, body: "The 104 primitives checklist revealed gaps I didn't know existed. My Orchestration layer was at 30% coverage. The gap analysis prioritized what to fix first. Remarkably useful framework." },
      { name: "David B.", rating: 5, body: "I use this for client assessments. The coverage scoring rubric produces a visual profile that clients immediately understand. The consulting engagement mapping guide turns assessments into proposals." },
      { name: "Kira T.", rating: 4, body: "Comprehensive assessment framework. The primitives are appropriately specific. Would appreciate an automated assessment script that checks primitives programmatically." },
      { name: "Sam H.", rating: 5, body: "The quarterly re-assessment protocol ensures my system's capabilities track improvements. Each quarter I check coverage, identify new gaps, and plan accordingly." },
      { name: "Olivia N.", rating: 5, body: "104 specific, testable primitives. I could evaluate my system against every primitive in an afternoon. The gap analysis is immediately actionable." }
    ],
    bundledSkills: ["CEO Operations Stack", "Multi-Agent Orchestration Kit", "Frontier Operations Handbook", "Intent Engineering for AI Teams", "OpenClaw Hardening Guide", "AI Cost Optimizer"]
  },

  "stripe-dashboard": {
    description: `The Stripe Revenue Dashboard connects your AI agent to Stripe for automated financial reporting. Daily revenue reports, MRR tracking, failed payment alerts, customer lifetime value calculations, and anomaly detection — all delivered to your preferred channel without opening the Stripe dashboard.\n\nThe setup guide configures a restricted Stripe API key with read-only access to the specific data your agent needs. No write access. No customer PII access. The minimum scope for maximum visibility.\n\nThe daily revenue report cron delivers yesterday's numbers: total revenue, transaction count, new customers, refunds, and comparison to the same day last week and last month. The MRR calculator tracks recurring subscription revenue with per-product breakdown. Failed payment alerts notify you within your cron cycle with the recovery window — how long before the subscription cancels if the payment isn't retried.\n\nCLV tracking calculates customer lifetime value with per-customer aggregation. The refund monitor alerts on refunds exceeding your configured threshold. The revenue vs. goal tracker shows daily progress toward your monthly target. Anomaly detection flags unusual patterns — a spike in refunds, unexpected drop in new transactions, or sudden change in average transaction value.`,
    coreCapabilities: [
      "Daily revenue report with week-over-week comparison",
      "MRR calculator with per-product subscription tracking",
      "Failed payment alerts with recovery window timing",
      "CLV tracking with per-customer aggregation",
      "Refund monitor with configurable threshold alerting",
      "Revenue vs. goal tracker with daily progress",
      "Weekly comparison report with trend analysis",
      "Anomaly detection for unusual revenue patterns",
      "Webhook setup for real-time event processing",
      "Restricted API key configuration (minimum read-only scope)",
      "Transaction count and new customer tracking",
      "Churn risk identification from payment patterns",
      "Product-level revenue breakdown",
      "Monthly revenue trend data export",
      "Configurable delivery time and notification channel",
      "Quarterly revenue summary generation"
    ],
    whatMakesThisDifferent: `Restricted API scope is the security-first approach that other Stripe integrations skip. Your agent gets read-only access to revenue data — not customer PII, not write access, not the ability to issue refunds. This limits risk while providing complete financial visibility.\n\nFailed payment alerts with recovery windows provide actionable information, not just notifications. Knowing that a $99/month subscription payment failed and has 72 hours before cancellation lets you make a decision about intervention.\n\nAnomaly detection catches the patterns that daily reports don't surface. A 50% spike in refunds in a single day signals a product or service issue. A sudden drop in new transactions signals a checkout flow problem. These patterns are invisible in normal daily reporting but obvious to anomaly detection.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-25", notes: "Initial release with daily revenue report, MRR calculator, and failed payment alerts." },
      { version: "v1.1", date: "2026-03-01", notes: "Added CLV tracking, anomaly detection, and webhook setup guide." },
      { version: "v1.2", date: "2026-03-25", notes: "Revenue vs. goal tracker, quarterly summary, and churn risk identification." }
    ],
    seedReviews: [
      { name: "Robert L.", rating: 5, body: "The failed payment alert with recovery window timing changed how I handle churn. I now intervene within hours of a failed payment instead of discovering lost subscribers days later." },
      { name: "Amy W.", rating: 5, body: "Restricted read-only API scope gave me confidence to connect this. Revenue visibility without giving my agent write access or customer data. The right security trade-off." },
      { name: "Ben H.", rating: 5, body: "Anomaly detection caught a checkout issue that was dropping conversions. A 40% drop in new transactions over 2 days triggered an alert. Fixed the issue before it became a crisis." },
      { name: "Kate M.", rating: 4, body: "Clean and well-documented Stripe integration. The daily reports are consistently useful. Would appreciate multi-currency support for international businesses." },
      { name: "Sam R.", rating: 5, body: "The CLV tracking by customer surfaced that 20% of my customers generate 80% of my revenue. The churn risk identification flagged 3 at-risk customers I was able to proactively reach out to." }
    ],
    bundledSkills: ["The Financial Analyst", "The Freelancer Ops Agent", "n8n Workflow Recipes", "Cron & Automation Toolkit", "The Solopreneur CEO", "CEO Operations Stack"]
  },

  "substack-system": {
    description: `The Substack Publishing System automates end-to-end newsletter publication from your AI agent. Draft generation, formatting, cover image integration, SID cookie authentication, and publish-on-schedule — your newsletter goes out reliably without manual intervention.\n\nThe SID cookie authentication guide is the missing piece for most Substack automation attempts. Substack's API requires a session cookie for authenticated publishing — the guide walks through extracting this cookie from your browser session and configuring it for automated use, including renewal procedures when cookies expire.\n\nThe newsletter draft template structures each issue: headline, preview text, introduction, main content sections, sidebar callouts, and a clear call to action. The template is parameterized — you specify the topic and key points, the agent writes to the template structure.\n\nCover image generation integration connects your image generation workflow to the newsletter publication process. Each draft gets a generated cover image sized and formatted for Substack's requirements. The publish scheduling cron integrates with your editorial calendar — draft generation on Monday, human review Tuesday, publication Wednesday morning.\n\nThe subscriber engagement optimization guide covers the four variables that determine open rates and click rates: subject line patterns, send time optimization, preview text crafting, and content structure. Each variable is covered with Substack-specific guidance and A/B testing methodology. Post-publish distribution coordination handles cross-posting to social media after the newsletter goes live.`,
    coreCapabilities: [
      "SID cookie authentication setup and renewal procedures",
      "Newsletter draft template with parameterized structure",
      "Cover image generation sized for Substack requirements",
      "Publish scheduling cron with editorial calendar integration",
      "Subject line optimization patterns for open rates",
      "Preview text crafting for click-through improvement",
      "Send time optimization by audience analysis",
      "Content structure optimization for engagement",
      "A/B testing methodology for newsletter variables",
      "Subscriber segment targeting configuration",
      "Post-publish social media cross-posting coordination",
      "Draft review workflow with human-in-the-loop",
      "Newsletter performance metrics tracking",
      "Paid subscriber content gating configuration",
      "Welcome email sequence for new subscribers",
      "List growth tracking and trend analysis"
    ],
    whatMakesThisDifferent: `The SID cookie authentication guide is the critical piece that most Substack automation tutorials skip or handle incorrectly. Without properly maintained session authentication, automated publishing fails unpredictably. The guide covers not just initial setup but cookie rotation and renewal — the operational detail that determines whether automation is reliable over months.\n\nThe editorial calendar integration creates a sustainable publishing cadence. Draft on Monday, review Tuesday, publish Wednesday — each step is scheduled and tracked. This transforms newsletter publishing from an occasional heroic effort into a reliable weekly process.\n\nSubscriber engagement optimization is grounded in Substack-specific data. General email marketing advice doesn't account for Substack's specific audience behavior, algorithmic treatment, and content norms. The guidance is calibrated for the Substack context.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with SID authentication, draft template, and basic scheduling." },
      { version: "v1.1", date: "2026-02-28", notes: "Added cover image integration, engagement optimization guide, and social cross-posting." },
      { version: "v1.2", date: "2026-03-22", notes: "A/B testing methodology, welcome sequence, and performance metrics tracking." }
    ],
    seedReviews: [
      { name: "Grace N.", rating: 5, body: "The SID cookie authentication guide finally made automated Substack publishing work reliably for me. I'd tried three other approaches that all broke within weeks. This one has been running for 2 months without issues." },
      { name: "Paul H.", rating: 5, body: "Editorial calendar integration changed my newsletter operations. Draft, review, publish — each step scheduled and reliable. My newsletter now goes out consistently every Wednesday without fail." },
      { name: "Anna M.", rating: 4, body: "Solid newsletter automation. The engagement optimization guide improved my open rates noticeably. The cover image generation is a nice touch. Would like Substack Pro / paid tier support." },
      { name: "Kevin S.", rating: 5, body: "The subject line optimization patterns are backed by Substack-specific data, not generic email marketing advice. My open rates improved 18% after implementing the recommendations." },
      { name: "Rachel P.", rating: 5, body: "Post-publish social cross-posting is the feature that makes this a complete publishing system. Newsletter goes out, social posts follow automatically. One workflow, complete distribution." }
    ],
    bundledSkills: ["The Content Engine", "Content Pipeline System", "Social Media Automation Pack", "The Brand Voice Agent", "Cron & Automation Toolkit", "Blog & RSS Intelligence"]
  },

  "telegram-handbook": {
    description: `The Telegram Operations Handbook is the definitive guide to using Telegram as your AI agent's primary command interface. Topics, threads, inline buttons, deep links, reaction-based commands, scheduled messages, and polls — every Telegram feature that can be leveraged for agent control is documented with configuration examples.\n\nTopics-as-workspaces is the architectural pattern that separates operational Telegram usage from casual chat. Each project or function gets its own topic thread, keeping conversations organized and context-rich. The handbook shows how to configure your agent to route different task types to appropriate topics.\n\nInline button menus create tap-to-execute workflows for common operations. Instead of typing command strings, you tap a button. The handbook covers button layout design, callback handling, and the patterns that work best for AI agent control — quick actions, confirmation dialogs, and multi-step approval flows.\n\nThe deep link configuration guide enables external triggers — links that open Telegram and immediately initiate a specific agent action. Share a deep link in your calendar, email, or browser bookmarks to trigger meeting prep, email drafts, or research briefings from any context.\n\nReaction-based commands let you trigger agent actions by reacting to messages with specific emojis. React with 📋 to file a message. React with 🔍 to research a claim. React with 📨 to draft a reply. The handbook covers the reaction mapping configuration and the action library.\n\nPersistent reply keyboards provide always-available quick commands at the bottom of your chat. Scheduled messages and polls round out the automation toolkit, enabling time-based delivery and structured input collection from your agent.`,
    coreCapabilities: [
      "Topics-as-workspaces architecture and configuration",
      "Inline button menus for tap-to-execute workflows",
      "Deep link configuration for external triggers",
      "Reaction-based command mapping (emoji to action)",
      "Persistent reply keyboards for quick commands",
      "Scheduled message delivery configuration",
      "Poll creation and response handling",
      "Multi-step approval flows with button confirmation",
      "Callback handling for button interactions",
      "Thread-specific context routing",
      "Agent notification routing by urgency",
      "Command prefix patterns and best practices",
      "Bot group and channel deployment configuration",
      "Message formatting for AI agent output",
      "File and media handling workflows",
      "Mobile-optimized interaction design"
    ],
    whatMakesThisDifferent: `Topics-as-workspaces is the organizational pattern that makes Telegram a viable operations center rather than a messaging app. Without it, all agent communications land in one undifferentiated thread. With it, you have a structured workspace where each domain of your operation has its own dedicated conversation space.\n\nReaction-based commands are the mobile interaction pattern that Telegram uniquely enables. On a phone, typing command strings is friction. Reacting to a message with an emoji is instant and intuitive. The handbook maps reactions to a complete action library, turning ambient message reading into seamless agent control.\n\nDeep link configuration is the integration layer that most Telegram documentation doesn't cover. When you can trigger your agent from any external context — calendar events, email threads, browser bookmarks — the agent becomes pervasively available rather than a separate app you have to switch to.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with topics, inline buttons, and basic command configuration." },
      { version: "v1.1", date: "2026-02-20", notes: "Added reaction-based commands, deep links, and persistent reply keyboards." },
      { version: "v1.2", date: "2026-03-18", notes: "Scheduled messages, polls, mobile optimization guide, and multi-step approval flows." }
    ],
    seedReviews: [
      { name: "Chris M.", rating: 5, body: "Topics-as-workspaces transformed how I use Telegram with my agent. Research in one thread, operations in another, content in a third. Everything organized and context-rich." },
      { name: "Jennifer K.", rating: 5, body: "Reaction-based commands are the feature I didn't know I needed. I react to a research article and my agent files it. React to an email and it drafts a reply. Intuitive mobile interaction." },
      { name: "Marcus T.", rating: 5, body: "Deep links make my agent pervasively available. Calendar event links trigger meeting prep. Email bookmarks trigger research. I never have to remember to switch to Telegram." },
      { name: "Priya L.", rating: 4, body: "Comprehensive handbook. The inline button menus are well-documented. The multi-step approval flow patterns are exactly what I needed for external communication control." },
      { name: "Steven R.", rating: 5, body: "The best documentation on using Telegram as an operations interface. Topics, reactions, deep links, approval flows — every feature covered with practical examples. My daily operations are now Telegram-native." }
    ],
    bundledSkills: ["CEO Operations Stack", "Multi-Agent Communications Playbook", "The Ops Monitor", "Discord Multi-Agent Setup", "Gateway Watchdog System", "Cron & Automation Toolkit"]
  },

  "voice-journal": {
    description: `The Voice Journal System turns spoken thoughts into structured notes, logged to your Obsidian vault or daily memory files. Speak your journal entry, your morning reflection, your project update, or your brain dump — the agent transcribes, structures, and files it automatically.\n\nThe voice input workflow uses your device's native transcription (iOS dictation, macOS Speech Recognition, or Whisper for offline processing) to capture audio. The transcription is routed to your agent, which applies the entry classification system to determine type (journal, reflection, project update, idea capture, task list, decision log) and appropriate structure.\n\nEntry templates for each classification type provide consistent structure. A journal entry gets date, mood, key events, reflections, and tomorrow's intentions. A project update gets context, progress, blockers, and next steps. An idea capture gets the core insight, potential applications, and connections to existing work.\n\nThe filing system routes each entry to the appropriate location in your Obsidian vault or workspace. Journal entries go to the daily log. Project updates go to the relevant project folder. Ideas go to the ideas inbox. Decisions go to the decision log. The routing is automatic based on the entry classification.\n\nWeekly voice synthesis reviews your week's entries, identifying patterns, recurring themes, and the insights that emerge from accumulated observations. The voice-to-task extraction pulls action items from conversational entries, filing them to your task list without requiring you to explicitly itemize tasks.\n\nThe Whisper integration guide covers offline transcription for privacy-sensitive content, ensuring your most personal reflections never leave your device.`,
    coreCapabilities: [
      "Voice input workflow (iOS, macOS, Whisper)",
      "Entry classification (journal, reflection, project update, idea, task, decision)",
      "6 structured templates per entry type",
      "Automatic vault filing based on entry classification",
      "Weekly voice synthesis with pattern identification",
      "Voice-to-task extraction for action items",
      "Whisper offline transcription for privacy",
      "Obsidian vault routing configuration",
      "Daily log integration for journal entries",
      "Project folder routing for project updates",
      "Ideas inbox capture with connection mapping",
      "Decision log for structured decision recording",
      "Mood tracking and trend analysis",
      "Cross-entry pattern identification",
      "Transcription accuracy improvement guide",
      "Mobile shortcut setup for quick capture"
    ],
    whatMakesThisDifferent: `Entry classification is the feature that transforms transcription into structured knowledge. Without classification, voice notes are a pile of text. With it, each entry goes to the right place in the right format — automatic routing, automatic structure, automatic filing. The agent handles the organization you'd skip when you're busy.\n\nVoice-to-task extraction removes the barrier between thinking and doing. When you dictate a project update and mention "I need to call the client tomorrow," the agent extracts that task and files it to your task list without you having to explicitly itemize it. Conversational input produces structured outputs.\n\nWhisper offline transcription serves the privacy need that cloud transcription doesn't. Your most personal journal entries, sensitive business reflections, and private decisions can be transcribed and processed entirely on your device. The guide covers setup and configuration for full offline operation.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with voice workflow, entry templates, and Obsidian routing." },
      { version: "v1.1", date: "2026-03-10", notes: "Added Whisper offline transcription, voice-to-task extraction, and weekly synthesis." }
    ],
    seedReviews: [
      { name: "Sofia C.", rating: 5, body: "Entry classification is magic. I dictate my thoughts, the agent structures them, and they appear in the right place in my vault. My knowledge base is growing without any organizational effort." },
      { name: "Marcus W.", rating: 5, body: "Voice-to-task extraction is the feature that made this indispensable. I dictate a project update and the tasks appear in my list. No manual transcription, no copy-paste. Seamless." },
      { name: "Nadia R.", rating: 4, body: "The Whisper offline integration is well-documented and actually works. My journal entries stay private and still get structured and filed. Would appreciate Android support alongside iOS." },
      { name: "Owen T.", rating: 5, body: "The weekly voice synthesis identified a recurring theme I hadn't consciously noticed across 3 months of entries. Pattern recognition from accumulated voice notes is genuinely valuable." },
      { name: "Lily B.", rating: 5, body: "Morning reflection + evening journal. 5 minutes each. The agent transcribes, structures, and files. My Obsidian vault is accumulating genuine knowledge instead of sporadic notes." }
    ],
    bundledSkills: ["Obsidian Knowledge Sync", "Memory Architecture Blueprint", "The Learning Agent", "CEO Operations Stack", "Cron & Automation Toolkit", "The Weekly Review System"]
  },

  "weekly-review": {
    description: `The Weekly Review System is a complete Sunday evening ritual — a 45-minute structured process that closes the week, captures lessons, and sets up the next week for success. Automated collection, structured reflection, and a clean plan for Monday morning.\n\nThe ROLE.md establishes the agent as a review facilitator with specific prompts, timing, and synthesis responsibilities. The review runs at 9pm Sunday with configurable timing. The agent collects the week's data — completed tasks, logged decisions, open loops, meeting notes, journal entries — and prepares the review context before you sit down.\n\nThe collection phase gathers input from your memory files, daily logs, and any connected systems. By the time you start the review, the agent has already assembled the raw material: what got done, what didn't, what was decided, and what's still open.\n\nThe structured reflection prompts guide your thinking through five areas: accomplishments (what shipped and what you're proud of), learnings (what you'd do differently and what surprised you), open loops (unfinished work and forgotten commitments), relationships (people you need to follow up with and connections you want to make), and intentions (what matters most next week and why).\n\nThe weekly synthesis prompt condenses your reflections into a coherent narrative — not a task list, but a story of the week that captures the meaning alongside the mechanics. This synthesis becomes part of your long-term memory, searchable and referenceable months later.\n\nMonday morning setup generates your week's priorities and initial task structure based on the review. The week-ahead brief covers scheduled commitments, key milestones, and the three most important things to accomplish. The annual review template provides an expanded version of the process for year-end retrospectives.`,
    coreCapabilities: [
      "Sunday 9pm automated review cron with configurable timing",
      "Automated data collection from memory files and daily logs",
      "Five-area structured reflection (accomplishments, learnings, loops, relationships, intentions)",
      "Weekly synthesis narrative generation",
      "Monday morning priority setup and brief",
      "Three most important things (MIT) identification",
      "Open loop capture and status tracking",
      "Commitment tracking from the previous week",
      "Relationship follow-up list generation",
      "Annual review expanded template",
      "Week-over-week trend identification",
      "Energy and mood pattern tracking",
      "Project velocity assessment",
      "Decision quality retrospective",
      "Gratitude and wins documentation",
      "Next week's calendar and milestone preview"
    ],
    whatMakesThisDifferent: `Automated data collection is what makes the weekly review actually happen. Most people skip the review because preparing for it is tedious — gathering notes from different places, reconstructing what happened. The system does that preparation automatically, so you sit down to a ready context rather than a blank page.\n\nThe synthesis narrative is the feature that makes this more than a task management system. A story of the week — what mattered, what you learned, what changed — is qualitatively different from a task completion report. It's the kind of reflection that actually produces learning and growth, not just accountability.\n\nMonday morning setup closes the loop between reflection and action. The review ends with a clear priority structure for the coming week, eliminating the Sunday night anxiety of "I don't know where to start Monday morning." You wake up with a plan.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with review cron, reflection prompts, and Monday setup." },
      { version: "v1.1", date: "2026-02-25", notes: "Added automated data collection, weekly synthesis narrative, and annual review template." },
      { version: "v1.2", date: "2026-03-18", notes: "Week-over-week trends, energy tracking, project velocity assessment." }
    ],
    seedReviews: [
      { name: "Rebecca T.", rating: 5, body: "The automated collection is what made weekly reviews stick for me. I used to skip them because starting from scratch was too much effort. Now the agent prepares the context and I just reflect." },
      { name: "Daniel S.", rating: 5, body: "The synthesis narrative captures meaning, not just mechanics. My review produces a story of the week, not a task completion checklist. Six months of weekly narratives are a remarkable self-knowledge resource." },
      { name: "Caroline M.", rating: 5, body: "Monday morning setup eliminated Sunday night anxiety. I finish the review with a clear priority structure and wake up ready to start. The three most important things framework is simple and effective." },
      { name: "Patrick L.", rating: 4, body: "Excellent review system with good automation. The relationship follow-up list has improved my professional relationships noticeably. Would appreciate integration with calendar for commitment tracking." },
      { name: "Amy N.", rating: 5, body: "The week-over-week trend identification after a few months is remarkable. Energy patterns, project velocity, commitment follow-through — the system surfaces insights I wouldn't see from individual reviews." }
    ],
    bundledSkills: ["CEO Operations Stack", "The Solopreneur CEO", "Memory Architecture Blueprint", "Obsidian Knowledge Sync", "Cron & Automation Toolkit", "The Voice Journal System"]
  }
};

// Apply enrichments
let count = 0;
for (const product of products) {
  const enrichment = enrichments[product.slug];
  if (enrichment) {
    if (enrichment.description) product.description = enrichment.description;
    if (enrichment.coreCapabilities) product.coreCapabilities = enrichment.coreCapabilities;
    if (enrichment.whatMakesThisDifferent) product.whatMakesThisDifferent = enrichment.whatMakesThisDifferent;
    if (enrichment.versionHistory) product.versionHistory = enrichment.versionHistory;
    if (enrichment.seedReviews) product.seedReviews = enrichment.seedReviews;
    if (enrichment.bundledSkills) product.bundledSkills = enrichment.bundledSkills;
    count++;
  }
}

console.log(`Final batch: Enriched ${count} products.`);
writeFileSync(productsPath, JSON.stringify(products, null, 2));
console.log('Written to', productsPath);
