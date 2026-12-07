# PSCRTS - Public Service Complaint Reporting and Tracking System

Prototype used for the Software Configuration Management (SCM) mini project (Group 9).
Citizens log in, choose a service, submit a public service complaint and track its status.
The focus is SCM process (see `docs/scm-records/`), not programming complexity.

## Repository structure
| Folder | Content |
|---|---|
| `docs/requirements` | Requirements specification, use cases (REQ) |
| `docs/design` | Architecture, UML, ER diagrams, UI mockups (DES) |
| `docs/documentation` | User/technical documentation, final report (DOC) |
| `docs/scm-records` | SCMP, CI Register, CR form, Change Log, Baseline Records, Audit Report |
| `src/frontend` | HTML/CSS/JS pages (SRC) |
| `src/database` | `schema.sql` and `db.json` (DB) |
| `src/configuration` | `.env.example` (CFG) |
| `tests` | Test plan, test cases, test report (TST) |
| `releases` | Release notes (packages published under GitHub Releases) |

## Run the prototype
```
cd src
python3 -m http.server 8000
```
Open http://localhost:8000/frontend/login.html. Demo login: `citizen1` / `demo123` (fake demo data only).

## Rules (from the SCMP)
- CI IDs: `PSCRTS-<CODE>-<NNN>`; document files: `PSCRTS-<CODE>-<NNN>_<Title>_v<MAJOR>.<MINOR>`
- Branches: `main` (protected), `develop`, `feature/<name>`, `fix/<name>`; merge by reviewed pull request
- Commit messages: `feat(PSCRTS-SRC-003): add complaint form`
- Never commit passwords, keys or `.env` files
- Changes go through Change Requests (GitHub Issues `CR-001`, ...)
