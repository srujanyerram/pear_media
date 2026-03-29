# Pear Media AI Prototype

A high-end AI media generation platform built with Gemini 3 Flash.

## Project Structure

```
pearmedia-ai-prototype/
├── .env                    # Secret API Keys (Managed by AI Studio)
├── .gitignore              # Files to ignore
├── README.md               # Detailed project documentation
├── package.json            # Project dependencies
└── src/
    ├── App.tsx             # State management & Main Layout
    ├── App.css             # Custom styles and animations
    ├── components/
    │   ├── Navbar.tsx      # Navigation and Logo
    │   ├── WorkflowText.tsx# Input, Enhance, Approve, Generate logic
    │   ├── WorkflowImage.tsx# Upload, Analyze, Variation logic
    │   └── ImageCard.tsx   # Reusable component to display results
    └── utils/
        ├── apiHelpers.ts   # All Gemini API logic
        └── constants.ts    # Types and shared constants
```

## Features

- **Creative Studio**: Text-to-image generation with AI prompt enhancement.
- **Style Lab**: Image-to-image generation with visual DNA analysis.
- **History**: Cloud-synced gallery of your creations.
- **Dark Mode**: Seamless theme switching for any environment.
- **Quality Control**: Select between Low, Medium, and High quality generation.

## Deployment to Vercel

To deploy this application to Vercel, follow these steps:

### 1. Prepare your Repository
Ensure all your changes are committed and pushed to a GitHub, GitLab, or Bitbucket repository.

### 2. Connect to Vercel
1.  Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **Add New...** > **Project**.
3.  Import your repository.

### 3. Configure Build Settings
Vercel should automatically detect the Vite project. Ensure the following settings are correct:
-   **Framework Preset**: `Vite`
-   **Build Command**: `npm run build`
-   **Output Directory**: `dist`

### 4. Set Environment Variables
In the **Environment Variables** section, add the following key:
-   `GEMINI_API_KEY`: Your Google Gemini API key.

> [!IMPORTANT]
> The `firebase-applet-config.json` file is required for Firebase to work. If you are deploying from a public repository, ensure you handle this file securely or migrate its contents to environment variables.

### 5. Deploy
Click **Deploy**. Once the build is complete, your application will be live!

## Tech Stack

- **Frontend**: React, Tailwind CSS, Motion
- **Backend**: Firebase (Auth & Firestore)
- **AI**: Google Gemini API (@google/genai)

## Packages Used

| Package | Purpose |
|---------|---------|
| `@google/genai` | Google's official SDK for interacting with Gemini AI models (Flash, Pro, Image). |
| `firebase` | Handles user authentication (Google Login) and real-time data storage (Firestore). |
| `lucide-react` | Provides a comprehensive set of clean, consistent icons for the user interface. |
| `motion` | Powering smooth layout animations and interactive transitions. |
| `react` | The core library for building the component-based user interface. |
| `tailwindcss` | Utility-first CSS framework used for all styling and responsive design. |
| `vite` | Next-generation frontend tool providing a fast development environment. |
| `dotenv` | Manages environment variables, ensuring secure access to API keys. |
