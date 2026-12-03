// Single source of truth for page content. Mirrors renderVals() from the
// Design Compiler source so copy edits happen in one place.

export interface Stat {
	v: string;
	k: string;
}

export interface Project {
	idx: string;
	name: string;
	kind: string;
	stack: string;
	desc: string;
	/** Omitted for client/internal work that has no public URL — the row then
		renders as a static block rather than a dead link. */
	href?: string | null;
	/** Secondary destinations (a model card, a write-up) shown under the
		description. They sit above the row's stretched link, so they stay
		separately clickable. */
	links?: { label: string; href: string }[];
}

export interface Experience {
	dates: string;
	company: string;
	meta: string;
	role: string;
	points: string[];
}

export interface Post {
	date: string;
	/** The article's own headline — short, as it renders on the piece itself. */
	title: string;
	/**
	 * Headline for listings. A short title that reads fine above its own body
	 * ("Deterministic-First") can be too thin in a list beside longer ones, so
	 * listings show "title: subtitle" while the article page keeps them split.
	 * Falls back to `title` when the two are the same.
	 */
	listTitle: string;
	tag: string;
	href: string;
	excerpt?: string;
	read?: string;
}

export const SITE = {
	name: "Aniket Dalvi",
	initials: "AD",
	role: "Applied AI Engineer",
	title: "Aniket Dalvi - Applied AI Engineer",
	description:
		"Applied AI engineer building RAG, tool-calling and voice agents, evals and fine-tuned models for enterprise clients. I measure what I build and publish the results.",
	year: 2026,
} as const;

// WRITING sits second by design, not in document order: it is the only entry
// that leaves the page for its own route, and it is the work most worth
// surfacing early. The anchors below it still resolve to on-page sections, so
// the scroll-spy in Nav.astro is unaffected by the ordering.
export const NAV = [
	{ label: "WORK", id: "work" },
	{ label: "WRITING", id: "writing" },
	{ label: "ABOUT", id: "about" },
	{ label: "EXPERIENCE", id: "experience" },
	{ label: "CONTACT", id: "contact" },
] as const;

// Every figure here must match the resume. These four are the AI headline
// numbers; the publishing-automation numbers live on its card and the ticker.
// Ranges go in the caption, not the figure: at display size "2.4-2.7s" and
// "200-300" break at the hyphen and stack into two lines. The figure states
// the bound the range supports, and the caption gives the exact range.
export const STATS: Stat[] = [
	{ v: "80%", k: "fewer ad-hoc data requests, via a tool-calling analytics agent" },
	{ v: "95.6%", k: "accuracy on 338 blind requests, 7x faster than a 3B LLM" },
	{ v: "<2.7s", k: "heard latency (2.4-2.7 s) on a Hinglish voice ordering agent" },
	{ v: "200+", k: "pages a day (200-300) through a production RAG platform" },
];

export const SKILL_WORDS = [
	"Python",
	"RAG",
	"Tool-calling agents",
	"Voice agents",
	"Evals",
	"LoRA fine-tuning",
	"MCP",
	"AWS Bedrock",
	"Azure AI Search",
	"FastAPI",
	"React · Next.js",
	"TypeScript",
	"Ollama · Local LLMs",
	"MongoDB · Postgres",
];

export const METRIC_WORDS = [
	"80% fewer data requests",
	"95.6% on 338 blind requests",
	"7x faster on an 8 GB laptop",
	"2.4-2.7 s voice latency",
	"32/32 golden set",
	"25 concurrent calls, 0 errors",
	"200-300 pages a day",
	"1 month → 1 day",
	"2 hrs → 10-15 min",
];

