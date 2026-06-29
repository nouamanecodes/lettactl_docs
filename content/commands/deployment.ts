import type { CommandDoc } from "../types"

export const groupTitle = "Deployment"
export const groupDescription =
  "Deploy and validate agent fleet configurations."

export const commands: CommandDoc[] = [
  {
    name: "apply",
    description: "Deploy agents, MemFS skills, and Letta Code secrets from a YAML configuration file. The diff engine compares desired state against server state and applies only the necessary changes.",
    usage: "lettactl apply [options]",
    flags: [
      { flag: "--file", short: "-f", description: "Agent YAML configuration file", type: "string", default: "agents.yml" },
      { flag: "--agent", description: "Deploy only agents matching this name", type: "string" },
      { flag: "--match", description: "Apply template config to existing agents matching glob pattern (merge semantics)", type: "string" },
      { flag: "--dry-run", description: "Preview changes without applying them", type: "boolean" },
      { flag: "--force", description: "Strict reconciliation — remove resources not in config", type: "boolean" },
      { flag: "--root", description: "Root directory for resolving relative file paths", type: "string" },
      { flag: "--manifest", description: "Write a JSON manifest with resource IDs after deploy", type: "string" },
      { flag: "--skip-first-message", description: "Skip sending the first_message on agent creation", type: "boolean" },
      { flag: "--canary", description: "Deploy canary copies of agents (CANARY- prefix)", type: "boolean" },
      { flag: "--canary-prefix", description: "Custom prefix for canary agents", type: "string", default: "CANARY-" },
      { flag: "--promote", description: "Promote canary config to production agents", type: "boolean" },
      { flag: "--cleanup", description: "Remove canary agents after promotion", type: "boolean" },
      { flag: "--skip-recompile", description: "Skip automatic conversation recompilation after block changes", type: "boolean" },
      { flag: "--fresh-context", description: "Reset message buffer for agents that had changes (agent reads blocks fresh)", type: "boolean" },
      { flag: "--fresh-context-tags", description: "Only reset context for agents matching these tags (comma-separated, AND logic)", type: "string" },
      { flag: "--fresh-context-match", description: "Only reset context for agents matching glob pattern", type: "string" },
      { flag: "--compact", description: "Compact conversation history for agents that had changes applied (clears stale context)", type: "boolean" },
      { flag: "--compact-tags", description: "Only compact agents matching these tags (comma-separated, AND logic)", type: "string" },
      { flag: "--compact-match", description: "Only compact agents matching glob pattern", type: "string" },
      { flag: "--recalibrate", description: "Send a calibration message to agents that had changes applied", type: "boolean" },
      { flag: "--recalibrate-message", description: "Custom calibration message (overrides default)", type: "string" },
      { flag: "--recalibrate-tags", description: "Only recalibrate agents matching these tags (comma-separated, AND logic)", type: "string" },
      { flag: "--recalibrate-match", description: "Only recalibrate agents matching glob pattern", type: "string" },
      { flag: "--no-wait", description: "Fire-and-forget recalibration (don't wait for responses)", type: "boolean" },
    ],
    examples: [
      { title: "Basic deploy", code: "lettactl apply -f fleet.yaml" },
      { title: "Dry run preview", code: "lettactl apply -f fleet.yaml --dry-run" },
      { title: "Deploy single agent", code: "lettactl apply -f fleet.yaml --agent my-agent" },
      { title: "Template application", code: "lettactl apply -f template.yaml --match 'support-*'" },
      { title: "Canary deploy + promote", code: "lettactl apply -f fleet.yaml --canary\nlettactl apply -f fleet.yaml --canary --promote --cleanup" },
      { title: "Skip auto-recompile", code: "lettactl apply -f fleet.yaml --skip-recompile" },
      { title: "Fresh context after block rewrite", code: "lettactl apply -f fleet.yaml --fresh-context" },
      { title: "Fresh context + recalibrate", code: "lettactl apply -f fleet.yaml --fresh-context --recalibrate" },
      { title: "Compact after block updates", code: "lettactl apply -f fleet.yaml --compact" },
      { title: "Compact + recalibrate", code: "lettactl apply -f fleet.yaml --compact --recalibrate" },
      { title: "Deploy and recalibrate", code: "lettactl apply -f fleet.yaml --recalibrate" },
      { title: "Recalibrate with custom message", code: "lettactl apply -f fleet.yaml --recalibrate --recalibrate-message 'Your tools have been updated.'" },
      { title: "Recalibrate specific agents", code: "lettactl apply -f fleet.yaml --recalibrate --recalibrate-tags 'role:support'" },
      { title: "Deploy Letta Code agent MemFS and secrets", code: "lettactl apply -f fleet.yaml --root . --dry-run\nlettactl apply -f fleet.yaml --root ." },
    ],
    notes: [
      "Block changes automatically recompile all conversations for affected agents (Letta 0.16.7+). Use --skip-recompile to opt out.",
      "Supports declarative conversations — declare `conversations` in agent YAML with a `summary` field. They are created on apply and matched by summary on re-apply (idempotent).",
      "For Letta Code agents, set `memory.mode: memfs`, use `memory.template_dir` for system files, `memory.skills[].from_dir` for skill directories, and `global-secrets` or `agents[].secrets` for secret sync.",
      "Set `memory.prune_missing_skills: true` when `memory.skills` is the app-managed skill catalog and deploys should delete stale skill files missing from the template.",
    ],
    seeAlso: ["validate", "get agents"],
  },
  {
    name: "validate",
    description: "Check a YAML configuration file for syntax errors and schema violations without deploying.",
    usage: "lettactl validate [options]",
    flags: [
      { flag: "--file", short: "-f", description: "Configuration file to validate", type: "string" },
    ],
    examples: [
      { title: "Validate config", code: "lettactl validate -f fleet.yaml" },
    ],
  },
]
