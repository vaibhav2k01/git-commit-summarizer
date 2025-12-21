function tagCommit(diff) {
  const text = diff.toLowerCase();

  if (text.includes("fix") || text.includes("bug")) return "Bugfix";
  if (text.includes("readme") || text.includes(".md") || text.includes("docs")) return "Docs";
  if (text.includes("test")) return "Test";
  if (text.includes("refactor")) return "Refactor";
  if (text.includes("auth") || text.includes("login")) return "Feature";

  return "Feature";
}

module.exports = { tagCommit };