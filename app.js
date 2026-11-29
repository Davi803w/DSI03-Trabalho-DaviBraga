
/* ==========================================
   VELTRIX MOTORS
   APLICAÇÃO PRINCIPAL
========================================== */

const WHATSAPP_NUMBER = "5531999999999";

const PLACEHOLDER =
    "https://placehold.co/1000x650/151515/c9a45c?text=Veltrix+Motors";

/* ==========================================
   INICIALIZAÇÃO
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    atualizarAno();
    configurarMenu();
    carregarDestaques();
    carregarEstoque();
    carregarDetalhes();
    configurarContato();
    configurarAvaliacoes();
});

/* ==========================================
   ANO AUTOMÁTICO
========================================== */

function atualizarAno() {
    document.querySelectorAll("[data-year]").forEach(elemento => {
        elemento.textContent = new Date().getFullYear();
    });
}

/* ==========================================
   MENU RESPONSIVO
========================================== */

function configurarMenu() {
    const botao = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".nav-links");

    if (!botao || !menu) return;

    botao.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });
}

/* ==========================================
   IMAGENS DOS VEÍCULOS
========================================== */

async function carregarImagem(imagem, carro) {
    imagem.src = PLACEHOLDER;

    if (!window.buscarImagemCarro) return;

    try {
        const url = await window.buscarImagemCarro(carro);

        if (url) {
            imagem.src = url;
        }
    } catch (erro) {
        console.error("Erro ao carregar imagem:", erro);
    }

    imagem.onerror = () => {
        imagem.src = PLACEHOLDER;
    };
}

/* ==========================================
   CRIAR CARD DE VEÍCULO
========================================== */

function criarCard(carro) {
    const card = document.createElement("article");
    card.className = "car-card";

    const link = document.createElement("a");

    link.href = `veiculo.html?id=${encodeURIComponent(carro.id)}`;
    link.className = "car-card-link";

    const imagem = document.createElement("img");

    imagem.src = PLACEHOLDER;
    imagem.alt = `${carro.brand} ${carro.name}`;
    imagem.loading = "lazy";

    const conteudo = document.createElement("div");
    conteudo.className = "car-card-content";

    const marca = document.createElement("p");
    marca.textContent = carro.brand;

    const nome = document.createElement("h3");
    nome.textContent = carro.name;

    const ano = document.createElement("span");
    ano.textContent = carro.year;

    conteudo.append(marca, nome, ano);

    link.append(imagem, conteudo);
    card.appendChild(link);

    carregarImagem(imagem, carro);

    return card;
}

/* ==========================================
   DESTAQUES DA PÁGINA INICIAL
========================================== */

function carregarDestaques() {
    const container = document.querySelector("#featured-cars");

    if (!container || !window.carros) return;

    container.innerHTML = "";

    window.carros.slice(0, 3).forEach(carro => {
        container.appendChild(criarCard(carro));
    });
}

/* ==========================================
   CATÁLOGO COMPLETO
========================================== */

