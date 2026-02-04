const { execSync } = require("child_process");
const { cache } = require("./cache");

function aiSummarize(diff) {
  // Check cache first
  if (cache.has(diff, "summary")) {
    return cache.get(diff, "summary");
  }

  const trimmed = diff.substring(0, 3000); // keep it small
  const prompt = `
Summarize the following git diff in one concise sentence for a commit message:

${trimmed}
  `;

  try {
    const output = execSync(`ollama run mistral "${prompt.replace(/"/g, "'")}"`, {
      stdio: ["pipe", "pipe", "ignore"]
    }).toString();

    const result = output.trim();
    
    // Cache the result
    cache.set(diff, result, "summary");
    
    return result;
  } catch {
    return null; // Return null to indicate failure for fallback
  }
}

function aiTag(diff) {
  // Check cache first
  if (cache.has(diff, "tag")) {
    return cache.get(diff, "tag");
  }

  const trimmed = diff.substring(0, 1500); // keep it small
  const prompt = `
Classify the following git diff into ONE category only. Respond with ONLY ONE WORD from these options: Feature, Bugfix, Docs, Test, or Refactor.

${trimmed}

Category:`;

  try {
    const output = execSync(`ollama run mistral "${prompt.replace(/"/g, "'")}"`, {
      stdio: ["pipe", "pipe", "ignore"]
    }).toString();

    const tag = output.trim();
    
    // Validate the tag is one of the expected values
    const validTags = ["Feature", "Bugfix", "Docs", "Test", "Refactor"];
    const normalizedTag = validTags.find(t => tag.toLowerCase().includes(t.toLowerCase()));
    
    // Cache the result
    if (normalizedTag) {
      cache.set(diff, normalizedTag, "tag");
    }
    
    return normalizedTag || null;
  } catch {
    return null; // Return null to indicate failure for fallback
  }
}

module.exports = { aiSummarize, aiTag };