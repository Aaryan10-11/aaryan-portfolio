/* Project data for the home page cards and the dedicated project pages.
   Details come from each project's README (or, for the cybersecurity agent,
   whose source is private, from its project handover documentation).

   Diagram nodes sit on a grid: col 0..n, row 0..2.
   kind: input | service | agent | store | human | output */

export const projects = [
  {
    slug: "cybersecurity-agent",
    title: "Autonomous Cybersecurity Agent",
    text: "Multi-agent VAPT assistant. A planner turns a plain-English request into steps, offensive and defensive agents carry them out, and a person approves every command while the terminal output streams live.",
    stack: ["LangChain", "RAG", "FastAPI", "Celery", "Redis", "PostgreSQL", "Next.js"],
    video: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/preview",
    link: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/view",
    linkLabel: "Watch the demo",

    tagline: "A multi-agent AI assistant for vulnerability assessment and penetration testing. It plans the work, runs real security tools and streams the terminal live, and a person approves every command first.",
    kind: "Multi-agent AI · Cybersecurity (VAPT)",
    links: [
      { label: "Watch the demo", href: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/view", icon: "play" }
    ],
    note: "The source code is private. The demo video shows the agent working end to end.",
    stats: [
      { value: "4", label: "vulnerability knowledge bases in RAG" },
      { value: "25.8k", label: "exploits, CVEs and techniques indexed" },
      { value: "3", label: "human checkpoints per operation" },
      { value: "168", label: "backend unit tests, all passing" }
    ],
    problem: "Penetration testing repeats the same reconnaissance, enumeration and analysis on every engagement. A general chatbot can explain an attack but cannot run one, and an agent that runs security tools on its own is a risk: it can hit the wrong target, hang on a prompt or repeat a broken command forever.",
    solution: "I built a multi-agent assistant that sorts each message into chat, defensive or offensive work. A planner LLM turns a request into a step-by-step plan, grounded in real CVEs and techniques retrieved from ExploitDB, CISA KEV, MITRE ATT&CK and CAPEC. The analyst picks which steps to run. Celery workers carry them out with self-hosted offensive and defensive models, and each command waits for approval while its output streams live to a Next.js chat over Server-Sent Events. Sessions, step results, tool outputs and the approval audit are all stored in PostgreSQL.",
    features: [
      { icon: "split", title: "Intent routing", text: "An LLM classifier sends every message down the chat, defensive or offensive path." },
      { icon: "database", title: "Grounded in real exploits", text: "FAISS search over ExploitDB, CISA KEV, MITRE ATT&CK and CAPEC, with a live web search as fallback." },
      { icon: "check", title: "Choose the steps", text: "The plan arrives as a card. Run selected steps, run them all, or cancel." },
      { icon: "shield", title: "Approve every command", text: "Approve, edit or reject each shell command before it runs. Every decision is written to an audit log." },
      { icon: "zap", title: "Self-correcting runs", text: "When a command fails, the agent rewrites it from the exit code and output, up to three rounds, and never retries the same command." },
      { icon: "activity", title: "Live terminal in the browser", text: "Output streams over SSE with keepalives, so scans that run for minutes stay connected." }
    ],
    decisions: [
      { title: "The sudo password never touches the database", text: "A password entered in the browser is cached in Redis with a time limit and piped to sudo through stdin, so it never reaches PostgreSQL or the process list." },
      { title: "Heavy work runs on Celery workers", text: "Long scans run on Celery workers and stream back through a Redis channel per step and attempt, so a retry never replays stale output and the API stays responsive." },
      { title: "Each agent keeps its own memory", text: "Planner, executor, offensive, defensive and chat histories are stored separately in PostgreSQL, so internal agent turns never leak into the user's transcript." }
    ],
    diagram: {
      title: "From request to approved command",
      nodes: [
        { id: "ui", col: 0, row: 1, kind: "input", label: "Chat request", sub: "Next.js · plain English", desc: "The analyst types a request in the Next.js chat. It goes to FastAPI, which streams everything back over Server-Sent Events." },
        { id: "intent", col: 1, row: 1, kind: "agent", label: "Intent router", sub: "chat · defensive · offensive", desc: "An LLM classifier decides whether this is a conversation, a defensive analysis or an offensive operation against a target." },
        { id: "rag", col: 1, row: 0, kind: "store", label: "RAG knowledge", sub: "4 FAISS indexes + web", desc: "ExploitDB, CISA KEV, MITRE ATT&CK and CAPEC are searched for real CVEs and techniques, with DuckDuckGo as a live fallback." },
        { id: "plan", col: 2, row: 1, kind: "agent", label: "Planner agent", sub: "step-by-step plan", desc: "The planner LLM writes a structured plan with an objective, steps, a risk level and a confidence score." },
        { id: "mem", col: 2, row: 2, kind: "store", label: "Agent memory", sub: "PostgreSQL · per agent", desc: "Each agent recalls its own recent history, so plans build on earlier work in the session." },
        { id: "pick", col: 3, row: 1, kind: "human", label: "Step selection", sub: "run some, all or none", desc: "The plan appears as a card. The analyst ticks the steps to run, runs them all, or cancels." },
        { id: "work", col: 4, row: 1, kind: "service", label: "Celery workers", sub: "Redis queue", desc: "Each selected step becomes a Celery task, so long scans never block the API." },
        { id: "def", col: 4, row: 0, kind: "agent", label: "Defensive agent", sub: "analysis · mitigation", desc: "The defensive model writes vulnerability analysis, mitigations, detection logic, PoCs and scripts." },
        { id: "off", col: 4, row: 2, kind: "agent", label: "Offensive agent", sub: "writes shell commands", desc: "The offensive model writes commands for the step, using the outputs of earlier steps. Placeholders like <target> are rejected." },
        { id: "ok", col: 5, row: 2, kind: "human", label: "Command approval", sub: "approve · edit · reject", desc: "Every command waits for the analyst. The decision is stored in an audit table before anything runs." },
        { id: "run", col: 5, row: 1, kind: "service", label: "Execution", sub: "self-correcting", desc: "The command runs. Missing tools are installed, and failed commands are rewritten from their exit code and output." },
        { id: "out", col: 5, row: 0, kind: "output", label: "Live results", sub: "SSE · saved outputs", desc: "Terminal output streams to the browser in real time. Results and tool outputs are saved and can be downloaded." }
      ],
      edges: [["ui", "intent"], ["intent", "plan"], ["rag", "plan"], ["mem", "plan"], ["plan", "pick"], ["pick", "work"], ["work", "def"], ["work", "off"], ["off", "ok"], ["ok", "run"], ["run", "out"], ["def", "out"]]
    }
  },

  {
    slug: "codepilot-ai",
    title: "CodePilot AI",
    text: "Multi-agent coding assistant. Context, Solver and Reviewer agents answer over your indexed code, on a local Ollama model or a cloud LLM, with a LeetCode side-panel extension.",
    stack: ["FastAPI", "React", "Ollama", "SSE", "BM25"],
    link: "https://github.com/Aaryan10-11/Codepilot-AI",

    tagline: "A coding assistant where three agents retrieve, answer and review, so every answer is grounded in your code and checked before you see it.",
    kind: "Multi-agent · Developer tool",
    links: [
      { label: "Watch the demo", href: "https://drive.google.com/file/d/1gIrC4m9kedC9KzSGB0UxhXR6anSP5vz9/view", icon: "play" },
      { label: "View on GitHub", href: "https://github.com/Aaryan10-11/Codepilot-AI", icon: "github" }
    ],
    video: "https://drive.google.com/file/d/1gIrC4m9kedC9KzSGB0UxhXR6anSP5vz9/preview",
    stats: [
      { value: "3", label: "agents per question" },
      { value: "5", label: "LLM providers, local or cloud" },
      { value: "6", label: "chat modes, from Debug to DSA" },
      { value: "SSE", label: "answers streamed live" }
    ],
    problem: "Most coding assistants either ignore your codebase or paste all of it into the prompt, and nothing checks the answer before you act on it.",
    solution: "CodePilot runs every question through three agents. A Context agent retrieves only the code that is relevant, a Solver streams the answer, and a Reviewer checks it for correctness and complexity. It runs fully offline on a local model through Ollama, or on OpenAI, Anthropic, Gemini or DeepSeek when a key is set.",
    features: [
      { icon: "message", title: "Streaming chat, six modes", text: "Code, Debug, Explain, Review, Refactor and DSA, with answers split into Solution, Explanation, Complexity and Trade-offs." },
      { icon: "activity", title: "Live agent trace", text: "See each agent's status and timing, and the files the answer was grounded in." },
      { icon: "chart", title: "Agent Studio", text: "Run counts, tokens, latency per agent and the reviewer's approval rate." },
      { icon: "folder", title: "Codebase browser", text: "File tree, highlighted viewer and BM25 search over the same index the Context agent uses." },
      { icon: "code", title: "DSA problems & playground", text: "Monaco editor with Run, hints and reviews, plus a Python and JavaScript scratchpad." },
      { icon: "puzzle", title: "LeetCode extension", text: "A Chrome side panel that reads the open problem and your code, then gives hints or a judge-ready solution." }
    ],
    decisions: [
      { title: "Context is retrieved, not dumped", text: "Code chunks must clear both a coverage threshold and a raw-score floor. Unrelated questions get no project code, and the trace says why." },
      { title: "Writing and reviewing are separate", text: "The Reviewer returns a JSON verdict on its own low-temperature call. If the review fails, the answer is still kept." },
      { title: "Layered and checked", text: "import-linter contracts keep the API layer away from provider adapters; mypy runs in strict mode and ruff enforces style." }
    ],
    roadmap: [
      { id: "M0", text: "Foundation, config, health, Docker", done: true },
      { id: "M1", text: "LLM abstraction, providers, retries", done: true },
      { id: "M2", text: "Agent pipeline, retrieval, sessions, code runner, web app", done: true },
      { id: "M3", text: "Container sandbox for execution", done: false },
      { id: "M4", text: "Tree-sitter chunking and hybrid BM25 + vector retrieval", done: false },
      { id: "M5", text: "PostgreSQL persistence and authentication", done: false }
    ],
    diagram: {
      title: "Three agents, one answer",
      nodes: [
        { id: "ui", col: 0, row: 1, kind: "input", label: "React web app", sub: "React 19 + Vite", desc: "You ask a question in the web app. It talks to the API over REST and Server-Sent Events." },
        { id: "ext", col: 0, row: 0, kind: "input", label: "LeetCode extension", sub: "Chrome side panel", desc: "The browser extension sends the open LeetCode problem and your code to the DSA agents." },
        { id: "api", col: 1, row: 1, kind: "service", label: "FastAPI", sub: "REST + SSE", desc: "FastAPI starts an agent run and streams every event back to the browser as it happens." },
        { id: "run", col: 1, row: 0, kind: "service", label: "Code runner", sub: "subprocess · timeout", desc: "Code from an answer can be run in a subprocess with a time limit and an output cap." },
        { id: "sess", col: 1, row: 2, kind: "store", label: "Session store", sub: "JSON, write-through", desc: "Conversations are saved to disk as JSON, written through on every change." },
        { id: "ctx", col: 2, row: 1, kind: "agent", label: "Context agent", sub: "finds relevant code", desc: "Retrieves only the code that clears the relevance gate, so the answer is grounded in your project." },
        { id: "idx", col: 2, row: 0, kind: "store", label: "Workspace index", sub: "BM25 · relevance gate", desc: "BM25 over 40-line windows of your workspace. Chunks must clear a coverage threshold and a score floor." },
        { id: "sol", col: 3, row: 1, kind: "agent", label: "Solver agent", sub: "streams the answer", desc: "Writes the answer with the retrieved context and streams it token by token." },
        { id: "rev", col: 4, row: 1, kind: "agent", label: "Reviewer agent", sub: "JSON verdict", desc: "Checks the answer for correctness and complexity on its own low-temperature call." },
        { id: "llm", col: 3, row: 2, kind: "service", label: "Provider registry", sub: "Ollama · cloud LLMs", desc: "One interface over Ollama, OpenAI, Anthropic, Gemini and DeepSeek, with retries and timeouts." }
      ],
      edges: [["ui", "api"], ["ext", "api"], ["api", "run"], ["api", "sess"], ["api", "ctx"], ["idx", "ctx"], ["ctx", "sol"], ["sol", "rev"], ["sol", "llm"], ["rev", "llm"]]
    }
  },

  {
    slug: "resume-auto-tailor",
    title: "AI Resume Auto-Tailor",
    text: "Streamlit app that compares a .docx résumé with a job description using Mistral AI, flags missing ATS keywords, rewrites it and returns a .docx with the formatting intact.",
    stack: ["Streamlit", "Mistral AI", "python-docx"],
    link: "https://github.com/Aaryan10-11/Resume-Tailoring-Agent",

    tagline: "Upload a résumé, paste a job description, and get back a tailored .docx that still looks like yours.",
    kind: "Generative AI · Productivity",
    links: [
      { label: "View on GitHub", href: "https://github.com/Aaryan10-11/Resume-Tailoring-Agent", icon: "github" }
    ],
    stats: [
      { value: ".docx", label: "in, and .docx back out" },
      { value: "ATS", label: "keyword gaps flagged" },
      { value: "2", label: "clicks: analyze, then apply" },
      { value: "Mistral", label: "Large, with retry logic" }
    ],
    problem: "Tailoring a résumé to every job description takes time, and most AI tools hand back plain text, so you lose the layout you spent hours on.",
    solution: "A Streamlit app that reads your .docx résumé and a job description, asks Mistral AI for the ATS keyword gaps and a full set of edits, lets you review them, then applies them to the original document so the formatting stays intact.",
    features: [
      { icon: "upload", title: "Upload and paste", text: "Drop in a .docx résumé and paste any job description." },
      { icon: "search", title: "ATS gap analysis", text: "Finds the keywords the job asks for that your résumé is missing." },
      { icon: "pen", title: "Full rewrite as edits", text: "Proposes find-and-replace edits across the résumé, not a new document." },
      { icon: "eye", title: "Review first", text: "See every suggested change before anything is applied." },
      { icon: "lightbulb", title: "Projects and trends", text: "Suggests portfolio projects with tech stacks and current industry trends." },
      { icon: "file", title: "Formatting kept", text: "Download a .docx with your original layout preserved." }
    ],
    decisions: [
      { title: "Edits, not regeneration", text: "The model returns find-and-replace edits instead of a new document, so the original .docx structure and styling survive." },
      { title: "A person reviews before applying", text: "Analysis and application are separate steps, so nothing changes until you have read the proposal." },
      { title: "Small, separate modules", text: "UI, config, prompts, the Mistral client with retries, and .docx handling each live in their own module." }
    ],
    diagram: {
      title: "From job post to tailored résumé",
      nodes: [
        { id: "cv", col: 0, row: 0, kind: "input", label: "Your résumé", sub: ".docx upload", desc: "Upload the résumé you already have, as a .docx file." },
        { id: "jd", col: 0, row: 2, kind: "input", label: "Job description", sub: "pasted text", desc: "Paste the job description you are applying for." },
        { id: "read", col: 1, row: 1, kind: "service", label: "Read & build prompt", sub: "docx_utils · prompts", desc: "The résumé text is read with python-docx and combined with the job description into a prompt." },
        { id: "llm", col: 2, row: 1, kind: "agent", label: "Mistral AI", sub: "mistral-large · retries", desc: "Mistral Large analyses the gap and proposes edits. The client retries on failure." },
        { id: "gap", col: 3, row: 0, kind: "output", label: "ATS keyword gaps", sub: "what's missing", desc: "The keywords from the job description that your résumé does not mention yet." },
        { id: "edit", col: 3, row: 1, kind: "output", label: "Proposed edits", sub: "find-and-replace", desc: "A full set of find-and-replace edits across the résumé." },
        { id: "ideas", col: 3, row: 2, kind: "output", label: "Projects & trends", sub: "suggestions", desc: "Portfolio project ideas with tech stacks, plus current industry trends." },
        { id: "rev", col: 4, row: 1, kind: "human", label: "You review", sub: "approve the changes", desc: "You read the proposed changes in the app before applying them." },
        { id: "doc", col: 5, row: 1, kind: "output", label: "Tailored .docx", sub: "formatting kept", desc: "The edits are applied to the original document and you download the result." }
      ],
      edges: [["cv", "read"], ["jd", "read"], ["read", "llm"], ["llm", "gap"], ["llm", "edit"], ["llm", "ideas"], ["gap", "rev"], ["edit", "rev"], ["rev", "doc"]]
    }
  },

  {
    slug: "bookable-payable",
    title: "The Bookable Payable",
    text: "Fully local pipeline that reads supplier PDFs with Tesseract OCR, extracts every payable, matches values to master data and checks totals against the ERP before writing JSON.",
    stack: ["Python", "Tesseract OCR", "PDF parsing", "Validation"],
    link: "https://github.com/Aaryan10-11/Bookable-Payable",

    tagline: "A fully local pipeline that turns supplier PDFs into the records an accounting system books, and checks the maths before it does.",
    kind: "Document AI · Automation",
    links: [
      { label: "View on GitHub", href: "https://github.com/Aaryan10-11/Bookable-Payable", icon: "github" }
    ],
    stats: [
      { value: "0", label: "API keys or calls needed" },
      { value: "0..N", label: "payables found per PDF" },
      { value: "1", label: "JSON per PDF, even on failure" },
      { value: "eng+deu", label: "OCR languages" }
    ],
    problem: "Supplier PDFs arrive in every shape: invoices, credit notes, statements, some with several payables in one file and some with none. Someone has to read each one, work out what is owed and key it into the ERP.",
    solution: "The Bookable Payable reads every PDF locally with Tesseract OCR, decides what the document is and how many payables it holds, resolves suppliers, taxes and purchase orders against master data, and checks each gross total with the ERP's own maths before writing one JSON autodraft per file.",
    features: [
      { icon: "lock", title: "Fully local", text: "Tesseract OCR by default: no API calls, no keys, no costs." },
      { icon: "split", title: "0..N payables per file", text: "Handles documents with no payable, one, or several." },
      { icon: "database", title: "Master-data matching", text: "Resolves suppliers, taxes, organisation, payment terms and purchase orders." },
      { icon: "check", title: "Checked against the ERP", text: "Every gross is recomputed by the ERP oracle before it is accepted." },
      { icon: "file", title: "One JSON per PDF", text: "Exactly one output per document; failures are recorded with a reason." },
      { icon: "layers", title: "Optional vision model", text: "A hosted vision-language engine is available for comparison, not required." }
    ],
    decisions: [
      { title: "Local by default", text: "OCR runs on the machine, so documents never leave it and a run costs nothing." },
      { title: "Never drop a document silently", text: "Every PDF produces a JSON file. If it cannot be booked, declined[] records the document type and the reason." },
      { title: "Trust the ERP's maths", text: "The validator compares the stated gross with what the sealed ERP oracle computes from the extracted parts." }
    ],
    diagram: {
      title: "From PDF to bookable autodraft",
      nodes: [
        { id: "pdf", col: 0, row: 1, kind: "input", label: "Supplier PDFs", sub: "documents/", desc: "Invoices and other supplier documents, dropped into the documents folder." },
        { id: "ocr", col: 1, row: 1, kind: "service", label: "Render + OCR", sub: "Tesseract · eng+deu", desc: "Each page is rendered and read with local Tesseract OCR in English and German." },
        { id: "cls", col: 2, row: 1, kind: "agent", label: "Classify", sub: "0..N payables", desc: "Decides what the document is and splits it into zero, one or several payables." },
        { id: "dec", col: 2, row: 2, kind: "output", label: "declined[]", sub: "reason recorded", desc: "Documents that cannot be booked are recorded with their type and the reason." },
        { id: "ext", col: 3, row: 1, kind: "agent", label: "Extract", sub: "totals · lines · taxes", desc: "Pulls out totals, line items, quantities, prices and taxes for each payable." },
        { id: "md", col: 4, row: 0, kind: "store", label: "master_data/", sub: "suppliers · taxes · POs", desc: "Reference data for suppliers, taxes, purchase orders, organisation and payment terms." },
        { id: "res", col: 4, row: 1, kind: "service", label: "Resolve", sub: "match master data", desc: "Matches extracted values to master-data codes." },
        { id: "erp", col: 5, row: 0, kind: "store", label: "ERP oracle", sub: "erp.py", desc: "The sealed ERP oracle recomputes the gross from the parts, exactly as the ERP would." },
        { id: "val", col: 5, row: 1, kind: "service", label: "Validate", sub: "gross check", desc: "Compares the stated gross with the oracle's result and logs warnings." },
        { id: "json", col: 5, row: 2, kind: "output", label: "Autodraft JSON", sub: "one per PDF", desc: "One JSON per PDF in output/, ready for the accounting system to book." }
      ],
      edges: [["pdf", "ocr"], ["ocr", "cls"], ["cls", "dec"], ["cls", "ext"], ["ext", "res"], ["md", "res"], ["res", "val"], ["erp", "val"], ["val", "json"]]
    }
  }
];

export const projectBySlug = slug => projects.find(p => p.slug === slug);
