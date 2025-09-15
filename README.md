# 🚀 AI Code Generator {Version 1.0}

An **AI-powered code generation tool** that transforms natural language prompts into clean and structured **HTML, CSS, and JavaScript code**. Built with **FastAPI (backend)** and **React + Vite (frontend)**, this project integrates **Together AI API** for intelligent code generation.

## ✨ Features

* 📝 **Natural Language to Code** → Convert plain text prompts into structured HTML/CSS/JS.
* 📂 **Code History** → Maintain a history of generated versions for reference.
* 🧹 **Clean Output** → Strips unnecessary text, keeping only valid code.
* 🔐 **Memory Reset** → Reset AI context for a fresh session.

## 🛠️ Tech Stack

**Frontend**

* React + Vite
* Tailwind CSS
* Zustand (state management)

**Backend**

* FastAPI
* Together AI API / Grok AI API 
* Python

## 📂 Project Structure

```
ai-code-generator/
│── backend/           # FastAPI backend (API routes, AI integration)
│── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Editor, Preview, History UI
│   │   ├── pages/
│   │   └── store/      # Zustand state management
│── README.md
```

## ⚡ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/ai-code-generator.git
cd ai-code-generator
```

### 2. Backend Setup (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### 3. Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

### 4. Add API Key

Create a `.env` file in the backend:

```
TOGETHER_API_KEY=your_api_key_here
Grok-API-KEY=your_api_key_here
```

## 🎯 Usage

1. Enter a natural language prompt (e.g., *“Create a responsive navbar with logo and buttons”*).
2. AI generates clean HTML/CSS code.
3. Edit, refine, and preview the output live.
4. Save or copy the generated code for your project.

## 📸 Screenshots

(Add screenshots of editor, preview, and history here)

## 🔮 Roadmap

* [ ] Export projects as `.zip` files
* [ ] Add support for **React components**
* [ ] Dark mode for editor
* [ ] Collaborative editing

## 🤝 Contributing

Contributions are welcome! Fork the repo, create a branch, and submit a PR.

## 📜 License

MIT License 
