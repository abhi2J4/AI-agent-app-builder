# 🛠️ Coder Buddy

Coder Buddy is an **AI-powered coding assistant** built with **LangGraph**. It behaves like a real-world, multi-agent software development team that can transform a natural language prompt into a **complete, working project — file by file**.

Instead of generating one-off code snippets, Coder Buddy follows **actual developer workflows**: planning, system design, and implementation.

---

## 🏗️ Architecture

Coder Buddy is composed of three specialized agents, each responsible for a distinct phase of software development:

### 🧠 Planner Agent

* Analyzes the user’s natural language request
* Understands requirements, scope, and constraints
* Produces a high-level project plan

### 🏛️ Architect Agent

* Converts the plan into concrete engineering tasks
* Defines files, responsibilities, and integration points
* Provides explicit context for each file to be implemented

### 👨‍💻 Coder Agent

* Implements each task like a real developer
* Generates production-ready code
* Writes directly into project files using tools
* Follows the architectural context provided by the Architect Agent

This separation of concerns ensures clarity, scalability, and maintainability — just like a real engineering team.

---

## 🚀 Getting Started

### ✅ Prerequisites

Before you begin, make sure you have the following installed:

* **uv** – Python package manager and environment tool
  Install instructions: [https://docs.astral.sh/uv/](https://docs.astral.sh/uv/)

* **Groq account & API key**
  Create an API key here: [https://console.groq.com/keys](https://console.groq.com/keys)

---

## ⚙️ Installation & Startup

Follow these steps to set up and run Coder Buddy locally:

### 1️⃣ Create and activate a virtual environment

```bash
uv venv
source .venv/bin/activate   # macOS / Linux
# .venv\\Scripts\\activate  # Windows
```

### 2️⃣ Install dependencies

```bash
uv pip install -r pyproject.toml
```

### 3️⃣ Configure environment variables

* Create a `.env` file in the project root
* Copy the variables from `.sample_env`
* Add your **Groq API key** and other required values

### 4️⃣ Run the application

```bash
python main.py
```

Once started, Coder Buddy will prompt you for a project description.

---

## 🧪 Example Prompts

You can try prompts like:

* `Create a to-do list application using HTML, CSS, and JavaScript.`
* `Create a simple calculator web application.`
* `Create a simple blog API in FastAPI with a SQLite database.`

Coder Buddy will automatically plan, design, and implement the project structure.

---

## ✨ Why Coder Buddy?

* 🧩 Multi-agent architecture inspired by real teams
* 🏗️ Clear separation of planning, design, and coding
* 📁 Generates complete projects, not just snippets
* 🔧 Tool-using agents that write real files
* 🚀 Designed for extensibility and experimentation

---

## 📄 License

This project is provided under a permissive open-source license. You are free to use, modify, and distribute it.

---

Happy coding! 🚀
