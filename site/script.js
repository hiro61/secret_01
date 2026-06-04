async function loadAtlas() {
  const [genres, observations, specimens] = await Promise.all([
    fetch("./data/genres.json").then((response) => response.json()),
    fetch("./data/observations.json").then((response) => response.json()),
    fetch("./data/specimens.json").then((response) => response.json()),
  ]);

  renderGenres(genres);
  renderObservations(observations);
  renderSpecimens(specimens);
}

function renderGenres(genres) {
  const target = document.getElementById("genre-grid");
  target.replaceChildren(
    ...genres.map((genre) => {
      const card = document.createElement("article");
      card.className = "genre-card";

      const link = document.createElement("a");
      link.className = "genre-link";
      link.href = genre.path;

      const kicker = document.createElement("p");
      kicker.className = "genre-kicker";
      kicker.textContent = `Observation ${genre.id}`;

      const title = document.createElement("div");
      title.className = "genre-title";

      const word = document.createElement("strong");
      word.textContent = genre.word;

      const reading = document.createElement("span");
      reading.textContent = genre.reading;

      title.append(word, reading);

      const description = document.createElement("p");
      description.textContent = genre.description;

      const tags = document.createElement("ul");
      tags.className = "genre-tags";
      genre.related.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        tags.append(li);
      });

      link.append(kicker, title, description, tags);
      card.append(link);
      return card;
    })
  );
}

function renderObservations(observations) {
  const target = document.getElementById("observation-list");
  target.replaceChildren(
    ...observations.map((observation) => {
      const card = document.createElement("article");
      card.className = "observation-card";

      const text = document.createElement("p");
      text.textContent = observation.text;

      const meta = document.createElement("div");
      meta.className = "observation-meta";
      meta.textContent = `${observation.genre} / ${observation.code}`;

      card.append(text, meta);
      return card;
    })
  );
}

function renderSpecimens(specimens) {
  const target = document.getElementById("specimen-list");
  target.replaceChildren(
    ...specimens.map((specimen) => {
      const card = document.createElement("article");
      card.className = "specimen-card";

      const link = document.createElement("a");
      link.className = "specimen-link";
      link.href = specimen.path;

      const kicker = document.createElement("p");
      kicker.className = "specimen-kicker";
      kicker.textContent = specimen.code;

      const title = document.createElement("h3");
      title.textContent = specimen.title;

      const summary = document.createElement("p");
      summary.textContent = specimen.summary;

      const meta = document.createElement("div");
      meta.className = "specimen-meta";
      meta.textContent = `観測語: ${specimen.genre}`;

      const tags = document.createElement("ul");
      tags.className = "specimen-tags";
      specimen.keywords.forEach((keyword) => {
        const li = document.createElement("li");
        li.textContent = keyword;
        tags.append(li);
      });

      link.append(kicker, title, summary, meta, tags);
      card.append(link);
      return card;
    })
  );
}

loadAtlas().catch((error) => {
  console.error(error);
});
