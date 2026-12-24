/* ============ VOLTEK — app ============ */
(() => {
  "use strict";
  const L = window.LOJA, M = window.MOTOS, C = window.CATEGORIAS;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $("#conteudo"), by = Object.fromEntries(M.map((m) => [m.id, m])), sing = Object.fromEntries(C.map((c) => [c.id, c.sing]));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const num = (n) => n.toLocaleString("pt-BR");
  const brl = (n, d = 0) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: d, maximumFractionDigits: d });
  const preco = (m) => (L.mostrarPrecos ? brl(m.preco) : "Consultar valor");
  const wpp = (t) => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(t)}`;
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };

  /* cor escolhida em cada modelo: vale no site inteiro */
  const cor = {};
  const corDe = (m) => m.cores[cor[m.id] || 0];
  const foto = (m, c = corDe(m)) => `img/motos/${m.id}-${c[1]}.webp`;
  const img = (m, extra = 'loading="lazy"') => `<img class="moto" data-foto="${m.id}" src="${foto(m)}" alt="${m.nome} ${esc(corDe(m)[0])}" ${extra}>`;
  const bolas = (m, g = "") => `<div class="cores ${g}" role="group" aria-label="Cores da ${m.nome}">${m.cores.map((c, i) => `<button data-cor="${m.id}" data-i="${i}" aria-pressed="${i === (cor[m.id] || 0)}" aria-label="${esc(c[0])}" title="${esc(c[0])}"><i style="--a:${c[2]};--b:${c[3] || c[2]}"></i></button>`).join("")}</div>`;
  const msg = (m) => `Olá! Vi a ${m.nome} na cor ${corDe(m)[0].toLowerCase()} no site da Voltek${L.mostrarPrecos ? ` (${preco(m)})` : ""} e quero saber mais.`;
  const btnW = (m, txt, cls) => `<a class="btn ${cls}" data-pedir="${m.id}" href="${wpp(msg(m))}" target="_blank" rel="noopener">${txt}</a>`;
  function pintar(id, i) {
    const m = by[id]; cor[id] = i;
    $$(`[data-cor="${id}"]`).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.i === i));
    $$(`[data-foto="${id}"]`).forEach((el) => { el.src = foto(m); el.alt = `${m.nome} ${corDe(m)[0]}`; el.classList.remove("troca"); void el.offsetWidth; el.classList.add("troca"); });
    $$(`[data-pedir="${id}"]`).forEach((a) => (a.href = wpp(msg(m))));
    $$(`[data-corn="${id}"]`).forEach((e) => (e.textContent = corDe(m)[0]));
  }

  /* comparação */
  let cmp = (store("vt_cmp") || []).filter((id) => by[id]).slice(0, 3);
  let vend = false;
  const cmpUrl = () => `#/comparar?m=${cmp.join(",")}`;
  function alterna(id) {
    if (cmp.includes(id)) cmp = cmp.filter((x) => x !== id);
    else if (cmp.length === 3) return toast("Dá para comparar até 3 modelos por vez.");
    else cmp.push(id);
    syncCmp();
  }
  function syncCmp() {
    store("vt_cmp", cmp);
    $$("[data-cmp]").forEach((b) => { const on = cmp.includes(b.dataset.cmp); b.setAttribute("aria-pressed", on); if (b.classList.contains("btn")) { b.classList.toggle("sel", on); b.textContent = on ? "Na comparação" : "Comparar"; } });
    const t = $("#tray"), on = cmp.length > 0 && !location.hash.startsWith("#/comparar");
    t.hidden = !on; document.body.classList.toggle("has-tray", on);
    t.innerHTML = on ? `<div class="wrap">${cmp.map((id) => `<div class="it"><img src="${foto(by[id])}" alt="${by[id].nome}"><span>${by[id].nome}</span></div>`).join("")}<button data-limpa>Limpar</button>${cmp.length > 1 ? `<a class="btn volt sm" href="${cmpUrl()}">Comparar ${cmp.length}</a>` : `<span style="margin-left:auto;font-size:15px">Escolha mais um</span>`}</div>` : "";
  }
  let tt; function toast(s) { const e = $("#toast"); e.textContent = s; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 2600); }

  /* ---------- catálogo ---------- */
  const F = { cat: "", ord: "" };
  const card = (m) => `<article class="card">
    <a class="palco" href="#/modelo/${m.id}" aria-label="Ver a ${m.nome}">${img(m)}</a>
    <div class="card__b">
      <div class="linha"><div><h3><a href="#/modelo/${m.id}">${m.nome}</a></h3><span class="cat">${sing[m.cat]}</span></div><span class="preco">${preco(m)}</span></div>
      ${bolas(m)}
      <dl class="mini"><div><dt>Autonomia</dt><dd>até ${m.autonomia} km</dd></div><div><dt>Motor</dt><dd>${num(m.potencia)} W</dd></div><div><dt>Carga</dt><dd>${m.carga} kg</dd></div></dl>
      <div class="acts"><button class="btn line sm" data-cmp="${m.id}">Comparar</button><a class="btn dark sm" href="#/modelo/${m.id}">Ver detalhes</a></div>
    </div></article>`;
  const ORD = { menor: (a, b) => a.preco - b.preco, maior: (a, b) => b.preco - a.preco, aut: (a, b) => b.autonomia - a.autonomia, leve: (a, b) => a.peso - b.peso };
  function lista() {
    const l = M.filter((m) => !F.cat || m.cat === F.cat); if (F.ord) l.sort(ORD[F.ord]); return l.map(card).join("");
  }
  const catalogo = (H = "h2") => `<section class="sec gray" id="modelos"><div class="wrap">
    <${H} style="font-size:clamp(29px,4vw,46px)">Escolha o modelo, troque a cor</${H}><p class="lead">Toque nas bolinhas para ver cada moto na cor que você quer.</p>
    <div class="filtros"><div class="tabs" role="group" aria-label="Filtrar por tipo"><button data-cat="" aria-pressed="${!F.cat}">Todos</button>${C.map((c) => `<button data-cat="${c.id}" aria-pressed="${F.cat === c.id}">${c.nome}</button>`).join("")}</div>
    <label>Ordenar <select id="ord">${[["", "Por modelo"], ...(L.mostrarPrecos ? [["menor", "Menor preço"], ["maior", "Maior preço"]] : []), ["aut", "Maior autonomia"], ["leve", "Mais leve"]].map(([v, t]) => `<option value="${v}" ${F.ord === v ? "selected" : ""}>${t}</option>`).join("")}</select></label></div>
    <div class="grid" id="grid">${lista()}</div></div></section>`;

  /* ---------- início ---------- */
  const HERO = ["vl-099", "vl-081", "vl-070", "vl-062", "vl-085"]; let hi = 0;
  const heroMoto = () => { const m = by[HERO[hi]]; return `<div class="hero__img">${img(m, 'fetchpriority="high"')}</div><div class="hero__cap"><a class="lnk" href="#/modelo/${m.id}" style="text-decoration-color:var(--ink)"><b>${m.nome}</b></a><span>${preco(m)}</span>${bolas(m)}</div>`; };
  const nCores = M.reduce((s, m) => s + m.cores.length, 0), pMin = Math.min(...M.map((m) => m.preco)), pMax = Math.max(...M.map((m) => m.preco));
  const inicio = () => `
  <section class="hero"><div class="wrap hero__in">
    <div><h1>Passe reto pelo posto.</h1><p class="lead">Motos, scooters e e-bikes elétricas que carregam na tomada de casa.${L.mostrarPrecos ? ` De ${brl(pMin)} a ${brl(pMax)}.` : ""}</p>
    <div class="acts"><a class="btn dark" href="#/modelos">Ver modelos</a><a class="btn line" style="background:#fff" href="#/s/rotina">Qual é a minha?</a></div></div>
    <div id="heroMoto">${heroMoto()}</div></div>
    <div class="pick" role="group" aria-label="Modelo em destaque">${HERO.map((id, i) => `<button data-hero="${i}" aria-pressed="${i === hi}"><img src="${foto(by[id])}" data-foto="${id}" alt=""><span><b>${by[id].nome}</b>${sing[by[id].cat].split(" ")[0]}</span></button>`).join("")}</div>
  </section>
  <div class="night"><div class="wrap fatos"><div><b>${M.length} modelos</b><span>em ${nCores} opções de cor</span></div><div><b>Até ${Math.max(...M.map((m) => m.autonomia))} km</b><span>com uma carga completa</span></div><div><b>110 e 220 V</b><span>carrega em tomada comum</span></div><div><b>6 meses</b><span>de garantia</span></div></div></div>
  ${catalogo()}
  <section class="sec" id="rotina"><div class="wrap"><h2>Quanto você roda por dia?</h2><p class="lead">Mostre a sua rotina e veja quais motos dão conta com uma carga só.</p>
    <div class="rot"><div>
      <div class="campo"><label for="km">Distância por dia <output id="kmO"></output></label><input type="range" id="km" min="5" max="80" step="5" value="30"></div>
      ${L.mostrarPrecos ? `<div class="campo"><label for="bud">Quero gastar até <output id="budO"></output></label><input type="range" id="bud" min="5500" max="12500" step="500" value="9000"></div>` : ""}
      <div class="campo"><span>Preciso de</span><div class="tabs" role="group" aria-label="Preciso de">${[["cesto", "Cesto"], ["bau", "Baú"], ["pedal", "Pedal"], ["bagageiro", "Bagageiro de carga"], ["parabrisa", "Para-brisa"]].map(([k, t]) => `<button data-nec="${k}" aria-pressed="false">${t}</button>`).join("")}</div></div>
    </div><div><div class="barras" id="barras" aria-live="polite"></div><p class="leg">A linha preta é o seu trajeto diário. Autonomia máxima informada: conte com uma folga para subida, garupa e vento.</p></div></div></div></section>
  <section class="sec night"><div class="wrap"><h2>Em dúvida entre duas? Coloque lado a lado.</h2><p class="lead">Compare até 3 modelos em preço, bateria, freio, carga e tamanho.</p>
    <a href="#/comparar?m=vl-081,vl-099" class="duelo" aria-label="Comparar VL-081 com VL-099">${["vl-081", "vl-099"].map((id) => `<span style="padding:26px;display:block">${img(by[id])}<h3>${by[id].nome}</h3><p>${preco(by[id])} · até ${by[id].autonomia} km · ${by[id].peso.toLocaleString("pt-BR")} kg</p></span>`).join("")}</a>
    <div class="acts"><a class="btn volt" href="#/comparar?m=vl-081,vl-099">Comparar estas duas</a><a class="btn line" href="#/comparar">Escolher outras</a></div></div></section>
  <section class="sec gray" id="economia"><div class="wrap eco"><div><h2>Quanto sobra no fim do mês?</h2><p class="lead" style="margin-bottom:34px">Compare o gasto de energia com o de uma moto a gasolina.</p>
      <div class="campo"><label for="eM">Modelo</label><select id="eM" style="width:100%">${M.map((m) => `<option value="${m.id}" ${m.id === "vl-070" ? "selected" : ""}>${m.nome}, ${sing[m.cat].toLowerCase()}</option>`).join("")}</select></div>
      <div class="campo"><label for="eK">Km por dia <output id="eKO"></output></label><input type="range" id="eK" min="5" max="80" step="5" value="30"></div>
      <div class="campo"><label for="eG">Litro da gasolina <output id="eGO"></output></label><input type="range" id="eG" min="5" max="8" step=".05" value="6.4"></div></div>
    <div class="eco__r"><p>Economia estimada por mês</p><strong id="eR"></strong><div><span>Moto a gasolina</span><span id="eA"></span></div><div><span id="eN"></span><span id="eB"></span></div><small>Conta com 26 dias por mês, moto a 35 km/l, energia a R$ 0,95 por kWh e 15% de perda na recarga. Só combustível e energia, sem manutenção.</small></div></div></section>
  <section class="sec night"><div class="wrap gar"><div><h2>6 meses de garantia nas peças que mais importam</h2><p class="lead">São 180 dias a partir da entrega, para defeito de fabricação em uso normal.</p><div class="acts"><a class="btn volt" href="#/garantia">Ver o que é coberto</a></div></div>
    <ul><li>Bateria<span>O conjunto que alimenta a moto.</span></li><li>Motor<span>De 500 a 1.000 W.</span></li><li>Painel<span>Display e indicadores.</span></li><li>Controlador<span>O módulo que comanda o motor.</span></li></ul></div></section>
  <section class="sec" id="duvidas"><div class="wrap faq"><h2>Dúvidas comuns</h2><div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>
  <section class="sec fim"><div class="wrap"><h2>Já sabe qual é a sua?</h2><a class="btn dark" href="${wpp("Olá! Vim pelo site da Voltek e quero ajuda para escolher uma moto elétrica.")}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div></section>`;
  const FAQ = [
    ["Carrega em tomada comum?", "Sim. Os carregadores funcionam em 110 e 220 V. A recarga completa leva de 6 a 8 horas na maioria dos modelos, 9 horas nas e-bikes e 4 horas na VL-085 e na VL-086."],
    ["Precisa de CNH e placa?", "Depende do modelo. A Resolução Contran 996/2023 dispensa CNH, placa e registro para equipamentos autopropelidos, mas exige limites de potência, velocidade, largura e distância entre eixos. Nem todo modelo se encaixa em todos eles, e o município pode ter regras próprias. Pergunte pelo modelo que você quer antes de fechar."],
    ["A autonomia informada é a real?", "É a máxima informada no catálogo. Peso, garupa, subida, vento e calibragem dos pneus reduzem esse número. Escolha um modelo com folga em relação ao que você roda por dia."],
    ["Qual a diferença entre as baterias?", "Volts vezes amperes-hora dá a energia guardada. Uma de 72 V e 20 Ah tem 1.440 Wh; uma de 48 V e 20 Ah tem 960 Wh. As de lítio e LiFePO4 pesam menos que as de chumbo-ácido, que custam menos. O comparador já mostra essa conta."],
    ["Posso andar na chuva?", "Evite. Entrada de água e exposição à chuva que danifique bateria, motor, painel ou controlador não são cobertas pela garantia."],
    ["Quanto peso ela leva?", "De 150 a 300 kg, conforme o modelo, somando piloto, garupa e bagagem. As de maior capacidade são a VL-017, a VL-085 e a VL-086."]
  ];
  function rotina() {
    const km = +$("#km").value, b = $("#bud") ? +$("#bud").value : 1e9, nec = $$('[data-nec][aria-pressed="true"]').map((x) => x.dataset.nec);
    $("#kmO").textContent = `${km} km`; if ($("#bud")) $("#budO").textContent = brl(b);
    const l = M.filter((m) => m.preco <= b && nec.every((n) => m[n]) && m.autonomia >= km).sort((x, y) => x.preco - y.preco || y.autonomia - x.autonomia);
    $("#barras").innerHTML = l.length ? l.slice(0, 6).map((m) => `<a href="#/modelo/${m.id}"><img src="${foto(m)}" alt="" loading="lazy"><span><b>${m.nome}</b><small>${m.autonomia} km${L.mostrarPrecos ? ` · ${preco(m)}` : ""}</small></span><span class="barra"><i style="width:${m.autonomia / .8}%"></i><em style="left:calc(${km / .8}% - 3px)"></em></span></a>`).join("") + (l.length > 6 ? `<p class="leg">E mais ${l.length - 6} que também atendem. Mostrando as de menor preço.</p>` : "")
      : `<p class="lead">Nenhum modelo atende tudo isso com uma carga. Tente reduzir a distância${$("#bud") ? ", aumentar o valor" : ""} ou tirar um item.</p>`;
  }
  function economia() {
    const m = by[$("#eM").value], km = +$("#eK").value * 26, g = +$("#eG").value, a = km / 35 * g, b = km * (m.wh / 1000 / m.autonomia) * 1.15 * .95;
    $("#eKO").textContent = `${$("#eK").value} km`; $("#eGO").textContent = brl(g, 2); $("#eA").textContent = brl(a); $("#eB").textContent = brl(b); $("#eN").textContent = m.nome; $("#eR").textContent = brl(Math.round(a) - Math.round(b));
  }

  /* ---------- modelo ---------- */
  const itens = (m) => [m.cesto && "Cesto dianteiro", m.bau && "Baú traseiro", m.parabrisa && "Para-brisa", m.pedal && "Pedal", m.bagageiro && "Bagageiro frontal", ...(m.extras || [])].filter(Boolean);
  const bat = (m) => `${m.bateria ? m.bateria + ", " : ""}${m.volts} V ${m.ah} Ah`;
  const LIN = [["Preço", preco, (m) => -m.preco], ["Autonomia máxima", (m) => m.autTxt, (m) => m.autonomia], ["Motor", (m) => `${num(m.potencia)} W`, (m) => m.potencia], ["Velocidade máxima", (m) => `${m.velocidade} km/h`], ["Bateria", bat], ["Energia da bateria", (m) => `${num(m.wh)} Wh`, (m) => m.wh], ["Tempo de recarga", (m) => m.recarga, (m) => -parseInt(m.recarga)], ["Freios", (m) => m.freio], ["Suspensão", (m) => m.susp], ["Carga máxima", (m) => `${m.carga} kg`, (m) => m.carga], ["Peso", (m) => `${m.peso.toLocaleString("pt-BR")} kg`, (m) => -m.peso], ["Pneus", (m) => m.pneu], ["Dimensões (C × L × A)", (m) => m.dim || "Consultar"], ["Entre-eixos", (m) => `${num(m.eixos)} mm`], ["Carregador", (m) => m.carregador]];
  function modelo(m) {
    const sim = M.filter((x) => x !== m).sort((a, b) => (b.cat === m.cat) - (a.cat === m.cat) || Math.abs(a.preco - m.preco) - Math.abs(b.preco - m.preco)).slice(0, 3);
    return `<section class="ficha"><div class="wrap"><a class="volta lnk" href="#/modelos">Todos os modelos</a><div class="ficha__in"><div>${img(m, "")}</div>
      <div class="painel"><span class="cat">${sing[m.cat]}</span><h1>${m.nome}</h1><p class="lead">${esc(m.frase)}</p><p class="preco">${preco(m)}</p>
      <p class="cor-n">Cor: <b data-corn="${m.id}">${esc(corDe(m)[0])}</b></p>${bolas(m, "g")}
      <div class="acts">${btnW(m, "Quero esta no WhatsApp", "volt")}<button class="btn line" data-cmp="${m.id}">Comparar</button></div></div></div></div></section>
      <section class="sec"><div class="wrap"><h2>Ficha técnica</h2>${itens(m).length ? `<ul class="tem">${itens(m).map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
      <dl class="specs">${LIN.slice(1).map(([t, f]) => `<div><dt>${t}</dt><dd>${esc(f(m))}</dd></div>`).join("")}<div><dt>Níveis de velocidade</dt><dd>${m.niveis}</dd></div></dl></div></section>
      <section class="sec gray"><div class="wrap"><h2>Veja também</h2><div class="grid" style="margin-top:30px">${sim.map(card).join("")}</div></div></section>`;
  }

  /* ---------- comparar ---------- */
  function comparar() {
    const l = cmp.map((id) => by[id]), vagas = Math.max(2, Math.min(3, l.length + 1)), cols = [...Array(vagas)].map((_, i) => l[i]);
    const sel = (m, i) => `<select data-slot="${i}" aria-label="Modelo ${i + 1}"><option value="">${m ? "Remover" : "Escolher"}</option>${M.filter((x) => x === m || !cmp.includes(x.id)).map((x) => `<option value="${x.id}" ${x === m ? "selected" : ""}>${x.nome}</option>`).join("")}</select>`;
    const melhor = (g) => { if (!g || l.length < 2) return () => false; const v = l.map(g), mx = Math.max(...v); return v.every((x) => x === mx) ? () => false : (m) => m && g(m) === mx; };
    const linhas = [...LIN.filter(([t]) => L.mostrarPrecos || t !== "Preço"), ["Equipamentos", (m) => itens(m).join(", ") || "Nenhum listado"]];
    return `<section class="sec"><div class="wrap"><h1 style="font-size:clamp(32px,4.6vw,54px)">Compare lado a lado</h1><p class="lead">O fundo verde marca o melhor número de cada linha.</p>
      <div class="cmp"><table><thead><tr><th><span class="skip">Item</span></th>${cols.map((m, i) => `<th>${m ? `<a href="#/modelo/${m.id}">${img(m, "")}</a>${bolas(m)}` : ""}${sel(m, i)}</th>`).join("")}</tr></thead>
      <tbody>${l.length ? linhas.map(([t, f, g]) => { const w = melhor(g); return `<tr><th scope="row">${t}</th>${cols.map((m) => `<td class="${w(m) ? "top1" : ""}">${m ? esc(f(m)) : ""}</td>`).join("")}</tr>`; }).join("") : ""}</tbody></table></div>
      ${l.length > 1 ? `<div class="acts"><a class="btn dark" target="_blank" rel="noopener" href="${esc(vend ? `https://wa.me/?text=${encodeURIComponent(resumo(l))}` : wpp(resumo(l)))}">Enviar no WhatsApp</a><button class="btn line" data-copia>Copiar link</button>${vend ? '<a class="btn line" href="#/loja">Voltar aos modelos</a>' : ""}</div>` : `<p class="lead">Escolha ${l.length ? "mais um modelo" : "dois modelos"} para ver a comparação.</p>`}</div></section>`;
  }
  const link = () => location.href.split("#")[0] + cmpUrl();
  const resumo = (l) => `Comparação Voltek\n\n${l.map((m) => `*${m.nome}* ${preco(m)}\nAté ${m.autonomia} km, ${num(m.potencia)} W, carga de ${m.carga} kg`).join("\n\n")}\n\n${link()}`;

  /* ---------- modo vendedor (#/loja) ---------- */
  const loja = () => `<section class="sec gray" style="padding-top:34px;min-height:100vh"><div class="wrap"><h1 style="font-size:32px;margin-bottom:20px">Toque em até 3 modelos para comparar</h1><div class="vgrid">${M.map((m) => `<button data-cmp="${m.id}" aria-pressed="false">${img(m)}<b>${m.nome}</b>${preco(m)}<br>até ${m.autonomia} km · ${m.carga} kg</button>`).join("")}</div></div></section>`;

  /* ---------- garantia ---------- */
  const garantia = () => `<section class="sec"><div class="wrap"><div class="termo"><h1 style="font-size:clamp(32px,4.6vw,54px)">Garantia e assistência</h1><p class="lead">Resumo do termo Voltek. Garantia de 6 meses (180 dias) a partir da entrega, para defeito de fabricação em condições normais de uso, sem prejuízo dos seus direitos previstos em lei.</p>
    <h2>O que é coberto</h2><p>Bateria, motor, display/painel e controlador, depois da análise que confirme o defeito de fabricação.</p>
    <h2>Como acionar</h2><ol><li>Fale com o vendedor e envie fotos, vídeo mostrando a falha e o comprovante de compra.</li><li>O diagnóstico é feito a distância, por vídeo ou telefone.</li><li>Se for só uma peça, ela pode ser enviada com orientação remota para a troca.</li><li>Se não resolver e houver indício de defeito de fabricação, o vendedor autoriza o envio do produto para inspeção. Não envie sem autorização.</li></ol>
    <h2>No recebimento</h2><p>Grave a abertura da embalagem. Falta de componentes deve ser comunicada em até 7 dias, com vídeo da abertura, fotos e comprovantes.</p>
    <h2>O que não é coberto</h2><ul><li>Arranhões, colisões, quedas e outros danos causados por ação humana.</li><li>Entrada de água, chuva ou umidade que danifique bateria, motor, display, controlador ou unidade principal.</li><li>Instalação ou carregamento incorreto, sobrecarga e uso fora do manual.</li><li>Desmontagem, modificação ou reparo sem autorização.</li><li>Carregadores ou fontes fora da especificação.</li><li>Desgaste estético e desgaste natural de peças.</li><li>Componentes que não estão na lista de itens cobertos e outros casos em que a inspeção não confirme defeito de fabricação.</li></ul>
    <h2>Custos</h2><p>Quando o reparo não é coberto mas é possível, o vendedor pode oferecer assistência paga, com aprovação prévia do comprador. Se a inspeção apontar dano por ação humana, água, uso inadequado ou ausência de defeito de fabricação, os custos de inspeção, reparo, peças e transporte são do comprador.</p></div></div></section>`;

  /* ---------- rotas ---------- */
  function rota() {
    const [p, q] = (location.hash.slice(1) || "/").split("?"), par = new URLSearchParams(q), a = p.split("/").filter(Boolean);
    if (a[0] === "sair") { vend = false; return location.replace("#/"); }
    if (a[0] === "loja" || a[0] === "vendedor") vend = true;
    let html, ancora = "", tit = "";
    if (a[0] === "modelos") { html = catalogo("h1"); tit = "Modelos"; }
    else if (a[0] === "modelo" && by[a[1]]) { const m = by[a[1]], i = m.cores.findIndex((c) => c[1] === par.get("cor")); if (i >= 0) cor[m.id] = i; html = modelo(m); tit = m.nome; }
    else if (a[0] === "comparar") { if (par.get("m")) cmp = [...new Set(par.get("m").split(","))].filter((id) => by[id]).slice(0, 3); html = comparar(); tit = "Comparar"; }
    else if (a[0] === "garantia") { html = garantia(); tit = "Garantia"; }
    else if (a[0] === "loja" || a[0] === "vendedor") html = loja();
    else { html = inicio(); if (a[0] === "s") ancora = a[1]; }
    document.body.classList.toggle("vend", vend);
    main.innerHTML = html; document.title = `${tit ? tit + " · " : ""}Voltek · Motos e scooters elétricas`;
    if ($("#km")) { rotina(); economia(); $$("input[type=range]").forEach(trilho); }
    syncCmp();
    $$("#menu a").forEach((x) => x.classList.toggle("on", x.getAttribute("href") === "#" + p));
    const alvo = ancora && document.getElementById(ancora);
    if (alvo) alvo.scrollIntoView({ behavior: "instant" }); else scrollTo({ top: 0, behavior: "instant" });
  }
  const trilho = (r) => r.style.setProperty("--p", `${(r.value - r.min) / (r.max - r.min) * 100}%`);

  document.addEventListener("click", (e) => {
    const t = (s) => e.target.closest(s); let b;
    if ((b = t("[data-cor]"))) pintar(b.dataset.cor, +b.dataset.i);
    else if ((b = t("[data-cmp]"))) alterna(b.dataset.cmp);
    else if ((b = t("[data-hero]"))) { hi = +b.dataset.hero; $("#heroMoto").innerHTML = heroMoto(); $("#heroMoto .moto").classList.add("troca"); $$("[data-hero]").forEach((x) => x.setAttribute("aria-pressed", x === b)); }
    else if ((b = t("[data-cat]"))) { F.cat = b.dataset.cat; $$("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", x === b)); $("#grid").innerHTML = lista(); syncCmp(); }
    else if ((b = t("[data-nec]"))) { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); rotina(); }
    else if (t("[data-limpa]")) { cmp = []; syncCmp(); }
    else if (t("[data-copia]")) navigator.clipboard?.writeText(link()).then(() => toast("Link copiado"), () => toast("Não consegui copiar. Copie da barra do navegador."));
    else if ((b = t("#burger"))) b.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
    if (t("#menu a")) { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); if (t("a").getAttribute("href") === location.hash) rota(); }
  });
  document.addEventListener("input", (e) => {
    const id = e.target.id; if (e.target.type === "range") trilho(e.target);
    if (id === "km" || id === "bud") rotina(); if (["eM", "eK", "eG"].includes(id)) economia();
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "ord") { F.ord = e.target.value; $("#grid").innerHTML = lista(); syncCmp(); }
    if (e.target.dataset.slot) { const i = +e.target.dataset.slot, v = e.target.value; if (v) cmp[i] = v; else cmp.splice(i, 1); cmp = cmp.filter(Boolean); store("vt_cmp", cmp); history.replaceState(null, "", cmpUrl()); const y = scrollY; rota(); scrollTo({ top: y, behavior: "instant" }); }
  });

  /* contato do rodapé: só aparece o que estiver preenchido em data.js */
  $$("[data-wpp]").forEach((a) => (a.href = wpp(a.dataset.wpp)));
  $("#contato").insertAdjacentHTML("beforeend", `<a href="${wpp("Olá! Vim pelo site da Voltek.")}" target="_blank" rel="noopener">WhatsApp</a>${L.instagram ? `<a href="https://www.instagram.com/${esc(L.instagram)}/" target="_blank" rel="noopener">Instagram</a>` : ""}${L.mapsUrl ? `<a href="${esc(L.mapsUrl)}" target="_blank" rel="noopener">Como chegar</a>` : ""}${[L.endereco, L.cidade, L.horario].filter(Boolean).map((x) => `<p style="margin:6px 0">${esc(x)}</p>`).join("")}`);
  addEventListener("hashchange", rota); rota();
})();
