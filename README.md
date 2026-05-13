# StudyBrain AI — Full-Stack AI Student Workspace

StudyBrain AI is a comprehensive productivity platform designed for students, featuring 7 interconnected modules and a central AI "brain" that learns from your own content.

## 🚀 Features

- **Central AI Assistant**: A RAG-powered chatbot that answers questions using only your notes and research papers.
- **NotebookLM**: Rich-text note editor with automated flashcard generation.
- **Smart Flashcards**: Spaced Repetition System (SRS) with a high-fidelity 3D flip card UI.
- **Kanban Task Manager**: Smart todos with AI-powered subtask breakdown and priority scoring.
- **Adaptive Calendar**: Visual study plan that regenerates based on your actual progress and upcoming deadlines.
- **Research Hub**: PDF upload and web indexing with automatic AI summarization and cross-paper synthesis.
- **Knowledge Organiser**: Interactive D3.js force-directed graph mapping connections between your concepts.
- **Progress Tracker**: Detailed analytics including study heatmaps and subject mastery radars.

## 🛠 Tech Stack

- **Frontend**: [React 19](https://react.dev/), [TanStack Start](https://tanstack.com/router/v1/docs/guide/start/overview) (Routing & SSR), [Tailwind CSS v4](https://tailwindcss.com/)
- **Backend**: [Convex](https://www.convex.dev/) (Real-time Database, Server Functions, Auth)
- **AI**: [Convex Agent](https://github.com/get-convex/agent), [OpenRouter](https://openrouter.ai/) (Gemini 2.0 Flash), [Vercel AI SDK](https://sdk.vercel.ai/)
- **Visuals**: [D3.js](https://d3js.org/) (Knowledge Graph), [Recharts](https://recharts.org/) (Analytics)
- **Editor**: [Tiptap](https://tiptap.dev/)

## 🏃 Getting Started

### Prerequisites

- Node.js installed
- An [OpenRouter API Key](https://openrouter.ai/keys)

### Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd studybrain-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file and add your OpenRouter key:
   ```env
   OPENROUTER_API_KEY=your_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🧠 How the AI Works

The platform uses a **Central RAG (Retrieval-Augmented Generation) Pipeline**. Every note you write and every paper you upload is indexed. When you ask the AI a question, it:
1. Searches your workspace for relevant context using the `searchNotes` and `readResearch` tools.
2. Synthesizes an answer based strictly on your own materials.
3. Can perform actions like updating your study plan or generating new flashcards based on the conversation.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
