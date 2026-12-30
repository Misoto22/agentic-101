import type { LessonBody } from "../types";
import { frontendBackend } from "./frontend-backend";
import { commandLine } from "./command-line";
import { apiAndSdk } from "./api-and-sdk";
import { codeToProduction } from "./code-to-production";
import { modelVsHarness } from "./model-vs-harness";
import { cloudAndLocal } from "./cloud-and-local";
import { prompting } from "./prompting";
import { fineTuning } from "./fine-tuning";
import { longRunning } from "./long-running";
import { howAModelWorks } from "./how-a-model-works";
import { modelCapabilities } from "./model-capabilities";
import { anatomyOfAHarness } from "./anatomy-of-a-harness";
import { agentLoop } from "./agent-loop";
import { toolCalling } from "./tool-calling";
import { contextWindow } from "./context-window";
import { memory } from "./memory";
import { forgetting } from "./forgetting";
import { permissions } from "./permissions";
import { mcp } from "./mcp";
import { skills } from "./skills";
import { rag } from "./rag";
import { browserAndComputerUse } from "./browser-and-computer-use";
import { subagents } from "./subagents";
import { delegateAndVerify } from "./delegate-and-verify";
import { evals } from "./evals";
import { observability } from "./observability";
import { costAndLatency } from "./cost-and-latency";
import { claudeCodeDissected } from "./claude-code-dissected";
import { choosingTools } from "./choosing-tools";
import { buildYourOwn } from "./build-your-own";

export const bodies: Record<string, LessonBody | null> = {
  "frontend-backend": frontendBackend,
  "command-line": commandLine,
  "api-and-sdk": apiAndSdk,
  "code-to-production": codeToProduction,
  "model-vs-harness": modelVsHarness,
  "how-a-model-works": howAModelWorks,
  "model-capabilities": modelCapabilities,
  "anatomy-of-a-harness": anatomyOfAHarness,
  "agent-loop": agentLoop,
  "tool-calling": toolCalling,
  "context-window": contextWindow,
  "memory": memory,
  "forgetting": forgetting,
  "permissions": permissions,
  "mcp": mcp,
  "skills": skills,
  "rag": rag,
  "browser-and-computer-use": browserAndComputerUse,
  "subagents": subagents,
  "delegate-and-verify": delegateAndVerify,
  "evals": evals,
  "observability": observability,
  "cost-and-latency": costAndLatency,
  "claude-code-dissected": claudeCodeDissected,
  "choosing-tools": choosingTools,
  "build-your-own": buildYourOwn,
  "cloud-and-local": cloudAndLocal,
  "prompting": prompting,
  "fine-tuning": fineTuning,
  "long-running": longRunning,
};