function carregarEstoque() {
    const container = document.querySelector("#all-cars");

    if (!container || !window.carros) return;

    const pesquisa = document.querySelector("#search");
    const filtroMarca = document.querySelector("#brand-filter");
    const ordenacao = document.querySelector("#sort");

    const contador = document.querySelector("#result-count");
    const vazio = document.querySelector("#empty-state");

    const marcas = [
        ...new Set(window.carros.map(carro => carro.brand))
    ];

    marcas.sort((a, b) => a.localeCompare(b));

    marcas.forEach(marca => {
        const opcao = document.createElement("option");

        opcao.value = marca;
        opcao.textContent = marca;

        filtroMarca?.appendChild(opcao);
    });

    function atualizarCatalogo() {
        const termo = pesquisa?.value.toLowerCase().trim() || "";

        const marcaSelecionada = filtroMarca?.value || "";

        const ordem = ordenacao?.value || "";

        let lista = window.carros.filter(carro => {
            const nomeCompleto =
                `${carro.brand} ${carro.name}`.toLowerCase();

            const correspondePesquisa =
                nomeCompleto.includes(termo);

            const correspondeMarca =
                !marcaSelecionada ||
                carro.brand === marcaSelecionada;

            return correspondePesquisa && correspondeMarca;
        });

        if (ordem === "az") {
            lista.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        if (ordem === "za") {
            lista.sort((a, b) =>
                b.name.localeCompare(a.name)
            );
        }

        if (ordem === "marca") {
            lista.sort((a, b) =>
                a.brand.localeCompare(b.brand)
            );
        }

        container.innerHTML = "";

        const fragmento = document.createDocumentFragment();

        lista.forEach(carro => {
            fragmento.appendChild(criarCard(carro));
        });

        container.appendChild(fragmento);

        if (contador) {
            contador.textContent =
                `${lista.length} veículos encontrados`;
        }

        if (vazio) {
            vazio.style.display =
                lista.length === 0 ? "block" : "none";
        }
    }

    pesquisa?.addEventListener("input", atualizarCatalogo);

    filtroMarca?.addEventListener("change", atualizarCatalogo);

    ordenacao?.addEventListener("change", atualizarCatalogo);

    atualizarCatalogo();
}

/* ==========================================
   PÁGINA INDIVIDUAL DO VEÍCULO
========================================== */

async function carregarDetalhes() {
    const container = document.querySelector("#vehicle-detail");

    if (!container || !window.carros) return;

    const parametros = new URLSearchParams(window.location.search);

    const id = parametros.get("id");

    const carro = window.carros.find(item => item.id === id);

    if (!carro) {
        container.innerHTML = `
            <div class="vehicle-header">
                <h1>Veículo não encontrado</h1>
                <p>Volte ao catálogo para escolher outro automóvel.</p>
                <a href="carros.html" class="btn btn-primary">
                    Voltar ao catálogo
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = `
        <div class="vehicle-header">

            <p>${escaparHTML(carro.brand)}</p>

            <h1>${escaparHTML(carro.name)}</h1>

            <p>Modelo ${carro.year} • Veltrix Motors</p>

        </div>

        <div class="vehicle-gallery" id="vehicle-gallery">
            <img src="${PLACEHOLDER}" alt="${escaparHTML(carro.name)}">
        </div>

        <div class="vehicle-information">

            <div>
                <h2>Sobre este veículo</h2>

                <p>
                    ${escaparHTML(carro.description)}
                </p>
            </div>

            <div class="vehicle-specifications">

                <h3>Informações</h3>

                <div class="specification-item">
                    <span>Marca</span>
                    <span>${escaparHTML(carro.brand)}</span>
                </div>

                <div class="specification-item">
                    <span>Modelo</span>
                    <span>${escaparHTML(carro.name)}</span>
                </div>

                <div class="specification-item">
                    <span>Ano</span>
                    <span>${carro.year}</span>
                </div>

                <div class="specification-item">
                    <span>Disponibilidade</span>
                    <span>Consulte a equipe</span>
                </div>

                <a
                    class="btn btn-primary"
                    href="${gerarLinkWhatsApp(carro)}"
                    target="_blank"
                    rel="noopener"
                >
                    Tenho interesse
                </a>

            </div>

        </div>
    `;

    await carregarGaleriaDetalhes(carro);

    carregarVideo(carro);

    carregarAvaliacoes(carro);
}

/* ==========================================
   GALERIA DE FOTOGRAFIAS
========================================== */

async function carregarGaleriaDetalhes(carro) {
    const galeria = document.querySelector("#vehicle-gallery");

    if (!galeria) return;

    if (!window.buscarGaleriaCarro) return;

    const imagens = await window.buscarGaleriaCarro(carro);

    galeria.innerHTML = "";

    if (imagens.length === 0) {
        galeria.innerHTML = `
            <img src="${PLACEHOLDER}" alt="${escaparHTML(carro.name)}">
        `;

        return;
    }

    imagens.forEach((url, indice) => {
        const imagem = document.createElement("img");

        imagem.src = url;

        imagem.alt =
            `${carro.brand} ${carro.name} - foto ${indice + 1}`;

        imagem.loading = "lazy";

        imagem.onerror = () => {
            imagem.src = PLACEHOLDER;
        };

        galeria.appendChild(imagem);
    });
}

/* ==========================================
   VÍDEOS DO YOUTUBE
========================================== */

function carregarVideo(carro) {
    const container = document.querySelector("#vehicle-video");

    if (!container) return;

    const pesquisa = encodeURIComponent(
        `${carro.brand} ${carro.name} review apresentação`
    );

    const link =
        `https://www.youtube.com/results?search_query=${pesquisa}`;

    const secao = document.createElement("div");

    secao.className = "video-fallback";

    const texto = document.createElement("p");

    texto.textContent =
        `Assista a vídeos e apresentações do ${carro.brand} ${carro.name}.`;

    const botao = document.createElement("a");

    botao.href = link;
    botao.target = "_blank";
    botao.rel = "noopener";
    botao.textContent = "Assistir no YouTube";

    secao.append(texto, botao);

    container.innerHTML = "";
    container.appendChild(secao);
}

/* ==========================================
   SISTEMA DE AVALIAÇÕES
========================================== */

function chaveAvaliacoes(carro) {
    return `veltrix-avaliacoes-${carro.id}`;
}

function obterAvaliacoes(carro) {
    try {
        return JSON.parse(
            localStorage.getItem(chaveAvaliacoes(carro))
        ) || [];
    } catch {
        return [];
    }
}

function carregarAvaliacoes(carro) {
    const lista = document.querySelector("#reviews-list");

    if (!lista) return;

    const avaliacoes = obterAvaliacoes(carro);

    lista.innerHTML = "";

    if (avaliacoes.length === 0) {
        const mensagem = document.createElement("p");

        mensagem.textContent =
            "Este veículo ainda não possui opiniões. Seja o primeiro a avaliar!";

        lista.appendChild(mensagem);

        return;
    }

    avaliacoes.forEach(avaliacao => {
        const card = document.createElement("article");

        card.className = "review-card";

        const nome = document.createElement("h3");

        nome.textContent = avaliacao.nome;

        const estrelas = document.createElement("div");

        estrelas.className = "review-stars";

        estrelas.textContent =
            "★".repeat(avaliacao.nota) +
            "☆".repeat(5 - avaliacao.nota);

        const texto = document.createElement("p");

        texto.textContent = avaliacao.texto;

        card.append(nome, estrelas, texto);

        lista.appendChild(card);
    });
}

function configurarAvaliacoes() {
    const formulario = document.querySelector("#review-form");

    if (!formulario) return;

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const parametros = new URLSearchParams(
            window.location.search
        );

        const carro = window.carros?.find(
            item => item.id === parametros.get("id")
        );

        if (!carro) return;

        const nome =
            document.querySelector("#review-name")?.value.trim();

        const nota =
            Number(document.querySelector("#review-rating")?.value);

        const texto =
            document.querySelector("#review-text")?.value.trim();

        if (!nome || !texto || !Number.isInteger(nota) || nota < 1 || nota > 5) {
            alert("Preencha todos os campos corretamente.");

            return;
        }

        const avaliacoes = obterAvaliacoes(carro);

        avaliacoes.unshift({
            nome,
            nota,
            texto,
            data: new Date().toISOString()
        });

        try {
            localStorage.setItem(
                chaveAvaliacoes(carro),
                JSON.stringify(avaliacoes)
            );
        } catch {
            alert("Não foi possível salvar a avaliação.");

            return;
        }

        formulario.reset();

        carregarAvaliacoes(carro);

        alert("Avaliação registrada neste navegador!");
    });
}

