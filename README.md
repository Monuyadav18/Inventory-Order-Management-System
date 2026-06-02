# Inventory & Order Management System

This project is a simplified Inventory & Order Management System built with:
- **Backend**: Python (FastAPI)
- **Frontend**: React (Vite)
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose

## Local Development

1. Ensure Docker and Docker Compose are installed.
2. Clone this repository.
3. Run `docker-compose up --build`
4. The frontend will be available at `http://localhost:3000`
5. The backend API will be available at `http://localhost:8000`

## Deployment

### Backend (Render)
A `render.yaml` file is provided for easy deployment to [Render](https://render.com). It will spin up the FastAPI service and a managed PostgreSQL database.

### Frontend (Vercel)
The `frontend/` directory is configured for deployment to [Vercel](https://vercel.com).
1. Import the project in Vercel.
2. Set the Root Directory to `frontend`.
3. Add the Environment Variable `VITE_API_URL` pointing to your deployed backend URL.

## Submission Links (Placeholders)

- **GitHub Repository**: `[https://github.com/your-username/inventory-management]`
- **Docker Hub Image**: `[https://hub.docker.com/r/your-username/inventory-backend]`
- **Backend Live URL**: `[https://your-backend.onrender.com]`
- **Frontend Live URL**: `[https://your-frontend.vercel.app]`
