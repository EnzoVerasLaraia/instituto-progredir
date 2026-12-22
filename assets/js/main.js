/* Instituto Progredir · interações e movimento (v2)
   GSAP + ScrollTrigger para a coreografia; Lenis como único motor de rolagem suave.
   Com "reduzir movimento" (ou sem GSAP), tudo aparece no estado final, sem animação. */
(() => {
  "use strict";
  const raiz = document.documentElement;
  raiz.classList.add("js");

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const temGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const movimento = temGsap && !reduzido;
  if (temGsap) gsap.registerPlugin(ScrollTrigger);

  const WHATS = "556199993296";
  const wa = (texto) => `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
  const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ================= Dados ================= */
  const NECESSIDADES = [
    ["todos", "Toda a equipe"], ["tea", "Autismo (TEA)"], ["fala", "Fala"], ["aprendizagem", "TDAH e aprendizagem"],
    ["sensorial", "Integração sensorial"], ["comportamento", "Emoções e comportamento"], ["alimentacao", "Seletividade alimentar"],
    ["pediatria", "Pediatria"], ["clinica", "Clínica geral"], ["mental", "Ansiedade e humor"], ["hormonios", "Tireoide e diabetes"], ["pele", "Pele"],
  ];

  // g: m = corpo médico, t = equipe terapêutica. Dados copiados do site atual.
  const EQUIPE = [
    { id: "wilson", g: "m", nome: "Dr. Wilson Tomaz da Silva Júnior", cargo: "Clínica geral e neuropediatria · Responsável técnico", reg: "CRM-DF 31660",
      itens: ["Residente de Medicina de Família e Comunidade", "Pós-graduado em Neuropediatria", "Investigação do neurodesenvolvimento em crianças, adolescentes e adultos", "Avaliação de suspeita de TEA e TDAH", "Aprendizagem, comportamento e atenção", "Acompanhamento de tratamento com remédios"],
      tags: ["tea", "aprendizagem", "comportamento", "fala", "clinica"] },
    { id: "suamy", g: "m", nome: "Dra. Suamy Brelaz Goulart", cargo: "Pediatra · Pós-graduada em Neuropediatria", reg: "CRM-DF 21865 · RQE 15416",
      itens: ["Investigação de transtornos do neurodesenvolvimento", "Avaliação de suspeita de TEA e TDAH", "Aprendizagem, comportamento e atenção", "Acompanhamento de alterações do desenvolvimento", "Acompanhamento de tratamento com remédios"],
      tags: ["pediatria", "tea", "aprendizagem", "comportamento", "fala"] },
    { id: "marcos", g: "m", nome: "Dr. Marcos Vinicius Barbosa Costa", cargo: "Clínica geral · Residente em Pediatria", reg: "CRM-DF 31754",
      itens: ["Crescimento e desenvolvimento infantil", "Consultas pediátricas de rotina", "Saúde de bebês, crianças e adolescentes", "Febre, tosse, coriza e outros sintomas comuns", "Infecções e doenças pediátricas"],
      tags: ["pediatria", "clinica"] },
    { id: "eduardo", g: "m", nome: "Dr. Eduardo Camargo Faria", cargo: "Médico de família e comunidade", reg: "CRM-DF 33979 · RQE 24564",
      itens: ["Crianças, adolescentes, adultos e idosos", "Prevenção e promoção da saúde", "Doenças agudas e crônicas, hipertensão e diabetes", "Saúde mental e queixas emocionais", "Exames, revisão de remédios e encaminhamentos"],
      tags: ["clinica"] },
    { id: "evelyn", g: "m", nome: "Dra. Evelyn de Almeida Guimarães", cargo: "Medicina de família e comunidade", reg: "CRM-DF 23589 · RQE 18710",
      itens: ["Foco em geriatria", "Foco em saúde da mulher"], tags: ["clinica"] },
    { id: "gustavo", g: "m", nome: "Dr. Gustavo Fontes Magalhães", cargo: "Especialista em Medicina de família e comunidade", reg: "CRM-DF 32359 · RQE 18710",
      itens: ["Generalista", "Pós-graduado em Endocrinologia", "Foco em endocrinologia esportiva"], tags: ["clinica", "hormonios"] },
    { id: "thais-pedreti", g: "m", nome: "Dra. Thais Pedreti dos Santos Choas", cargo: "Clínica médica e Endocrinologia", reg: "CRM-DF 21037 · RQE 18652 · RQE 18653",
      itens: ["Obesidade, com foco em obesidade grave", "Diabetes tipo 1, tipo 2 e gestacional", "Tireoide: hipo, hiper, nódulos e câncer", "Paratireoides, adrenais e hipófise", "Colesterol alto", "Osteoporose, menopausa e hipogonadismo masculino"],
      tags: ["hormonios", "clinica"] },
    { id: "wallysson", g: "m", nome: "Dr. Wallysson Correia Aniceto", cargo: "Clínica geral · Pós-graduado em Psiquiatria", reg: "CRM-DF 33233",
      itens: ["Adolescentes (16+) e adultos", "Ansiedade, depressão e humor", "TDAH, transtorno bipolar e TOC", "Sono, estresse e irritabilidade", "Acompanhamento de tratamento com remédios"],
      tags: ["mental", "aprendizagem", "clinica"] },
    { id: "amado", g: "m", nome: "Dr. Amado Dione Martins da Conceição", cargo: "Residente de Medicina de Família · Pós-graduado em Psiquiatria", reg: "CRM-DF 34049",
      itens: ["Adolescentes (16+) e adultos", "Ansiedade, depressão e humor", "TDAH, transtorno bipolar e TOC", "Sono, estresse e irritabilidade", "Acompanhamento de tratamento com remédios"],
      tags: ["mental", "aprendizagem", "clinica"] },
    { id: "ana-carolina", g: "m", nome: "Dra. Ana Carolina Ribeiro Costa", cargo: "Clínica médica · Pós-graduada em Dermatologia", reg: "CRM-DF 26271",
      itens: ["Pele, cabelos e unhas", "Acne, manchas e melasma", "Pintas e sinais, dermatoscopia", "Dermatites, alergias e infecções da pele"], tags: ["pele", "clinica"] },
    { id: "maria-carolina", g: "m", nome: "Dra. Maria Carolina Trancoso Souza", cargo: "Clínica geral · Residente em Dermatologia", reg: "CRM-GO 34038",
      itens: ["Pele, cabelos e unhas", "Acne, manchas e melasma", "Pintas e sinais, dermatoscopia", "Dermatites, alergias e infecções da pele"], tags: ["pele", "clinica"] },
    // A CONFIRMAR: número do CRM não aparece no site atual
    { id: "thais-fernandes", g: "m", nome: "Dra. Thais Fernandes do Monte", cargo: "Clínica geral · Pós-graduada em Ultrassonografia", reg: "",
      itens: ["Graduada pela Universidad Privada del Este", "Pós-graduada em exames de ultrassonografia"], tags: ["clinica"] },

    { id: "juliane", g: "t", nome: "Juliane Edna da Conceição Cardoso Araújo", cargo: "Psicóloga e neuropsicóloga · Responsável técnica", reg: "CRP 01/31520",
      itens: ["Aplicadora ABA", "Orientadora parental", "Psicóloga clínica", "Neuropsicóloga", "TCC"], tags: ["tea", "comportamento", "aprendizagem", "mental"] },
    { id: "lara", g: "t", nome: "Lara Montini Werneck", cargo: "Psicóloga", reg: "CRP 01/29533", itens: ["Aplicadora ABA", "Orientadora parental", "Psicóloga clínica"], tags: ["tea", "comportamento"] },
    { id: "marcela", g: "t", nome: "Marcela Rosa de Oliveira", cargo: "Psicóloga", reg: "CRP 01/30295", itens: ["Psicóloga clínica", "Psicóloga infantil", "Orientadora parental", "Psicopedagoga"], tags: ["comportamento", "aprendizagem"] },
    { id: "valeria", g: "t", nome: "Valeria Rodrigues Guedes Nunes", cargo: "Psicóloga", reg: "CRP 01/25025", itens: ["TCC", "Psicóloga clínica", "Psicóloga infantil", "Orientadora parental"], tags: ["comportamento", "mental"] },
    { id: "victoria-carolinne", g: "t", nome: "Victória Carolinne de Souza", cargo: "Psicóloga", reg: "CRP 01/25773", itens: ["Psicologia clínica", "Psicologia infantil"], tags: ["comportamento"] },
    { id: "thais-areal", g: "t", nome: "Thais Areal Pereira", cargo: "Psicóloga", reg: "CRP 01/23732", itens: ["TCC", "Psicóloga clínica"], tags: ["comportamento", "mental"] },
    { id: "izabela", g: "t", nome: "Izabela Cristina Silva de Souza", cargo: "Neuropsicóloga", reg: "CRP 01/21922", itens: ["Neuropsicologia"], tags: ["aprendizagem"] },
    { id: "jose-fabricio", g: "t", nome: "José Fabrício de Jesus Andrade", cargo: "Fonoaudiólogo", reg: "CRFa 130704 DF", itens: ["Estimulação precoce", "ABA", "TEPAC", "Disfagia"], tags: ["fala", "tea"] },
    { id: "liandra", g: "t", nome: "Liandra Rodrigues Cardoso", cargo: "Fonoaudióloga", reg: "CRFa 14070 DF", itens: ["Estimulação precoce", "ABA", "Disfagia"], tags: ["fala", "tea"] },
    // A CONFIRMAR: número do registro não aparece no site atual
    { id: "laura", g: "t", nome: "Laura Macedo Coser", cargo: "Fonoaudióloga", reg: "", itens: ["Disfagia"], tags: ["fala"] },
    { id: "camilly", g: "t", nome: "Camilly Alves Monteiro", cargo: "Terapeuta ocupacional", reg: "CREFITO-11 29167-TO", itens: ["Integração sensorial", "ABA"], tags: ["sensorial", "tea"] },
    { id: "giovanna", g: "t", nome: "Giovanna dos Santos Pimenta", cargo: "Terapeuta ocupacional", reg: "CREFITO-11 29165-TO", itens: ["Integração sensorial", "ABA", "Terapia ocupacional em idosos"], tags: ["sensorial", "tea"] },
    { id: "patricia", g: "t", nome: "Patricia Santos de Oliveira", cargo: "Terapeuta ocupacional", reg: "CREFITO-11 29079-TO", itens: ["Integração sensorial", "ABA", "Estimulação precoce"], tags: ["sensorial", "tea"] },
    { id: "joyce", g: "t", nome: "Joyce Natália Franco Nascimento Lobo", cargo: "Fisioterapeuta", reg: "CREFITO-11 441143-F", itens: ["Pós-graduada em terapia ocupacional", "Terapia ABA"], tags: ["tea", "sensorial"] },
    { id: "bruna", g: "t", nome: "Bruna Maria Lima Marques Luz", cargo: "Nutricionista", reg: "CRN-1 15010", itens: ["Nutrição clínica", "Nutrição esportiva", "Nutrição infantil", "Autismo e seletividade alimentar", "Fitoterapia"], tags: ["alimentacao", "tea"] },
    { id: "milena", g: "t", nome: "Milena Ramalho Souza Henriques", cargo: "Nutricionista", reg: "CRN-1 29798", itens: ["Nutrição clínica funcional", "Seletividade alimentar na infância", "Aplicadora ABA", "Nutrição materno-infantil"], tags: ["alimentacao", "tea"] },
    { id: "ana-victoria", g: "t", nome: "Ana Victória Góes da Silva", cargo: "Terapeuta ABA e musicoterapeuta", reg: "", itens: ["Aplicadora ABA", "Pós-graduada em Musicoterapia", "Pós-graduada em Psicopedagogia", "Musicoterapia infantojuvenil"], tags: ["tea", "aprendizagem"] },
    { id: "claudia", g: "t", nome: "Cláudia Maria dos Santos", cargo: "Pedagoga e psicopedagoga", reg: "", itens: ["Pedagoga", "Psicopedagoga", "Educadora especial inclusiva"], tags: ["aprendizagem", "tea"] },
    { id: "julliana", g: "t", nome: "Julliana Silva Oliveira", cargo: "Pedagoga e neuropsicopedagoga", reg: "", itens: ["Educação em TEA", "Neuropsicopedagoga funcional e clínica"], tags: ["tea", "aprendizagem"] },
  ];

  const CONVENIOS = [
    ["AFEB Brasal"], ["AFFEGO"], ["Allianz"], ["AMHP"], ["Anafe Saúde"], ["ASETE", "ASTE"], ["Assefaz"], ["Bacen"],
    ["BRB", "Saúde BRB"], ["CAEME", "Goiás"], ["Caesan"], ["Camed"], ["CAPSesp"], ["Care Plus"], ["CASEC", "Codevasf"],
    ["Casembrapa", "Embrapa"], ["Cassi"], ["CBMDF"], ["CNTI"], ["Conab"], ["Embratel", "Telos"], ["Fapes", "BNDES"],
    ["Fascal"], ["GDF Saúde"], ["GEAP"], ["Gravia"], ["Life Empresarial"], ["Luminar Saúde", "E-vida"], ["Notre Dame"],
    ["Omint Saúde"], ["PF Saúde", "Polícia Federal"], ["Plan-Assiste", "MPU"], ["PLAS/JMU", "STM"], ["PMDF"], ["Proasa"],
    ["Pró-Saúde", "Câmara dos Deputados"], ["Pró-Saúde", "TJDFT"], ["Pró-Ser", "STJ"], ["Pró-Social", "TRF"],
    ["Real Grandeza", "demais planos"], ["Real Grandeza", "Salvus e Salutem"], ["SAMP", "AGMP"], ["Saúde Caixa"],
    ["Saúde Petrobras"], ["Serpro"], ["SIS Senado"], ["STF-Med", "STF"], ["TRE Saúde"], ["TRF"], ["TRT Saúde"],
    ["TST Saúde"], ["Unafisco", "Sindifisco"], ["Unimed", "Vales do Taquari e Rio Pardo/RS"],
  ];

  /* ================= Rolagem suave (Lenis) ================= */
  let lenis = null;
  if (movimento && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true, syncTouch: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const topoAltura = () => $("[data-topo]").offsetHeight;
  function irPara(alvo) {
    if (!alvo) return;
    if (lenis) lenis.scrollTo(alvo, { offset: -topoAltura() + 1, duration: 1.2 });
    else alvo.scrollIntoView({ behavior: reduzido ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-wa") || a.getAttribute("href") === "#") return;
    const alvo = $(a.getAttribute("href"));
    if (!alvo) return;
    e.preventDefault();
    irPara(alvo);
    history.replaceState(null, "", a.getAttribute("href"));
    if (alvo.id === "conteudo") alvo.setAttribute("tabindex", "-1"), alvo.focus({ preventScroll: true });
  });

  /* ================= WhatsApp ================= */
  $$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  /* ================= Topo e menu ================= */
  const topo = $("[data-topo]");
  const menu = $("[data-menu]");
  const menuBtn = $("[data-menu-btn]");
  const abrirMenu = (abrir) => {
    menu.classList.toggle("is-aberto", abrir);
    menuBtn.setAttribute("aria-expanded", String(abrir));
    document.body.classList.toggle("menu-aberto", abrir);
    if (lenis) abrir ? lenis.stop() : lenis.start();
  };
  menuBtn.addEventListener("click", () => {
    const abrir = menuBtn.getAttribute("aria-expanded") !== "true";
    abrirMenu(abrir);
    if (abrir) setTimeout(() => $("a", menu).focus(), 200);
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", () => abrirMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-aberto")) { abrirMenu(false); menuBtn.focus(); }
  });
  window.matchMedia("(min-width: 1081px)").addEventListener("change", (m) => m.matches && abrirMenu(false));

  const waFixo = $(".wa-fixo");
  let contatoVisivel = false;
  let ultimoY = 0;
  new IntersectionObserver(([e]) => { contatoVisivel = e.isIntersecting; aoRolar(); }, { threshold: 0.1 }).observe($("#contato"));
  function aoRolar() {
    const y = window.scrollY;
    topo.classList.toggle("is-rolado", y > 10);
    const descendo = y > ultimoY + 4;
    const subindo = y < ultimoY - 4;
    if (!menu.classList.contains("is-aberto")) {
      if (descendo && y > 500) topo.classList.add("is-escondido");
      if (subindo || y < 200) topo.classList.remove("is-escondido");
    }
    ultimoY = y;
    waFixo.classList.toggle("is-visivel", y > 560 && !contatoVisivel);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  topo.addEventListener("focusin", () => topo.classList.remove("is-escondido"));
  aoRolar();

  const linksNav = $$(".nav ul a");
  const obsNav = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) linksNav.forEach((a) => a.classList.toggle("is-ativo", a.getAttribute("href") === `#${e.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  linksNav.map((a) => $(a.getAttribute("href"))).filter(Boolean).forEach((s) => obsNav.observe(s));

  /* ================= Carrosséis com dica de "arraste" ================= */
  function iniciarDeslize(caixa) {
    const trilho = $("[data-deslize-trilho]", caixa);
    if (!trilho || trilho.dataset.pronto) return;
    trilho.dataset.pronto = "1";
    const barra = $("[data-deslize-barra]", caixa);
    const dica = $("[data-deslize-dica]", caixa);
    const prev = $("[data-deslize-prev]", caixa);
    const next = $("[data-deslize-next]", caixa);
    const passo = () => {
      const item = trilho.firstElementChild;
      const gap = parseFloat(getComputedStyle(trilho).columnGap) || 16;
      return item ? Math.min(item.getBoundingClientRect().width + gap, trilho.clientWidth * 0.9) : trilho.clientWidth * 0.8;
    };
    const atualizar = () => {
      if (caixa.closest(".is-pinado")) return;
      const max = trilho.scrollWidth - trilho.clientWidth;
      const fim = max <= 4 || trilho.scrollLeft >= max - 6;
      if (barra) barra.style.transform = `scaleX(${max > 0 ? (trilho.scrollLeft + trilho.clientWidth) / trilho.scrollWidth : 1})`;
      if (prev) prev.disabled = trilho.scrollLeft < 4;
      if (next && next.classList.contains("seta")) next.disabled = fim;
      caixa.classList.toggle("no-fim", fim);
      if (dica && interagiu && trilho.scrollLeft > 24) dica.classList.add("is-oculta");
    };
    // a dica só some depois que a pessoa mexe no carrossel
    let interagiu = false;
    ["pointerdown", "touchstart", "wheel", "keydown"].forEach((ev) => trilho.addEventListener(ev, () => (interagiu = true), { passive: true }));
    [prev, next].forEach((b) => b && b.addEventListener("click", () => (interagiu = true)));
    prev && prev.addEventListener("click", () => trilho.scrollBy({ left: -passo(), behavior: reduzido ? "auto" : "smooth" }));
    next && next.addEventListener("click", () => trilho.scrollBy({ left: passo(), behavior: reduzido ? "auto" : "smooth" }));
    trilho.addEventListener("scroll", atualizar, { passive: true });
    trilho.addEventListener("keydown", (e) => {
      if (e.target !== trilho) return;
      if (e.key === "ArrowRight") { e.preventDefault(); trilho.scrollBy({ left: passo() }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); trilho.scrollBy({ left: -passo() }); }
    });
    window.addEventListener("resize", atualizar);
    atualizar();
  }
  $$("[data-deslize]").forEach(iniciarDeslize);

  /* ================= Abas "Para quem é a consulta?" ================= */
  const abas = $$("[data-abas] [role=tab]");
  const fundo = $(".abas__fundo");
  const posFundo = () => {
    const at = abas.find((a) => a.getAttribute("aria-selected") === "true");
    if (!at || !fundo) return;
    fundo.style.width = `${at.offsetWidth}px`;
    fundo.style.transform = `translateX(${at.offsetLeft}px)`;
  };
  function selecionarAba(aba, focar) {
    abas.forEach((a) => {
      const sel = a === aba;
      a.setAttribute("aria-selected", String(sel));
      a.tabIndex = sel ? 0 : -1;
      const painel = $("#" + a.getAttribute("aria-controls"));
      painel.hidden = !sel;
      if (sel && movimento) {
        gsap.fromTo($(".painel-caminho__foto", painel), { clipPath: "inset(0 0 0 100% round 32px)" }, { clipPath: "inset(0 0 0 0% round 32px)", duration: 0.9, ease: "expo.out" });
        gsap.fromTo($(".painel-caminho__foto img", painel), { scale: 1.2 }, { scale: 1, duration: 1.1, ease: "expo.out" });
        gsap.fromTo($$(".painel-caminho__texto > *, .etiquetas li", painel), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out" });
      }
    });
    posFundo();
    if (focar) aba.focus();
  }
  abas.forEach((a, i) => {
    a.addEventListener("click", () => selecionarAba(a));
    a.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      selecionarAba(abas[(i + (e.key === "ArrowRight" ? 1 : -1) + abas.length) % abas.length], true);
    });
  });
  if (abas.length) {
    abas.forEach((a) => { if (a.getAttribute("aria-selected") !== "true") $("#" + a.getAttribute("aria-controls")).hidden = true; });
    posFundo();
    window.addEventListener("resize", posFundo);
    document.fonts && document.fonts.ready.then(posFundo);
  }

  /* ================= Acordeão das especialidades ================= */
  const areas = $$(".area");
  function abrirArea(area, abrir) {
    const corpo = $(".area__corpo", area);
    if (abrir === area.open) return;
    if (!movimento) { area.open = abrir; return; }
    gsap.killTweensOf(corpo);
    if (abrir) {
      area.open = true;
      gsap.fromTo(corpo, { height: 0 }, { height: "auto", duration: 0.55, ease: "power3.out", onComplete: () => { gsap.set(corpo, { clearProps: "height" }); ScrollTrigger.refresh(); } });
      gsap.fromTo($$(".area__corpo > div > *", area), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.1 });
    } else {
      gsap.to(corpo, { height: 0, duration: 0.4, ease: "power3.inOut", onComplete: () => { area.open = false; gsap.set(corpo, { clearProps: "height" }); ScrollTrigger.refresh(); } });
    }
  }
  areas.forEach((area) => {
    $("summary", area).addEventListener("click", (e) => {
      e.preventDefault();
      const abrir = !area.open;
      if (abrir) areas.forEach((o) => o !== area && abrirArea(o, false));
      abrirArea(area, abrir);
    });
  });
  $$("[data-abrir-area]").forEach((a) => a.addEventListener("click", () => {
    const area = $(`.area[data-area="${a.dataset.abrirArea}"]`);
    if (!area) return;
    areas.forEach((o) => o !== area && abrirArea(o, false));
    setTimeout(() => abrirArea(area, true), 500);
  }));

  /* ================= Equipe ================= */
  const alvoEquipe = $("[data-equipe]");
  const alvoFiltros = $("[data-filtros]");
  const statusEquipe = $("[data-equipe-status]");
  const medicos = EQUIPE.filter((p) => p.g === "m");
  const terapeutas = EQUIPE.filter((p) => p.g === "t");
  const LIMITE = 12; // no computador, a equipe terapêutica abre com 12 pessoas

  const cartao = (p, extra) => `
    <li${extra ? ' class="is-extra"' : ""}>
      <button class="pessoa" type="button" data-pessoa="${p.id}" aria-haspopup="dialog">
        <span class="pessoa__foto"><img src="assets/img/equipe/${p.id}.webp" width="480" height="600" loading="lazy" alt=""></span>
        <span class="pessoa__nome">${p.nome}</span>
        <span class="pessoa__cargo">${p.cargo}</span>
      </button>
    </li>`;

  const grupo = (chave, titulo, lista, limitar) => {
    if (!lista.length) return "";
    const corte = limitar && lista.length > LIMITE + 2;
    return `
    <div class="equipe__grupo" data-deslize data-grupo="${chave}">
      <div class="wrap"><h3>${titulo} <small>${lista.length}</small></h3></div>
      <div class="wrap"><ul class="pessoas" data-deslize-trilho>${lista.map((p, i) => cartao(p, corte && i >= LIMITE)).join("")}</ul></div>
      <div class="deslize__rodape wrap">
        <div class="deslize__barra" aria-hidden="true"><span data-deslize-barra></span></div>
        <p class="deslize__dica" data-deslize-dica aria-hidden="true"><svg><use href="#i-dir"/></svg> Arraste para ver mais</p>
      </div>
      ${corte ? `<div class="wrap"><button class="btn btn--claro equipe__mais" type="button" data-mais>Mostrar mais ${lista.length - LIMITE} ${chave === "m" ? "médicos" : "terapeutas"}</button></div>` : ""}
    </div>`;
  };

  function mostrarEquipe(filtro, animar) {
    const todos = filtro === "todos";
    const m = todos ? medicos : medicos.filter((p) => p.tags.includes(filtro));
    const t = todos ? terapeutas : terapeutas.filter((p) => p.tags.includes(filtro));
    alvoEquipe.innerHTML = grupo("m", "Corpo médico", m, false) + grupo("t", "Equipe terapêutica", t, todos);
    $$("[data-deslize]", alvoEquipe).forEach(iniciarDeslize);
    $$("[data-filtro]", alvoFiltros).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filtro === filtro)));
    const total = m.length + t.length;
    const nome = NECESSIDADES.find(([k]) => k === filtro)[1];
    statusEquipe.textContent = todos ? `${total} profissionais.` : `${total} ${total === 1 ? "profissional atende" : "profissionais atendem"} em “${nome}”.`;
    if (animar && movimento) {
      gsap.fromTo($$(".pessoas > li:not(.is-extra)", alvoEquipe), { y: 30, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.035, ease: "power3.out", clearProps: "transform" });
    }
    if (temGsap) ScrollTrigger.refresh();
  }
  alvoFiltros.innerHTML = NECESSIDADES.map(([k, rot]) => `<button class="chip" type="button" data-filtro="${k}" aria-pressed="false">${rot}</button>`).join("");
  alvoFiltros.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filtro]");
    if (!b) return;
    mostrarEquipe(b.dataset.filtro, true);
    b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduzido ? "auto" : "smooth" });
  });
  mostrarEquipe("todos", false);
  $$("[data-filtro-link]").forEach((a) => a.addEventListener("click", () => mostrarEquipe(a.dataset.filtroLink, true)));

  const dlg = $("[data-perfil]");
  let gatilho = null;
  alvoEquipe.addEventListener("click", (e) => {
    const mais = e.target.closest("[data-mais]");
    if (mais) {
      const g = mais.closest(".equipe__grupo");
      g.classList.add("is-aberto");
      const extras = $$(".pessoas > li.is-extra", g);
      if (movimento) gsap.fromTo(extras, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: "power3.out" });
      $("button", extras[0]).focus();
      mais.remove();
      if (temGsap) ScrollTrigger.refresh();
      return;
    }
    const b = e.target.closest("[data-pessoa]");
    if (!b) return;
    const p = EQUIPE.find((x) => x.id === b.dataset.pessoa);
    gatilho = b;
    const foto = $("[data-perfil-foto]", dlg);
    foto.src = `assets/img/equipe/${p.id}.webp`;
    foto.alt = `Retrato de ${p.nome}`;
    $("[data-perfil-nome]", dlg).textContent = p.nome;
    $("[data-perfil-cargo]", dlg).textContent = p.cargo;
    const reg = $("[data-perfil-reg]", dlg);
    reg.textContent = p.reg;
    reg.hidden = !p.reg;
    $("[data-perfil-itens]", dlg).innerHTML = p.itens.map((i) => `<li>${esc(i)}</li>`).join("");
    const curto = p.nome.split(" ").slice(0, p.g === "m" ? 2 : 1).join(" "); // "Dra. Suamy" ou "Juliane"
    $("[data-perfil-wa]", dlg).href = wa(`Olá! Vim pelo site e gostaria de agendar com ${p.nome}.`);
    $("[data-perfil-wa-txt]", dlg).textContent = `Agendar com ${curto}`;
    if (lenis) lenis.stop();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    rolPerfil.scrollTop = 0;
    requestAnimationFrame(marcarMais);
  });
  // sombra acima do botão enquanto ainda há itens para rolar
  const rolPerfil = $("[data-perfil-rolagem]", dlg);
  const polegar = $("[data-perfil-polegar]", dlg);
  const marcarMais = () => {
    const { scrollTop: y, clientHeight: h, scrollHeight: total } = rolPerfil;
    const rola = total > h + 4;
    dlg.classList.toggle("tem-rolagem", rola);
    dlg.classList.toggle("tem-mais", rola && y + h < total - 4);
    if (!rola) return;
    const trilhoH = polegar.parentElement.clientHeight;
    const pH = Math.max(28, trilhoH * (h / total));
    polegar.style.height = `${pH}px`;
    polegar.style.transform = `translateY(${(trilhoH - pH) * (y / (total - h))}px)`;
  };
  rolPerfil.addEventListener("scroll", marcarMais, { passive: true });
  window.addEventListener("resize", () => dlg.open && marcarMais());
  const fecharPerfil = () => (dlg.close ? dlg.close() : dlg.removeAttribute("open"));
  $("[data-perfil-fechar]", dlg).addEventListener("click", fecharPerfil);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) fecharPerfil(); });
  dlg.addEventListener("close", () => {
    if (lenis) lenis.start();
    if (gatilho && document.contains(gatilho)) gatilho.focus();
  });

  /* ================= Espaço: grade, visor e vídeos ================= */
  const visor = $("[data-visor-dlg]");
  const fotos = $$("[data-visor]");
  if (visor && fotos.length) {
    const palco = $("[data-visor-palco]", visor);
    const faixa = $("[data-visor-faixa]", visor);
    const conta = $("[data-visor-conta]", visor);
    const barraV = $("[data-visor-barra]", visor);
    const legenda = $("[data-visor-legenda]", visor);
    const minis = $("[data-visor-minis]", visor);
    const total = fotos.length;
    const dados = fotos.map((a) => ({ src: a.getAttribute("href"), mini: $("img", a).getAttribute("src"), alt: $("img", a).alt, nome: $(".m__legenda", a).textContent }));
    let atual = 0, origem = null, img = null;

    minis.innerHTML = dados.map((d, i) => `<li><button type="button" aria-label="Foto ${i + 1}: ${esc(d.nome)}"><img src="${d.mini}" alt="" loading="lazy"></button></li>`).join("");
    const botoesMini = $$("button", minis);
    botoesMini.forEach((bt, i) => bt.addEventListener("click", () => mostrar(i, i > atual ? 1 : -1)));

    const preCarregar = (i) => { const im = new Image(); im.src = dados[(i + total) % total].src; };

    function mostrar(i, dir = 0) {
      atual = (i + total) % total;
      const d = dados[atual];
      const novo = new Image();
      novo.src = d.src; novo.alt = d.alt; novo.decoding = "async"; novo.draggable = false;
      const velho = img;
      faixa.appendChild(novo);
      img = novo;
      if (movimento && velho && dir) {
        gsap.fromTo(novo, { xPercent: dir * 30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" });
        gsap.to(velho, { xPercent: -dir * 30, opacity: 0, duration: 0.4, ease: "power2.in", onComplete: () => velho.remove() });
      } else {
        if (velho) velho.remove();
        if (movimento) gsap.fromTo(novo, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" });
      }
      conta.textContent = `${atual + 1} / ${total}`;
      barraV.style.transform = `scaleX(${(atual + 1) / total})`;
      legenda.textContent = d.nome;
      botoesMini.forEach((bt, k) => bt.setAttribute("aria-current", String(k === atual)));
      const bm = botoesMini[atual];
      minis.scrollTo({ left: bm.offsetLeft - minis.clientWidth / 2 + bm.offsetWidth / 2, behavior: reduzido ? "auto" : "smooth" });
      preCarregar(atual + 1); preCarregar(atual - 1);
    }

    fotos.forEach((a, i) => a.addEventListener("click", (e) => {
      e.preventDefault();
      origem = a;
      faixa.replaceChildren(); img = null;
      if (lenis) lenis.stop();
      if (typeof visor.showModal === "function") visor.showModal(); else visor.setAttribute("open", "");
      mostrar(i);
    }));

    $("[data-visor-prev]", visor).addEventListener("click", () => mostrar(atual - 1, -1));
    $("[data-visor-next]", visor).addEventListener("click", () => mostrar(atual + 1, 1));
    visor.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); mostrar(atual + 1, 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(atual - 1, -1); }
    });

    // arrastar: a foto acompanha o dedo; passou de 60px (ou foi rápido), troca
    let ini = null;
    palco.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || !img) return;
      ini = { x: e.clientX, t: performance.now() };
      palco.setPointerCapture(e.pointerId);
    });
    palco.addEventListener("pointermove", (e) => {
      if (!ini || !img) return;
      const dx = e.clientX - ini.x;
      img.style.transform = `translateX(${dx}px)`;
      img.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, 0.5));
    });
    const soltar = (e) => {
      if (!ini || !img) return;
      const dx = e.clientX - ini.x, rapido = Math.abs(dx) / (performance.now() - ini.t) > 0.5;
      ini = null;
      if (Math.abs(dx) > 60 || (rapido && Math.abs(dx) > 20)) {
        const el = img; el.style.transform = ""; el.style.opacity = "";
        mostrar(atual + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      } else {
        const el = img;
        if (movimento) el.style.transition = "transform .35s cubic-bezier(.22,.8,.24,1), opacity .35s";
        el.style.transform = ""; el.style.opacity = "";
        setTimeout(() => (el.style.transition = ""), 400);
      }
    };
    palco.addEventListener("pointerup", soltar);
    palco.addEventListener("pointercancel", soltar);

    const fecharVisor = () => (visor.close ? visor.close() : visor.removeAttribute("open"));
    $("[data-visor-fechar]", visor).addEventListener("click", fecharVisor);
    visor.addEventListener("close", () => {
      faixa.replaceChildren(); img = null;
      if (lenis) lenis.start();
      if (origem && document.contains(origem)) origem.focus();
    });
  }

  // Vídeo "Faça parte da equipe" (YouTube): capa local, player só no clique
  $$("[data-yt]").forEach((box) => {
    const capa = $("[data-yt-play]", box);
    capa.addEventListener("click", (e) => {
      e.preventDefault();
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
      f.title = "Vídeo: Venha fazer parte da nossa equipe";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      box.replaceChildren(f);
      f.focus();
    });
  });

  /* ================= Convênios ================= */
  const busca = $("[data-conv-busca]");
  const resultados = $("[data-conv-resultados]");
  const statusConv = $("[data-conv-status]");
  const listaTodos = $("[data-conv-lista]");
  const btnTodos = $("[data-conv-todos]");
  const chipConv = ([n, o], q) => {
    const marcar = (texto) => {
      if (!q) return esc(texto);
      const i = semAcento(texto).indexOf(q);
      return i < 0 ? esc(texto) : esc(texto.slice(0, i)) + "<mark>" + esc(texto.slice(i, i + q.length)) + "</mark>" + esc(texto.slice(i + q.length));
    };
    return `<li>${marcar(n)}${o ? ` <small>${marcar(o)}</small>` : ""}</li>`;
  };
  listaTodos.innerHTML = CONVENIOS.map((c) => chipConv(c, "")).join("");
  btnTodos.addEventListener("click", () => {
    const abrir = listaTodos.hidden;
    listaTodos.hidden = !abrir;
    btnTodos.setAttribute("aria-expanded", String(abrir));
    btnTodos.firstChild.textContent = abrir ? "Esconder a lista " : `Ver os ${CONVENIOS.length} convênios `;
    if (abrir && movimento) gsap.from($$("li", listaTodos), { y: 12, opacity: 0, duration: 0.4, stagger: 0.012 });
    if (temGsap) ScrollTrigger.refresh();
  });
  busca.addEventListener("input", () => {
    const bruto = busca.value.trim();
    const q = semAcento(bruto);
    if (!q) { resultados.innerHTML = ""; statusConv.textContent = ""; return; }
    const achados = CONVENIOS.filter(([n, o = ""]) => semAcento(`${n} ${o}`).includes(q));
    resultados.innerHTML = achados.slice(0, 12).map((c) => chipConv(c, q)).join("");
    statusConv.textContent = achados.length
      ? `Sim! ${achados.length === 1 ? "Encontramos 1 convênio" : `Encontramos ${achados.length} convênios`} com “${bruto}”.`
      : `“${bruto}” não está na lista. Confirme pelo WhatsApp.`;
  });

  /* Faixas de convênios ao fundo (decorativas) */
  const faixasConv = $("[data-conv-faixas]");
  if (faixasConv) {
    const nomes = CONVENIOS.map(([n]) => n).filter((n, i, a) => a.indexOf(n) === i);
    const terco = Math.ceil(nomes.length / 3);
    for (let i = 0; i < 3; i++) {
      const parte = nomes.slice(i * terco, (i + 1) * terco);
      const html = parte.map((n) => `<span>${esc(n)}</span>`).join("");
      faixasConv.insertAdjacentHTML("beforeend", `<div class="conv__faixa">${html}${html}</div>`);
    }
  }

  /* ================= Ano ================= */
  $("[data-ano]").textContent = new Date().getFullYear();

  /* ================= Movimento ================= */
  if (!movimento) return;

  // Divide títulos em palavras: o texto inteiro fica para leitores de tela.
  function dividir(el) {
    if (el.dataset.dividido) return $$(".p-word", el);
    const texto = el.textContent.trim().replace(/\s+/g, " ");
    el.dataset.dividido = "1";
    el.innerHTML = `<span class="sr">${esc(texto)}</span><span aria-hidden="true">${texto.split(" ").map((w) => `<span class="p-mask"><span class="p-word">${esc(w)}</span></span>`).join(" ")}</span>`;
    return $$(".p-word", el);
  }

  // --- Abertura
  const fitas = $$(".hero__fita .fita");
  fitas.forEach((p) => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  const fitaSvg = $(".hero__fita");
  fitaSvg.style.transform = "none"; // o GSAP passa a controlar o transform
  gsap.set(fitaSvg, { xPercent: -36, yPercent: -50, rotation: -18 });

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro
    .from(dividir($(".hero__titulo")), { yPercent: 110, duration: 1.05, stagger: 0.09, ease: "expo.out" }, 0.1)
    .from("[data-hero-item]", { y: 26, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.45)
    .fromTo(".camada--principal", { clipPath: "inset(100% 0% 0% 0% round 280px 280px 32px 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 280px 280px 32px 32px)", duration: 1.3, ease: "expo.out" }, 0.15)
    .from(".camada--principal img", { scale: 1.3, duration: 1.6, ease: "expo.out" }, 0.15)
    .from(".camada--a, .camada--b", { scale: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.7)" }, 0.55)
    .from(".selo", { scale: 0.3, opacity: 0, duration: 0.7, stagger: 0.12, ease: "back.out(2.2)" }, 0.85)
    .to(fitas, { strokeDashoffset: 0, duration: 2.4, stagger: 0.25, ease: "power2.inOut" }, 0);

  // Selos flutuando de leve
  $$(".selo").forEach((s, i) => gsap.to(s, { yPercent: i % 2 ? 18 : -18, duration: 2.4 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.6 }));

  // Camadas seguem o ponteiro (só com mouse)
  const cena = $("[data-cena]");
  if (ponteiroFino && cena) {
    const camadas = $$("[data-prof]", cena).map((el) => ({
      prof: parseFloat(el.dataset.prof),
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
    }));
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      camadas.forEach((c) => { c.x(nx * 26 * c.prof); c.y(ny * 20 * c.prof); });
    });
    const centrar = () => camadas.forEach((c) => { c.x(0); c.y(0); });
    hero.addEventListener("pointerleave", centrar);
    window.addEventListener("blur", centrar);
    document.addEventListener("visibilitychange", () => document.hidden && centrar());
  }

  // Ao rolar: camadas em profundidades diferentes e a fita gira
  gsap.to(".camada--principal", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".camada--a", { yPercent: -40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".camada--b", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__fita", { rotation: -6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // --- Faixa rolante: muda de direção conforme a rolagem
  const trilhoFaixa = $("[data-faixa-trilho]");
  if (trilhoFaixa) {
    trilhoFaixa.innerHTML += trilhoFaixa.innerHTML;
    const loop = gsap.to(trilhoFaixa, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    let direcao = 1;
    ScrollTrigger.create({
      trigger: ".faixa", start: "top bottom", end: "bottom top",
      onUpdate: (st) => {
        direcao = st.direction;
        const v = Math.min(Math.abs(st.getVelocity()) / 400, 5);
        gsap.to(loop, { timeScale: direcao * (1 + v), duration: 0.3, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: direcao, duration: 1.2 }) });
      },
      onToggle: (st) => (st.isActive ? loop.play() : loop.pause()),
    });
  }
  $$(".conv__faixa").forEach((f, i) => {
    const t = gsap.fromTo(f, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 70 + i * 12, ease: "none", repeat: -1 });
    ScrollTrigger.create({ trigger: ".conv", start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? t.play() : t.pause()) });
  });

  // --- Títulos de seção: palavra por palavra
  $$("[data-split]").forEach((el) => {
    if (el.classList.contains("hero__titulo")) return;
    const palavras = dividir(el);
    gsap.from(palavras, { yPercent: 110, duration: 0.95, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
  });

  // --- Entradas em sequência
  const grupos = [
    [".caminhos .abas", ".painel-caminho:not([hidden]) .painel-caminho__texto > *", ".painel-caminho:not([hidden]) .etiquetas li"],
    [".aba-sec__cabeca p"],
    [".numeros__lista li"],
    [".espec__cabeca p", ".area"],
    [".equipe__cabeca p", ".filtros .chip"],
    [".conv .busca", ".conv__acoes", ".conv__nota"],
    [".sobre__texto > p"],
    [".espaco__dica", ".time .lead", ".time__areas li", ".time .btn", ".time__email"],
    [".contato .btn", ".contato__lista li", ".contato__mapa"],
  ];
  grupos.forEach((sels) => {
    const els = $$(sels.join(","));
    if (!els.length) return;
    gsap.set(els, { y: 32, opacity: 0 });
    ScrollTrigger.batch(els, { start: "top 90%", once: true, onEnter: (lote) => gsap.to(lote, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "transform" }) });
  });

  // Foto do caminho ativo: revela ao entrar
  gsap.fromTo(".painel-caminho:not([hidden]) .painel-caminho__foto", { clipPath: "inset(0 0 0 100% round 32px)" }, { clipPath: "inset(0 0 0 0% round 32px)", duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".paineis", start: "top 80%", once: true } });

  // Números contando
  $$("[data-conta]").forEach((el) => {
    const alvo = +el.dataset.conta;
    const o = { v: 0 };
    el.textContent = "0";
    gsap.to(o, { v: alvo, duration: 1.6, ease: "power2.out", snap: { v: 1 }, onUpdate: () => (el.textContent = o.v), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });

  // Sobre: foto com parallax
  gsap.fromTo("[data-parallax]", { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".sobre__foto", start: "top bottom", end: "bottom top", scrub: true } });

  // Espaço: cada foto da grade se abre como uma cortina, em lotes
  const tiles = $$(".mosaico .m:not(.m--extra)");
  gsap.set(tiles, { clipPath: "inset(100% 0 0 0)" });
  gsap.set(tiles.map((t) => $("img", t)), { "--z": 1.25 }); // escala via variável: não briga com o hover em CSS
  ScrollTrigger.batch(tiles, {
    start: "top 92%", once: true,
    onEnter: (lote) => {
      gsap.to(lote, { clipPath: "inset(0% 0 0 0)", duration: 1.1, stagger: 0.09, ease: "expo.out", clearProps: "clipPath" });
      gsap.to(lote.map((t) => $("img", t)), { "--z": 1, duration: 1.6, stagger: 0.09, ease: "expo.out" });
    },
  });


  // Vídeo da equipe: sobe com leve parallax
  gsap.fromTo(".time__video", { yPercent: 12 }, { yPercent: -4, ease: "none", scrollTrigger: { trigger: ".time", start: "top bottom", end: "bottom top", scrub: true } });

  // --- ABA: no computador, a seção fixa e os painéis passam na horizontal
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    const sec = $("[data-historia]");
    const trilho = $("[data-historia-trilho]");
    const barra = $("[data-deslize-barra]", sec);
    sec.classList.add("is-pinado");
    const distancia = () => {
      const ult = trilho.lastElementChild;
      const pad = parseFloat(getComputedStyle(trilho).paddingLeft);
      return Math.max(0, ult.offsetLeft + ult.offsetWidth + pad - document.documentElement.clientWidth);
    };
    const anim = gsap.to(trilho, {
      x: () => -distancia(), ease: "none",
      scrollTrigger: {
        trigger: sec, pin: true, scrub: 0.8, invalidateOnRefresh: true,
        start: () => (sec.offsetHeight > window.innerHeight ? "bottom bottom" : "center center"),
        end: () => "+=" + distancia(),
        onUpdate: (st) => { if (barra) barra.style.transform = `scaleX(${0.12 + st.progress * 0.88})`; },
      },
    });
    // palavras do painel menta sobem quando ele entra na tela
    gsap.from(".palavras li", { yPercent: 100, opacity: 0, stagger: 0.1, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: ".hpainel--palavras", containerAnimation: anim, start: "left 80%" } });
    return () => { sec.classList.remove("is-pinado"); gsap.set(trilho, { clearProps: "x" }); };
  });
  mm.add("(max-width: 1023px)", () => {
    gsap.from(".hpainel", { x: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".historia__trilho", start: "top 85%", once: true } });
  });

  // Recalcula medidas quando fontes e imagens terminam de carregar
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
