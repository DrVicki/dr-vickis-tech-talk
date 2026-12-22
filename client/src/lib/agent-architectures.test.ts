import { describe, expect, it } from "vitest";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import {
  AGENT_SOURCE_REVISION,
  agentArchitectures,
  agentFamilies,
  agentLicenseUrl,
  agentMediaUrl,
  filterAgentArchitectures,
  getAgentVerdictCounts,
} from "./agent-architectures";

const media = path.resolve("pages-assets/agent-atlas");

describe("Fareed Khan source architecture data", () => {
  it("preserves thirty unique numbered projects and pinned provenance", () => {
    expect(agentArchitectures.map((agent) => agent.id)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(new Set(agentArchitectures.map((agent) => agent.title)).size).toBe(30);
    for (const agent of agentArchitectures) {
      expect(agent.codeUrl).toContain(`/blob/${AGENT_SOURCE_REVISION}/agents30/agents/`);
      expect(agent.sourceDiagramUrl).toContain(`/blob/${AGENT_SOURCE_REVISION}/assets/agents/`);
      expect(agent.summary).not.toBe("");
      expect(agent.baseline).not.toBe("");
      expect(agent.result).not.toBe("");
      expect(agent.rationale).not.toBe("");
      expect(agent.dataset).not.toBe("");
    }
  });

  it("counts architecture verdicts exactly as the source reports", () => {
    expect(getAgentVerdictCounts()).toEqual({ ahead: 10, "same result": 13, "trade-off": 6, behind: 1 });
    expect(Object.values(getAgentVerdictCounts()).reduce((sum, count) => sum + count, 0)).toBe(30);
  });

  it("uses all eight actual repository parts rather than six artwork themes", () => {
    expect(agentFamilies.map((family) => family.id)).toEqual(["A", "B", "C", "D", "E", "F", "G", "H"]);
    const expected: Record<string, number[]> = {
      A: [1, 2, 3, 4], B: [5, 6, 7, 8, 9, 10, 11], C: [12, 13, 14, 15, 16],
      D: [17, 18, 19, 20], E: [21, 22, 23], F: [24, 25], G: [26, 27, 28], H: [29, 30],
    };
    for (const [family, ids] of Object.entries(expected)) {
      expect(filterAgentArchitectures({ family }).map((agent) => agent.id)).toEqual(ids);
    }
  });
});

describe("reader filters", () => {
  it("shows all projects for empty or reset filters", () => {
    expect(filterAgentArchitectures()).toHaveLength(30);
    expect(filterAgentArchitectures({ query: "   ", family: "all", verdict: "all" })).toHaveLength(30);
  });
  it("combines family, outcome, and case-insensitive phrase search", () => {
    expect(filterAgentArchitectures({ family: "G", verdict: "ahead" }).map((agent) => agent.id)).toEqual([27, 28]);
    expect(filterAgentArchitectures({ family: "G", verdict: "ahead", query: "policy" }).map((agent) => agent.id)).toEqual([28]);
    expect(filterAgentArchitectures({ query: "  CONFIDENCE   cascade  " }).map((agent) => agent.id)).toEqual([1]);
    expect(filterAgentArchitectures({ family: "F", verdict: "behind" }).map((agent) => agent.id)).toEqual([25]);
  });
  it("allows source dataset searches and returns a genuine empty result", () => {
    expect(filterAgentArchitectures({ query: "BANKING77" }).map((agent) => agent.id)).toEqual([1]);
    expect(filterAgentArchitectures({ query: "no-matching-project-xyz" })).toEqual([]);
    expect(filterAgentArchitectures({ family: "H", verdict: "behind" })).toEqual([]);
  });
});

describe("real source media", () => {
  it("preserves a real MP4 and completed JPEG poster for every architecture", () => {
    for (const agent of agentArchitectures) {
      const video = readFileSync(path.join(media, `${agent.mediaName}.mp4`));
      const poster = readFileSync(path.join(media, `${agent.mediaName}.jpg`));
      expect(video.subarray(4, 8).toString()).toBe("ftyp");
      expect(poster.subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8]));
      expect(statSync(path.join(media, `${agent.mediaName}.mp4`)).size).toBeGreaterThan(10000);
      expect(agentMediaUrl(agent, "video")).toMatch(/(?:manus-storage\/public|assets\/media\/agent-atlas)\/.+\.mp4$/);
      expect(agentMediaUrl(agent, "poster")).toMatch(/(?:manus-storage\/public|assets\/media\/agent-atlas)\/.+\.jpg$/);
    }
  });
  it("retains the MIT copyright and source dataset notices", () => {
    const license = readFileSync(path.join(media, "LICENSE-Fareed-Khan.txt"), "utf8");
    expect(license).toContain("Copyright (c) 2026 Fareed Khan");
    expect(license).toContain("Permission is hereby granted");
    expect(agentLicenseUrl).toContain("LICENSE-Fareed-Khan");
    const notice = readFileSync(path.join(media, "SOURCE-ATTRIBUTION.md"), "utf8");
    expect(notice).toContain(AGENT_SOURCE_REVISION);
    expect(notice).toContain("CC BY-SA 4.0");
    expect(notice).toContain("Third-party notices");
  });
});
