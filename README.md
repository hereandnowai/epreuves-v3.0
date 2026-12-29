# Epreuves

Epreuves is a DELF B1 exam and grading application project. Its scope document describes candidate and administrator workflows, exam sections, and automated or AI-assisted assessment.

## Contents

- `frontend/`: React application built with Vite.
- `backend/`: Node.js and Express API.
- `delf-b1/`: exam-related materials.
- `docker-compose.yml`: container orchestration configuration.
- `scope.md`: product scope and component overview.

## Tech stack

- React, Vite, and Tailwind CSS
- Node.js and Express
- PostgreSQL dependencies are listed in the backend manifest.
- Docker Compose

## Getting started

Run the frontend and backend independently:

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
npm install
npm start
```

The documented development ports are 5174 for the frontend and 5002 for the backend. Configure required local environment values without committing secrets.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
