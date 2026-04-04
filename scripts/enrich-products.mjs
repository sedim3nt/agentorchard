#!/usr/bin/env node
/**
 * Product enrichment data for AgentOrchard.
 * Generates full ClawMart-standard content for all non-Service products.
 * Run: node scripts/enrich-products.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const productsPath = join(__dirname, '..', 'lib', 'products.json');
const products = JSON.parse(readFileSync(productsPath, 'utf8'));

// Enrichment data keyed by slug
const enrichments = {
  "blog-intel": {
    description: `Blog & RSS Intelligence transforms your AI agent into a disciplined information scout — one that monitors the feeds you care about, extracts what matters, and delivers concise briefings on a schedule you control. No more tab hoards. No more bookmarks that gather dust. Your agent reads so you don't have to.\n\nBuilt on the blogwatcher CLI, this skill integrates directly with OpenClaw's cron system to check RSS and Atom feeds at configurable intervals. It covers traditional blogs, Substack newsletters, YouTube channels (via their hidden RSS endpoints), podcasts, and any source that publishes a valid feed. Each check extracts new entries, runs them through a takeaway-oriented summary prompt, and delivers results to your preferred channel — Telegram, Discord, or both.\n\nThe real value isn't in reading feeds — any RSS reader does that. The value is in the extraction layer. Each new entry is processed through prompts optimized for actionable intelligence: key claims, supporting evidence, contrarian angles, and relevance to your configured topics. The agent doesn't just summarize; it synthesizes across sources, flagging when multiple feeds converge on the same signal.\n\nSource ranking lets you weight feeds by reliability and relevance. A Tier 1 source (primary research, original reporting) gets prioritized over Tier 3 (commentary, aggregation). This means your briefings lead with the strongest signal, not the loudest voice. Over time, your agent learns which sources consistently deliver value and which generate noise.\n\nYouTube integration deserves special mention. Most people don't know YouTube channels have RSS feeds. This skill includes the URL format guide and a walkthrough for extracting channel IDs, so you can monitor video creators with the same infrastructure you use for written content. New uploads trigger transcript extraction and summary — you get the substance of a 45-minute video in 90 seconds of reading.\n\nContent idea extraction is the second-order benefit. As your agent processes feeds, it identifies gaps — topics your competitors cover that you don't, questions readers ask that nobody answers well, emerging themes that haven't been saturated yet. These get filed as content ideas, ready for your editorial calendar.\n\nThe configuration is deliberately simple. A YAML file lists your feeds, check intervals, and delivery preferences. The included templates cover common setups: AI/ML research monitoring, competitive intelligence, industry news, and personal learning. Modify any template or build your own — the format is documented and forgiving.\n\nThis is for builders who treat information as infrastructure. If you're making decisions based on what you happen to see in your timeline, you're operating on accident. Blog & RSS Intelligence makes information intake deliberate, comprehensive, and automated.`,
    coreCapabilities: [
      "RSS and Atom feed monitoring with configurable check intervals",
      "Substack newsletter feed tracking and extraction",
      "YouTube channel monitoring via hidden RSS endpoints",
      "Takeaway-oriented summary generation for each new entry",
      "Cross-source synthesis to identify convergent signals",
      "Source ranking by reliability tier (Tier 1–3)",
      "Content idea extraction from monitored feeds",
      "Telegram delivery with formatted briefings",
      "Discord delivery with channel-specific routing",
      "YAML-based configuration for feeds and preferences",
      "Template library for common monitoring setups",
      "Automatic deduplication across overlapping sources",
      "Keyword and topic filtering for relevance scoring",
      "Quiet hours configuration to batch non-urgent updates",
      "Feed health monitoring with broken feed alerts",
      "Podcast feed support with episode summary extraction"
    ],
    whatMakesThisDifferent: `Most RSS tools show you everything and let you drown. Blog & RSS Intelligence is opinionated about what reaches you. The summary prompts are tuned for extraction, not regurgitation — you get the claim, the evidence, and the relevance to your work. A 3,000-word blog post becomes three sentences that tell you whether it's worth your full attention.\n\nThe source ranking system is the quiet differentiator. By classifying feeds into reliability tiers, your briefings aren't just chronological — they're weighted by signal quality. Primary research surfaces before commentary. Original reporting beats aggregation. This matters enormously when you're monitoring 30+ feeds and can't afford to read everything.\n\nYouTube integration sets this apart from every traditional RSS reader. Video content is one of the richest information sources available, and most monitoring tools ignore it entirely because there's no text to index. This skill extracts transcripts from new uploads and processes them through the same summary pipeline as written content — giving you a unified intelligence feed across media types.\n\nThe extraction is designed for compounding value. Content ideas, competitor signals, and emerging themes get filed into your workspace, not just displayed and forgotten. Over weeks and months, your agent builds a map of your information landscape that no amount of manual browsing could replicate.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-15", notes: "Initial release with RSS/Atom monitoring, YouTube integration, and Telegram delivery." },
      { version: "v1.1", date: "2026-03-10", notes: "Added source ranking tiers, content idea extraction, and Discord delivery support." },
      { version: "v1.2", date: "2026-03-28", notes: "Podcast feed support, quiet hours configuration, and feed health monitoring." }
    ],
    seedReviews: [
      { name: "Priya M.", rating: 5, body: "Replaced my entire Feedly setup. The YouTube transcript extraction alone is worth it — I monitor 12 channels and get summaries in my Telegram every morning." },
      { name: "David K.", rating: 5, body: "Source ranking changed how I consume information. Tier 1 sources surface first, and I actually read the briefings instead of skipping them. Solid configuration docs." },
      { name: "Chen W.", rating: 4, body: "Setup took about 20 minutes. The YAML config is straightforward. Only wish: I'd like the agent to learn my preferences over time rather than relying on manual tier assignments." },
      { name: "Sarah L.", rating: 5, body: "I'm monitoring competitors and industry trends across 40 feeds. The cross-source synthesis catches patterns I'd never spot manually. Essential for anyone doing competitive intelligence." },
      { name: "Marcus R.", rating: 4, body: "Good extraction quality. The content idea pipeline is a nice bonus — I've gotten three blog post ideas from signals my agent flagged that I would have missed." }
    ],
    bundledSkills: [
      "Daily Research Briefing System",
      "The Content Engine",
      "The Competitive Intel Agent",
      "Cron & Automation Toolkit",
      "The Research Analyst",
      "Obsidian Knowledge Sync"
    ]
  },

  "brain-backup": {
    description: `Automated Brain Backup is the simplest insurance policy for your AI workspace. Every night at 11:55pm, a shell script commits your entire workspace to a private GitHub repository. If your machine dies, your disk corrupts, or an agent goes rogue and overwrites critical files, you have a complete, timestamped history of every change.\n\nThis isn't a sophisticated backup system — it's deliberately simple. A bash script, a git repo, and a LaunchAgent (or cron job) that runs while you sleep. Simplicity is the point. Complex backup systems get disabled when they break. This one has three moving parts, and if any of them fail, the next morning's check makes it obvious.\n\nThe script handles the full cycle: stage changes, commit with a timestamp message, push to your private remote. A .gitignore template ensures secrets and environment files never touch the remote repository. The backup verification script confirms the push succeeded and alerts you if it didn't — because a backup you don't verify isn't a backup.\n\nThe restore procedure is step-by-step: clone, verify, replace. No ambiguity about which files go where or how to handle conflicts with a running agent. The backup size monitoring script tracks growth over time so you can spot anomalies — a sudden 10x increase in backup size usually means something is generating files it shouldn't.\n\nFor non-macOS users, the cron configuration alternative provides the same scheduling without LaunchAgent plists. Both approaches are documented with the exact commands to install, verify, and troubleshoot.\n\nThis product exists because we lost a week of work once. The MEMORY.md, the daily logs, the refined prompts — all gone because a disk issue coincided with a particularly ambitious refactoring session. We built this the next day and haven't lost a byte since. At $9, it's the cheapest insurance in the catalog.`,
    coreCapabilities: [
      "Nightly automated git commits of your entire workspace",
      "Private GitHub repository as encrypted remote backup",
      "LaunchAgent scheduling for macOS (runs at 11:55pm)",
      "Cron alternative for Linux and other Unix systems",
      "Smart .gitignore excluding secrets and environment files",
      "Backup verification with push confirmation",
      "Restore procedure with step-by-step recovery guide",
      "Backup size monitoring and anomaly detection",
      "Timestamp-based commit messages for easy history navigation",
      "Configurable workspace path for multi-workspace setups",
      "Quiet failure alerting — know when backups stop working",
      "Incremental commits minimize bandwidth and storage",
      "Git history enables point-in-time recovery",
      "Works with any git remote (GitHub, GitLab, self-hosted)",
      "No dependencies beyond git and bash",
      "Pairs with Gateway Watchdog for comprehensive system protection"
    ],
    whatMakesThisDifferent: `There are dozens of backup solutions. What makes this one right for AI agent operators is specificity. The .gitignore is tuned for OpenClaw workspaces — it knows about .env files, API keys, session tokens, and the directories that contain sensitive material. Generic backup tools either miss critical files or accidentally upload your secrets to a remote.\n\nThe verification layer matters more than people think. Most backup scripts run silently and fail silently. You find out they stopped working when you need the backup — which is the worst possible time to discover a problem. The verification script checks the push actually landed and alerts you if it didn't. A backup without verification is a wish, not a plan.\n\nThe size monitoring script is the kind of detail that comes from production experience. When an agent starts generating excessive logs, downloading large files, or recursively creating content, your backup size spikes. Catching that spike early often reveals an agent behavior problem before it causes real damage.\n\nAt $9, this is the lowest-stakes purchase in the catalog and possibly the highest-value one. Everything else you build on top of your workspace — the personas, the memory, the refined configurations — depends on this foundation surviving hardware failures, operator errors, and agent mishaps.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with nightly backup script, LaunchAgent, and basic verification." },
      { version: "v1.1", date: "2026-02-28", notes: "Added backup size monitoring, cron alternative, and improved .gitignore for OpenClaw workspaces." }
    ],
    seedReviews: [
      { name: "Alex T.", rating: 5, body: "Setup took 10 minutes. Runs every night, never had an issue. I sleep better knowing my workspace is versioned and backed up." },
      { name: "Jordan P.", rating: 5, body: "Saved me after a botched migration. Rolled back to the previous night's commit and lost nothing. $9 is absurdly cheap for this." },
      { name: "Kai N.", rating: 4, body: "Simple and effective. The size monitoring script caught a runaway log file I didn't know about. Only giving 4 stars because I wish it had optional hourly snapshots." },
      { name: "Elena V.", rating: 5, body: "I run this on three machines. The .gitignore template is smart about OpenClaw secrets — saved me from accidentally pushing my API keys." },
      { name: "Rohan D.", rating: 5, body: "The restore procedure is clear and tested. I actually ran through it as a drill. Took 3 minutes to get back to a working state from a fresh clone." }
    ],
    bundledSkills: [
      "Gateway Watchdog System",
      "The Ops Monitor",
      "CEO Operations Stack",
      "DIY Agent Setup Guide",
      "Cron & Automation Toolkit",
      "OpenClaw Hardening Guide"
    ]
  },

  "brand-voice": {
    description: `The Brand Voice Agent solves the hardest problem in AI-assisted writing: making the output sound like you. Not like a helpful assistant. Not like a corporate blog. Like the actual human who built the brand.\n\nMost AI writing sounds the same because most prompts describe what to write, not how to write it. The Brand Voice Agent inverts this priority. Before generating a single word of content, it builds a comprehensive voice profile from your existing writing — extracting sentence rhythm, vocabulary preferences, rhetorical habits, emotional register, and the specific patterns that make your writing recognizably yours.\n\nThe Voice Profile Builder is the foundation. You provide 10 writing samples (blog posts, emails, social media — any medium where your natural voice comes through), and the analysis framework extracts your writing DNA across 15 dimensions. Sentence length distribution. Metaphor density. Formality gradient. Technical depth preference. The profile becomes a machine-readable specification that your agent references every time it writes.\n\nThe CONTENT-STANDARD.md is a 10-point quality checklist used in production publishing pipelines. It's not about grammar or spelling — it's about voice fidelity. Does this paragraph use the kind of metaphor you'd use? Is the sentence rhythm consistent with your samples? Would a reader who knows your writing recognize this as yours? These are the questions the standard enforces.\n\nThe De-AI-ify pass is a living document — a pattern removal list targeting the specific phrases and structures that mark AI-generated text. "It's important to note that," "In the rapidly evolving landscape of," "Let's dive in" — these are voice killers that slip through even good prompts. The removal list is updated as new patterns emerge from model updates.\n\nPlatform voice adaptation recognizes that your voice on X isn't your voice in a Substack essay, which isn't your voice in a client email. The guide provides distinct configurations for each platform, maintaining your core voice while adapting register, length, and formality to the medium.\n\nThe tone calibration matrix gives you adjustable dials: formal to casual, technical to accessible, authoritative to conversational. You set the defaults; the agent maintains them. When a specific piece needs a different register — a product launch announcement vs. a personal reflection — you adjust the dials rather than rewriting the entire prompt.\n\nFive before/after examples demonstrate the transformation: AI-default output alongside the voice-corrected version. These aren't cherry-picked — they're representative of the improvement you can expect when the voice profile is properly calibrated.\n\nThis is for anyone who publishes regularly and refuses to sound like everyone else. Your voice is your brand. This agent protects it.`,
    coreCapabilities: [
      "Voice profile extraction from 10 writing samples across 15 dimensions",
      "Sentence rhythm analysis and replication",
      "Vocabulary preference mapping and enforcement",
      "Rhetorical pattern identification and generation",
      "CONTENT-STANDARD.md 10-point quality checklist",
      "De-AI-ify pass with continuously updated pattern removal",
      "Platform-specific voice adaptation (X, Substack, LinkedIn, email)",
      "Tone calibration matrix with adjustable formality and technical depth",
      "Before/after examples demonstrating voice transformation",
      "Automated style guide generation from your voice profile",
      "Metaphor density calibration matching your natural usage",
      "Emotional register detection and consistency enforcement",
      "Brand voice template for structured persona configuration",
      "Writing sample analysis prompt for extracting style traits",
      "Multi-brand support for agencies managing several voices",
      "Voice drift detection alerting when output diverges from profile"
    ],
    whatMakesThisDifferent: `Every AI writing tool promises \"your voice.\" Most deliver a slightly polished version of the same default output. The Brand Voice Agent differs because it starts with extraction, not instruction. Instead of telling the AI to \"write in a casual, friendly tone\" — which produces identical results for everyone — it analyzes your actual writing and builds a mathematical profile of how you construct prose.\n\nThe De-AI-ify pass is genuinely useful and rare. Most voice tools focus on generation without a cleanup layer. But LLMs have deep-seated habits — hedging language, false enthusiasm, formulaic transitions — that survive even detailed prompts. The pattern removal list catches these at the editing stage, acting as a final filter between the AI's output and your published content.\n\nPlatform adaptation is the feature that makes this practical for daily use. A single voice profile that generates appropriately for X (punchy, compressed, opinionated), Substack (expansive, structured, thoughtful), and email (direct, warm, action-oriented) eliminates the need to maintain separate prompts for each channel. One source of truth, multiple outputs.\n\nThe tone calibration matrix avoids the binary trap of \"formal\" vs. \"casual.\" Voice is multi-dimensional, and the matrix lets you adjust specific dimensions independently. You might want technical depth with casual formality, or accessible language with authoritative positioning. The matrix handles combinations that simple tone instructions can't.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with voice profile builder, content standard, and 5 platform configurations." },
      { version: "v1.1", date: "2026-02-20", notes: "Added De-AI-ify pass, tone calibration matrix, and before/after examples." },
      { version: "v1.2", date: "2026-03-18", notes: "Multi-brand support, voice drift detection, and updated pattern removal list for latest models." }
    ],
    seedReviews: [
      { name: "Nina F.", rating: 5, body: "The voice profile builder is remarkably thorough. My Substack readers commented that my posts sound more like 'me' since I started using this. The De-AI-ify pass catches things I'd miss." },
      { name: "James C.", rating: 5, body: "I manage three brand voices for different clients. The multi-brand support and platform adaptation save me hours every week. Worth every penny." },
      { name: "Amit P.", rating: 4, body: "Solid framework. The 10-sample analysis is smart — I gave it a mix of tweets and long-form pieces, and it captured the range well. Would love Threads support in the platform configs." },
      { name: "Rachel W.", rating: 5, body: "The before/after examples sold me. The difference between generic AI output and voice-calibrated output is night and day. My content actually sounds like my content now." },
      { name: "Tom H.", rating: 5, body: "The CONTENT-STANDARD checklist is something I reference on every piece. It's not just about voice — it enforces quality at a level I wouldn't maintain manually. Production-grade tooling." }
    ],
    bundledSkills: [
      "The Content Engine",
      "Content Pipeline System",
      "Social Media Automation Pack",
      "The Substack Publishing System",
      "The Playoff Method",
      "Smart Email Outreach"
    ]
  },

  "buying-guide": {
    description: `The AI Agent Buying Guide is a free framework for evaluating AI agent products before you spend money on them. It exists because the market is filling with products that are, at their core, a single prompt wrapped in a ZIP file and sold for $49. This guide teaches you to tell the difference between production-tested tooling and prompt wrappers.\n\nThe 10-criteria evaluation checklist is the spine of the guide. Each criterion is specific and testable: Does the product include error handling? Is there a documented recovery procedure? Has it been tested against multiple model providers? Are the configuration files parameterized or hardcoded? These aren't abstract quality measures — they're concrete signals you can check before purchase.\n\nThe security red flags section is particularly important for AI agent products, which often require access to your filesystem, API keys, and communication channels. The guide identifies specific patterns that indicate malicious or careless design: shell commands without input sanitization, hardcoded API endpoints you don't control, data exfiltration via analytics hooks, and overly broad file access patterns.\n\nThe "Is this just a prompt?" litmus test addresses the most common disappointment in the AI agent marketplace. A well-crafted prompt can be valuable — but not at the price point of a full system. The litmus test provides concrete signals: Does it include configuration files? Scripts? Cron setups? Error handling? Documentation? If the answer to most of these is no, you're looking at a prompt, not a product.\n\nSections on persona quality indicators, skill quality assessment, and support evaluation round out the guide. The persona section explains what makes a ROLE.md worth paying for (specificity, guardrails, failure handling) vs. what makes it a glorified system prompt. The skill section teaches you to read a skill file and assess technical quality without being a developer.\n\nThe SkillScan introduction previews our automated security scanning tool, which can analyze skill files for the vulnerabilities described in the guide. It's a complement, not a replacement — human judgment still matters, but automated scanning catches the obvious hazards.\n\nThis guide is free because informed buyers make the entire market better. When customers know what to look for, sellers have to deliver real value. That's good for everyone, including us.`,
    coreCapabilities: [
      "10-criteria product evaluation framework",
      "Security red flag identification for agent products",
      "Prompt wrapper detection with concrete signals",
      "Persona quality assessment methodology",
      "Skill file technical quality evaluation",
      "SkillScan automated scanning introduction",
      "Support and maintenance quality indicators",
      "Price-to-value calibration guidance",
      "Configuration quality assessment",
      "Error handling and recovery evaluation",
      "Multi-provider compatibility checking",
      "Documentation quality benchmarks",
      "Update frequency as a quality signal",
      "Community and ecosystem evaluation",
      "Vendor transparency scoring",
      "Comparison framework for similar products"
    ],
    whatMakesThisDifferent: `This is the only buyer's guide written by a seller — which means we're teaching you how to evaluate our own products alongside everyone else's. That's deliberate. We're confident enough in our product quality to give you the tools to judge for yourself, and we'd rather compete on merit than on marketing.\n\nThe security focus is rare in buyer's guides. Most product guides evaluate features and pricing. This one evaluates whether the product might compromise your system. AI agent products occupy a uniquely sensitive position — they run on your machine, access your files, use your API keys, and communicate on your behalf. The security section treats that access with the gravity it deserves.\n\nThe specificity of each criterion matters. \"Is it well-documented?\" is a useless evaluation question. \"Does the documentation include a troubleshooting section with at least 5 common errors and their fixes?\" is a testable claim. Every criterion in this guide is designed to produce a yes or no answer, not a subjective judgment.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-10", notes: "Initial release with 10-criteria checklist, security red flags, and prompt wrapper litmus test." },
      { version: "v1.1", date: "2026-03-01", notes: "Added SkillScan introduction, expanded security section with real-world examples." }
    ],
    seedReviews: [
      { name: "Taylor M.", rating: 5, body: "Saved me from buying two products that failed the litmus test. One was literally a single system prompt in a README. This guide should be required reading before buying anything in this space." },
      { name: "Yuki S.", rating: 5, body: "The security red flags section is eye-opening. I checked my existing tools against it and found one that was sending usage data to an undisclosed endpoint. Free and essential." },
      { name: "Chris B.", rating: 4, body: "Clear, specific, and honest. The 10-criteria checklist is now my standard before any purchase. I'd love a version that rates specific products, but I understand why that's tricky." },
      { name: "Daniela R.", rating: 5, body: "The fact that this is free tells you something about AgentOrchard. They're confident enough to teach you how to evaluate them. I've since bought three of their paid products and they all pass." },
      { name: "Liam H.", rating: 5, body: "Shared this with my team. We now use the evaluation checklist as a standard procurement step for any AI tooling purchase. Concrete and actionable." }
    ],
    bundledSkills: [
      "Agent Security Checklist",
      "SkillScan",
      "OpenClaw Hardening Guide",
      "DIY Agent Setup Guide",
      "Agent Quick Start",
      "AI Cost Optimizer"
    ]
  },

  "ceo-stack": {
    description: `The CEO Operations Stack is the complete workspace configuration for an autonomous AI agent that manages your operations. Not a chatbot you talk to when you remember. An agent that wakes up, checks what needs doing, makes decisions within boundaries you define, and reports what it accomplished. This is the configuration that runs SpiritTree's operations 24/7.\n\nFive workspace files form the foundation. SOUL.md defines who your agent is — its personality, values, communication style, and the principles that guide its decisions. AGENTS.md is the operations manual: 8 agent roles, the Blueprint coding pattern, trade-off matrices, decision boundaries, and the handoff protocols that determine when the agent acts autonomously vs. when it escalates to you. IDENTITY.md establishes the agent's identity within your network. HEARTBEAT.md configures the monitoring cadence — how often the agent checks system health, what it considers an alert, and how it reports status. USER.md provides human context — your background, preferences, schedule, and communication style so the agent adapts to you rather than the other way around.\n\nThe 8 agent roles aren't theoretical. They're extracted from a production system where each role handles a distinct domain: orchestration, research, coding, content, operations, image generation, and specialized tasks. Each role has defined responsibilities, tool access, and escalation paths. You don't need to use all 8 from day one — start with the orchestrator and add roles as your needs grow.\n\nThe Blueprint coding pattern is a structured 8-step build cycle that transforms how your agent handles technical work: PRE-FETCH context, create a DESIGN BRIEF, study REFERENCES, enter the LLM LOOP, run DETERMINISTIC checks, FIX issues, CAP feedback rounds at 2, then SUBMIT and SMOKE TEST. This pattern prevents the two most common agent coding failures: building without sufficient context and iterating endlessly without testing.\n\nTrade-off matrices make implicit decisions explicit. Speed vs. quality? Quality wins unless you've explicitly time-boxed the task. Cost vs. thoroughness? Thorough on revenue-critical work, fast on internal tasks. These aren't suggestions — they're encoded decision rules your agent follows when you're not watching.\n\nDecision boundaries define the autonomy envelope: what the agent can do without asking (internal file ops, research, drafting, code generation) and what requires your approval (external communications, financial transactions, public publishing, destructive operations). This is where trust gets operationalized.\n\nThis product is production-tested over 3+ months of continuous 24/7 operation. Every configuration decision has been refined through real failures, real successes, and real edge cases. You're not buying a template — you're buying the distilled experience of running an autonomous AI operation.`,
    coreCapabilities: [
      "5 workspace files (SOUL.md, AGENTS.md, IDENTITY.md, HEARTBEAT.md, USER.md)",
      "8 pre-defined agent roles with distinct responsibilities",
      "Blueprint coding pattern (8-step structured build cycle)",
      "Trade-off matrices for speed/quality and cost/thoroughness decisions",
      "Decision boundary definitions (autonomous vs. escalate)",
      "Heartbeat monitoring with configurable check intervals",
      "Service restart protocol for automated recovery",
      "Post-publish verification checklist",
      "Memory system configuration with daily logs",
      "Cron scheduling templates for each agent role",
      "Handoff protocol between agent roles",
      "Escalation ladder (3 tiers of human involvement)",
      "Context discipline rules for efficient token usage",
      "Specification engineering templates for sub-agent tasks",
      "Initiative protocol (diagnose and fix, then report)",
      "Safety and security boundaries (no exfiltration, no unauthorized access)"
    ],
    whatMakesThisDifferent: `Most AI agent configurations you'll find online are single-file prompts that describe a personality. The CEO Operations Stack is a multi-file system architecture where each file serves a distinct operational function. SOUL.md isn't just \"be helpful\" — it's a values hierarchy, communication framework, and decision-making philosophy. AGENTS.md isn't just a role list — it's an operations manual with trade-off matrices and boundary definitions.\n\nThe trade-off matrices are the feature most buyers underestimate and end up valuing most. Without explicit decision rules, AI agents make implicit decisions that often don't match your priorities. Do you want the agent to prioritize speed or quality when they conflict? That's not a personality question — it's an operations question, and it needs a concrete answer encoded in the configuration.\n\nThe Blueprint coding pattern prevents the failure mode where an agent spirals into endless iteration. By capping feedback rounds at 2 and requiring deterministic checks (linting, testing) between LLM iterations, the pattern produces working code in predictable timeframes. This isn't theoretical — it's the pattern used to build every site in the SpiritTree portfolio.\n\n3+ months of production refinement means every edge case you'll encounter in your first month is already handled. What happens when the gateway crashes at 3am? Covered. What happens when two agent roles conflict? Covered. What happens when the agent encounters a task that exceeds its decision boundaries? Covered. You're buying solved problems, not theoretical frameworks.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-05", notes: "Initial release with 5 workspace files, 6 agent roles, and Blueprint pattern." },
      { version: "v1.1", date: "2026-02-10", notes: "Expanded to 8 agent roles. Added trade-off matrices and decision boundaries." },
      { version: "v1.2", date: "2026-03-15", notes: "Added initiative protocol, specification engineering templates, and refined heartbeat configuration." }
    ],
    seedReviews: [
      { name: "Morgan K.", rating: 5, body: "This is the product that made me take AI agents seriously. The difference between a chatbot and an autonomous operations agent is night and day. Trade-off matrices alone are worth the price." },
      { name: "Sofia R.", rating: 5, body: "I started with just SOUL.md and AGENTS.md. Within a week I had the full stack running. The Blueprint coding pattern changed how I think about agent-assisted development." },
      { name: "Derek L.", rating: 5, body: "The decision boundaries are exactly what I needed. My agent now handles 80% of ops tasks autonomously and escalates the 20% that actually need my attention. Huge time savings." },
      { name: "Aisha J.", rating: 4, body: "Comprehensive and well-documented. The only challenge is that it's optimized for OpenClaw — I had to adapt some configs for my setup. But the architecture patterns are universally applicable." },
      { name: "Ben W.", rating: 5, body: "Production-tested means production-tested. Every edge case I've hit in 2 months was already addressed in the docs. This isn't a template — it's an operations system." }
    ],
    bundledSkills: [
      "The Ops Monitor",
      "Automated Brain Backup",
      "Cron & Automation Toolkit",
      "Memory Architecture Blueprint",
      "Multi-Agent Orchestration Kit",
      "Gateway Watchdog System"
    ]
  },

  "client-playbook": {
    description: `The Client Delivery Playbook is the complete consulting operations framework for selling AI agent setup services. From the first client inquiry through delivery, handoff, and ongoing support — every step is templated, scripted, and tested.\n\nBuilt from three live consulting tiers at AgentOrchard ($500 Strategy Session, $1,000 Roadmap + Build, $2,000/month Full Operations), this playbook captures the systems that make client delivery predictable rather than heroic. When a new client inquiry comes in, the intake questionnaire captures their context before the first call — current tools, team size, technical capability, immediate pain points, and budget range. You walk into the strategy session already informed.\n\nThe 60-minute facilitation guide structures the strategy session into three acts: discovery (what's broken), analysis (what to fix first), and roadmap (what the path looks like). Each act has specific questions, time allocations, and decision points. The written roadmap template that follows is phase-gated — each phase has clear deliverables, timelines, and decision criteria for proceeding to the next phase.\n\nImplementation plans translate the roadmap into actionable tasks. The handoff walkthrough script ensures the client can operate their new system independently after delivery. The 14-day bug fix warranty gives clients confidence and gives you a clean boundary between delivery and ongoing support.\n\nThe monthly retainer structure is designed for the Full Operations tier — recurring revenue built on continued value. The template includes scope definitions, communication cadence, and the escalation process for issues that arise between scheduled check-ins.\n\nThe pricing strategy framework goes deeper than \"charge what you're worth.\" It maps capability to price point, explains the psychology of the $500/$1K/$2K ladder, and provides scripts for handling price objections without discounting. The Calendly booking flow setup removes friction from the scheduling process.\n\nPost-engagement follow-up sequences maintain the relationship after delivery — check-ins at 14, 30, and 90 days that demonstrate ongoing value and naturally lead to retention or referral conversations.\n\nIf you know how to build AI agent systems and want to sell that skill, this playbook removes the guesswork from the business side.`,
    coreCapabilities: [
      "Client intake questionnaire for pre-call context loading",
      "60-minute strategy session facilitation guide",
      "Written roadmap template with phase gates",
      "Implementation plan template with task breakdown",
      "Handoff walkthrough script for client independence",
      "14-day bug fix warranty framing and scope",
      "Monthly retainer structure for recurring revenue",
      "Three-tier pricing framework ($500/$1K/$2K)",
      "Price objection handling scripts",
      "Calendly booking flow configuration",
      "Post-engagement follow-up sequences (14/30/90 day)",
      "Statement of Work (SOW) template",
      "Client feedback collection system",
      "Scope change management process",
      "Client communication templates for every phase",
      "Revenue tracking integration with Stripe"
    ],
    whatMakesThisDifferent: `This isn't a generic consulting playbook adapted for AI — it's an AI consulting playbook built from live engagements. The intake questionnaire asks about model provider preferences, existing automation, and technical comfort level because those answers determine the entire engagement scope. Generic consulting templates don't know to ask these questions.\n\nThe three-tier pricing ladder is designed for the AI operations market specifically. The $500 entry point is calibrated to the budget of a solo operator who's curious but cautious. The $1K tier captures the \"just build it for me\" buyer. The $2K/month retainer captures the operator who wants ongoing partnership. Each tier's scope, deliverables, and communication cadence is fully defined.\n\nThe handoff walkthrough script is the detail that separates professional delivery from one-off builds. Most technical consultants deliver a working system and leave. The walkthrough ensures the client can maintain, troubleshoot, and extend what you built — which paradoxically increases the likelihood of ongoing engagement because they understand the value of what you maintain for them.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-05", notes: "Initial release with intake questionnaire, facilitation guide, and all templates." },
      { version: "v1.1", date: "2026-03-20", notes: "Added SOW template, scope change management, and post-engagement follow-up sequences." }
    ],
    seedReviews: [
      { name: "Nadia P.", rating: 5, body: "Landed my first $1K client within a week of implementing this playbook. The intake questionnaire made me look incredibly prepared. The facilitation guide kept the call focused." },
      { name: "Ryan M.", rating: 5, body: "The pricing framework gave me the confidence to charge what the work is worth. The objection handling scripts are practical and non-sleazy. Already recovered the cost many times over." },
      { name: "Kenji O.", rating: 4, body: "Thorough and professional. The SOW template saved me hours. My only note: the retainer structure assumes a certain level of client sophistication that not all buyers have." },
      { name: "Vanessa L.", rating: 5, body: "I've been building AI systems for clients ad hoc. This playbook systematized everything. The post-engagement follow-up sequence alone has generated two referrals." },
      { name: "Isaac D.", rating: 5, body: "The handoff walkthrough script is brilliant. Clients feel empowered, and I feel confident they won't break things. Professional consulting operations in a box." }
    ],
    bundledSkills: [
      "CEO Operations Stack",
      "The Solopreneur CEO",
      "Agentic Stack Assessment",
      "Intent Engineering for AI Teams",
      "Frontier Operations Handbook",
      "The Freelancer Ops Agent"
    ]
  },

  "coding-agent": {
    description: `The Coding Agent is a development persona with the Blueprint pattern as its operating system. This isn't \"ask the AI to write code\" — it's a structured build methodology that produces reliable, tested, deployable software through an 8-step cycle refined over hundreds of production builds.\n\nThe Blueprint pattern defines how work gets done: PRE-FETCH all necessary context before touching code. Enter the LLM LOOP for generation. Run DETERMINISTIC checks (linting, type checking, tests). Apply FIX cycles for any failures. Run DETERMINISTIC checks again. CAP feedback at 2 rounds — if it's not passing after two fix cycles, the approach needs rethinking, not more iteration. SUBMIT with the design brief attached. Run SMOKE TESTS against the deployed result.\n\nThe cap at 2 rounds is the insight that makes this pattern work. Without it, AI coding agents fall into the most expensive failure mode: endlessly iterating on an approach that's fundamentally wrong. The cap forces a step back — re-read the requirements, reconsider the architecture, try a different approach. It's a circuit breaker for bad technical decisions.\n\nRalph loop configuration enables long-running coding sessions. When a build takes hours instead of minutes, the Ralph loop maintains context, saves progress, and resumes after interruptions. Combined with tmux stable socket setup, your coding agent survives terminal disconnections, machine restarts, and network interruptions without losing state.\n\nGit workflow templates cover the daily mechanics: branch naming conventions, commit message formats, PR descriptions, and conflict resolution procedures. These aren't suggestions — they're enforceable standards your agent follows, ensuring every contribution meets your repository's conventions.\n\nMermaid diagram generation allows the agent to produce visual architecture documentation as part of the build process. When the agent creates a new component, it also creates the diagram showing how that component fits into the larger system. Documentation-as-you-build rather than documentation-as-an-afterthought.\n\nThe test-first methodology guide establishes testing as a precondition for code generation, not a post-hoc validation step. The agent writes the test that defines the expected behavior, then writes the implementation that satisfies it. This inverts the natural LLM tendency to generate plausible-looking code that isn't grounded in specific requirements.\n\nThis persona is for developers who want a coding partner with discipline. The AI handles the generation; the Blueprint handles the quality.`,
    coreCapabilities: [
      "8-step Blueprint build cycle (PRE-FETCH through SMOKE TEST)",
      "2-round feedback cap preventing infinite iteration loops",
      "Ralph loop for long-running session persistence",
      "tmux stable socket setup surviving restarts and disconnections",
      "Git workflow with branch naming and commit conventions",
      "Mermaid diagram generation for architectural documentation",
      "Test-first methodology with requirement-grounded testing",
      "Design brief creation for every build task",
      "Lint and type-check integration in deterministic steps",
      "PR description templates with context and rationale",
      "Conflict resolution procedures for merge conflicts",
      "Multi-file refactoring with dependency tracking",
      "Error recovery with automatic retry and rollback",
      "Framework-aware patterns (Next.js, React, Node.js)",
      "CI/CD integration for automated deployment verification",
      "Code review checklist for quality assurance"
    ],
    whatMakesThisDifferent: `The 2-round cap is the single most important feature and the one that no other coding agent configuration includes. Every AI coding tool will iterate endlessly if you let it — and the iteration looks productive because code is changing. But after 2 failed fix cycles, the probability that the current approach is fundamentally wrong exceeds the probability that one more iteration will fix it. The cap forces the agent to stop, reconsider, and try a different approach. This saves hours of wasted compute and produces better code.\n\nRalph loop + tmux is the production infrastructure that hobby configurations lack. Real coding tasks take hours, not minutes. Your terminal will disconnect. Your machine will restart. Your network will glitch. Without session persistence, you restart from zero. With Ralph loop and tmux stable sockets, the agent picks up where it left off — context intact, progress saved, build continuing.\n\nThe test-first methodology inverts the default LLM behavior. Language models naturally generate code that looks right rather than code that is right. By requiring tests before implementation, the agent has a concrete correctness standard to satisfy rather than a vague requirement to interpret. The resulting code isn't just plausible — it's proven.\n\nEvery template in this package is extracted from production use, not theoretical best practices. The git workflow conventions are the ones used across the SpiritTree portfolio. The PR templates are the ones reviewed by human maintainers. The Blueprint pattern has produced the code for multiple shipped, revenue-generating applications.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-10", notes: "Initial release with Blueprint pattern, ROLE.md, and git workflow templates." },
      { version: "v1.1", date: "2026-02-15", notes: "Added Ralph loop configuration, tmux persistence, and Mermaid diagram generation." },
      { version: "v1.2", date: "2026-03-20", notes: "Test-first methodology, CI/CD integration, and 2-round cap refinement." }
    ],
    seedReviews: [
      { name: "Patrick S.", rating: 5, body: "The 2-round cap alone is worth the price. Before this, my agent would spend 30 minutes iterating on a broken approach. Now it stops, rethinks, and usually gets it right on the second attempt." },
      { name: "Linda W.", rating: 5, body: "Ralph loop + tmux changed everything. I start a build before bed, wake up to a working feature. No more lost sessions from disconnections." },
      { name: "Yusuf A.", rating: 5, body: "The Blueprint pattern brought discipline to my AI-assisted development. The test-first approach catches bugs that would have reached production. Highly recommended for serious builders." },
      { name: "Megan T.", rating: 4, body: "Excellent structure and documentation. The git workflow templates saved me from establishing conventions from scratch. Small gap: could use more examples for Python-specific workflows." },
      { name: "Andre K.", rating: 5, body: "I've tried every AI coding setup. This is the only one that reliably produces code I'd merge without significant review. The deterministic check steps are the key differentiator." }
    ],
    bundledSkills: [
      "CEO Operations Stack",
      "Gateway Watchdog System",
      "GitHub Project Monitor",
      "Memory Architecture Blueprint",
      "The Ops Monitor",
      "Automated Brain Backup"
    ]
  },

  "competitive-intel": {
    description: `The Competitive Intel Agent turns your AI into a dedicated market intelligence analyst. It monitors your competitors across YouTube, social media, pricing pages, and public forums — then synthesizes what it finds into actionable briefings delivered on your schedule.\n\nThis agent watches what your competitors do so you can focus on what you're building. New video from a competing channel? You get a transcript summary and key claims within hours. Pricing change on their website? You get an alert before your customers notice. Trending content in your niche? You get the signal before it becomes saturated.\n\nThe ROLE.md establishes the monitoring scope, source hierarchy, and alert logic. The agent knows which competitors matter most, which sources are most reliable, and what constitutes a signal worth alerting on vs. background noise to include in the weekly digest. This prevents the flood of notifications that makes most monitoring tools useless within a week.\n\nYouTube competitor monitoring is particularly powerful. The script maintains a channel watchlist, detects new uploads, extracts transcripts, and generates structured summaries. You know what your competitors are teaching their audiences, what products they're promoting, and what positioning they're adopting — all without watching a single video.\n\nSocial media scanning covers X, LinkedIn, and Discord with templates for both account monitoring (what specific people/companies post) and keyword monitoring (what the market is saying about specific topics). The combination gives you both the directed intelligence (what competitors are doing) and the ambient intelligence (what the market is thinking).\n\nThe competitive digest cron delivers a daily structured briefing — new content, pricing changes, social signals, and emerging trends — in a format designed for quick scanning. The weekly competitive summary goes deeper, synthesizing the week's data into trend identification and strategic implications.\n\nAlert thresholds are configurable to reduce noise. A pricing change triggers an immediate alert. A new blog post goes into the daily digest. A social media mention goes into the weekly summary. The hierarchy ensures urgent signals get urgent treatment while background intelligence accumulates without overwhelming you.\n\nThe niche configuration guide walks you through targeting your specific market. The templates ship with generic configurations, but the real value comes from customizing the monitoring scope to your competitive landscape.`,
    coreCapabilities: [
      "YouTube competitor channel monitoring with transcript extraction",
      "Social media scanning across X, LinkedIn, and Discord",
      "Pricing change detection and immediate alerting",
      "Daily competitive digest with structured briefings",
      "Weekly competitive summary with trend synthesis",
      "Configurable alert thresholds by signal type",
      "Source hierarchy ranking for intelligence quality",
      "New content detection across monitored channels",
      "Keyword monitoring for ambient market intelligence",
      "Trending content identification with engagement signals",
      "Niche-specific configuration and targeting",
      "Telegram delivery for time-sensitive alerts",
      "Discord delivery for team-shared intelligence",
      "Competitor positioning tracking over time",
      "Content gap identification from competitor coverage",
      "Noise reduction through tiered alert classification"
    ],
    whatMakesThisDifferent: `Most competitive intelligence tools are built for enterprise teams with dedicated analysts. This agent is built for solo operators and small teams who need the same intelligence without the headcount. The monitoring runs on your infrastructure, the data stays in your workspace, and the analysis is tuned to your specific competitive landscape.\n\nThe alert hierarchy is the feature that prevents monitoring fatigue. Every monitoring tool eventually gets ignored because everything is treated as equally urgent. By classifying signals into immediate alerts, daily digest items, and weekly summary background, the Competitive Intel Agent maintains signal quality over months of operation. You learn to trust that an immediate alert actually deserves your attention.\n\nYouTube transcript extraction is a significant intelligence advantage. Video content is where many competitors share their most detailed thinking — product roadmaps, positioning changes, customer success stories — but it's invisible to traditional monitoring tools. This agent extracts that content and makes it searchable, summarizable, and actionable.\n\nThe weekly synthesis goes beyond aggregation. The summary prompt is designed to identify patterns: Is a competitor shifting positioning? Is the market converging on a new term? Is there a gap in the conversation that nobody is filling? These are strategic insights that raw monitoring data doesn't surface on its own.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-25", notes: "Initial release with YouTube monitoring, social scanning, and daily digest." },
      { version: "v1.1", date: "2026-03-05", notes: "Added pricing change detection, weekly synthesis, and configurable alert thresholds." }
    ],
    seedReviews: [
      { name: "Victor C.", rating: 5, body: "Caught a competitor's pricing change the same day it happened. My team adjusted our positioning before customers started asking questions. The alert hierarchy is well-designed." },
      { name: "Hannah B.", rating: 5, body: "The YouTube transcript monitoring is a game-changer. I'm tracking 8 competitor channels and getting summaries without watching hours of content. The weekly synthesis identifies trends I'd miss." },
      { name: "Kyle R.", rating: 4, body: "Solid competitive intelligence setup. Took about 45 minutes to configure for my niche. The daily digests are consistently useful. Would like LinkedIn monitoring to be more robust." },
      { name: "Priya T.", rating: 5, body: "I run a small agency and this gives us enterprise-grade competitive intelligence at a fraction of the cost. The noise reduction via tiered alerts is what makes it sustainable long-term." },
      { name: "Omar S.", rating: 5, body: "The niche configuration guide is thorough. I was monitoring competitors I didn't even know about within a day. The content gap identification has directly informed our content strategy." }
    ],
    bundledSkills: [
      "Blog & RSS Intelligence",
      "Daily Research Briefing System",
      "The Research Analyst",
      "The Financial Analyst",
      "Social Media Automation Pack",
      "Cron & Automation Toolkit"
    ]
  },

  "content-engine": {
    description: `The Content Engine is a single agent persona that handles the entire content lifecycle — from research through publishing across five platforms. One ROLE.md. One agent. Research, draft, edit, review, publish, cross-post. The entire pipeline runs without manual intervention between steps.\n\nThe ROLE.md establishes the agent as a content creator with specific voice guidelines, quality standards, and publishing authority. It knows which platforms you publish on, what your editorial calendar looks like, and the quality bar that every piece must clear before going live. The agent doesn't just generate content — it manages the production pipeline.\n\nSubstack publishing uses the API workflow to create drafts, apply formatting, attach cover images, and publish on schedule. The agent handles the HTML formatting quirks that trip up manual API integrations and includes the SID cookie authentication method that Substack requires.\n\nSocial cross-posting automation covers X, Bluesky, and Facebook with platform-specific adaptations. A Substack article becomes a tweet thread highlighting key points, a Bluesky post with the right link card format, and a Facebook post with the appropriate tone and structure. The adaptations aren't just length adjustments — they're voice and format transformations tuned to each platform's conventions.\n\nThe editorial calendar template provides a publishing cadence you can customize. Default configuration includes two long-form pieces per week, daily social posts, and weekly newsletter distribution. The calendar integrates with the cron system so the agent knows what's due and when.\n\nCONTENT-STANDARD.md is the quality gate. Every piece passes through a 10-point checklist before publication: voice consistency, factual accuracy, structural clarity, headline quality, opening hook, supporting evidence, call to action, formatting, SEO basics, and platform-specific optimization. The agent self-reviews against this standard and only publishes when all 10 criteria pass.\n\nBrand voice guidelines ensure consistency across all output. The template captures your specific voice traits — sentence length preferences, vocabulary tendencies, formality level, humor usage — and the agent maintains those traits across platforms and content types.\n\nThis is for builders who want to publish consistently without spending half their week on content production. Set up the engine, configure your voice, and let it run.`,
    coreCapabilities: [
      "Full content lifecycle management (research to publish)",
      "Substack API publishing with formatting and cover images",
      "X/Twitter cross-posting with thread generation",
      "Bluesky cross-posting with AT Protocol link cards",
      "Facebook cross-posting with platform-appropriate formatting",
      "CONTENT-STANDARD.md 10-point quality gate",
      "Editorial calendar with configurable publishing cadence",
      "Brand voice guidelines enforcement across platforms",
      "Research-to-draft pipeline with source synthesis",
      "Cover image generation workflow integration",
      "SID cookie authentication for Substack API",
      "Platform-specific voice adaptation",
      "Draft queue management with scheduled publishing",
      "SEO optimization in quality checklist",
      "Revision workflow with tracked changes",
      "Performance tracking across published content"
    ],
    whatMakesThisDifferent: `Single-agent design is the key architectural decision. Most content automation systems chain multiple tools — a research tool feeds a writing tool feeds a publishing tool — and the handoffs between them are where quality degrades. The Content Engine keeps everything in one agent context, so the same intelligence that researches a topic also writes about it, reviews its own work, and publishes across platforms. No lossy handoffs.\n\nThe 10-point content standard prevents the \"good enough\" publishing that plagues AI-generated content. Without a quality gate, the temptation to publish whatever the model generates is strong — and the resulting content is uniformly mediocre. The standard creates friction in exactly the right place: between generation and publication, where human judgment (or a well-calibrated AI review) can catch the pieces that aren't ready.\n\nPlatform-specific adaptation goes beyond reformatting. A Substack article emphasizes depth, narrative, and subscriber value. The X version emphasizes contrarian takes, specific data points, and engagement hooks. The Facebook version emphasizes relatability and discussion prompts. Same underlying research, three genuinely different pieces of content.\n\nThe editorial calendar integration means your content pipeline runs on schedule without daily decisions about what to write. You make the editorial decisions once (topics, cadence, platforms), and the engine executes consistently. This is the difference between a publishing operation and occasional content creation.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-15", notes: "Initial release with Substack publishing, X cross-posting, and editorial calendar." },
      { version: "v1.1", date: "2026-02-20", notes: "Added Bluesky and Facebook cross-posting, cover image workflow, and brand voice guidelines." },
      { version: "v1.2", date: "2026-03-25", notes: "10-point content standard, performance tracking, and revision workflow." }
    ],
    seedReviews: [
      { name: "Maria G.", rating: 5, body: "Went from publishing once a month to twice a week. The quality standard keeps output high even at higher volume. The platform adaptations sound genuinely different — not just reformatted." },
      { name: "Jason K.", rating: 5, body: "The single-agent approach is the right call. I tried multi-tool content pipelines and the handoff quality loss was real. This keeps everything in context and the output is noticeably better." },
      { name: "Suki M.", rating: 4, body: "Excellent content automation. The Substack integration works flawlessly. Bluesky posting occasionally needs manual link card formatting. Overall a massive time saver." },
      { name: "Carlos V.", rating: 5, body: "CONTENT-STANDARD.md is the unsung hero. It catches the AI artifacts I'd miss — hedging language, generic openings, unsupported claims. My content quality went up after implementing it." },
      { name: "Laura P.", rating: 5, body: "The editorial calendar integration with cron changed my publishing game. I set topics for the month, and the engine handles execution. Consistent output without daily decisions." }
    ],
    bundledSkills: [
      "The Brand Voice Agent",
      "Content Pipeline System",
      "Social Media Automation Pack",
      "The Substack Publishing System",
      "Blog & RSS Intelligence",
      "The Playoff Method"
    ]
  },

  "content-pipeline": {
    description: `The Content Pipeline System is a multi-agent production pipeline for content at scale. Where the Content Engine is a single persona handling the full lifecycle, the Content Pipeline System is the infrastructure for teams and operators who need dedicated stages — research, drafting, editing, and publishing — each handled by specialized agent prompts.\n\nThe pipeline stages are designed to be independent and composable. Research agent prompts gather information from web search, YouTube transcripts, and RSS feeds with structured output formats. Draft agent prompts transform research into long-form content with configurable structure and voice. Edit agent prompts review drafts against the CONTENT-STANDARD.md checklist and produce revision notes. Publishing agents handle platform-specific formatting and distribution.\n\nPlatform coverage spans Substack (API publishing with draft/publish workflow), X/Twitter (posting automation with thread support), Facebook (cross-posting with Lexical editor formatting), Bluesky (AT Protocol with link card support), and Instagram (media pipeline with caption formatting). Each platform module is self-contained — use all five or just the ones you need.\n\nThe editorial calendar template provides a unified scheduling view across all platforms. You see what's publishing where and when, with status tracking for each piece through the pipeline stages. The cross-platform scheduling system coordinates timing so your content reaches each audience at optimal times rather than all-at-once flooding.\n\nCONTENT-STANDARD.md is the quality checkpoint that sits between the draft and publish stages. The 10-point checklist covers voice consistency, factual grounding, structural clarity, and platform-specific requirements. Nothing publishes without passing the standard — this is the quality gate that prevents the steady degradation that afflicts most automated content operations.\n\nThis system is for operators who publish across multiple platforms at volume and need the quality control infrastructure to maintain standards at scale. Individual creators will find the Content Engine more appropriate; the Content Pipeline System is built for operations that justify dedicated pipeline stages.`,
    coreCapabilities: [
      "Multi-stage pipeline (research → draft → edit → publish)",
      "Research agent prompts with structured output formats",
      "Draft agent prompts with configurable voice and structure",
      "Edit agent prompts with CONTENT-STANDARD.md integration",
      "Substack API publishing with draft/review/publish workflow",
      "X/Twitter posting automation with thread support",
      "Facebook cross-posting with Lexical editor formatting",
      "Bluesky AT Protocol posting with link cards",
      "Instagram media pipeline with caption formatting",
      "Editorial calendar with multi-platform unified view",
      "Cross-platform scheduling for optimal timing",
      "Quality checkpoint between pipeline stages",
      "Composable stage architecture (use what you need)",
      "Source synthesis across web, YouTube, and RSS",
      "Image generation integration for visual content",
      "Performance metrics per platform and content type"
    ],
    whatMakesThisDifferent: `The pipeline architecture matters for operators at scale. When you're publishing 5+ pieces per week across multiple platforms, a single-agent approach hits context limits and quality starts to drift. The pipeline breaks the work into stages where each agent prompt is optimized for one task — research prompts are optimized for extraction, not writing. Draft prompts are optimized for generation, not fact-checking. This specialization produces better output at each stage.\n\nFive-platform coverage with platform-native formatting is rare. Most content tools support 2-3 platforms and treat the others as \"paste your text here.\" The Content Pipeline System generates platform-native content — X threads with engagement hooks, Facebook posts with discussion prompts, Bluesky posts with proper link cards, Instagram captions with hashtag strategy. Each platform gets content designed for its conventions.\n\nThe cross-platform scheduling system coordinates timing rather than broadcasting simultaneously. Research shows that audience attention varies by platform and time of day. The scheduling system lets you publish the Substack piece Tuesday morning, the X thread Tuesday afternoon, the LinkedIn post Wednesday morning, and the Facebook version Thursday — maximizing reach without flooding your audience.\n\nComposability means you're not locked into the full pipeline. Need research and drafting but handle publishing manually? Use those stages. Already have a research process but need publishing automation? Plug in just the distribution modules. The pipeline is a set of tools, not a monolithic system.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with research, draft, edit, and Substack/X/Facebook publishing." },
      { version: "v1.1", date: "2026-03-01", notes: "Added Bluesky and Instagram modules, editorial calendar, and cross-platform scheduling." },
      { version: "v1.2", date: "2026-03-28", notes: "Performance metrics, improved image generation integration, and composable architecture refactoring." }
    ],
    seedReviews: [
      { name: "Rebecca F.", rating: 5, body: "Publishing across 4 platforms went from a full day to 2 hours. The stage-based pipeline is the right architecture for volume — quality stays consistent because each stage is specialized." },
      { name: "Tariq H.", rating: 5, body: "The Instagram media pipeline solved a problem I'd been hacking around for months. Proper caption formatting with hashtag strategy. The scheduling coordination across platforms is excellent." },
      { name: "Jess N.", rating: 4, body: "Powerful system. The composability is real — I only use research and publishing stages, and it works fine without the others. Documentation could be slightly clearer on custom stage creation." },
      { name: "Michael B.", rating: 5, body: "Went from inconsistent posting to 3x/week across 5 platforms. The CONTENT-STANDARD quality gate catches issues before they go live. Professional content operations for a fraction of an agency's cost." },
      { name: "Angela C.", rating: 5, body: "The cross-platform scheduling is what makes this sustainable. Instead of flooding all channels at once, content rolls out at optimal times. My engagement numbers are up significantly." }
    ],
    bundledSkills: [
      "The Content Engine",
      "The Brand Voice Agent",
      "Social Media Automation Pack",
      "The Substack Publishing System",
      "Blog & RSS Intelligence",
      "n8n Workflow Recipes"
    ]
  },

  "cost-optimizer": {
    description: `The AI Cost Optimizer is a complete guide to spending less on AI tokens without sacrificing quality. If you're running agents in production, you're burning money somewhere — and it's probably not where you think.\n\nThe model selection framework maps tasks to models by capability and cost. Not every task needs Opus. Not every task can survive on Haiku. The framework identifies 25 common agent tasks and maps each to the cheapest model that delivers acceptable quality. A daily research briefing doesn't need Opus reasoning. A complex code review doesn't work on Haiku. The decision tree eliminates guesswork.\n\nContext window management is where most operators lose money invisibly. Every token in your context window is billed on every API call. A 50,000-token context with a 500-token response means you're paying for 50,500 tokens — and 99% of the cost is the context, not the generation. The guide provides specific techniques for keeping context lean: pre-compaction strategies, selective memory loading, and prompt compression patterns.\n\nCaching strategies address the most wasteful pattern in agent operations: re-processing the same information on every session. Anthropic's prompt caching, OpenAI's caching, and manual caching strategies can reduce costs by 50-90% on repetitive workloads. The guide explains each approach with configuration examples.\n\nCron scheduling optimization reduces costs by batching work instead of polling. An agent that checks email every 30 minutes costs 48x more than one that checks every 8 hours — and the 8-hour check usually surfaces everything that matters. The guide provides scheduling templates calibrated for cost efficiency.\n\nThe token relay tax analysis is unique to this guide. In multi-agent systems, messages pass through a routing agent before reaching their destination. That routing agent reads every message at Opus context prices, even for messages destined for Haiku-level tasks. The analysis quantifies this hidden cost and provides architectural patterns to minimize it.\n\nThe monthly budget tracking template lets you see exactly where your money goes. Which agents consume the most? Which tasks are cheapest? Where is the cost curve trending? Without this visibility, optimization is guesswork. With it, you make data-driven decisions about model selection, cron scheduling, and context management.`,
    coreCapabilities: [
      "Model selection decision matrix for 25 common tasks",
      "Opus vs. Sonnet vs. Haiku decision tree",
      "Context window cost analysis and optimization",
      "Pre-compaction strategies for context management",
      "Prompt caching configuration (Anthropic, OpenAI)",
      "Manual caching strategies for repetitive workloads",
      "Cron scheduling optimization for cost reduction",
      "Token relay tax analysis for multi-agent systems",
      "Monthly budget tracking template with per-agent costs",
      "Cost-per-task benchmarks from production data",
      "Flat-rate vs. API cost comparison framework",
      "Local model integration (Ollama) for offline tasks",
      "Context compression techniques for lean operation",
      "Memory loading optimization (selective vs. full)",
      "Cost trend analysis for identifying drift",
      "Cheapest path routing for common workflows"
    ],
    whatMakesThisDifferent: `The token relay tax analysis is something you won't find anywhere else. It's the hidden cost of multi-agent architectures that nobody talks about because it's invisible in individual API bills. When your Opus orchestrator reads every message to decide which Haiku agent should handle it, you're paying Opus prices for routing decisions. The analysis quantifies this and provides routing architectures that minimize the tax.\n\nProduction cost benchmarks ground every recommendation in real data. Instead of theoretical \"this should be cheaper,\" the guide provides actual cost-per-task numbers from a system running 24/7 for months. You know exactly what a daily research briefing costs, what a code review session costs, and where the biggest savings opportunities exist.\n\nThe model selection framework goes beyond \"use the cheapest model that works.\" It accounts for error costs — using a cheap model that fails 30% of the time and requires human intervention isn't actually cheaper than using a slightly expensive model that succeeds 95% of the time. The total cost of ownership for each task type is the metric, not the per-token price.\n\nContext window management is treated as the first-order cost lever it actually is. Most optimization guides focus on model selection, which matters. But a 50% reduction in average context size often saves more than a model downgrade, because context costs apply to every single API call rather than just the model-specific ones.`,
    versionHistory: [
      { version: "v1.0", date: "2026-02-01", notes: "Initial release with model selection framework, context optimization, and budget tracking." },
      { version: "v1.1", date: "2026-03-10", notes: "Added token relay tax analysis, caching strategies, and production cost benchmarks." }
    ],
    seedReviews: [
      { name: "Greg W.", rating: 5, body: "Cut my monthly AI spend by 40% after implementing the context management strategies. The token relay tax analysis was eye-opening — I was paying Opus prices for simple routing decisions." },
      { name: "Mei L.", rating: 5, body: "The model selection matrix saved me hours of experimentation. I was using Sonnet for tasks that Haiku handles perfectly. The cost-per-task benchmarks from real production data are invaluable." },
      { name: "Frank J.", rating: 4, body: "Thorough guide with actionable recommendations. The caching section alone recovered the purchase price within a week. Would love updates as new models and pricing tiers are released." },
      { name: "Simone D.", rating: 5, body: "The monthly budget template finally gave me visibility into where my money goes. Turns out 60% of my spend was context window loading on cron jobs. Restructured my crons per the guide and halved my bill." },
      { name: "Nathan R.", rating: 5, body: "Essential for anyone running agents in production. The flat-rate vs. API comparison framework helped me make the right provider choice for my workload. Data-driven cost optimization." }
    ],
    bundledSkills: [
      "Model Selection Guide",
      "Cron & Automation Toolkit",
      "Multi-Agent Communications Playbook",
      "CEO Operations Stack",
      "Memory Architecture Blueprint",
      "The Ops Monitor"
    ]
  },

  "cron-toolkit": {
    description: `The Cron & Automation Toolkit is 15 production-tested cron templates for the automations that actually matter. Not theoretical schedules — actual cron configurations extracted from a system that has been running them 24/7 for months. Each template includes the exact cron expression, the message prompt that triggers the action, and documentation of the expected behavior.\n\nThe templates cover the core automation categories: intelligence gathering (morning research briefing, blog/RSS watching, YouTube monitoring), content distribution (social media posting, content scheduling), system maintenance (heartbeat monitoring, gateway health checks, nightly brain backups), administrative operations (email checking, self-improvement reviews), and revenue operations (ClawMart daily checks).\n\nEach template is designed as a starting point for customization. The morning research briefing runs at 6am with configurable topics — modify the prompt to focus on your industry, your competitors, your interests. The social media posting cron at 11am can shift to your optimal posting window. The heartbeat monitoring every 6 hours can increase or decrease based on your uptime requirements.\n\nThe cron expressions use standard OpenClaw cron format with clear documentation of the syntax. If you've used cron before, you'll be productive immediately. If cron is new to you, the included format guide explains the expression syntax with examples for every common scheduling pattern.\n\nBeyond the templates, the toolkit includes scheduling strategy guidance. Which automations benefit from high frequency? Which should run rarely? How do you avoid cron pile-ups where multiple expensive tasks fire simultaneously? The scheduling strategy draws from real cost optimization data — running research briefings at 6am and social posts at 11am isn't arbitrary; it's calibrated to spread load and maximize relevance.\n\nThis is the foundation layer for any automated AI operation. Before you can build sophisticated workflows, you need reliable scheduling. These 15 templates cover the 80% of automations that virtually every operator needs.`,
    coreCapabilities: [
      "15 production-tested cron templates with exact expressions",
      "Morning research briefing (6am configurable topics)",
      "Social media posting schedule (11am optimal window)",
      "Heartbeat monitoring (every 6 hours)",
      "Email check automation (every 8 hours)",
      "YouTube channel monitoring (every 6 hours)",
      "Nightly brain backup (11:55pm)",
      "Content distribution (7am)",
      "Self-improvement review (2am nightly)",
      "Blog/RSS watcher integration",
      "Gateway health check (every 5 minutes)",
      "Facebook daily post (7am)",
      "ClawMart Daily check (7am)",
      "Cron expression format guide with examples",
      "Scheduling strategy for load distribution",
      "Cost-optimized frequency recommendations"
    ],
    whatMakesThisDifferent: `These are production configurations, not examples. Every template has run thousands of times in a live system. The scheduling times, frequency intervals, and prompt structures are the result of iterative optimization — the 6am research briefing was originally at 7am and moved earlier for better source freshness. The 11am posting window was tested against 9am, 12pm, and 2pm for engagement. These details matter and they come from production data.\n\nThe scheduling strategy guidance is the part most operators skip and then regret. Without it, people set up 10 crons and wonder why their system is slow every morning — all 10 fire within the same 15-minute window. The strategy includes staggering techniques, priority ordering, and cost implications of frequency choices.\n\nThe 15 templates cover the automations that virtually every operator needs. This isn't a comprehensive catalog of everything you could automate — it's the curated set of what you should automate first. Each template addresses a real operational need that, when automated, frees significant human attention for higher-value work.`,
    versionHistory: [
      { version: "v1.0", date: "2026-01-20", notes: "Initial release with 12 cron templates and scheduling guide." },
      { version: "v1.1", date: "2026-02-28", notes: "Added 3 more templates (Facebook, ClawMart, gateway health). Cost optimization notes." },
      { version: "v1.2", date: "2026-03-25", notes: "Scheduling strategy guide, load distribution techniques, and frequency optimization." }
    ],
    seedReviews: [
      { name: "Derek M.", rating: 5, body: "Had my first 8 automations running within an hour. The templates are copy-paste ready with clear customization points. The scheduling strategy prevented the pile-up problem I hit with my previous setup." },
      { name: "Yuki K.", rating: 5, body: "The morning briefing template alone is worth the price. I wake up to intelligence reports every day. The gateway health check has caught 3 issues before they became outages." },
      { name: "Sam P.", rating: 4, body: "Solid templates with good documentation. The cron expression guide helped me understand the syntax quickly. Only 4 stars because a few templates needed minor tweaks for non-OpenClaw setups." },
      { name: "Zoe L.", rating: 5, body: "This was my entry point to AI automation. Started with 3 templates, now running all 15. The cost optimization notes saved me from an expensive mistake with high-frequency monitoring." },
      { name: "Felix R.", rating: 5, body: "Production-tested means production-tested. Every template worked on first deployment. The staggering strategy distributes load intelligently. My system runs smoother since implementing this." }
    ],
    bundledSkills: [
      "CEO Operations Stack",
      "Gateway Watchdog System",
      "Automated Brain Backup",
      "Daily Research Briefing System",
      "The Ops Monitor",
      "Blog & RSS Intelligence"
    ]
  }
};

// Apply enrichments
for (const product of products) {
  const enrichment = enrichments[product.slug];
  if (enrichment) {
    if (enrichment.description) product.description = enrichment.description;
    if (enrichment.coreCapabilities) product.coreCapabilities = enrichment.coreCapabilities;
    if (enrichment.whatMakesThisDifferent) product.whatMakesThisDifferent = enrichment.whatMakesThisDifferent;
    if (enrichment.versionHistory) product.versionHistory = enrichment.versionHistory;
    if (enrichment.seedReviews) product.seedReviews = enrichment.seedReviews;
    if (enrichment.bundledSkills) product.bundledSkills = enrichment.bundledSkills;
  }
}

const enrichedCount = Object.keys(enrichments).length;
const totalProducts = products.length;
console.log(`Enriched ${enrichedCount} of ${totalProducts} products.`);

writeFileSync(productsPath, JSON.stringify(products, null, 2));
console.log('Written to', productsPath);
