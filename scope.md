# Scope Document: Epreuves - Enterprise Grading Application

## App Name: "Epreuves"

## Objective
Build a robust Enterprise Grading Application for the DELF B1 French exam with a Canadian theme and **HERE AND NOW - The Language Institute** branding. The portal enables candidates to take the full DELF B1 exam and receive AI-driven results, while providing administrators with comprehensive management and analytics tools.

## Branding & Identity
- **Organization:** HERE AND NOW - The Language Institute
- **Slogan:** "Language Learning is a Journey"
- **Colors:** 
  - Primary: `#D80621` (Canadian Red)
  - Secondary: `#FFFFFF`
- **Logo:** [HN Lang Logo](https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20Logo%20%26%20name%20V3.0%20-%202021%20-%20version%20RR.png)
- **Favicon:** [HN Lang Icon](https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png)
- **Theme:** Canadian-inspired design with a focus on professional grading and AI integration.

## Infrastructure & Ports
| Component | Port |
|-----------|------|
| Frontend  | 5174 |
| Backend   | 5002 |

## Users
- **Admin:** Assigns exams, views student analytics, reviews AI grading, and approves/publishes results.
- **Student/Candidate:** Logs in, takes assigned exams, views results, and receives detailed feedback.

## Exam Structure (DELF B1)
The exam consists of four parts, each worth **25 marks**, totaling **100 marks**.

1.  **Oral Comprehension (25 marks):**
    - **Format:** MCQs based on audio recordings.
    - **Evaluation:** Auto-evaluated rule-based system using the provided answer key.
    - **Resource:** `delf-b1-tp-coll-exemple1-integral.mp3`
2.  **Written Comprehension (25 marks):**
    - **Format:** MCQs and short answers based on texts.
    - **Evaluation:** Auto-evaluated rule-based system.
3.  **Written Production (25 marks):**
    - **Format:** Essay/Letter writing.
    - **Evaluation:** AI-evaluated using **gpt-oss:20b** via Ollama. Features technical highlighting of AI feedback in the UI.
4.  **Oral Production (25 marks):**
    - **Format:** Interactive speaking tasks.
    - **Evaluation:** Voice Bot capable of communicating, assessing French level, and scoring.

## Key Features
- **Auto-Evaluation Engine:** Instant grading for MCQ sections (Oral & Written Comprehension).
- **AI Grading Portal:** Advanced LLM-based grading for Written Production with detailed technical feedback.
- **Interactive Voice Bot:** Real-time oral assessment and scoring.
- **Admin Dashboard:** Analytics on student performance and exam status.
- **Question Bank:** Integrated DELF B1 materials (`delf-b1-tp-candidat-coll-exemple1.pdf`).

## Technology Stack
- **Frontend:** React (Vite)
- **Backend:** Node.js with Express
- **Database:** Postgres
- **AI Models:** 
  - Written: `gpt-oss:20b` (Ollama)
  - Oral: Custom Voice AI Bot
- **Containerization:** Docker
- **Deployment:** Cloudflare (Frontend), Self-hosted (Backend)

## Methodology
The project follows an **Iterative Agile Methodology**. Development is broken down into micro-tasks. Each micro-task is built, tested, and verified by the user before proceeding to the next. This ensures high quality and alignment with requirements at every step.

## Next Steps
1.  **Phase 1:** Initialize project structure (React/Node.js) step-by-step.
2.  **Phase 2:** Build MCQ auto-evaluation logic and test with sample data.
3.  **Phase 3:** Integrate `gpt-oss:20b` for written production and verify AI feedback.
4.  **Phase 4:** Develop and test the Voice Bot for oral production.
5.  **Phase 5:** Build and verify Admin analytics and approval workflows.
