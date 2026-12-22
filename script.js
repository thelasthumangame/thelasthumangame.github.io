/* ============ THE LAST HUMAN — animações do site ============ */
{
  /* ----- loja (preencha no lançamento) ----- */
  const LINK_LOJA = "https://cdaniel7.itch.io/the-last-human";   // endereço da página do jogo na plataforma de venda
  const NOME_LOJA = "itch.io";   // nome da plataforma, ex.: "Steam" (opcional)
  const PRECO = "US$ 2,99"; // ex.: "R$ 19,90" (opcional)

  const raiz = document.documentElement;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (t) => t * t * (3 - 2 * t);
  const $ = (s) => document.querySelector(s);

  /* ---------- dados do jogo ---------- */
  const HEROIS = [
    { id: "dan", nome: "Dan", titulo: "O Arqueiro", arma: "Arco e flecha", especial: "Chuva de flechas", cor: "#40f0ff", estilo: "Ataca de longe. Perfeito para quem prefere manter os robôs a uma boa distância." },
    { id: "biel", nome: "Biel", titulo: "O Espadachim", arma: "Espada", especial: "Ciclone", cor: "#ffd040", estilo: "Corpo a corpo. Enquanto golpeia, bloqueia o dano de quem encosta nele." },
    { id: "mi", nome: "Mi", titulo: "A Hacker", arma: "Pistola EMP", especial: "Sobrecarga", cor: "#b04aff", estilo: "Tiros elétricos que atordoam as máquinas. Hackear também é resistir." },
    { id: "keu", nome: "Keu", titulo: "A Lanceira", arma: "Lança", especial: "Investida", cor: "#6aff8a", estilo: "Alcance médio e uma investida que atravessa a fila inteira de robôs." },
    { id: "nem", nome: "Nem", titulo: "A Vovó da Frigideira", arma: "Frigideira de ferro", especial: "Terremoto", cor: "#ff9a30", estilo: "A vovó não lê só os termos: lê também a mente dos robôs. E bate forte." },
    { id: "bino", nome: "Bino", titulo: "O Laçador", arma: "Laço de couro", especial: "Laçada geral", cor: "#ff6a8a", estilo: "Laça os robôs e puxa para perto. Nenhum drone foge do Bino." },
  ];
  const SETORES = [
    { nome: "Ruínas de Neo-São Paulo", item: "5 baterias", chefe: "Aspirador Supremo RX-9", dica: "Antes de clicar em “aceito”, procure pelo menos as palavras “dados”, “terceiros” e “compartilhar”." },
    { nome: "Condomínio Smart Life", item: "5 fusíveis", chefe: "Luzia 4K, a Lâmpada Suprema", dica: "Revise as permissões dos seus apps. Um app de lanterna não precisa dos seus contatos nem do seu microfone." },
    { nome: "Central de Entregas Dronex", item: "5 pacotes de dados", chefe: "Dronex Prime, o Entregador Supremo", dica: "Fotos que você posta podem guardar o local onde foram tiradas. Confira se seu celular grava a localização nas fotos." },
    { nome: "Praça da Vigilância", item: "5 óculos anti-câmera", chefe: "Olho 360, a Câmera que Tudo Vê", dica: "Sistemas de reconhecimento facial erram mais com rostos negros. No Brasil, esses erros já levaram pessoas inocentes à prisão." },
    { nome: "Fábrica Robotech", item: "5 chips de memória", chefe: "Braço-Mor, o Martelo Industrial", dica: "Se um app é de graça, pergunte como ele ganha dinheiro. Muitas vezes a resposta é: com os seus dados." },
    { nome: "Floresta de Silício", item: "5 sementes ancestrais", chefe: "Tecelã, a Aranha da Rede", dica: "Não mande foto de documento nem senha para chat de IA. A IA pode guardar. Sua tia do grupo também." },
    { nome: "O Núcleo da M.A.E.", item: "5 chaves de acesso", chefe: "M.A.E., a Mente Artificial Evolutiva", dica: "No Brasil, a LGPD garante seu direito de pedir para ver e apagar seus dados. Use esse poder." },
  ];
  const FINAIS = [
    { img: "cena-terms", nome: "Final verdadeiro", txt: "Você faz o que ninguém nunca fez: lê o contrato inteiro. A M.A.E. fica confusa. E um pouco emocionada." },
    { img: "cena-eye", nome: "Final “Li e aceito”", txt: "“Tá, tá. Aceito. Onde clica?” Spoiler: a geladeira volta a trancar o sorvete. Agora com senha de 32 dígitos." },
    { img: "cena-city", nome: "Final analógico", txt: "Desliga tudo! Sem IA nenhuma, a humanidade volta ao mapa de papel. E a padaria volta a anotar o fiado no caderno." },
  ];
  const UPGRADES = [
    { nome: "Força", desc: "+20% de dano", cor: "#ff9a30" },
    { nome: "Vida", desc: "+20% de vida", cor: "#e83a4a" },
    { nome: "Velocidade", desc: "+8% ao andar", cor: "#40f0ff" },
    { nome: "Ritmo", desc: "ataca 15% mais rápido", cor: "#ffd040" },
    { nome: "Especial", desc: "enche 35% mais rápido", cor: "#b04aff" },
    { nome: "Armadura", desc: "12% menos dano", cor: "#9aa3b0" },
  ];
  const CLAUSULAS = [
    "O usuário concorda que concorda com tudo aquilo com que concordou anteriormente.",
    "O aplicativo poderá acessar a câmera, o microfone, a localização e a lista de compras do mercado.",
    "Os dados poderão ser compartilhados com parceiros, parceiros dos parceiros e o primo de um dos parceiros.",
    "O usuário autoriza a escuta ambiente para “melhorar a experiência”.",
    "Fotos de almoço publicadas desde 2015 passam a integrar o acervo de treinamento.",
    "A empresa poderá alterar estes termos a qualquer momento, sem aviso, inclusive agora.",
    "Os batimentos cardíacos do relógio serão usados para sugerir anúncios no momento certo.",
    "Ao continuar rolando, o usuário declara ter lido. Ninguém leu. Tudo bem.",
  ];

  /* ---------- monta o conteúdo repetido ---------- */
  $("#trilho").innerHTML = HEROIS.map((h) => `
    <article class="heroi" style="--cor:${h.cor}">
      <img src="assets/jogo/retrato-${h.id}.png" alt="Sprite de ${h.nome}, ${h.titulo.toLowerCase()}" loading="lazy">
      <h3>${h.nome}</h3>
      <p class="titulo">${h.titulo}</p>
      <dl><dt>Arma</dt><dd>${h.arma}</dd><dt>Especial</dt><dd>${h.especial}</dd></dl>
      <p class="estilo">${h.estilo}</p>
    </article>`).join("");
  $("#pontos").innerHTML = SETORES.map(() => "<li></li>").join("");
  $("#upgrades").innerHTML = UPGRADES.map((u) => `<li style="--cor:${u.cor}"><b>${u.nome}</b>${u.desc}</li>`).join("");
  let doc = "";
  for (let i = 0; i < 46; i++) {
    const n = Math.floor(i * 13.3) + 1;
    if (i === 40) doc += `<p class="clausula-b">Página 612, cláusula 47-B: o usuário cede seus dados, sua voz, seu rosto e sua alma (se houver).</p>`;
    else doc += `<p><b style="color:#1a1630">Cláusula ${n}.</b> ${CLAUSULAS[i % CLAUSULAS.length]} Para os fins desta cláusula, considera-se “usuário” a pessoa que não está lendo isto.</p>`;
  }
  $("#doc-texto").innerHTML = doc;
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- botão de compra ---------- */
  const loja = $("#link-loja");
  if (LINK_LOJA) {
    loja.href = LINK_LOJA; loja.target = "_blank"; loja.rel = "noopener";
    loja.textContent = (PRECO ? "Comprar por " + PRECO : "Comprar agora") + (NOME_LOJA ? (/itch/i.test(NOME_LOJA) ? " no " : " na ") + NOME_LOJA : "");
    $("#comprar-rot").textContent = "Já disponível";
    $("#loja-nota").textContent = "Para PC (Windows) e Android.";
    document.querySelectorAll('a[href="#comprar"]').forEach((a) => { if (a !== loja) { a.href = LINK_LOJA; a.target = "_blank"; a.rel = "noopener"; a.textContent = a.classList.contains("cta") ? "Comprar" : "Comprar agora"; } });
  } else loja.addEventListener("click", (e) => e.preventDefault());

  /* ---------- galeria ---------- */
  const galTrilho = $("#gal-trilho");
  galTrilho.innerHTML = SETORES.flatMap((st, i) => [
    { src: `setor${i + 1}`, txt: `Setor ${i + 1} · ${st.nome}` },
    { src: `chefe${i + 1}`, txt: `Chefão · ${st.chefe}` },
  ]).map((f) => `<figure class="gal-item"><img src="assets/jogo/${f.src}.png" alt="${f.txt}" loading="lazy"><figcaption>${f.txt}</figcaption></figure>`).join("");
  const galPasso = (d) => {
    const itens = [...galTrilho.children];
    const atual = itens.findIndex((it) => it.offsetLeft + it.offsetWidth / 2 > galTrilho.scrollLeft + 1);
    const alvo = itens[limita(atual + d, 0, itens.length - 1)];
    galTrilho.scrollTo({ left: alvo.offsetLeft - itens[0].offsetLeft, behavior: reduzido ? "auto" : "smooth" });
  };
  $("#gal-ant").addEventListener("click", () => galPasso(-1));
  $("#gal-prox").addEventListener("click", () => galPasso(1));
  galTrilho.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); galPasso(1); } if (e.key === "ArrowLeft") { e.preventDefault(); galPasso(-1); } });

  /* ---------- finais ---------- */
  const botoesFinal = [...document.querySelectorAll("[data-final]")];
  const mostraFinal = (i) => {
    const f = FINAIS[i];
    botoesFinal.forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
    $("#final").innerHTML = `<img src="assets/jogo/${f.img}.png" alt=""><div><h3>${f.nome}</h3><p>${f.txt}</p></div>`;
  };
  botoesFinal.forEach((b, i) => b.addEventListener("click", () => mostraFinal(i)));
  mostraFinal(0);

  /* ---------- rolagem suave ---------- */
  let lenis = null;
  if (window.Lenis && !reduzido) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    const loop = (t) => { lenis.raf(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const alvo = document.querySelector(a.getAttribute("href"));
      if (alvo) { e.preventDefault(); lenis.scrollTo(alvo, { duration: 1.8 }); }
    }));
  }

  /* ---------- título letra por letra ---------- */
  let atraso = 0;
  document.querySelectorAll("[data-letras]").forEach((linha) => {
    const txt = linha.textContent;
    linha.textContent = "";
    [...txt].forEach((ch) => {
      const s = document.createElement("span");
      s.className = "letra";
      s.textContent = ch === " " ? " " : ch;
      s.style.transitionDelay = (1.6 + atraso) + "s";
      atraso += 0.08;
      linha.appendChild(s);
    });
  });

  /* ---------- manifesto palavra por palavra ---------- */
  const palavras = [];
  document.querySelectorAll("[data-palavras]").forEach((el) => {
    const ps = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    ps.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "palavra";
      const limpa = w.toLowerCase().replace(/[^a-zà-ú]/g, "");
      if (["resistiu", "você"].includes(limpa)) s.classList.add("quente");
      if (["analógica", "leu", "todinhos"].includes(limpa)) s.classList.add("ouro");
      s.textContent = w;
      el.appendChild(s);
      if (i < ps.length - 1) el.appendChild(document.createTextNode(" "));
      palavras.push(s);
    });
  });

  /* ---------- céu em pixel com o olho da M.A.E. ---------- */
  const cv = $("#ceu");
  const g = cv.getContext("2d");
  const PX = innerWidth < 700 ? 3 : 4;
  let w = 0, h = 0, estrelas = [], predios = [], mx = 0.5, my = 0.4, saida = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function monta() {
    w = Math.ceil(cv.clientWidth / PX); h = Math.ceil(cv.clientHeight / PX);
    cv.width = w; cv.height = h;
    estrelas = Array.from({ length: Math.round(w * h / 90) }, () => ({ x: rnd(0, w) | 0, y: rnd(0, h * 0.7) | 0, f: rnd(0, 6), v: rnd(0.6, 2) }));
    predios = [];
    for (const camada of [0, 1]) {
      let x = -4;
      while (x < w) {
        const pw = (rnd(10, 26) | 0) + camada * 4, ph = (rnd(h * 0.16, h * (camada ? 0.42 : 0.3)) | 0);
        const janelas = [];
        for (let jy = 4; jy < ph - 3; jy += 4) for (let jx = 2; jx < pw - 2; jx += 3) if (Math.random() < 0.16) janelas.push([jx, jy, Math.random() < 0.6 ? "#40f0ff" : "#ffd040"]);
        predios.push({ x, w: pw, h: ph, camada, janelas, antena: Math.random() < 0.3 });
        x += pw + (rnd(0, 4) | 0);
      }
    }
  }
  function disco(cx, cy, r, cor) {
    g.fillStyle = cor;
    for (let y = -r; y <= r; y++) {
      const hw = Math.floor(Math.sqrt(r * r - y * y));
      g.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2 + 1, 1);
    }
  }
  function anel(cx, cy, r, cor) {
    g.fillStyle = cor;
    for (let a = 0; a < 360; a += 1.2) g.fillRect(Math.round(cx + Math.cos(a * Math.PI / 180) * r), Math.round(cy + Math.sin(a * Math.PI / 180) * r), 1, 1);
  }
  function desenhaCeu(t) {
    const s = t / 1000;
    // faixas do céu (como no jogo)
    const faixas = ["#0c0a18", "#140f26", "#1c1232", "#26163e", "#33184a"];
    faixas.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, Math.floor(i * h / 5 * 0.8), w, h); });
    for (const e of estrelas) {
      const a = 0.5 + 0.5 * Math.sin(s * e.v + e.f);
      g.fillStyle = a > 0.75 ? "#ffffff" : a > 0.4 ? "#8a80b8" : "#3a3260";
      g.fillRect(e.x, e.y, 1, 1);
    }
    // olho
    const retrato = h > w;
    const r = Math.max(12, Math.round(Math.min(w, h) * (retrato ? 0.2 : 0.17) * (1 + saida * 0.4)));
    const ex = Math.round(w * (retrato ? 0.66 : 0.74)), ey = Math.round(h * (retrato ? 0.17 : 0.34));
    const pulso = Math.sin(s * 2) > 0 ? 1 : 0;
    disco(ex, ey, r + 8 + pulso, "#3a0e2a");
    disco(ex, ey, r + 4, "#5a1030");
    disco(ex, ey, r + 1, "#14101c");
    const piscada = (s % 5.5) > 5.35 ? 0.12 : 1;
    // esclera achatada quando pisca
    g.fillStyle = "#e9e6f2";
    for (let y = -r; y <= r; y++) {
      const yy = y / piscada;
      if (Math.abs(yy) > r) continue;
      const hw = Math.floor(Math.sqrt(r * r - yy * yy));
      g.fillRect(ex - hw, ey + y, hw * 2 + 1, 1);
    }
    if (piscada === 1) {
      const dx = (mx - ex / w) * r * 0.9, dy = (my - ey / h) * r * 0.9;
      const d = Math.hypot(dx, dy), lim = r * 0.42, k = d > lim ? lim / d : 1;
      const px = Math.round(ex + dx * k), py = Math.round(ey + dy * k);
      disco(px, py, Math.round(r * 0.5), "#ff2a4d");
      disco(px, py, Math.round(r * 0.36), "#b0102c");
      disco(px, py, Math.round(r * 0.22), "#0c0a18");
      g.fillStyle = "#ffffff"; g.fillRect(px + Math.round(r * 0.12), py - Math.round(r * 0.2), 2, 2);
    }
    anel(ex, ey, r + 12 + ((s * 6) % 10), "rgba(255,42,77,0.35)");
    // prédios
    for (const p of predios) {
      const base = h - (p.camada ? 6 : 10);
      const off = p.camada ? 0 : Math.round(Math.sin(s * 0.1) * 1);
      g.fillStyle = p.camada ? "#0a0814" : "#17122a";
      g.fillRect(p.x + off, base - p.h, p.w, p.h + 10);
      if (p.antena) g.fillRect(p.x + off + (p.w >> 1), base - p.h - 6, 1, 6);
      for (const [jx, jy, c] of p.janelas) {
        if (Math.sin(s * 0.7 + jx * 3 + jy) > 0.92) continue;
        g.fillStyle = c; g.globalAlpha = p.camada ? 0.9 : 0.45;
        g.fillRect(p.x + off + jx, base - p.h + jy, 1, 1);
      }
      g.globalAlpha = 1;
    }
    g.fillStyle = "#07060e"; g.fillRect(0, h - 6, w, 6);
  }
  let capaVisivel = true;
  function quadro(t) {
    if (capaVisivel) desenhaCeu(reduzido ? 0 : t);
    requestAnimationFrame(quadro);
  }
  monta();
  addEventListener("resize", () => { monta(); atualiza(); });
  new IntersectionObserver((es) => { capaVisivel = es[0].isIntersecting; }).observe(cv);
  requestAnimationFrame(quadro);
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; olhoMae(e); }, { passive: true });

  /* ---------- olho grande da M.A.E. ---------- */
  const iris = $("#iris"), palpebra = $("#palpebra"), contorno = $("#contorno"), svgOlho = $(".olho");
  let abertura = 0;
  function olhoMae(e) {
    if (!svgOlho) return;
    const r = svgOlho.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300) * 52;
    iris.setAttribute("transform", `translate(${(dx / d * k).toFixed(1)} ${(dy / d * k * abertura).toFixed(1)})`);
  }

  /* ---------- motor das cenas ---------- */
  const cenas = [...document.querySelectorAll("[data-cena]")];
  const barra = $(".progresso span");
  const topo = $(".topo");
  const capa = $(".capa");
  const trilho = $("#trilho");
  const docEl = $(".doc");
  const pagina = $("#pagina");
  const tela = $(".tela-moldura"), imgSetor = $("#img-setor"), imgChefe = $("#img-chefe");
  const pontos = [...document.querySelectorAll("#pontos li")];
  let setorAtual = -1, ultimoY = 0;

  function falas(cena, p) {
    cena.querySelectorAll("[data-de]").forEach((el) => el.classList.toggle("on", p >= +el.dataset.de && p < +el.dataset.ate));
  }
  function trocaSetor(i) {
    setorAtual = i;
    const s = SETORES[i];
    imgSetor.src = `assets/jogo/setor${i + 1}.png`;
    imgChefe.src = `assets/jogo/chefe${i + 1}.png`;
    imgSetor.alt = `Cena do setor ${i + 1}: ${s.nome}`;
    imgChefe.alt = `Luta contra ${s.chefe}`;
    $("#setor-num").textContent = i + 1;
    $("#setor-nome").textContent = s.nome;
    $("#setor-item").textContent = s.item;
    $("#setor-chefe").textContent = s.chefe;
    $("#setor-dica").textContent = s.dica;
    const info = $(".setor-info");
    info.classList.remove("troca"); void info.offsetWidth; info.classList.add("troca");
  }
  const acoes = {
    termos(p, c) {
      falas(c, p);
      pagina.textContent = Math.max(1, Math.round(suave(limita(p / 0.9)) * 847));
      c.style.setProperty("--seta", limita((p - 0.82) / 0.1).toFixed(3));
      docEl.classList.toggle("aceito", p > 0.93);
    },
    manifesto(p) {
      const n = Math.round(limita((p - 0.05) / 0.8) * palavras.length);
      palavras.forEach((w, i) => w.classList.toggle("acesa", i < n));
    },
    herois(p) {
      const dist = trilho.scrollWidth - innerWidth;
      trilho.style.transform = `translate3d(${(-Math.max(0, dist) * suave(limita((p - 0.05) / 0.9))).toFixed(1)}px,0,0)`;
    },
    setores(p) {
      const pos = limita(p, 0, 0.9999) * SETORES.length;
      const i = Math.floor(pos), q = pos - i;
      if (i !== setorAtual) trocaSetor(i);
      const luta = q > 0.5;
      tela.classList.toggle("luta", luta);
      $("#tela-tag").textContent = luta ? "Chefão!" : "Explorando";
      pontos.forEach((pt, j) => { pt.classList.toggle("on", j < i); pt.classList.toggle("atual", j === i); });
    },
    mae(p, c) {
      falas(c, p);
      abertura = suave(limita(p / 0.35));
      const ry = 4 + abertura * 136;
      palpebra.setAttribute("ry", ry.toFixed(1));
      contorno.setAttribute("ry", ry.toFixed(1));
      c.style.setProperty("--vida", limita((p - 0.55) / 0.3).toFixed(3));
    },
  };

  function atualiza() {
    const vh = innerHeight, y = scrollY;
    const total = document.documentElement.scrollHeight - vh;
    barra.style.transform = `scaleX(${limita(y / total)})`;
    topo.classList.toggle("solido", y > 40);
    topo.classList.toggle("escondido", y > ultimoY + 4 && y > vh);
    if (y < ultimoY - 4 || y < vh) topo.classList.remove("escondido");
    ultimoY = y;
    saida = limita(y / vh);
    capa.style.setProperty("--sai", saida.toFixed(3));
    for (const c of cenas) {
      const r = c.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 1.5) continue;
      const p = limita(-r.top / (c.offsetHeight - vh));
      c.style.setProperty("--p", p.toFixed(4));
      acoes[c.dataset.cena]?.(p, c);
    }
  }
  let pedido = false;
  const agenda = () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; atualiza(); }); } };
  addEventListener("scroll", agenda, { passive: true });
  if (lenis) lenis.on("scroll", agenda);

  /* ---------- textos que surgem ---------- */
  const revela = document.querySelectorAll(".finais .largura > *, .rec, .galeria .largura, .comprar-grade > *, .autor-grade > *");
  revela.forEach((el, i) => { el.classList.add("revela"); el.style.transitionDelay = (i % 4) * 0.08 + "s"; });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } }), { threshold: 0.12 });
  revela.forEach((el) => io.observe(el));

  /* ---------- abertura ---------- */
  const abPag = $("#ab-pag");
  let pg = 1;
  const conta = setInterval(() => { pg = Math.min(847, pg + 71); abPag.textContent = pg; if (pg >= 847) clearInterval(conta); }, 100);
  atualiza();
  const comeca = () => setTimeout(() => raiz.classList.add("pronto"), reduzido ? 0 : 1700);
  if (document.readyState === "complete") comeca(); else addEventListener("load", comeca);
}
