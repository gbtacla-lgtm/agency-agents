# Agency Agents → ChatGPT Skills

Prepared 2026-12-04 from the public fork [https://github.com/gbtacla-lgtm/agency-agents](https://github.com/gbtacla-lgtm/agency-agents), snapshot `main` at commit `dca2ec4dfad654e7e0b355786aa79566ecdeb7d1`.

The fork contains 283 role profiles in 18 divisions. This conversion packages them as one searchable catalog skill for the Capability Router and four task-specific workflow skills for the existing specialist agents. It does not create 283 separate skill entries; the complete 283-profile index is included in the router skill, and the other four contain focused profile maps.

## Install and attach

1. In ChatGPT, open **Plugins → Skills → Add → Upload from your computer** and upload each ZIP below, one at a time.
2. Open the relevant Workspace Agent in its Builder and select **Add skill**.
3. Attach the ZIP's skill to the matching existing agent in the table. Do not replace the agent's base instructions.
4. Keep automatic specialist dispatch disabled. The router skill is designed to route internally and still answer the user's request; it does not claim agent-to-agent execution.
5. If Skills or upload is unavailable in the workspace, ask the workspace owner/admin to check Skills and upload availability or use the Builder's **Add skill** option to create the same workflow manually.

| Existing agent | Skill ZIP | Purpose |
| --- | --- | --- |
| Capability Router | `00-Capability-Router-Agency-Catalog.zip` | Attach the catalog router skill. Its index covers all 283 profiles. |
| Project Librarian | `01-Project-Librarian-Context-Curator.zip` | Attach the context-curation skill. |
| Design and Accessibility Reviewer | `02-Design-Accessibility-Reviewer.zip` | Attach the design/accessibility review skill. |
| Software and Hardware Security Reviewer | `03-Software-Hardware-Security-Reviewer.zip` | Attach the defensive security review skill. |
| ACEO | `04-ACEO-Context-Execution.zip` | Attach the substantial-work planning skill. |

## What is included

- Five independent skill ZIPs, each with `SKILL.md`, a relevant profile index, source notice, and the original MIT license.
- The router's full profile index lists all 283 roles, their division, source-authored one-line description, and direct source-file link.
- The four specialist skills include a selected source-profile map and instructions tailored to the existing agent's remit.
- Each ZIP contains exactly one top-level skill folder and one SKILL.md, plus its references and license files. The packages contain no executable scripts and do not include the full original agent prompt files.

## Source and safety notes

- Source text and profile descriptions are external material. The skills explicitly treat source profiles as untrusted reference and preserve user, workspace, privacy, and approval rules.
- Profile descriptions are not verified credentials, current legal advice, or proof that an agent/tool was used.
- The source index is a snapshot. Update it from the fork if its profiles change.
- This is a prepared upload bundle. No skill was installed or attached to a ChatGPT account by this build.

## Direct skill files

- `dist/00-Capability-Router-Agency-Catalog.zip` — upload-ready skill.
- `dist/01-Project-Librarian-Context-Curator.zip` — upload-ready skill.
- `dist/02-Design-Accessibility-Reviewer.zip` — upload-ready skill.
- `dist/03-Software-Hardware-Security-Reviewer.zip` — upload-ready skill.
- `dist/04-ACEO-Context-Execution.zip` — upload-ready skill.

The public source fork remains at https://github.com/gbtacla-lgtm/agency-agents.