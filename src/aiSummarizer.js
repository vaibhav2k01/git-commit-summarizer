const { execSync } = require("child_process");

function aiSummarize(diff) {
  const trimmed = diff.substring(0, 1500); // keep it small
  const prompt = `
Summarize the following git diff in one concise sentence for a commit message:

${trimmed}
  `;

  try {
    const output = execSync(`ollama run mistral "${prompt.replace(/"/g, "'")}"`, {
      stdio: ["pipe", "pipe", "ignore"]
    }).toString();

    return output.trim();
  } catch {
    return null; // Return null to indicate failure for fallback
  }
}

module.exports = { aiSummarize };