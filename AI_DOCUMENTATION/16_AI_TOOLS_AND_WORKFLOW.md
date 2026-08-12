# 16 — AI Tools & Workflow

## 📌 Agentic AI Pair Programming Workflow

This document documents the AI developer workflow, agentic coding tools, and pair programming procedures utilized during the construction of **PrepAI**.

---

## 🤖 Agentic AI Platform Capabilities

Development was conducted in pair programming collaboration with **Antigravity**, an agentic AI coding assistant developed by Google DeepMind.

### Specialized AI Subagent Capabilities

1. **System & File Operations**:
   - `list_dir`: Directory content inspection.
   - `view_file` / `replace_file_content`: Precise code viewing and non-destructive block editing.
   - `write_to_file`: Atomic file creation.
   - `grep_search`: Fast ripgrep pattern matching across codebase.
   - `run_command`: Asynchronous terminal execution (Vite build, Git operations, NPM scripting).

2. **Browser Subagent (`browser_subagent`)**:
   - Headless Chrome automation agent capable of navigating local web applications (`http://localhost:5173`).
   - Executes DOM analysis (`browser_get_dom`), pixel clicks, keyboard input, and screenshot captures.
   - Used for verifying UI contrast fixes, component interactions, and form submissions.

3. **Knowledge Items & Customizations**:
   - Discovers project customization rules (`AGENTS.md`) and specialized domain skills.

---

## 🔁 Iterative Development Lifecycle

```
       ┌─────────────────────────────────────────────────────────────┐
       │ 1. Requirements Understanding & Verification               │
       │    - User requests feature/fix                             │
       │    - Inspect source files via code search & view_file      │
       └──────────────────────────────┬──────────────────────────────┘
                                      │
                                      ▼
       ┌─────────────────────────────────────────────────────────────┐
       │ 2. Implementation & Code Editing                           │
       │    - Precise edits using replace_file_content              │
       │    - Preserve docstrings and existing API contracts        │
       └──────────────────────────────┬──────────────────────────────┘
                                      │
                                      ▼
       ┌─────────────────────────────────────────────────────────────┐
       │ 3. Automated Verification & Testing                        │
       │    - Run `npm run build` via terminal                      │
       │    - Launch headless browser subagent for visual audits   │
       │    - Capture screenshot & verify legibility                │
       └──────────────────────────────┬──────────────────────────────┘
                                      │
                                      ▼
       ┌─────────────────────────────────────────────────────────────┐
       │ 4. Git Archival & User Delivery                            │
       │    - Stage atomic commits                                  │
       │    - Summarize technical changes concisely for developer   │
       └─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Pair Programming Best Practices Applied
- **Zero Hallucination Policy**: Every file edit was preceded by direct code inspection; no variable names or file paths were inferred.
- **Empirical Diagnostics**: Debugging was strictly driven by terminal log evidence and browser screenshots.
- **No Superficial Symptom Patches**: Root causes were resolved directly in state handlers and CSS rules rather than swallowing exceptions.
- **Strict Git Hygiene**: Kept credentials out of commits and maintained 100% clean working trees.
