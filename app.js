const $ = id => document.getElementById(id);

// textContent only: GitHub data is never inserted as HTML.
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

async function github(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers: { Accept: "application/vnd.github+json" } });
  if (res.status === 404) throw new Error("No GitHub user with that name.");
  if (res.status === 403 || res.status === 429) throw new Error("GitHub's hourly request limit is reached. Try again later.");
  if (!res.ok) throw new Error(`GitHub returned an error (${res.status}).`);
  return res.json();
}

function jobLinks(title, location) {
  const q = encodeURIComponent(title), l = encodeURIComponent(location);
  return [
    ["LinkedIn", `https://www.linkedin.com/jobs/search/?keywords=${q}&location=${l}`],
    ["Indeed", `https://www.indeed.com/jobs?q=${q}&l=${l}`],
    ["Google", `https://www.google.com/search?q=${encodeURIComponent(`${title} jobs ${location}`.trim())}`]
  ];
}

function render(user, skills, matches, location) {
  const img = el("img");
  img.src = user.avatar_url;
  img.alt = "";
  const info = el("div");
  info.append(el("strong", user.name || user.login), el("br"), el("small", `${user.public_repos} public repositories`));
  $("profile").replaceChildren(img, info);

  const sorted = Object.entries(skills).sort((a, b) => b[1].repos.length - a[1].repos.length);
  $("skills").replaceChildren(...sorted.map(([name, s]) => {
    const li = el("li", `${name} · ${s.repos.length}`);
    li.title = s.repos.join(", ");
    return li;
  }));
  if (!sorted.length) $("skills").append(el("li", "No skills detected"));

  $("roles").replaceChildren(...matches.map(m => {
    const card = el("article", "", "role");
    const head = el("header");
    head.append(el("span", m.title), el("span", `${m.score}% match`));
    const bar = el("progress");
    bar.max = 100;
    bar.value = m.score;
    card.append(head, bar, el("p", `You have: ${m.matched.join(", ")}`));
    if (m.missing.length) card.append(el("p", `Learn next: ${m.missing.slice(0, 3).join(", ")}`));
    const links = el("p", "", "links");
    for (const [name, url] of jobLinks(m.title, location)) {
      const a = el("a", `Search ${name}`);
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.append(a);
    }
    card.append(links);
    return card;
  }));
  if (!matches.length) $("roles").append(el("p", "Not enough information yet. Add languages, topics and descriptions to your repositories."));
  $("results").hidden = false;
}

$("form").addEventListener("submit", async event => {
  event.preventDefault();
  const name = $("username").value.trim().replace(/^@/, "");
  if (!name) return;
  $("go").disabled = true;
  $("results").hidden = true;
  $("status").textContent = "Reading GitHub profile…";
  try {
    const path = `/users/${encodeURIComponent(name)}`;
    const [user, repos] = await Promise.all([
      github(path),
      github(`${path}/repos?per_page=100&sort=pushed`)
    ]);
    const skills = extractSkills(repos, SKILLS);
    render(user, skills, recommend(skills, ROLES), $("location").value.trim());
    $("status").textContent = "";
  } catch (error) {
    $("status").textContent = error instanceof TypeError ? "Could not reach GitHub. Check your connection." : error.message;
  } finally {
    $("go").disabled = false;
  }
});
