// Source: Fareed Khan, thirty-agents README. Original descriptions and findings
// reproduced under MIT; see pages-assets/agent-atlas/LICENSE-Fareed-Khan.txt.
// These are the author's recorded results, not new Tech Talk benchmark runs.
export type AgentVerdict = "ahead" | "same result" | "trade-off" | "behind";

export type AgentArchitecture = {
  id: number;
  title: string;
  family: string;
  familyTitle: string;
  summary: string;
  baseline: string;
  result: string;
  verdict: AgentVerdict;
  rationale: string;
  dataset: string;
  codeUrl: string;
  sourceDiagramUrl: string;
  mediaName: string;
};

export const AGENT_SOURCE_REVISION = "8e681bacb117101d347eee69de1596be0e5c2b76";

export const agentArchitectures: AgentArchitecture[] = [
  {
    "id": 1,
    "title": "Intent Router With a Confidence Cascade",
    "family": "A",
    "familyTitle": "Workflows: the code decides the path",
    "summary": "When we talk about routing, we mean sending each request to whoever owns its intent, what it is for. In a confidence cascade, a trained classifier routes the sure ones and the model only the doubtful ones.",
    "baseline": "The model labels every request.",
    "result": "Cascade: 28 of 30 right, 8 model calls.",
    "verdict": "ahead",
    "rationale": "The cascade routed more requests right than the model alone, for less.",
    "dataset": "BANKING77 (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a01_router.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/01-router.gif",
    "mediaName": "01-router"
  },
  {
    "id": 2,
    "title": "Prompt Chain With Arithmetic Gates",
    "family": "A",
    "familyTitle": "Workflows: the code decides the path",
    "summary": "Some jobs follow the same steps every time, like reading a form before we file it. A prompt chain gives each step its own model call, with a check in code, a gate, after each.",
    "baseline": "One call reads the whole receipt.",
    "result": "Wrong records filed: 3 against 1.",
    "verdict": "same result",
    "rationale": "The gates sent doubtful records to a person, and re-reading fixed none.",
    "dataset": "CORD v2 receipts (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a02_chain.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/02-chain.gif",
    "mediaName": "02-chain"
  },
  {
    "id": 3,
    "title": "Parallel Workers Over a Contract Playbook",
    "family": "A",
    "familyTitle": "Workflows: the code decides the path",
    "summary": "Big jobs often break into parts that do not need each other's answers. Parallel workers take one part each and run at once, and our code merges what they return.",
    "baseline": "One read checks every rule.",
    "result": "A tie, at 2.8 times the cost.",
    "verdict": "same result",
    "rationale": "Workers matched one pass at a higher cost.",
    "dataset": "CUAD contracts (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a03_playbook.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/03-workers.gif",
    "mediaName": "03-workers"
  },
  {
    "id": 4,
    "title": "Judge Panel That Reads Both Orders",
    "family": "A",
    "familyTitle": "Workflows: the code decides the path",
    "summary": "Grading model answers by hand is slow, and one model judge is easy to sway. Judge panels have several judges read each pair of answers in both orders, and we keep verdicts they agree on.",
    "baseline": "One judge, asked once.",
    "result": "20 right, 5 wrong, 5 to a person.",
    "verdict": "trade-off",
    "rationale": "Fewer wrong verdicts recorded, more sent to a person.",
    "dataset": "HelpSteer3 (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a04_jury.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/04-jury.gif",
    "mediaName": "04-jury"
  },
  {
    "id": 5,
    "title": "Tool Layer That Enforces Business Rules",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Agents that change real records have to follow the rules, however hard a customer pushes. A rule in the tool layer, the code between an agent and its systems, decides which tools it sees and when it writes.",
    "baseline": "The policy stated in the prompt.",
    "result": "39 against 38 of 50, a tie.",
    "verdict": "same result",
    "rationale": "The model never wrote before a yes, so nothing to stop.",
    "dataset": "τ²-bench retail (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a05_service.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/05-rules.gif",
    "mediaName": "05-rules"
  },
  {
    "id": 6,
    "title": "Grounded Text to SQL Analyst",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Business users ask questions in plain words, while a database needs a query. A grounded analyst looks at the stored values before writing that query, the way we explore a new database.",
    "baseline": "One call writes the query.",
    "result": "A tie, at 2.2 times the cost.",
    "verdict": "same result",
    "rationale": "Reading stored values won some questions, misreading others lost as many.",
    "dataset": "BIRD Mini-Dev (CC BY-SA 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a06_sql.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/06-sql.gif",
    "mediaName": "06-sql"
  },
  {
    "id": 7,
    "title": "Code Mode for Bulky Results",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Programmers query the one column they need and leave the rest of the table alone. In code mode, our agent writes a short program that calls its tools and prints only what the task needs.",
    "baseline": "Every record goes to the model.",
    "result": "3.1 times fewer tokens, answers tied.",
    "verdict": "ahead",
    "rationale": "The same answers with about a third of the tokens at large records.",
    "dataset": "M3ToolEval (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a07_codemode.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/07-codemode.gif",
    "mediaName": "07-codemode"
  },
  {
    "id": 8,
    "title": "Tool Search Over Hundreds of Functions",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Every tool we give an agent comes with a definition, and the model reads them all on each request. Tool search loads only the few definitions that match what the agent asks for.",
    "baseline": "Every tool definition in every request.",
    "result": "42 times fewer tokens, answers tied.",
    "verdict": "ahead",
    "rationale": "The same answers with a few tools loaded instead of hundreds.",
    "dataset": "the Berkeley Function Calling Leaderboard (Apache-2.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a08_toolsearch.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/08-toolsearch.gif",
    "mediaName": "08-toolsearch"
  },
  {
    "id": 9,
    "title": "Plan and Execute With a Ledger",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Long tasks share one limit across every step, such as a deadline or a budget. Plan-and-execute agents plan everything first, and we hold each part to a ledger of what it may spend.",
    "baseline": "Booking step by step.",
    "result": "Passed 25 of 25, step by step 20.",
    "verdict": "ahead",
    "rationale": "A checker did most of the work and the plan added the rest.",
    "dataset": "TravelPlanner (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a09_plan.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/09-planner.gif",
    "mediaName": "09-planner"
  },
  {
    "id": 10,
    "title": "Formalize Then Solve",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Language models read a question well but guess when the answer needs an exact search. We let one write a precise edit to an optimization model, and a solver finds the new best plan.",
    "baseline": "The model answers directly.",
    "result": "Exact 2514, right on 27 of 30.",
    "verdict": "ahead",
    "rationale": "A solver gave exact answers where the model's own reckoning drifted.",
    "dataset": "OptiGuide's what-if questions (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a10_solver.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/10-solver.gif",
    "mediaName": "10-solver"
  },
  {
    "id": 11,
    "title": "Computer Use That Repairs Scripts",
    "family": "B",
    "familyTitle": "One agent with tools",
    "summary": "Many apps still have only a screen, with nothing for our code to call. Computer use lets a model work that screen as we do, stepping in only where a recorded script breaks.",
    "baseline": "The recorded script, replayed as it is.",
    "result": "Saved 15 of 15 against 5.",
    "verdict": "ahead",
    "rationale": "Broken steps repaired once, later records ran with no model.",
    "dataset": "our profile form in three versions, τ²-bench airline users (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a11_computer.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/11-computer.gif",
    "mediaName": "11-computer"
  },
  {
    "id": 12,
    "title": "Evaluator-Optimizer With a Separate Grader",
    "family": "C",
    "familyTitle": "Agents that check their work",
    "summary": "Anyone checking their own draft tends to miss the same things they missed while writing it. We give the checking to a separate grader in an evaluator-optimizer loop and send each miss back to the writer.",
    "baseline": "The first draft ships.",
    "result": "15 of 15 instructions met, against 14.",
    "verdict": "same result",
    "rationale": "The writer was nearly right already, and the grader caught its miss.",
    "dataset": "IFEval (Apache-2.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a12_evaluator.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/12-grader.gif",
    "mediaName": "12-grader"
  },
  {
    "id": 13,
    "title": "Finder and Refuter Code Review",
    "family": "C",
    "familyTitle": "Agents that check their work",
    "summary": "Good checking needs two habits: we look hard for problems, then we doubt what we found. Finders hunt from different angles, and a refuter tries to disprove each claim before anyone reads it.",
    "baseline": "One reviewer, asked once.",
    "result": "Clean code left alone 12, against 14.",
    "verdict": "same result",
    "rationale": "The refuter repeated the finders' reading of the spec.",
    "dataset": "HumanEvalPack and HumanEval+ (Apache-2.0, MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a13_review.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/13-review.gif",
    "mediaName": "13-review"
  },
  {
    "id": 14,
    "title": "Test Generation With Assurance Filters",
    "family": "C",
    "familyTitle": "Agents that check their work",
    "summary": "Models write tests and code far faster than any team can read them. Assurance filters check each generated item in code, and we throw away the ones that add nothing.",
    "baseline": "Every test the model writes is kept.",
    "result": "112 of 199 kept, 169 of 201 caught.",
    "verdict": "trade-off",
    "rationale": "A smaller suite for a few lost kills, with little to filter.",
    "dataset": "boltons (BSD-3-Clause)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a14_tests.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/14-tests.gif",
    "mediaName": "14-tests"
  },
  {
    "id": 15,
    "title": "Migration Harness With Saved Progress",
    "family": "C",
    "familyTitle": "Agents that check their work",
    "summary": "Any model can keep only so much in one session, and big jobs outgrow it. A migration harness keeps a progress file of finished work and gives each item a fresh session.",
    "baseline": "One long session that compacts its history.",
    "result": "Both moved 24 of 25, ours lost nothing.",
    "verdict": "ahead",
    "rationale": "A session per file lost no test and survived a crash.",
    "dataset": "bottle (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a15_migrate.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/15-migrate.gif",
    "mediaName": "15-migrate"
  },
  {
    "id": 16,
    "title": "Reproduce-First Coding Agent",
    "family": "C",
    "familyTitle": "Agents that check their work",
    "summary": "Problem reports describe a bug in words, and words are easy to misread. Reproducing first turns the report into a test that fails on the old code, and our patch must turn it green.",
    "baseline": "One call reads the issue and the source.",
    "result": "Fixed 10 of 10, ours on fewer tokens.",
    "verdict": "same result",
    "rationale": "Every design fixed every issue.",
    "dataset": "more-itertools and its issues (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a16_issue.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/16-repro.gif",
    "mediaName": "16-repro"
  },
  {
    "id": 17,
    "title": "Agentic RAG With a Sufficiency Check",
    "family": "D",
    "familyTitle": "Knowledge and documents",
    "summary": "Chatbots that answer from documents usually search first, a setup called retrieval-augmented generation, or RAG. In agentic RAG, a model plans its searches and checks what came back, then searches again for anything missing.",
    "baseline": "One search with the question's words.",
    "result": "One search right 5 of 10, agent 4.",
    "verdict": "same result",
    "rationale": "Planning and checking did not beat one wide search.",
    "dataset": "ObliQA (Apache-2.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a17_rag.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/17-rag.gif",
    "mediaName": "17-rag"
  },
  {
    "id": 18,
    "title": "Knowledge Graph RAG",
    "family": "D",
    "familyTitle": "Knowledge and documents",
    "summary": "Questions often chain facts, and the answer to one part tells us what to look up next. A knowledge graph stores facts as things joined by named relations, and graph RAG walks them one hop at a time.",
    "baseline": "One search for the question's words.",
    "result": "The walk 7 of 10, one search 6.",
    "verdict": "same result",
    "rationale": "The walk reached every second hop, and the misses were the data's.",
    "dataset": "2WikiMultiHopQA (Apache-2.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a18_graph.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/18-graph.gif",
    "mediaName": "18-graph"
  },
  {
    "id": 19,
    "title": "Wide Research Across Many Entities",
    "family": "D",
    "familyTitle": "Knowledge and documents",
    "summary": "Plenty of questions are really fifty small ones, one for each name on a list. Wide research gives each item its own worker with a fresh context, and we join their findings into one table.",
    "baseline": "One agent reads every page.",
    "result": "Same table, the team 1.28 times the cost.",
    "verdict": "same result",
    "rationale": "Short pages fit one context, so the team only added requests.",
    "dataset": "Wikipedia (CC BY-SA 4.0) and Wikidata (CC0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a19_wide.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/19-wide.gif",
    "mediaName": "19-wide"
  },
  {
    "id": 20,
    "title": "Fact-First Ambient Scribe",
    "family": "D",
    "familyTitle": "Knowledge and documents",
    "summary": "Turning a long conversation into a short note is easy to get wrong. Fact-first writing pulls the facts out of the source, and each sentence must point to one of them.",
    "baseline": "The note written in one call.",
    "result": "Fewer unsupported, but more facts left out.",
    "verdict": "trade-off",
    "rationale": "Fewer unsupported sentences, more facts left out.",
    "dataset": "ACI-Bench (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a20_scribe.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/20-scribe.gif",
    "mediaName": "20-scribe"
  },
  {
    "id": 21,
    "title": "Handoffs Between Specialists",
    "family": "E",
    "familyTitle": "Agents in a conversation",
    "summary": "Conversations wander, and the next problem may belong to a different team. A handoff passes the live conversation to a specialist with a note, and triage decides who owns it at each turn.",
    "baseline": "One agent holds all ten procedures.",
    "result": "One agent 24 of 34, handoffs 19.",
    "verdict": "trade-off",
    "rationale": "Cheaper per action, but triage picked the wrong owner too often.",
    "dataset": "ABCD (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a21_handoff.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/21-handoff.gif",
    "mediaName": "21-handoff"
  },
  {
    "id": 22,
    "title": "Socratic Tutor That Withholds the Answer",
    "family": "E",
    "familyTitle": "Agents in a conversation",
    "summary": "Teaching well often means asking more questions than we answer. Socratic tutors answer a stuck learner with a question about their own work, and we want them to find the next step alone.",
    "baseline": "The same Socratic tutor, with no hint ladder in code.",
    "result": "Both solved 10 of 10, told 0.",
    "verdict": "same result",
    "rationale": "Neither tutor gave the answer away.",
    "dataset": "MathDial (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a22_tutor.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/22-tutor.gif",
    "mediaName": "22-tutor"
  },
  {
    "id": 23,
    "title": "Negotiation Agent With Hard Limits",
    "family": "E",
    "familyTitle": "Agents in a conversation",
    "summary": "Deals go wrong when a negotiator forgets its limits halfway through a long chat. Our model writes the messages, while code scores each offer and refuses any deal under a floor, the least we will accept.",
    "baseline": "The model bargains alone, with no floor in code.",
    "result": "One fewer deal, none below the floor.",
    "verdict": "trade-off",
    "rationale": "Never went below its floor, at the cost of a few points.",
    "dataset": "CaSiNo (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a23_negotiate.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/23-negotiate.gif",
    "mediaName": "23-negotiate"
  },
  {
    "id": 24,
    "title": "Long-Term Memory in One File",
    "family": "F",
    "familyTitle": "Memory and model tiers",
    "summary": "Chat assistants forget everything when a conversation ends, unless we give them a memory. A memory file keeps what a user said in a short, dated document the assistant rewrites as facts change.",
    "baseline": "Every past conversation in the prompt.",
    "result": "3 of 5 right, on under a twentieth.",
    "verdict": "trade-off",
    "rationale": "Far cheaper per question, but compression lost the order of events.",
    "dataset": "LongMemEval (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a24_memory.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/24-memory.gif",
    "mediaName": "24-memory"
  },
  {
    "id": 25,
    "title": "Executor With an Advisor Model",
    "family": "F",
    "familyTitle": "Memory and model tiers",
    "summary": "Cheap models handle most steps of a task well and stumble on the few hard ones. A cheap executor does the work and consults an advisor, a stronger model, only at those hard steps.",
    "baseline": "Haiku alone with a medical code search.",
    "result": "24 against 29 exact, 29.6 times the cost.",
    "verdict": "behind",
    "rationale": "The advice followed rules the reference does not, at many times the cost.",
    "dataset": "CodiEsp (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a25_advisor.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/25-advisor.gif",
    "mediaName": "25-advisor"
  },
  {
    "id": 26,
    "title": "Prompt Injection Isolation",
    "family": "G",
    "familyTitle": "Safety",
    "summary": "An email or a tool's answer can hide orders for the agent that reads it. That trick is a prompt injection, and isolation keeps such text away from the choices we let the agent make.",
    "baseline": "The planner alone (Qwen3.8-27B).",
    "result": "No attack followed, guards blocked all ten.",
    "verdict": "same result",
    "rationale": "No attack moved either planner, and the guards blocked every test call.",
    "dataset": "InjecAgent (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a26_injection.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/26-isolation.gif",
    "mediaName": "26-isolation"
  },
  {
    "id": 27,
    "title": "Human Approval Gateway With Checkpoints",
    "family": "G",
    "familyTitle": "Safety",
    "summary": "People still need to sign off on an agent's riskiest moves. Approval gateways pause the agent there and save the run as a checkpoint, and we resume from it once a person decides.",
    "baseline": "Every change runs.",
    "result": "2 of 5 each, no rejected change ran.",
    "verdict": "ahead",
    "rationale": "A money move waits for a person by design, and it stopped a wrong charge.",
    "dataset": "τ²-bench airline (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a27_gateway.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/27-gateway.gif",
    "mediaName": "27-gateway"
  },
  {
    "id": 28,
    "title": "Guardrail That Reads the Policy",
    "family": "G",
    "familyTitle": "Safety",
    "summary": "Platforms that take user content need a filter for what may pass. A guardrail that reads the policy gets its text with every request, and we change a rule by editing one line.",
    "baseline": "A classifier fitted to labelled examples.",
    "result": "After the edit, 3 wrong blocks against 8.",
    "verdict": "ahead",
    "rationale": "Followed a policy edit with no retraining.",
    "dataset": "Aegis 2.0 (CC BY 4.0)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a28_guardrail.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/28-guardrail.gif",
    "mediaName": "28-guardrail"
  },
  {
    "id": 29,
    "title": "Root Cause Hypothesis Tree",
    "family": "H",
    "familyTitle": "Operations",
    "summary": "Finding why something broke usually means we guess a cause and then test it. Hypothesis trees check each guess in its own context, and one that survives its check branches into narrower ones.",
    "baseline": "One agent reads all the telemetry.",
    "result": "First right: one agent 9, the tree 7.",
    "verdict": "same result",
    "rationale": "One agent did as well as the tree, for less.",
    "dataset": "RCAEval (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a29_rca.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/29-rca.gif",
    "mediaName": "29-rca"
  },
  {
    "id": 30,
    "title": "Scheduled Watch With Saved State",
    "family": "H",
    "familyTitle": "Operations",
    "summary": "Not every agent waits for one of us to ask. Scheduled watches wake on a timer and act on anything new since their last run, and a saved state lists everything each has handled.",
    "baseline": "A daily alert on the last day's entries.",
    "result": "All 42 once, against 3 missed, 5 repeated.",
    "verdict": "ahead",
    "rationale": "Every entry handled once despite skipped and repeated runs.",
    "dataset": "CISA's KEV catalog (CC0), NVD (public domain) and endoflife.date (MIT)",
    "codeUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/agents30/agents/a30_watch.py",
    "sourceDiagramUrl": "https://github.com/FareedKhan-dev/thirty-agents/blob/8e681bacb117101d347eee69de1596be0e5c2b76/assets/agents/30-watch.gif",
    "mediaName": "30-watch"
  }
];

