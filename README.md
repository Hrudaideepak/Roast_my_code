# 🔥 Roast My Code

Roast My Code is a brutal, AI-powered GitHub profile auditor. Powered by **Google Gemini 1.5 Flash**, it analyzes public repositories, language statistics, and commit messages to deliver a devastatingly accurate (yet hilarious) roast with the energy of a toxic, caffeinated Senior Software Architect.

![Roast My Code Banner](https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ key Features

- **💀 Brutal AI Roasts**: Custom-tuned Gemini integration for maximum emotional and technical damage.
- **🖥️ Retro Terminal UI**: A high-fidelity neon aesthetic with character-by-character typewriter effects and custom synth-based sound effects.
- **📊 GitHub Deep Dive**: Automatically fetches and analyzes repository descriptions, top languages, and recent commit history.
- **🛡️ Secure Implementation**: Server-side processing of API requests to keep credentials safe.
- **✨ Confetti of Shame**: Celebrates your technical debt with high-performance CSS and Canvas-based neon particles.
- **📱 Responsive Design**: Fully optimized for mobile and desktop "shaming" on the go.

## 🚀 Tech Stack

- **Frontend**: [Next.js 15+](https://nextjs.org/) (App Router & Turbopack)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) for premium animations.
- **AI Engine**: [Google Gemini 1.5 Flash](https://ai.google.dev/)
- **Data Provider**: [GitHub REST API](https://docs.github.com/en/rest) via [Octokit](https://github.com/octokit/octokit.js).
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: Optimized for [Firebase Hosting](https://firebase.google.com/docs/hosting) (Requires Blaze Plan).

## 📂 Project Structure

```text
src/
├── app/              # Next.js App Router (Routes & Layouts)
│   ├── api/          # Serverless route handlers (Roast Logic)
│   └── globals.css   # Core Design System & Tailwind Directives
├── components/       # Reusable UI Components
│   ├── RoastCard.tsx # The main roast display engine
│   ├── SearchBar.tsx # GitHub username input handler
│   └── Background.tsx# Animated mesh gradient systems
├── lib/              # Core Logic & Integrations
│   ├── gemini.ts     # AI prompt engineering and interaction
│   └── github.ts     # Data fetching and filtering logic
└── public/           # Static assets and media
```

## 🛠️ Getting Started

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 10.x or higher
- **GitHub PAT**: A Personal Access Token for higher rate limits.
- **Gemini API Key**: Available via [Google AI Studio](https://aistudio.google.com/).

### Installation

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd project1
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:

   ```env
   GITHUB_TOKEN=your_github_personal_access_token
   GEMINI_API_KEY=your_google_gemini_api_key
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the result.

## ⚠️ Important Considerations

### Firebase Deployment

This project uses **Next.js App Router** with dynamic server-side logic. When deploying to Firebase, you **must**:

1. Upgrade to the **Blaze (Pay-As-You-Go) Plan**.
2. Enable the `webframeworks` experiment: `firebase experiments:enable webframeworks`.
3. Enable **Cloud Build API** and **Artifact Registry API** in your Google Cloud Console.

## 🤝 Contributing

Contributions are welcome! If you have a better "burn" or a new UI feature, feel free to fork and PR.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Built with ❤️ (and ☕) for developers who can take a joke.**
