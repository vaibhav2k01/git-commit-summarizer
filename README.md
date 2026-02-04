# 🚀 AI-Powered Git Commit Summarizer & Auto-Tagging Tool

A **developer-focused CLI tool** that dynamically analyzes Git repositories and automatically generates **human-readable commit summaries** along with **commit tags** such as *Feature*, *Bugfix*, *Docs*, *Test*, and *Refactor*.

This project is developed as part of a **B.Sc Design & Computing Capstone Project** and demonstrates practical application of **Git automation, rule-based NLP, AI-powered summarization, and CLI tool engineering** using only **free and open-source technologies**.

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
- 🤖 **AI-powered summarization** using Ollama (optional)
- 🔄 **Smart fallback**: Automatically uses rule-based summarization if AI fails
- 🏷️ Automatically tags commits (Feature, Bugfix, Docs, etc.)
- 🔄 Handles:
  - Last committed changes
  - Staged (indexed) changes
  - Multiple recent commits
  - Specific commits by hash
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
AI Summarization (Ollama) [Optional]
│  ├─ Success → Summary
│  └─ Failure → Fallback to Rule-Based NLPit CLI)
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

- **Ollama** – Local AI model runner (optional, for AI summarization)
- **Mistral** – Open-source LLM model (via Ollama)
- **Node.js** – Core runtime
- **Git CLI** – Diff extraction
- **simple-git** – Git command abstraction
- **commander** – CLI argument parsing
- **chalk** – Terminal output styling

All tools and libraries used are **free and open-source**.

- **Ollama** (optional, only for AI summarization)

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

### Optional: Setup AI Summarization
To use AI-powered summarization with the `--ai` flag:

```bash
# Install Ollama (macOS)
brewBasic Commands

#### 1️⃣ Summarize Last Commit (Rule-Based)
```bash
git-summarize
```

#### 2️⃣ Summarize Last Commit (AI-Powered)
```bash
git-summarize --ai
```

#### 3️⃣ Summarize Staged Changes
```bash
git-summarize --staged
git-summarize --staged --ai
```

#### 4️⃣ Summarize Last 5 Commits
```bash
git-summarize --all
git-summarize --all --ai
```

#### 5️⃣ Summarize Specific Commit
```bash
git-summarize -c <commit-hash>
git-summarize -c abc1234 --ai
```

### Output Formats

#### 6️⃣ JSON Output (for automation)
```bash
git-summarize --json
git-summarize --ai --json
git-summarize --all --json
```

### Available Options

- `--ai` - Use AI-powered summarization (automatically falls back to rule-based if unavailable)
- `--staged` - Summarize staged changes instead of last commit
- `--all` - Summarize last 5 commits
- `-c, --commit <hash>` - Summarize a specific commit by hash
- `--json` - Output results in JSON format

**All options work together and can be combined with `--ai` for intelligent summarization!**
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

### AI-Powered Summarization (with `--ai` flag)
When the `--ai` flag is used:
1. Extracts the Git diff (limited to first 1500 characters for efficiency)
2. Sends to local Ollama instance running Mistral model
3. Generates natural language commit message summary
4. **Automatically falls back** to rule-based summarization if AI fails

### Rule-Based NLP Summarization (Default)
The rule-based engine analyzes:
1. File-level changes (which files were modified)
2. Change type (added, removed, modified)
3. Keyword intent detection (fix, test, docs, refactor, config)
4. Change scope (single file vs multiple files)

This approach ensures:
- Consistent output
- Explainable logic
- 100% offline execution
- Zero dependencies on external servicesflag to generate a summary and tag for a specific commit SHA.

---

## 🖥️ Sample Output

```
📌 Summary: Updated authentication-related logic in src/auth.js (modified).
🏷️ Tag: Feature
```
🤖 AI summarization failure → automatic fallback to rule-based
- 🔌 Ollama not running → graceful degradation with warning
- 
### JSON Output
```json
[
  {
    "summary": "Fixed issues and improved error handling across 3 files (modified).",
    "tag": "Bugfix"
  }
] # CLI entry point & option handling
│   ├── git.js           # Git detection & diff extraction
│   ├── summarizer.js    # Rule-based summarization engine
│   ├── aiSummarizer.js  # AI-powered summarization (Ollama)
│   └── tagger.js        # Commit auto-tagging logic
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

## 🏷️ Commit Autrule-based NLP techniques
- Integration of local AI models (Ollama/Mistral)
- Hybrid approach: AI + rule-based fallback system
- CLI tool development
- Software engineering best practices
- Error handling and graceful degradation rules:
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