export const PROJECTS: Project[] = [
	{
		idx: "01",
		name: "Voice AI Ordering Agent",
		// A use case, never a client: the company behind it is not named anywhere.
		kind: "PERSONAL · FMCG USE CASE",
		stack: "AWS Bedrock · Transcribe · Polly · FastAPI · MongoDB · React",
		desc: "Hinglish voice agent that phones an absent sales rep's shops, takes multi-item orders and saves them only after a read-back and a spoken \"yes\". The LLM acts only through 10 server-validated tools that check quantities, pack size, stock and credit. 2.4-2.7 s heard latency, 32/32 on a golden set of scenarios, 25 concurrent calls with 0 errors in load tests. Designed and costed the AWS scale-out to 5 lakh calls a day.",
		href: null,
	},
	{
		idx: "02",
		name: "Mining Intelligence Platform",
		kind: "PRODUCTION · NOT PUBLIC",
		stack: "Azure AI Search · RAG · Python · FastAPI · React · MongoDB",
		desc: "Production RAG for an enterprise mining and metals client. An ingestion pipeline indexes industry publications from monitored mailboxes into Azure AI Search, about 200-300 pages a day, and a generation layer turns them into structured intelligence reports on demand. Owned it end to end, then ran handover, hypercare and production monitoring with the client's stakeholders and their security and infrastructure teams. Live in production; Phase 2 in planning.",
		href: null,
	},
	{
		idx: "03",
		name: "Natural-Language Analytics Copilot",
		kind: "INTERNAL · IN USE",
		stack: "MCP · Tool calling · MongoDB · Redis · Valkey · OCR",
		desc: "Tool-calling LLM agent that lets business teams query company databases in plain English and get charts and tables back, cutting ad-hoc data requests by 80%. Built the MCP servers behind it for MongoDB, Redis and Valkey, plus a document Q&A bot with OCR.",
		href: null,
	},
	{
		idx: "04",
		name: "GiTrust - Natural-Language Git",
		kind: "OPEN SOURCE",
		stack: "Kev-0.8B (LoRA fine-tune) · Hugging Face · Python eval harness",
		desc: "Natural-language Git on a local model: a fine-tuned, temperature-calibrated 0.8B decision model scores 95.6% on 338 blind-written requests and answers in 0.5 s against 3.5 s for a 3B LLM (7x faster) on an 8 GB laptop. Its probability thresholds decide whether to act, ask or refuse, and deterministic guardrails own every destructive operation. Found a bug in my own published baseline and corrected it publicly. Built with Claude Code agents against a 427-test suite.",
		href: "https://github.com/aniketdalvi385/gitrust",
		links: [
			{ label: "Model", href: "https://huggingface.co/AniketDalvi385/gitrust-kev-0.8b" },
			{ label: "Write-up", href: "/writing/wrong-shape-not-wrong-size" },
		],
	},
	{
		idx: "05",
		// Not AI, and deliberately not described as AI: the win was finding the
		// bottleneck, which was the handoff.
		name: "Publishing Automation",
		kind: "PRODUCTION",
		stack: "Python · FastAPI · Next.js · HubSpot API · Jinja",
		desc: "The constraint was the handoff, not the writing. I mapped how a 10-person analyst team published 58 newsletters to 5,000+ daily subscribers, proposed a tool, and owned it end to end: it turns an analyst's Word file into HubSpot campaigns and landing pages, cutting per-pod effort from ~2 hours to 10-15 minutes. Also architected the config-driven template engine behind GlobalBiz: 6 reusable templates across 10+ live client newsletters, cutting new-publication setup from ~1 month to 1 day.",
		href: "https://globalbiz.agrknowledgeai.com/",
	},
];

export const SKILLS = [
	"RAG Pipelines",
	"Tool-calling Agents",
	"Voice Agents · Streaming STT / TTS",
	"Evals · Golden & Blind Sets · Calibration",
	"LoRA Fine-tuning · Hugging Face",
	"MCP",
	"LangChain",
	"Ollama · Local LLMs",
	"Azure AI Search · Vector Search",
	"AWS Bedrock · Transcribe · Polly",
	"Azure",
	"Python",
	"TypeScript",
	"Node.js",
	"React / Next.js",
	"FastAPI · Flask · NestJS",
	"Docker · CI/CD",
	"MongoDB · Postgres · Redis · Valkey",
];

