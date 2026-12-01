// Pure matching logic: GitHub repos in, ranked job roles out.

// Returns { skill: { level: 0..1, repos: [names] } }
function extractSkills(repos, skillMap) {
  const found = {};
  for (const repo of repos) {
    if (repo.fork) continue; // forks don't show your own work
    const exact = [repo.language, ...(repo.topics || [])]
      .filter(Boolean).map(s => s.toLowerCase());
    const text = `${repo.name || ""} ${repo.description || ""}`.toLowerCase();

    for (const [skill, words] of Object.entries(skillMap)) {
      const hit = words.some(w =>
        exact.includes(w) ||
        // short words ("c", "r", "go") only count as a language or topic
        (w.length > 2 && hasWord(text, w))
      );
      if (hit) (found[skill] ||= []).push(repo.name);
    }
  }
  const result = {};
  for (const [skill, names] of Object.entries(found)) {
    // 1 repo = 0.5, 2 = 0.75, 3 or more = 1
    const level = names.length >= 3 ? 1 : names.length === 2 ? 0.75 : 0.5;
    result[skill] = { level, repos: names };
  }
  return result;
}

function hasWord(text, word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9+#])`).test(text);
}

// Score = weighted share of a role's skills that you have, scaled by evidence level.
function recommend(skills, roles, limit = 5) {
  return roles.map(role => {
    let got = 0, total = 0;
    const matched = [], missing = [];
    for (const [name, weight] of Object.entries(role.skills)) {
      total += weight;
      if (skills[name]) {
        got += weight * skills[name].level;
        matched.push(name);
      } else {
        missing.push(name);
      }
    }
    // A role needs at least one of its core skills.
    const hasCore = matched.some(n => role.skills[n] === 3);
    missing.sort((a, b) => role.skills[b] - role.skills[a]);
    return { title: role.title, score: hasCore ? Math.round(100 * got / total) : 0, matched, missing };
  })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

if (typeof module !== "undefined") module.exports = { extractSkills, recommend };