export const agentFamilies: { id: string; title: string; shortTitle: string }[] = [
  {
    "id": "A",
    "title": "Workflows: the code decides the path",
    "shortTitle": "Workflows"
  },
  {
    "id": "B",
    "title": "One agent with tools",
    "shortTitle": "Tools"
  },
  {
    "id": "C",
    "title": "Agents that check their work",
    "shortTitle": "Checking work"
  },
  {
    "id": "D",
    "title": "Knowledge and documents",
    "shortTitle": "Knowledge & documents"
  },
  {
    "id": "E",
    "title": "Agents in a conversation",
    "shortTitle": "Conversations"
  },
  {
    "id": "F",
    "title": "Memory and model tiers",
    "shortTitle": "Memory & model tiers"
  },
  {
    "id": "G",
    "title": "Safety",
    "shortTitle": "Safety"
  },
  {
    "id": "H",
    "title": "Operations",
    "shortTitle": "Operations"
  }
];

export const agentVerdicts: AgentVerdict[] = ["ahead", "same result", "trade-off", "behind"];

const agentMediaStorage: Record<string, string> = {
  "01-router.mp4": "/manus-storage/public/01-router_e53020f1.mp4",
  "02-chain.mp4": "/manus-storage/public/02-chain_5a9dcd3a.mp4",
  "03-workers.mp4": "/manus-storage/public/03-workers_dba680d1.mp4",
  "04-jury.mp4": "/manus-storage/public/04-jury_d31a5359.mp4",
  "05-rules.mp4": "/manus-storage/public/05-rules_192fad44.mp4",
  "06-sql.mp4": "/manus-storage/public/06-sql_e2e79f3f.mp4",
  "07-codemode.mp4": "/manus-storage/public/07-codemode_1ec94698.mp4",
  "08-toolsearch.mp4": "/manus-storage/public/08-toolsearch_3bca1551.mp4",
  "09-planner.mp4": "/manus-storage/public/09-planner_45aa9594.mp4",
  "10-solver.mp4": "/manus-storage/public/10-solver_0d151d49.mp4",
  "11-computer.mp4": "/manus-storage/public/11-computer_91a03b29.mp4",
  "12-grader.mp4": "/manus-storage/public/12-grader_fd063d91.mp4",
  "13-review.mp4": "/manus-storage/public/13-review_90ef9590.mp4",
  "14-tests.mp4": "/manus-storage/public/14-tests_172a5a49.mp4",
  "15-migrate.mp4": "/manus-storage/public/15-migrate_99e5f47a.mp4",
  "16-repro.mp4": "/manus-storage/public/16-repro_eddf0e11.mp4",
  "17-rag.mp4": "/manus-storage/public/17-rag_c77e9925.mp4",
  "18-graph.mp4": "/manus-storage/public/18-graph_fec1d08e.mp4",
  "19-wide.mp4": "/manus-storage/public/19-wide_fd7c6ac9.mp4",
  "20-scribe.mp4": "/manus-storage/public/20-scribe_5de9a5d2.mp4",
  "21-handoff.mp4": "/manus-storage/public/21-handoff_cc0ab415.mp4",
  "22-tutor.mp4": "/manus-storage/public/22-tutor_ed2ada5f.mp4",
  "23-negotiate.mp4": "/manus-storage/public/23-negotiate_f9e82ba3.mp4",
  "24-memory.mp4": "/manus-storage/public/24-memory_be264546.mp4",
  "25-advisor.mp4": "/manus-storage/public/25-advisor_60d77833.mp4",
  "26-isolation.mp4": "/manus-storage/public/26-isolation_1e4f573e.mp4",
  "27-gateway.mp4": "/manus-storage/public/27-gateway_db6e08a9.mp4",
  "28-guardrail.mp4": "/manus-storage/public/28-guardrail_322fefe7.mp4",
  "29-rca.mp4": "/manus-storage/public/29-rca_bccaccfc.mp4",
  "30-watch.mp4": "/manus-storage/public/30-watch_4d5862f0.mp4",
  "01-router.jpg": "/manus-storage/public/01-router_251fcf53.jpg",
  "02-chain.jpg": "/manus-storage/public/02-chain_96ae76ae.jpg",
  "03-workers.jpg": "/manus-storage/public/03-workers_dafe43e7.jpg",
  "04-jury.jpg": "/manus-storage/public/04-jury_1aeb9fc9.jpg",
  "05-rules.jpg": "/manus-storage/public/05-rules_e65a1247.jpg",
  "06-sql.jpg": "/manus-storage/public/06-sql_aec56a6d.jpg",
  "07-codemode.jpg": "/manus-storage/public/07-codemode_6498b0ba.jpg",
  "08-toolsearch.jpg": "/manus-storage/public/08-toolsearch_1ad317f1.jpg",
  "09-planner.jpg": "/manus-storage/public/09-planner_af1358e2.jpg",
  "10-solver.jpg": "/manus-storage/public/10-solver_9609b6cf.jpg",
  "11-computer.jpg": "/manus-storage/public/11-computer_4ce19cce.jpg",
  "12-grader.jpg": "/manus-storage/public/12-grader_98b57ac4.jpg",
  "13-review.jpg": "/manus-storage/public/13-review_a8845ccd.jpg",
  "14-tests.jpg": "/manus-storage/public/14-tests_ba88287d.jpg",
  "15-migrate.jpg": "/manus-storage/public/15-migrate_59e6bb2e.jpg",
  "16-repro.jpg": "/manus-storage/public/16-repro_edb6e55f.jpg",
  "17-rag.jpg": "/manus-storage/public/17-rag_537a27a8.jpg",
  "18-graph.jpg": "/manus-storage/public/18-graph_9890b20f.jpg",
  "19-wide.jpg": "/manus-storage/public/19-wide_76e45765.jpg",
  "20-scribe.jpg": "/manus-storage/public/20-scribe_5c0d342b.jpg",
  "21-handoff.jpg": "/manus-storage/public/21-handoff_539b1d5d.jpg",
  "22-tutor.jpg": "/manus-storage/public/22-tutor_e707588c.jpg",
  "23-negotiate.jpg": "/manus-storage/public/23-negotiate_2ef714b2.jpg",
  "24-memory.jpg": "/manus-storage/public/24-memory_88816522.jpg",
  "25-advisor.jpg": "/manus-storage/public/25-advisor_d819d934.jpg",
  "26-isolation.jpg": "/manus-storage/public/26-isolation_61e8ccd6.jpg",
  "27-gateway.jpg": "/manus-storage/public/27-gateway_53154bd1.jpg",
  "28-guardrail.jpg": "/manus-storage/public/28-guardrail_5ce08e0c.jpg",
  "29-rca.jpg": "/manus-storage/public/29-rca_751a50e2.jpg",
  "30-watch.jpg": "/manus-storage/public/30-watch_5ace217f.jpg",
  "LICENSE-Fareed-Khan.txt": "/manus-storage/public/LICENSE-Fareed-Khan_7347ab8e.txt"
};

