class Filme {
  constructor(titulo, genero, duracao, minutosAssistidos, capa, youtubeId, sinopse) {
    this.id = Date.now();
    this.titulo = titulo;
    this.genero = genero;
    this.duracao = Number(duracao);
    this.minutosAssistidos = Number(minutosAssistidos);
    this.capa = capa;
    this.youtubeId = youtubeId;
    this.sinopse = sinopse;
  }
}

const chaveLocalStorage = "filmesCineMatch";

const buscarFilmes = () => {
  const filmesSalvos = localStorage.getItem(chaveLocalStorage);

  if (filmesSalvos) {
    return JSON.parse(filmesSalvos);
  }

  return [];
};

const salvarFilmes = (filmes) => {
  localStorage.setItem(chaveLocalStorage, JSON.stringify(filmes));
};

const formulario = document.getElementById("formFilme");

if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const duracao = document.getElementById("duracao").value;
    const minutosAssistidos = document.getElementById("minutosAssistidos").value;
    const capa = document.getElementById("capa").value.trim();
    const youtubeId = document.getElementById("youtubeId").value.trim();
    const sinopse = document.getElementById("sinopse").value.trim();
    const mensagem = document.getElementById("mensagem");

    if (Number(minutosAssistidos) > Number(duracao)) {
      mensagem.textContent = "Os minutos assistidos não podem ser maiores que a duração total.";
      return;
    }

    const novoFilme = new Filme(
      titulo,
      genero,
      duracao,
      minutosAssistidos,
      capa,
      youtubeId,
      sinopse
    );

    const filmes = buscarFilmes();

    filmes.push(novoFilme);
    salvarFilmes(filmes);

    formulario.reset();
    mensagem.textContent = "Filme cadastrado com sucesso!";
  });
}

const catalogo = document.getElementById("catalogo");

const removerFilme = (id) => {
  const filmes = buscarFilmes();
  const filmesAtualizados = filmes.filter((filme) => filme.id !== id);

  salvarFilmes(filmesAtualizados);
  renderizarCatalogo();
};

const criarCard = (filme) => {
  const card = document.createElement("article");
  card.classList.add("card");

  const imagem = document.createElement("img");
  imagem.src = filme.capa;
  imagem.alt = `Capa da obra ${filme.titulo}`;

  const conteudo = document.createElement("div");
  conteudo.classList.add("card-conteudo");

  const titulo = document.createElement("h3");
  titulo.textContent = filme.titulo;

  const genero = document.createElement("p");
  genero.innerHTML = `<strong>Gênero:</strong> ${filme.genero}`;

  const duracao = document.createElement("p");
  duracao.innerHTML = `<strong>Duração:</strong> ${filme.duracao} minutos`;

  const minutosAssistidos = document.createElement("p");
  minutosAssistidos.innerHTML = `<strong>Assistido:</strong> ${filme.minutosAssistidos} minutos`;

  const sinopse = document.createElement("p");
  sinopse.textContent = filme.sinopse;

  const trailer = document.createElement("iframe");
  trailer.classList.add("trailer");
  trailer.src = `https://www.youtube.com/embed/${filme.youtubeId}`;
  trailer.title = `Trailer de ${filme.titulo}`;
  trailer.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  trailer.allowFullscreen = true;

  const botaoRemover = document.createElement("button");
  botaoRemover.classList.add("botao-remover");
  botaoRemover.textContent = "Remover";
  botaoRemover.addEventListener("click", () => removerFilme(filme.id));

  conteudo.appendChild(titulo);
  conteudo.appendChild(genero);
  conteudo.appendChild(duracao);
  conteudo.appendChild(minutosAssistidos);
  conteudo.appendChild(sinopse);
  conteudo.appendChild(trailer);
  conteudo.appendChild(botaoRemover);

  card.appendChild(imagem);
  card.appendChild(conteudo);

  return card;
};

const atualizarEstatisticas = (filmes) => {
  const totalFilmes = document.getElementById("totalFilmes");
  const totalMinutos = document.getElementById("totalMinutos");

  const somaMinutos = filmes.reduce((total, filme) => {
    return total + Number(filme.minutosAssistidos);
  }, 0);

  totalFilmes.textContent = filmes.length;
  totalMinutos.textContent = somaMinutos;
};

const renderizarCatalogo = () => {
  if (!catalogo) {
    return;
  }

  const filmes = buscarFilmes();
  const catalogoVazio = document.getElementById("catalogoVazio");

  catalogo.innerHTML = "";

  if (filmes.length === 0) {
    catalogoVazio.textContent = "Nenhum filme cadastrado ainda.";
    atualizarEstatisticas(filmes);
    return;
  }

  catalogoVazio.textContent = "";

  filmes.forEach((filme) => {
    const card = criarCard(filme);
    catalogo.appendChild(card);
  });

  atualizarEstatisticas(filmes);
};

renderizarCatalogo();