export const ABOUT_FACTS = [
	{ k: "BASED", v: "Mumbai, India" },
	{ k: "OPEN TO", v: "Bengaluru · Pune · Hyderabad · Mumbai · Remote" },
	{ k: "DOMAINS", v: "Mining & Metals · Pharma · Industrial" },
	{ k: "LANGUAGES", v: "EN · HI · MR · DE" },
	{ k: "EDUCATION", v: "BSc CS · 8.14<br>ICLES Motilal Jhunjhunwala College, Vashi, Navi Mumbai" },
];

export const EXPERIENCE: Experience[] = [
	{
		dates: "APR 2024 - PRESENT",
		company: "AGR Knowledge Services",
		meta: "AI platforms & client delivery · team of 3-4 · Mumbai",
		role: "SDE 2",
		points: [
			"Designed and delivered a production RAG platform for an enterprise mining and metals client: an ingestion pipeline indexing about 200-300 pages a day into Azure AI Search, and a generation layer that turns them into structured intelligence reports. Owned system design, backend, frontend, auth, permissions and the testing framework. Live in production; Phase 2 in planning.",
			"Ran delivery after the build: handover, hypercare and production monitoring. Owned technical decisions with client stakeholders and their security and infrastructure teams, and diagnosed live issues with them.",
			"Built a tool-calling LLM agent that lets business teams query company databases in plain English and get charts and tables back, cutting ad-hoc data requests by 80%. Built the MCP servers behind it for MongoDB, Redis and Valkey, plus an OCR document bot.",
			"Mapped the analysts' publishing process, proposed a tool and owned it end to end: it turns a Word file into HubSpot campaigns and landing pages for 58 newsletters, cutting per-pod effort from ~2 hours to 10-15 minutes for a 10-person analyst team.",
			"Architected the config-driven template engine behind GlobalBiz: 6 reusable templates across 10+ live client newsletters, cutting new-publication setup from ~1 month to 1 day.",
		],
	},
	{
		dates: "SEP 2023 - FEB 2024",
		company: "Code-B",
		meta: "Product studio · AI prototypes for enterprise clients · Mumbai",
		role: "Software Engineer",
		points: [
			"First AI work, in a studio shipping fast prototypes: LLM applications taken from brief to working demo in weeks, across healthcare, document search, and industrial analytics.",
			"Built PharmaChat, an OpenAI-powered chatbot for context-aware doctor and patient interaction, behind a secure FastAPI service layer.",
			"Built a document Q&A application in Streamlit using vector embeddings for semantic search over uploaded files.",
			"Designed FastAPI endpoints for multi-model orchestration and real-time inference, and analytics APIs for an industrial equipment dashboard.",
		],
	},
];

// FEATURED/POSTS now live in the `writing` content collection — see
// src/data/writing.ts for the accessors. The Post type stays here because the
// listing components type against it.

/** Ticker words on /writing. */
export const WRITING_TICKER = [
	"Systems",
	"RAG",
	"LLM tooling",
	"Automation",
	"Evals",
	"FastAPI",
	"Production notes",
	"Trade-offs",
];

export const CONTACT = {
	email: "aniketdalvi385@gmail.com",
	phone: "+91 94041 93260",
	phoneHref: "tel:+919404193260",
	linkedin: "https://linkedin.com/in/aniket-dalvi385",
	github: "https://github.com/aniketdalvi385",
	resume: "https://drive.google.com/file/d/1kFnIwQ66xeQLsSSeer9UQ28Xq-GpjMoG/view",
} as const;

/**
 * Tickers scroll a doubled list so the `mq` keyframe's -50% translate lands
 * exactly one copy over, making the loop seamless.
 */
export function buildLoop(words: string[], separator: string) {
	const one = words.flatMap((w) => [
		{ w, muted: false },
		{ w: separator, muted: true },
	]);
	return [...one, ...one];
}
