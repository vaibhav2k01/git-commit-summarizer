# 🚀 AI-Powered Git Commit Summarizer & Auto-Tagging Tool

A **developer-focused CLI tool** that dynamically analyzes Git repositories and automatically generates **human-readable commit summaries** along with **commit tags** such as *Feature*, *Bugfix*, *Docs*, *Test*, and *Refactor*.

This project is developed as part of a **B.Sc Design & Computing Capstone Project** and demonstrates practical application of **Git automation, rule-based NLP, and CLI tool engineering** using only **free and open-source technologies**.

---

## 📌 Problem Statement

In collaborative software development, commit histories grow rapidly and often contain unclear or inconsistent commit messages. Reviewing long diffs and understanding the intent of each commit becomes time-consuming and error-prone.

This tool addresses the problem by:
- Automatically summarizing Git changes
- Classifying commits based on intent
- Providing quick insights for developers and reviewers

---

## ✨ Key Features

- 📂 Works with **any Git repository** (dynamic detection)
- 📌 Generates concise, human-readable summaries
- 🏷️ Automatically tags commits (Feature, Bugfix, Docs, etc.)
- 🔄 Handles:
  - Last committed changes
  - Staged (indexed) changes
  - Multiple recent commits
- 🧾 Supports **JSON output** for automation
- 💻 Runs as a **global CLI command**
- 🛡️ Robust error handling (edge-case safe)
- 🆓 100% free, offline, no paid APIs

---

## 🧠 High-Level Architecture

```
User (CLI Command)
│
▼
Git Repository Detection
│
▼
Git Diff Extraction (simple-git / Git CLI)
│
▼
Rule-Based NLP Summarization Engine
│
▼
Commit Auto-Tagging Module
│
▼
Terminal Output / JSON Output
```

---

## 🛠️ Technology Stack

- **Node.js** – Core runtime
- **Git CLI** – Diff extraction
- **simple-git** – Git command abstraction
- **commander** – CLI argument parsing
- **chalk** – Terminal output styling

All tools and libraries used are **free and open-source**.

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+ recommended)
- Git installed and available in PATH

### Clone & Install
```bash
git clone <your-repository-url>
cd git-commit-summarizer
npm install
```

### Register as Global CLI
```bash
npm link
```

---

## 🚀 Usage

Run the command inside any Git repository.

### 1️⃣ Summarize Last Commit
```bash
git-summarize
```

### 2️⃣ Summarize Staged Changes
```bash
git-summarize --staged
```

### 3️⃣ Summarize Last 5 Commits
```bash
git-summarize --all
```

### 4️⃣ Output in JSON Format
```bash
git-summarize --json
```

### 5️⃣ Combine Flags
```bash
git-summarize --all --json
```

### 6️⃣ Summarize Specific Commit
```bash
git-summarize --commit <commit-sha>
```

Use the `--commit` flag to generate a summary and tag for a specific commit SHA.

---

## 🖥️ Sample Output

```
📌 Summary: Updated authentication-related logic in src/auth.js (modified).
🏷️ Tag: Feature
```

### JSON Output
```json
[
  {
    "summary": "Fixed issues and improved error handling across 3 files (modified).",
    "tag": "Bugfix"
  }
]
```

---

## 🧠 How Summarization Works (Rule-Based NLP)

The summarization engine improves accuracy without using AI by analyzing:
1. File-level changes (which files were modified)
2. Change type (added, removed, modified)
3. Keyword intent detection (auth, fix, test, docs, refactor)
4. Change scope (single file vs multiple files)

This approach ensures:
- Consistent output
- Explainable logic
- Offline execution

---

## 🏷️ Commit Auto-Tagging Logic

Tags are assigned using deterministic rules:
- **Bugfix** → fix, bug, error keywords
- **Docs** → README, docs
- **Test** → test, spec
- **Refactor** → refactor, cleanup
- **Feature** → default classification

---

## 🧪 Error Handling & Edge Cases
- ❌ Not a Git repository → user-friendly error
- ⚠️ No changes detected → safe exit
- 🛑 First commit scenario handled gracefully
- 🚫 No raw stack traces shown to users

---

## 📁 Project Structure

```
git-commit-summarizer/
│
├── src/
│   ├── index.js        # CLI entry point
│   ├── git.js          # Git detection & diff extraction
│   ├── summarizer.js   # Rule-based summarization engine
│   └── tagger.js       # Commit auto-tagging logic
│
├── data/
│   └── commits.json    # Stored summaries (optional)
│
├── package.json
└── README.md
```

---

## 🎓 Academic Context

This project is developed as part of a B.Sc Design & Computing Capstone Project and demonstrates:
- Practical understanding of Git internals
- Application of NLP concepts without paid APIs
- CLI tool development
- Software engineering best practices

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## 👨‍💻 Author

Vaibhav Saini  
B.Sc Design & Computing
Capstone Project