/* ==========================================
   FORMULÁRIO DE CONTATO
========================================== */

function configurarContato() {
    const formulario = document.querySelector("#contact-form");

    if (!formulario) return;

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const nome =
            document.querySelector("#name")?.value.trim();

        const email =
            document.querySelector("#email")?.value.trim();

        const telefone =
            document.querySelector("#phone")?.value.trim();

        const mensagem =
            document.querySelector("#message")?.value.trim();

        if (!nome || !email || !mensagem) {
            alert("Preencha os campos obrigatórios.");

            return;
        }

        const texto = [
            "Olá, Veltrix Motors!",
            "",
            `Nome: ${nome}`,
            `E-mail: ${email}`,
            `Telefone: ${telefone || "Não informado"}`,
            `Mensagem: ${mensagem}`
        ].join("\n");

        const link =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

        window.open(link, "_blank", "noopener");
    });
}

/* ==========================================
   WHATSAPP
========================================== */

function gerarLinkWhatsApp(carro) {
    const mensagem =
        `Olá! Tenho interesse no ${carro.brand} ${carro.name}. Gostaria de receber mais informações.`;

    return `https://wa.me/${5531994923436}?text=${encodeURIComponent(mensagem)}`;
}

/* ==========================================
   PROTEÇÃO DE TEXTO HTML
========================================== */

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caractere];
    });
}

/* ==========================================
   CONFIRMAÇÃO NO CONSOLE
========================================== */

console.log("Veltrix Motors inicializada.");

console.log(
    `Total de veículos: ${window.carros?.length || 0}`
);
