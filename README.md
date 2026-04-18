# Zenith Motors — AI-Navigated Luxury

Welcome to the future of car dealerships. **Zenith Motors** is a cutting-edge, single-page car dealership website where the entire experience is driven by an interactive AI Assistant. This project was built for the MedPG 'DriveAI' Coding Challenge.

## 🚀 Live Demo
*   **Web App**: [INSERT YOUR FRONTEND URL HERE]
*   **API Backend**: [INSERT YOUR BACKEND URL HERE]

## ✨ The Defining Feature: Zenith Intelligence
Unlike standard car websites, Zenith Motors features a persistent, floating AI assistant that doesn't just chat—it **moves**. 

The assistant can:
1.  **Navigate**: Smooth-scroll to relevant sections.
2.  **Filter**: Dynamically update the car grid based on type and price.
3.  **Compare**: Load specific models into a comparison matrix.
4.  **Pre-fill**: Automatically populate booking forms with models, cities, and dates.
5.  **Calculate**: Real-time currency conversion (INR to USD).
6.  **Recommend**: Suggest vehicles based on user needs (e.g., family size).
7.  **Listen**: Full **Voice Command** support via the Web Speech API.
8.  **Mobile First**: Fully responsive design with a collapsible AI interface and hamburger navigation.

### Example Queries to Try:
*   *"Show me SUVs under 30 lakhs"*
*   *"Compare your top models"*
*   *"I'd like to book a test drive for the electric model for this Saturday in Kochi"*
*   *"What is the best car for a family of five?"*
*   *"Show prices in dollars"*
*   *"Reset view"*

## 🛠️ The Stack
*   **Frontend**: React (Vite) with Vanilla CSS (Glassmorphism & Dark Mode).
    *   *Why?* React provides the reactive state management needed for smooth UI updates, and Vanilla CSS allowed for a ultra-premium, custom aesthetic without the bloat of frameworks.
*   **Backend**: .NET 10 Web API (C#).
    *   *Why?* .NET is high-performance and type-safe, making it ideal for robust intent detection logic.
*   **Voice**: Web Speech API (`webkitSpeechRecognition`).

## 🔥 How to Deploy (Free Tiers)

To satisfy the "live deployed website" requirement, follow these steps:

### 1. Backend (Render / Railway)
- **Platform**: [Render](https://render.com/) or [Railway](https://railway.app/)
- **Build Command**: `dotnet publish -c Release -o out`
- **Start Command**: `dotnet backend.dll` (Update based on your project structure)
- **Environment**: Ensure the platform supports `.NET 10`.

### 2. Frontend (Vercel / Netlify)
- **Platform**: [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**: Set `VITE_API_URL` to your deployed backend URL.

## ⚙️ Setup Instructions
### Prerequisites
*   Node.js (v18+)
*   .NET 10 SDK

### Local Installation
1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/athifsaleem2/MedPg.git
    cd MedPg
    ```
2.  **Start Backend**:
    ```bash
    cd backend/backend
    dotnet run
    ```
3.  **Start Frontend**:
    ```bash
    cd frontend
    # Create .env and set VITE_API_URL if needed
    npm install
    npm run dev
    ```

## 🔮 What's Next?
If I had another week, I would implement:
1.  **3D Car Configurator**: Allowing users to change paint colors and rims in real-time using Three.js.
2.  **Real-Time Inventory**: Connecting the backend to a database (SQL Server/PostgreSQL) for live stock updates.
3.  **Persistent Chat History**: Using LocalStorage to remember previous conversations.
