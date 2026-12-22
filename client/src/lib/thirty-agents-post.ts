import type { Article } from "./content";

const mediaAttributionUrl = import.meta.env.VITE_USE_LOCAL_ASSETS === "true"
  ? `${import.meta.env.BASE_URL}assets/media/agent-atlas/SOURCE-ATTRIBUTION.md`
  : "/manus-storage/public/SOURCE-ATTRIBUTION_d3bd1d88.md";

export const thirtyAgentsPost: Omit<Article, "image" | "imageAlt"> = {
  "slug": "30-ai-agent-projects-interactive-atlas",
  "title": "30 AI Agent Projects: Explore the Architectures Before You Build",
  "excerpt": "Explore thirty source architecture animations, compare each agent with its simplest baseline, and choose one small project to evaluate. The useful question is what each extra step earns in your workflow.",
  "category": "AI",
  "date": "December 22, 2026",
  "readTime": "8 min read",
  "accent": "blue",
  "dek": "Dr. Vicki’s Tech Talk: An interactive guide to agent design choices, author-reported results, and a focused first build for professionals, educators, and engineers.",
  "quote": "Give every extra agent step a job, a test, and a reason to stay.",
  "sections": [
    {
      "heading": "Start with the simplest design that can do the job",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Build a useful baseline before adding autonomy. A direct model call, a search, or a short script may already handle your task. Add an agent step when you can name the problem it addresses: missing evidence, a shared budget, repeated work, or an action that needs approval. Then test whether that step earns its cost."
        },
        {
          "type": "paragraph",
          "text": "This original Dr. Vicki’s Tech Talk commentary is inspired by Fareed Khan’s [“30 AI Agents Every AI Engineer Must Build”](https://levelup.gitconnected.com/30-ai-agents-every-ai-engineer-must-build-ad3c4eff6407), published in Level Up Coding on December 4, 2026. The architecture diagrams and reported comparisons come from his [official thirty-agents repository](https://github.com/FareedKhan-dev/thirty-agents), whose README is titled “Thirty AI Agents, Each Tested Against a Simple Design.” This is a guided interpretation, not a republication or an independent rerun."
        },
        {
          "type": "paragraph",
          "text": "For an educator, the first project might classify fictional student-support requests. A professional might extract a few fields from an authorized document. An engineer might repair one reproducible bug. These tasks give you an output you can inspect before introducing planning loops or multiple agents. Use the atlas above this reading column to choose a mechanism, rather than treating thirty projects as a completion checklist."
        }
      ]
    },
    {
      "heading": "Read the two lanes before pressing play",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Each source animation compares a simplest-design lane across the top with an agent-design lane below. Both follow an item from the chapter’s sample. The headline records the author’s measured result; the moving steps explain how the architecture handles that example. A clear animation helps you understand a mechanism, while the chapter’s results tell you how its comparison turned out."
        },
        {
          "type": "list",
          "ordered": true,
          "items": [
            "**Find a relevant task.** Use the family filters and search to narrow the thirty projects. Start with a problem you recognize, such as receipt extraction, document search, tutoring, or approval before a change.",
            "**Inspect the completed picture.** The still poster shows the finished source diagram. Read the baseline first, then identify what the lower lane adds and which component makes the important decision.",
            "**Play, pause, and seek.** The source GIFs are presented as controllable MP4 videos. Pause at a tool call, checking step, or handoff. Ask what information enters that step and what happens if it fails.",
            "**Follow the evidence.** Open the source-code link for the project. Compare the mechanism with the simplest design and the chapter’s stated measure. Click a segment of the author-verdict distribution to explore projects with that verdict."
          ]
        },
        {
          "type": "tip",
          "text": "Keep one question beside the player: What does the added step buy—better answers, less model input, fewer repeated actions, or stronger control? Video playback illustrates the recorded source design; it does not execute an agent or generate a fresh benchmark."
        }
      ]
    },
    {
      "heading": "Use the source families to find a design pattern",
      "blocks": [
        {
          "type": "paragraph",
          "text": "The README organizes its projects into eight parts. Their labels describe where responsibility sits: fixed code can choose a path, tools can enforce constraints, and a checking loop can reject an output. Some projects called agents use tightly prescribed workflows. The useful distinction is how much choice the model receives and where the surrounding code limits that choice."
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "**Workflows: the code decides the path.** Routing, prompt chains, parallel workers, and judge panels organize a known process. A confidence cascade sends uncertain requests to a model. An arithmetic gate checks an extracted record. Ask whether the check changes a decision or merely adds another call.",
            "**One agent with tools.** These projects connect language to business rules, databases, computation, planning, or a screen. Code Mode for Bulky Results reduces what reaches the model. Formalize Then Solve gives exact computation to a solver. The added capability may live in ordinary code rather than in more model reasoning.",
            "**Agents that check their work.** Graders, refuters, test filters, migration progress files, and reproduce-first coding make outputs inspectable. A separate reviewer can still repeat the original mistake. Prefer checks tied to observable behavior, such as a failing test, a preserved result, or an instruction that can be scored.",
            "**Knowledge and documents.** Retrieval-augmented generation, or RAG, supplies documents to an answer. These projects add search planning, graph traversal, parallel research, or fact-linked notes. Check both evidence quality and completeness: a note can contain fewer unsupported claims while leaving out more useful facts.",
            "**Agents in a conversation.** Specialist handoffs, Socratic tutoring, and negotiation depend on what happens across turns. A handoff needs the right owner and enough context. A tutor needs to support the learner’s next step. A negotiator needs a limit that survives the conversation.",
            "**Memory and model tiers.** A compact memory file can reduce repeated context, but compression may lose event order. An executor with an advisor adds another decision-maker. Ask which information the memory preserves and whether the advisor improves the task enough to justify its extra requests.",
            "**Safety.** Injection isolation, approval checkpoints, and policy-reading guardrails control what an agent may do. Watch the boundary between untrusted text and authorized action. Evaluate blocked unsafe actions alongside mistaken blocks and successful authorized work.",
            "**Operations.** Hypothesis trees investigate causes; scheduled watches retain state between runs. For a watch, the important property may be handling each new entry once despite missed or repeated executions. For diagnosis, test whether branching improves the first useful conclusion."
          ]
        },
        {
          "type": "paragraph",
          "text": "Pick the family whose failure mode matches your work. If the problem is duplicate alerts, another writing agent is unlikely to help; saved state is the relevant mechanism. If the problem is an unauthorized change, inspect the approval boundary before improving the prose."
        }
      ]
    },
    {
      "heading": "Interpret the verdict distribution as chapter judgments",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Khan assigns one verdict to each chapter’s main measure. Ten agent designs are ahead, and thirteen receive the same-result verdict. Six are trade-offs, and one is behind. The clickable distribution counts those author verdicts; it is not an accuracy chart or a universal ranking of architectures."
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "**Ahead:** The author judges the agent clearly better on that chapter’s main measure. Chapters 7 and 8 earn this verdict through token savings with tied answers. Chapter 27 earns it through approval safety, even though both designs complete the same number of tasks.",
            "**Same result:** The author sees no clear difference at the chapter’s sample size. Small gaps, often one or two items, are treated as ties. Cost and review effort then become useful comparison points.",
            "**Trade-off:** One measure improves while another worsens. The fact-first scribe reduces unsupported statements but omits more facts. Negotiation limits protect the floor while reducing deal performance. Your task determines whether that exchange is acceptable.",
            "**Behind:** The simpler design performs better. The executor-with-advisor chapter receives this verdict. That result is a reason to inspect the advice and task requirements, rather than assume that adding a stronger adviser improves every workflow."
          ]
        },
        {
          "type": "paragraph",
          "text": "Read the sample size next to any result. Most chapter samples are small, commonly five to thirty items; chapter 5 uses fifty conversations. Nearly every design uses one shared main model, with other models in some judging or supporting roles. Customers, students, and negotiating counterparts are simulated by models. Those conditions matter when translating a chapter into a classroom or customer-facing pilot."
        },
        {
          "type": "paragraph",
          "text": "The source also records fixes to setup faults found in earlier runs and retains those runs. Chapter 30 reports a thirty-day catalog backtest; its live window was dropped. Its saved-state result therefore describes that replayed period, not a month of demonstrated live operation. Compare projects within their stated task and measure instead of pooling their different scores into one performance percentage."
        }
      ]
    },
    {
      "heading": "Build one comparison with a pass criterion",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Try a supervised request-routing exercise with fictional, non-sensitive messages. First measure a simple baseline that labels each request. Then add only one mechanism, such as routing clear cases through code and sending uncertain cases for model review. Choose the examples and scoring rules before either run. Keep permissions and model choice aligned wherever the mechanism does not require a change."
        },
        {
          "type": "paragraph",
          "text": "Record correct routes, missed urgent requests, requests sent for review, and model usage. Include the time needed to inspect and correct the output. A safety rule could require every urgent message to reach a person; a cost goal could limit model calls. Decide which criterion takes priority before seeing the results. A small exercise helps debug the design; broader testing should cover the cases your actual workflow receives."
        },
        {
          "type": "code",
          "language": "plaintext",
          "code": "Help me plan a supervised baseline-versus-agent experiment. Use only the source material and task examples I provide. Do not execute anything.\n\nTask: [one recurring job]\nAuthorized, non-sensitive examples: [fixed sample]\nSimplest baseline: [direct call, search, or script]\nCandidate architecture and source link: [one atlas project]\nAdded mechanism: [one specific step]\nRequired output and scoring rule: [observable result]\nPriority: [quality, cost, safety, or review effort]\nPass criterion: [threshold chosen before running]\nLimits: [calls, time, spending, retries, permissions]\n\nExplain what the added mechanism is meant to fix. Keep the model, examples, and tool permissions the same wherever the design allows. Mark missing information rather than guessing.\n\nPropose checks for ordinary cases, a likely failure, and a boundary case. Specify when to stop or ask a person. Log output quality, model calls, tokens, cost, latency, and human correction time separately. Retain failures and reruns with their reasons.\n\nIdentify which author verdict and metric informed the design. Do not predict that my results will match it. End with a comparison template and the evidence needed to keep, revise, or remove the added step.\n\nDo not install software, alter files, send private data, use credentials, spend money, or take external actions."
        },
        {
          "type": "tip",
          "text": "For a class or team discussion, ask participants to defend the baseline before proposing an agent. Then have them identify one added step that can be checked without relying solely on another model’s opinion."
        }
      ]
    },
    {
      "heading": "Inspect a cached replay before paying for a live run",
      "blocks": [
        {
          "type": "paragraph",
          "text": "The repository includes a [built notebook with recorded outputs](https://github.com/FareedKhan-dev/thirty-agents/blob/main/notebook/thirty_agents.ipynb). Its [cached-replay instructions](https://github.com/FareedKhan-dev/thirty-agents#quick-start-replay-everything-for-free) use AGENTS30_CACHE_ONLY=1 to rebuild from stored answers without new model calls. A missing cached answer stops that replay. This lets you inspect the recorded execution path without buying fresh model responses."
        },
        {
          "type": "paragraph",
          "text": "A cache replay retrieves the author’s saved responses; it does not test current model behavior. [Live source runs](https://github.com/FareedKhan-dev/thirty-agents#run-a-chapter-live) require your own provider keys and permission to spend. The README describes spending caps and a ledger, and an unchanged request may still use a cached answer. Review the configuration, data destinations, and execution environment before enabling live calls. Keep credentials out of classroom submissions and shared notebooks."
        }
      ]
    },
    {
      "heading": "Sources, attribution, and reuse",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Fareed Khan is the author of the source article, repository, and architecture animations used in this atlas. The videos preserve his source GIF diagrams in a controllable format; the narrative and learning exercise here are original Dr. Vicki commentary. Reported results are his chapter judgments. The repository provides the code, notebook, caches, and provenance needed to examine them."
        },
        {
          "type": "paragraph",
          "text": "Retain the copyright and permission notice when reusing MIT-covered code or accompanying repository material, including diagrams. The samples and benchmarks retain their own licenses. Consult the sample manifests and third-party notices before redistributing data or adapting a source project for a course."
        },
        {
          "type": "links",
          "items": [
            {
              "title": "Fareed Khan’s original article",
              "description": "“30 AI Agents Every AI Engineer Must Build,” Level Up Coding, December 4, 2026. Inspiration for this original commentary.",
              "href": "https://levelup.gitconnected.com/30-ai-agents-every-ai-engineer-must-build-ad3c4eff6407",
              "label": "Source article"
            },
            {
              "title": "Official thirty-agents repository",
              "description": "Source architecture diagrams, simplest-design comparisons, author verdicts, code, and documented limitations.",
              "href": "https://github.com/FareedKhan-dev/thirty-agents",
              "label": "Official repository"
            },
            {
              "title": "Notebook and cached replay",
              "description": "README instructions for inspecting saved responses without new model calls; the repository also includes the completed notebook.",
              "href": "https://github.com/FareedKhan-dev/thirty-agents#quick-start-replay-everything-for-free",
              "label": "Replay guide"
            },
            {
              "title": "MIT license",
              "description": "Repository license and the copyright and permission notice to retain for MIT-covered reuse.",
              "href": "https://github.com/FareedKhan-dev/thirty-agents/blob/main/LICENSE",
              "label": "License"
            },
            {
              "title": "Third-party notices",
              "description": "Attribution and license details for datasets, benchmarks, and other third-party material.",
              "href": "https://github.com/FareedKhan-dev/thirty-agents/blob/main/THIRD_PARTY_NOTICES.md",
              "label": "Data provenance"
            },
            {
              "title": "Preserved media attribution and dataset notices",
              "description": "The pinned source revision, GIF-to-video adaptation details, and original third-party notices retained with this atlas.",
              "href": mediaAttributionUrl,
              "label": "Atlas attribution"
            },
            {
              "title": "Anthropic: Building effective agents",
              "description": "Official reference linked by Khan for guidance on choosing the simplest effective design.",
              "href": "https://www.anthropic.com/engineering/building-effective-agents",
              "label": "Official reference"
            }
          ]
        }
      ]
    }
  ]
};
