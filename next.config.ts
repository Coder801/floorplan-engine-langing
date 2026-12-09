import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // No AGENTS.md in the root: its one rule (read the bundled Next docs) lives in .claude/CLAUDE.md
  agentRules: false,
};

export default config;
