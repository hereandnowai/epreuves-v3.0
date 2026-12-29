# Project Tasks: Epreuves - Enterprise Grading Application

## Methodology: Agile (Scrum) - Iterative Micro-Tasking
**Workflow Rules:**
1. **Micro-Tasking:** Break every task into the smallest possible units.
2. **Build & Test:** Build one micro-task at a time.
3. **Verification:** Each micro-task must be tested and verified by the user before moving to the next.
4. **No Batching:** Do not implement multiple features or tasks at once.

---

## Phase 1: Foundation & Authentication (Sprint 1)
*Goal: Set up the project structure and user authentication.*

- [x] **Task 1.1: Project Initialization**
  - [x] Initialize React (Vite) frontend on port 5174.
  - [x] Initialize Node.js/Express backend on port 5002.
  - [x] Set up Postgres database with Sequelize/Prisma.
  - [x] Configure Docker Compose for local development.
  - [x] **Test & Verify:** Confirm all services start and ports are accessible.
- [x] **Task 1.2: Branding & UI Setup**
  - [x] Implement Canadian-themed CSS/Tailwind config using `#D80621`.
  - [x] Add HERE AND NOW branding (logos, slogans) to the layout.
  - [x] Ensure full-width modern layout with edge-to-edge navigation.
  - [x] Implement mobile responsiveness for all landing page sections.
  - [ ] Create content/pages for "Exams", "Resources", and "Support" buttons.
  - [x] **Test & Verify:** Visual inspection of branding, theme, and mobile responsiveness.
- [ ] **Task 1.3: Authentication System**
  - [x] Define User model with roles (Student, Admin) in Prisma.
  - [x] Implement JWT-based login and password hashing (bcrypt).
  - [x] Create backend auth middleware and routes.
  - [x] Build professional Login UI and Student Dashboard placeholder.
  - [x] Set up frontend routing with React Router.
  - [ ] **Test & Verify:** Run migrations and perform a successful login test.

## Phase 2: Exam Engine & Auto-Evaluation (Sprint 2)
*Goal: Build the core exam taking interface and MCQ auto-grading.*

- [ ] **Task 2.1: Exam Interface**
  - [ ] Create a multi-step exam component.
  - [ ] Implement timer and auto-save functionality.
  - [ ] **Test & Verify:** Verify step navigation and timer accuracy.
- [ ] **Task 2.2: Oral Comprehension Module**
  - [ ] Integrate audio player for `delf-b1-tp-coll-exemple1-integral.mp3`.
  - [ ] Build MCQ interface for oral comprehension.
  - [ ] **Test & Verify:** Audio playback and MCQ selection.
- [ ] **Task 2.3: Written Comprehension Module**
  - [ ] Build MCQ and short-answer interface for written comprehension.
  - [ ] **Test & Verify:** Text display and answer input.
- [ ] **Task 2.4: Auto-Evaluation Logic**
  - [ ] Implement rule-based grading for MCQs using `delf-b1-tp-correcteur-coll-exemple1.pdf` data.
  - [ ] **Test & Verify:** Compare auto-graded results with manual key.

## Phase 3: AI Integration - Written Production (Sprint 3)
*Goal: Integrate LLM for grading written essays.*

- [ ] **Task 3.1: Written Production Interface**
  - [ ] Create a rich text editor for student essays.
  - [ ] **Test & Verify:** Editor functionality and text persistence.
- [ ] **Task 3.2: Ollama Integration**
  - [ ] Set up connection to `gpt-oss:20b` model.
  - [ ] Design prompts for DELF B1 scoring grid (25 marks).
  - [ ] **Test & Verify:** Successful API call and response parsing.
- [ ] **Task 3.3: AI Feedback UI**
  - [ ] Implement "Technical Highlighting" in the UI to show AI-detected errors and suggestions.
  - [ ] **Test & Verify:** Visual feedback on essay text.

## Phase 4: Voice Bot & Oral Production (Sprint 4)
*Goal: Develop the interactive voice assessment tool.*

- [ ] **Task 4.1: Voice Bot Development**
  - [ ] Implement Speech-to-Text (STT) for capturing student responses.
  - [ ] Implement Text-to-Speech (TTS) for bot communication.
  - [ ] **Test & Verify:** STT accuracy and TTS clarity.
- [ ] **Task 4.2: Oral Assessment Logic**
  - [ ] Program the bot to follow DELF B1 oral production prompts.
  - [ ] Implement scoring logic based on fluency, vocabulary, and grammar.
  - [ ] **Test & Verify:** Full conversation flow and scoring.

## Phase 5: Admin Panel & Analytics (Sprint 5)
*Goal: Provide tools for administrators to manage exams and view data.*

- [ ] **Task 5.1: Exam Assignment**
  - [ ] Build interface for Admins to assign `delf-b1-tp-candidat-coll-exemple1.pdf` to students.
  - [ ] **Test & Verify:** Assignment logic and student visibility.
- [ ] **Task 5.2: Results Review & Approval**
  - [ ] Create a workflow for Admins to review AI-graded results before publishing.
  - [ ] **Test & Verify:** Approval workflow and result publication.
- [ ] **Task 5.3: Analytics Dashboard**
  - [ ] Implement charts for student performance trends and exam statistics.
  - [ ] **Test & Verify:** Data visualization accuracy.

## Phase 6: Deployment & Final Polish (Sprint 6)
*Goal: Final testing and production deployment.*

- [ ] **Task 6.1: End-to-End Testing**
  - [ ] Perform full exam walkthroughs for all 4 parts.
  - [ ] Validate grading accuracy against the correcteur PDF.
  - [ ] **Test & Verify:** Final sign-off on all modules.
- [ ] **Task 6.2: Deployment**
  - [ ] Deploy Frontend to Cloudflare.
  - [ ] Deploy Backend and Database to self-hosted environment.
  - [ ] **Test & Verify:** Production environment accessibility.
- [ ] **Task 6.3: Documentation**
  - [ ] Finalize user manuals for Students and Admins.
  - [ ] **Test & Verify:** Documentation completeness.
