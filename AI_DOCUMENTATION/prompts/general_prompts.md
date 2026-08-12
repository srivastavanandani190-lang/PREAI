# General & Architecture Reusable Prompts

## 1. Project Overview & Comprehensive Documentation Prompt

### Purpose
Generates thorough, professional documentation archives for full-stack AI applications.

### Prompt
```text
Inspect the entire repository and create a structured AI_DOCUMENTATION/ folder archive:
1. DO NOT modify or append to root README.md; preserve it byte-for-byte unchanged.
2. Structure documentation into numbered chapters (00_INDEX through 18_NEXT_STEPS).
3. Include a dedicated prompts/ directory containing reusable markdown files.
4. Base all historical facts strictly on git logs, codebase state, and trajectory facts without inventing unrecorded events.
```
