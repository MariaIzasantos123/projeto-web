async function buscar() {
  const query = document.getElementById("searchInput").value;
  const resultados = document.getElementById("resultados");

  resultados.innerHTML = "Carregando...";

  try {
    const resposta = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&limit=12`);
    const dados = await resposta.json();

    resultados.innerHTML = "";

    dados.results.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${item.artworkUrl100}" alt="Capa">
        <h3>${item.trackName || "Sem título"}</h3>
        <p>${item.artistName}</p>
        <audio controls src="${item.previewUrl}"></audio>
      `;

      resultados.appendChild(card);
    });

  } catch (erro) {
    resultados.innerHTML = "Erro ao buscar dados.";
    console.error(erro);
  }
}