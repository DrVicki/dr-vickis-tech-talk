import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Equal,
  ExternalLink,
  Maximize2,
  Network,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Search,
} from "lucide-react";
import {
  agentArchitectures,
  agentFamilies,
  agentLicenseUrl,
  agentMediaUrl,
  agentVerdicts,
  filterAgentArchitectures,
  getAgentVerdictCounts,
  type AgentArchitecture,
  type AgentVerdict,
} from "@/lib/agent-architectures";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import "./agent-architecture-explorer.css";

const verdictPresentation = {
  ahead: { label: "Ahead", className: "ahead", Icon: ArrowUpRight },
  "same result": { label: "Same result", className: "same", Icon: Equal },
  "trade-off": { label: "Trade-off", className: "tradeoff", Icon: Scale },
  behind: { label: "Behind", className: "behind", Icon: ArrowDownRight },
} satisfies Record<AgentVerdict, { label: string; className: string; Icon: typeof Equal }>;

function VerdictBadge({ verdict }: { verdict: AgentVerdict }) {
  const { label, className, Icon } = verdictPresentation[verdict];
  return (
    <span className={`agent-atlas-badge agent-atlas-badge--${className}`}>
      <Icon size={14} aria-hidden="true" />
      {label}
    </span>
  );
}

function ProjectDetail({
  agent,
  index,
  total,
  detailId,
  reducedMotion,
  onPrevious,
  onNext,
}: {
  agent: AgentArchitecture;
  index: number;
  total: number;
  detailId: string;
  reducedMotion: boolean;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mountedRef = useRef(true);
  const playAttemptRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [playbackMessage, setPlaybackMessage] = useState("");
  const posterUrl = agentMediaUrl(agent, "poster");
  const projectNumber = String(agent.id).padStart(2, "0");

  // This component is keyed by project ID: a new selection starts paused.
  useEffect(() => {
    mountedRef.current = true;
    const video = videoRef.current;
    return () => {
      mountedRef.current = false;
      playAttemptRef.current += 1;
      // Pausing/seeking unloaded media can start a fetch despite preload="none".
      // A keyed replacement already starts at zero, so stop only active playback.
      if (video && !video.paused) video.pause();
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    const attempt = ++playAttemptRef.current;
    if (!video.paused) {
      video.pause();
      setIsPlaying(false);
      return;
    }
    setPlaybackMessage("");
    try {
      await video.play();
      if (mountedRef.current && attempt === playAttemptRef.current) {
        setIsPlaying(!video.paused && !video.ended);
      }
    } catch {
      if (mountedRef.current && attempt === playAttemptRef.current) {
        setIsPlaying(!video.paused && !video.ended);
        setPlaybackMessage(
          "Playback could not start. Try the video’s native play control, or open the original source diagram below.",
        );
      }
    }
  }

  function handleVideoError() {
    playAttemptRef.current += 1;
    videoRef.current?.pause();
    setIsPlaying(false);
    setVideoFailed(true);
    setPlaybackMessage(
      "The animation could not load. The static first-frame diagram is shown instead; the original source diagram is also linked below.",
    );
  }

  return (
    <article className="agent-atlas-detail" id={detailId} aria-labelledby={`${detailId}-title`}>
      <div className="agent-atlas-detail-topline">
        <span className="agent-atlas-kicker">Source project {projectNumber}</span>
        <span className="agent-atlas-position">{index + 1} of {total} in this view</span>
      </div>
      <div className="agent-atlas-detail-heading">
        <h3 id={`${detailId}-title`}>{agent.title}</h3>
        <VerdictBadge verdict={agent.verdict} />
      </div>
      <p className="agent-atlas-family-label">{agent.familyTitle}</p>
      <p className="agent-atlas-summary">{agent.summary}</p>

      <div className="agent-atlas-project-nav" aria-label="Navigate filtered projects">
        <button type="button" className="agent-atlas-button" aria-label="Previous project" onClick={onPrevious} disabled={index <= 0}>
          <ChevronLeft size={16} aria-hidden="true" /> Previous project
        </button>
        <button type="button" className="agent-atlas-button" aria-label="Next project" onClick={onNext} disabled={index >= total - 1}>
          Next project <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <figure className="agent-atlas-media">
        <div className="agent-atlas-media-heading">
          <span className="agent-atlas-kicker">Architecture diagram</span>
          <span className="agent-atlas-media-state">{videoFailed ? "Static fallback" : isPlaying ? "Playing" : "Paused"}</span>
        </div>
        <div className="agent-atlas-media-stage">
          {videoFailed ? (
            posterFailed ? (
              <p className="agent-atlas-media-unavailable">
                The preview is unavailable. <a href={agent.sourceDiagramUrl} target="_blank" rel="noopener noreferrer">Open the original source diagram</a> to view the architecture.
              </p>
            ) : (
              <img
                className="agent-atlas-diagram"
                src={posterUrl}
                alt={`Static full architecture diagram for project ${agent.id}: ${agent.title}, by Fareed Khan.`}
                onError={() => setPosterFailed(true)}
              />
            )
          ) : (
            <video
              ref={videoRef}
              className="agent-atlas-diagram"
              src={agentMediaUrl(agent, "video")}
              poster={posterUrl}
              controls
              playsInline
              preload="none"
              aria-label={`Architecture animation for project ${agent.id}: ${agent.title}`}
              onPlay={(event) => {
                setIsPlaying(!event.currentTarget.paused);
                setPlaybackMessage("");
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={handleVideoError}
            >
              Your browser does not support video playback. <a href={agent.sourceDiagramUrl}>Open the original source diagram.</a>
            </video>
          )}
        </div>
        <div className="agent-atlas-media-actions">
          <button
            type="button"
            className="agent-atlas-button agent-atlas-button--primary"
            onClick={togglePlayback}
            disabled={videoFailed}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
            aria-pressed={isPlaying}
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {isPlaying ? "Pause animation" : "Play animation"}
          </button>
          <Dialog onOpenChange={(open) => {
            if (open) {
              playAttemptRef.current += 1;
              const video = videoRef.current;
              if (video && !video.paused) video.pause();
              setIsPlaying(false);
            }
          }}>
            <DialogTrigger asChild>
              <button type="button" className="agent-atlas-button">
                <Maximize2 size={16} aria-hidden="true" /> Enlarge diagram
              </button>
            </DialogTrigger>
            <DialogContent className="agent-atlas agent-atlas-dialog">
              <DialogHeader className="agent-atlas-dialog-header">
                <DialogTitle className="agent-atlas-dialog-title">Agent #{agent.id}: {agent.title}</DialogTitle>
                <DialogDescription className="agent-atlas-dialog-description">
                  Static first completed source frame of the full architecture. Diagram by Fareed Khan, from thirty-agents; reproduced under the MIT license.
                </DialogDescription>
              </DialogHeader>
              <figure className="agent-atlas-dialog-figure">
                <img
                  src={posterUrl}
                  alt={`Full architecture diagram for agent ${agent.id}: ${agent.title}, by Fareed Khan.`}
                  className="agent-atlas-dialog-image"
                />
                <figcaption className="agent-atlas-dialog-caption">Fareed Khan · thirty-agents · Source architecture, not a new model run.</figcaption>
              </figure>
              <div className="agent-atlas-dialog-links">
                <a className="agent-atlas-button agent-atlas-button--primary" href={posterUrl} target="_blank" rel="noopener noreferrer">
                  Open full-size diagram <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a className="agent-atlas-text-link" href={agent.sourceDiagramUrl} target="_blank" rel="noopener noreferrer">Original source diagram <ExternalLink size={13} aria-hidden="true" /></a>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="agent-atlas-playback-feedback" role="status" aria-live="polite" aria-atomic="true">
          {playbackMessage && <p>{playbackMessage}</p>}
        </div>
        {reducedMotion && <p className="agent-atlas-motion-note">Reduced motion is enabled. The diagram stays still unless you choose to play it.</p>}
        <figcaption className="agent-atlas-attribution">
          Diagram and source results: <strong>Fareed Khan</strong>, <cite>thirty-agents</cite>. Original GIF converted for playback controls; the poster is the first completed source frame. <a href={agentLicenseUrl} target="_blank" rel="noopener noreferrer">MIT license</a>.
        </figcaption>
      </figure>

      <div className="agent-atlas-evidence">
        <p className="agent-atlas-kicker">What the source reports</p>
        <dl className="agent-atlas-comparison">
          <div>
            <dt>Baseline</dt>
            <dd>{agent.baseline}</dd>
          </div>
          <div>
            <dt>Agent result</dt>
            <dd>{agent.result}</dd>
          </div>
        </dl>
        <dl className="agent-atlas-context">
          <div>
            <dt>Why this verdict</dt>
            <dd>{agent.rationale}</dd>
          </div>
          <div>
            <dt>Dataset / evaluation context</dt>
            <dd>{agent.dataset}</dd>
          </div>
        </dl>
      </div>
      <div className="agent-atlas-source-links">
        <a className="agent-atlas-button agent-atlas-button--primary" href={agent.codeUrl} target="_blank" rel="noopener noreferrer">Explore source code <ExternalLink size={15} aria-hidden="true" /></a>
        <a className="agent-atlas-button" href={agent.sourceDiagramUrl} target="_blank" rel="noopener noreferrer">Original diagram <ExternalLink size={15} aria-hidden="true" /></a>
      </div>
    </article>
  );
}

export default function AgentArchitectureExplorer() {
  const instanceId = useId();
  const detailId = `${instanceId}-project-detail`;
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState("all");
  const [verdict, setVerdict] = useState("all");
  const [selectedId, setSelectedId] = useState<number | undefined>(agentArchitectures[0]?.id);
  const [reducedMotion, setReducedMotion] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const verdictCounts = useMemo(() => getAgentVerdictCounts(), []);
  const architectureTotal = agentArchitectures.length;
  const filteredAgents = useMemo(
    () => filterAgentArchitectures({ query, family, verdict }),
    [query, family, verdict],
  );
  const selectedAgent = filteredAgents.find((agent) => agent.id === selectedId) ?? filteredAgents[0];
  const selectedIndex = selectedAgent ? filteredAgents.findIndex((agent) => agent.id === selectedAgent.id) : -1;
  const filtersActive = Boolean(query || family !== "all" || verdict !== "all");

  useEffect(() => {
    setSelectedId(selectedAgent?.id);
  }, [selectedAgent?.id]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  // Keep the selected button in the bounded list, without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (!list || !button) return;
    const listBounds = list.getBoundingClientRect();
    const buttonBounds = button.getBoundingClientRect();
    if (buttonBounds.top < listBounds.top) {
      list.scrollTop -= listBounds.top - buttonBounds.top + 8;
    } else if (buttonBounds.bottom > listBounds.bottom) {
      list.scrollTop += buttonBounds.bottom - listBounds.bottom + 8;
    }
  }, [selectedAgent?.id, filteredAgents]);

  function resetFilters() {
    setQuery("");
    setFamily("all");
    setVerdict("all");
    setSelectedId(agentArchitectures[0]?.id);
  }

  function moveSelection(direction: number) {
    const nextAgent = filteredAgents[selectedIndex + direction];
    if (nextAgent) setSelectedId(nextAgent.id);
  }

  return (
    <section className="agent-atlas" id="agent-atlas" aria-labelledby={`${instanceId}-heading`}>
      <header className="agent-atlas-header">
        <p className="agent-atlas-eyebrow"><Network size={16} aria-hidden="true" /> Architecture field guide</p>
        <h2 className="agent-atlas-heading" id={`${instanceId}-heading`}>Explore the 30-agent atlas</h2>
        <p className="agent-atlas-intro">
          A hands-on companion to <strong>Fareed Khan’s <cite>thirty-agents</cite></strong> repository. Browse his 30 source-agent diagrams, compare each chapter’s baseline and reported result, and follow the architecture back to its code.
        </p>
      </header>

      <div className="agent-atlas-outcomes" aria-labelledby={`${instanceId}-outcomes`}>
        <div className="agent-atlas-outcomes-heading">
          <h3 id={`${instanceId}-outcomes`}>The source verdicts, at a glance</h3>
          <span className="agent-atlas-total">{architectureTotal} architectures</span>
        </div>
        <p className="agent-atlas-chart-intro">Author verdicts, not pooled accuracy. Click an outcome to filter projects; click it again to clear that outcome.</p>
        <div className="agent-atlas-bars" role="group" aria-label="Filter by author verdict">
          {agentVerdicts.map((outcome) => {
            const presentation = verdictPresentation[outcome];
            const count = verdictCounts[outcome];
            const active = verdict === outcome;
            return (
              <button
                key={outcome}
                type="button"
                className={`agent-atlas-bar-row agent-atlas-bar-row--${presentation.className}`}
                onClick={() => setVerdict(active ? "all" : outcome)}
                aria-pressed={active}
                aria-label={`${presentation.label}: ${count} of ${architectureTotal} architectures. Filter by ${presentation.label.toLowerCase()}.`}
              >
                <span className="agent-atlas-bar-label"><presentation.Icon size={17} aria-hidden="true" />{presentation.label}</span>
                <span className="agent-atlas-bar-track" aria-hidden="true">
                  <span className="agent-atlas-bar-fill" style={{ width: `${architectureTotal ? (count / architectureTotal) * 100 : 0}%` }} />
                </span>
                <span className="agent-atlas-bar-count">{count}<span> / {architectureTotal}</span></span>
              </button>
            );
          })}
        </div>
        <p className="agent-atlas-chart-current">Viewing: <strong>{verdict === "all" ? "All author verdicts" : verdictPresentation[verdict as AgentVerdict].label}</strong>. Bar counts always describe the full source collection.</p>
      </div>
      <p className="agent-atlas-caution">
        <strong>Read the results in context.</strong> Chapters use different metrics and small public-data samples; chapter 30 is a 30-day backtest. This atlas presents the repository’s results, with no new model runs or promise of production performance.
      </p>

      <div className="agent-atlas-filters" aria-label="Filter the agent atlas">
        <div className="agent-atlas-field agent-atlas-field--search">
          <label htmlFor={`${instanceId}-search`}>Search agent projects</label>
          <div className="agent-atlas-search-wrap">
            <Search size={17} aria-hidden="true" />
            <input id={`${instanceId}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try a title, task, or dataset…" />
          </div>
        </div>
        <div className="agent-atlas-field">
          <label htmlFor={`${instanceId}-family`}>Architecture family</label>
          <select id={`${instanceId}-family`} value={family} onChange={(event) => setFamily(event.target.value)}>
            <option value="all">All families</option>
            {agentFamilies.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </div>
        <div className="agent-atlas-field">
          <label htmlFor={`${instanceId}-verdict`}>Author outcome</label>
          <select id={`${instanceId}-verdict`} value={verdict} onChange={(event) => setVerdict(event.target.value)}>
            <option value="all">All outcomes</option>
            {agentVerdicts.map((item) => <option key={item} value={item}>{verdictPresentation[item].label}</option>)}
          </select>
        </div>
        <button type="button" className="agent-atlas-button agent-atlas-reset" onClick={resetFilters} disabled={!filtersActive}>
          <RotateCcw size={15} aria-hidden="true" /> Reset filters
        </button>
      </div>
      <p className="agent-atlas-family-note">Filters follow the repository’s eight chapter parts; the cover groups projects into six visual themes.</p>
      <p className="agent-atlas-result-count" role="status" aria-live="polite" aria-atomic="true">
        <strong>{filteredAgents.length}</strong> of {architectureTotal} projects{filtersActive ? " match your filters" : " available"}.
      </p>

      {filteredAgents.length === 0 ? (
        <div className="agent-atlas-empty">
          <Search size={26} aria-hidden="true" />
          <h3>No matching architectures</h3>
          <p>Try a broader search or clear the family and outcome filters to return to all {architectureTotal} source projects.</p>
          <button type="button" className="agent-atlas-button agent-atlas-button--primary" onClick={resetFilters}><RotateCcw size={15} aria-hidden="true" /> Reset filters</button>
        </div>
      ) : (
        <div className="agent-atlas-workspace">
          <aside className="agent-atlas-projects" aria-label="Agent project selection">
            <div className="agent-atlas-list-heading"><h3>Choose a project</h3><span>{filteredAgents.length}</span></div>
            <ul className="agent-atlas-project-list" ref={listRef}>
              {filteredAgents.map((agent) => (
                <li key={agent.id}>
                  <button type="button" className="agent-atlas-project-button" aria-pressed={selectedAgent?.id === agent.id} aria-controls={detailId} onClick={() => setSelectedId(agent.id)}>
                    <span className="agent-atlas-project-number">{String(agent.id).padStart(2, "0")}</span>
                    <span className="agent-atlas-project-copy">
                      <span className="agent-atlas-project-title">{agent.title}</span>
                      <VerdictBadge verdict={agent.verdict} />
                    </span>
                    <ChevronRight className="agent-atlas-project-chevron" size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="agent-atlas-list-hint">Scroll to browse. Select any project to inspect its diagram and source results.</p>
          </aside>
          {selectedAgent && (
            <ProjectDetail key={selectedAgent.id} agent={selectedAgent} index={selectedIndex} total={filteredAgents.length} detailId={detailId} reducedMotion={reducedMotion} onPrevious={() => moveSelection(-1)} onNext={() => moveSelection(1)} />
          )}
        </div>
      )}
    </section>
  );
}
