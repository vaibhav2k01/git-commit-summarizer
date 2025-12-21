const { getLatestCommitDiff } = require("./git");

(async () => {
  const diff = await getLatestCommitDiff();
  console.log(diff);
})();