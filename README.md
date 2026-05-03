# AURELIA | Luxury Fashion

Aurelia is a cohesive, multi-page luxury fashion website built with a unified architecture. It features a minimalist, editorial storefront, a functioning cart system, an interactive checkout process, and a Python-powered AI Concierge.

## 🌟 Key Features

- **Frontend Architecture:** Pure Vanilla HTML/CSS/JS ensuring maximum performance without heavy framework overhead.
- **Design System:** Minimalist, editorial aesthetic utilizing an Obsidian, Champagne Gold, and Pure White color palette with dynamic glassmorphism effects and scroll animations.
- **FastAPI Backend:** A high-performance Python API that handles product data, simulates secure checkout processes, and powers the AI Chatbot.
- **AI Concierge:** An integrated dummy Python agent that acts as a high-end personal shopper, capable of answering specific questions about materials, pricing, shipping, and returns.
- **Dockerized:** The entire application (both frontend static file serving and backend API) is unified into a single Docker container for seamless deployment.

## 🚀 Running Locally

You can run the application locally using Docker or natively with Python.

### Option A: Using Docker (Recommended)
Make sure you have Docker Desktop running, then run:

```bash
# Build the image
docker build -t aurelia-app .

# Run the container
docker run -p 8080:8080 aurelia-app
```
The application will be available at `http://localhost:8080`.

### Option B: Using Python Virtual Environment
If you prefer not to use Docker, you can run the FastAPI server directly:

```bash
# Navigate to the project directory
cd aurelia

# Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Run the server
uvicorn backend.main:app --port 8080
```
The application will be available at `http://localhost:8080`.

## ☁️ Deployment (Google Cloud Run)

The application is configured specifically to be easily deployed to Google Cloud Run. It uses a single unified container to handle both the API endpoints and static frontend files.

Ensure you have the Google Cloud CLI (`gcloud`) installed and authenticated (`gcloud auth login`).

To deploy, run the following command from the root of the project:

```bash
gcloud run deploy aurelia-app --source . --port 8080 --allow-unauthenticated
```

This will build the Docker container using Cloud Build and deploy the service, providing you with a live, public HTTPS URL upon completion.
