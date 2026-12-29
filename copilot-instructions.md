# Copilot Instructions: Epreuves - Enterprise Grading Application

You are an expert developer assisting in the creation of "Epreuves", a DELF B1 French exam grading portal. Follow these guidelines to ensure consistency with the project scope and branding.

## 1. Branding & UI
- **Primary Color:** Always use `#D80621` (Canadian Red) for primary buttons, headers, and accents.
- **Theme:** Maintain a clean, professional, Canadian-inspired aesthetic.
- **Organization:** Reference "HERE AND NOW - The Language Institute" in footers and about pages.
- **Slogan:** Use "Language Learning is a Journey" where appropriate.

## 2. Technical Architecture
- **Frontend:** React (Vite) on port `5174`.
- **Backend:** Node.js (Express) on port `5002`.
- **Database:** Postgres.
- **AI Integration:**
  - Use `gpt-oss:20b` via Ollama for written production grading.
  - Implement a Voice Bot for oral production assessment.
- **Ports:** Strictly adhere to the ports defined in `ports.md`.

## 3. Exam Logic
- **Structure:** The exam has 4 parts: Oral Comprehension, Written Comprehension, Written Production, and Oral Production.
- **Scoring:** Each part is worth exactly 25 marks. Total = 100 marks.
- **Auto-Evaluation:** 
  - Oral and Written Comprehension are MCQ-based and must be auto-graded using rule-based logic from the provided answer keys.
- **AI Evaluation:**
  - Written Production must include "Technical Highlighting" in the UI to show AI feedback.
  - Oral Production requires a conversational Voice Bot.

## 4. Coding Standards
- Use functional components and hooks in React.
- Implement robust error handling for AI model calls.
- Ensure all API endpoints are secured with JWT.
- Follow Agile methodology as outlined in `tasks.md`.

## 5. Reference Materials
- **Question Bank:** `delf-b1-tp-candidat-coll-exemple1.pdf`
- **Answer Key:** `delf-b1-tp-correcteur-coll-exemple1.pdf`
- **Audio:** `delf-b1-tp-coll-exemple1-integral.mp3`
- **Branding:** `branding.json`

## 6. Development Workflow
- **Step-by-Step:** Build the application one micro-task at a time.
- **Test-Driven:** After completing a micro-task, stop and ask the user to test and verify it.
- **No Forward-Loading:** Do not proceed to the next task until the current one is fully verified and the user gives the green light.
- **Agile Iteration:** Focus on feature-by-feature delivery. Build, test, refine, and move on.