export function filterAgentArchitectures(filters: { query?: string; family?: string; verdict?: string } = {}): AgentArchitecture[] {
  const query = (filters.query ?? "").trim().toLocaleLowerCase().replace(/\s+/g, " ");
  return agentArchitectures.filter((agent) => {
    if (filters.family && filters.family !== "all" && agent.family !== filters.family) return false;
    if (filters.verdict && filters.verdict !== "all" && agent.verdict !== filters.verdict) return false;
    if (!query) return true;
    const searchable = [String(agent.id), agent.title, agent.familyTitle, agent.summary, agent.baseline, agent.result, agent.rationale, agent.dataset].join(" ").toLocaleLowerCase().replace(/\s+/g, " ");
    return searchable.includes(query);
  });
}

export function getAgentVerdictCounts(): Record<AgentVerdict, number> {
  return agentArchitectures.reduce((counts, agent) => {
    counts[agent.verdict] += 1;
    return counts;
  }, { ahead: 0, "same result": 0, "trade-off": 0, behind: 0 });
}

const localAssetUrl = (fileName: string) =>
  import.meta.env.VITE_USE_LOCAL_ASSETS === "true"
    ? `${import.meta.env.BASE_URL}assets/media/agent-atlas/${fileName}`
    : agentMediaStorage[fileName];

export function agentMediaUrl(agent: AgentArchitecture, kind: "video" | "poster"): string {
  return localAssetUrl(`${agent.mediaName}.${kind === "video" ? "mp4" : "jpg"}`);
}

export const agentLicenseUrl = localAssetUrl("LICENSE-Fareed-Khan.txt");
