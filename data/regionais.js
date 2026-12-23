/* Lendas do Futebol Brasileiro — clubes fora dos 12 grandes, já pesquisados.
   Mesmo formato de grandes.js. Times que ainda dependem de confirmação de nomes e posições ficam pendentes;
   times que o clube não tem ídolos suficientes para preencher ficam como insuficientes. */
(function () {
  var POS = {
    "4-3-3": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MEI", "MEI", "PD", "ATA", "PE"],
    "4-2-4": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MEI", "PD", "ATA", "ATA", "PE"],
    "4-4-2": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "VOL", "MEI", "MEI", "ATA", "ATA"],
    "4-2-3-1": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "VOL", "PD", "MEI", "PE", "ATA"],
    "3-5-2": ["GOL", "ZAG", "ZAG", "ZAG", "LD", "VOL", "MEI", "MEI", "LE", "ATA", "ATA"],
    "3-4-2-1": ["GOL", "ZAG", "ZAG", "ZAG", "LD", "VOL", "VOL", "LE", "MEI", "MEI", "ATA"],
    "2-3-5": ["GOL", "ZAG", "ZAG", "VOL", "VOL", "VOL", "PD", "MEI", "ATA", "MEI", "PE"],
    "3-4-3": ["GOL", "ZAG", "ZAG", "ZAG", "MEI", "VOL", "VOL", "MEI", "PD", "ATA", "PE"]
  };
  function pair(x) { return typeof x === "string" ? [x, ""] : x; }
  function xi(nome, tecnico, cap, nomes, formacao) {
    formacao = formacao || "4-3-3";
    return { nome: nome, formacao: formacao, tecnico: pair(tecnico), cap: cap,
      jog: nomes.map(function (n, i) { var p = pair(n); return [p[0], POS[formacao][i], p[1]]; }) };
  }
  function pend(nome) { return { nome: nome, pendente: true }; }
  // também "pendente" para os laços que pulam times sem jogadores; a página mostra o aviso de insuficiente
  function insuf(nome) { return { nome: nome, insuficiente: true, pendente: true }; }
  var WIKI = "https://pt.wikipedia.org/wiki/";

  var R = {};

  R["portuguesa"] = { status: "revisao", fundacao: 1920,
    capitao: "Djalma Santos", capitaoNota: "Revelado pela Portuguesa, bicampeão mundial com a Seleção (1958 e 1962).",
    craques: [["Djalma Santos", "Bicampeão mundial e um dos maiores laterais da história."], ["Julinho Botelho", "Titular da Seleção na Copa de 1954 e ídolo também da Fiorentina."], ["Pinga", "Maior artilheiro do clube: 235 gols."]],
    times: [
      xi("Titular", ["Otto Glória", "Campeão paulista de 1973."], "Djalma Santos", [
        "Félix", "Djalma Santos", "Marinho Peres", "Ditão", "Zé Roberto",
        "Brandãozinho", ["Enéas", "171 gols."], "Dener", ["Julinho Botelho", "97 gols."], ["Pinga", "235 gols."], ["Ivair", "106 gols."]]),
      xi("Reserva", ["Candinho", "Vice-campeão brasileiro de 1996."], "Alexandre Gallo", [
        "Clemer", "Valmir", "Émerson", "Marcelo Miguel", "Roque",
        "Capitão", "Alexandre Gallo", "Caio", "Rodrigo Fabri", ["Leandro Amaral", "105 gols."], "Alex Alves"]),
      pend("Suplente 1"), pend("Suplente 2")
    ],
    outros: [["Zé Maria", "LD"], ["Jair Marinho", "LD"], ["Badeco", "VOL"], ["Basílio", "MEI"], ["Leivinha", "MEI"], ["Ipojucan", "MEI"], ["Edu Marangon", "MEI"], ["Servílio", "ATA"], ["Nininho", "ATA"], ["Evair", "ATA"], ["Ricardo Oliveira", "ATA"], ["Paulinho McLaren", "ATA"], ["Henrique Frade", "ATA"]],
    outrosTec: ["Candinho", "Cilinho", "Rubens Minelli", "Jair Picerni", "Zagallo"],
    fontes: [["Wikipédia: ídolos, artilheiros, treinadores e títulos", WIKI + "Associação_Portuguesa_de_Desportos"], ["Wikipédia: escalações das finais do Brasileiro de 1996", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1996_-_Série_A"], ["Wikipédia (inglês): Otto Glória, técnico da Portuguesa de 1973 a 1977", "https://en.wikipedia.org/wiki/Otto_Gl%C3%B3ria"]] };

  R["guarani"] = { status: "revisao", fundacao: 1911,
    capitao: "Édson", capitaoNota: "Capitão do título brasileiro de 1978, o primeiro de um clube do interior.",
    craques: [["Careca", "Gol do título brasileiro de 1978 e Bola de Prata em 1982."], ["Zenon", "Craque do meio-campo campeão brasileiro de 1978."], ["Amoroso", "Artilheiro e Bola de Ouro (melhor jogador) do Brasileiro de 1994."]],
    times: [
      xi("Titular", ["Carlos Alberto Silva", "Campeão brasileiro de 1978."], "Zenon", [
        "Neneca", "Mauro Cabeção", ["Amaral", "Bola de Prata em 1975."], ["Ricardo Rocha", "Bola de Prata em 1986."], "Miranda",
        "Zé Carlos", "Zenon", ["Djalminha", "Bola de Prata em 1993."], ["Amoroso", "Artilheiro e Bola de Ouro do Brasileiro de 1994."], ["Zuza", "Maior artilheiro: 221 gols."], ["Careca", "118 gols."]]),
      xi("Reserva", ["Carlos Gainete", "Vice-campeão brasileiro de 1986."], "Édson", [
        "Sérgio Neri", "Marco Antônio", "Fernando", ["Édson", "Capitão do título de 1978."], "Zé Mário",
        "Tosin", "Neto", "Marco Antônio Boiadeiro", ["João Paulo", "Bola de Prata em 1986."], "Evair", "Luizão"]),
      pend("Suplente 1"), pend("Suplente 2")
    ],
    outros: [["Gomes", "ZAG"], ["Valdir Carioca", "ZAG"], ["Júlio César", "ZAG"], ["Jorge Luís", "ZAG"], ["Renato", "MEI"], ["Jorge Mendonça", "MEI"], ["Tite", "MEI"], ["Capitão", "ATA"], ["Bozó", "ATA"], ["Catatau", "ATA"], ["Chiquinho Carioca", "ATA"], ["Nenê", "ATA"], ["Augusto", "ATA"], ["Zequinha", "ATA"], ["Fumagalli", "ATA"], ["Edmar", "ATA"]],
    outrosTec: [],
    fontes: [["Wikipédia: títulos, artilheiros e Bola de Prata", WIKI + "Guarani_Futebol_Clube"], ["Trivela: Guarani 100 anos", "https://trivela.com.br/sem-categoria/guarani-100-anos/"], ["Band: 48 anos do título brasileiro", "https://www.band.com.br/esportes/guarani-comemora-48-anos-do-historico-titulo-brasileiro"], ["Wikipédia: escalações das finais e Bola de Prata do Brasileiro de 1986", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1986"]] };

  R["ponte-preta"] = { status: "revisao", fundacao: 1900,
    capitao: "Oscar", capitaoNota: "Zagueiro revelado pela Ponte, Bola de Prata em 1977 e titular da Seleção nas Copas de 1978 e 1982.",
    craques: [["Dicá", "Maior artilheiro do clube: 155 gols."], ["Oscar", "Bola de Prata em 1977."], ["Carlos", "Goleiro Bola de Prata em 1980 e 1982."]],
    times: [
      xi("Titular", ["Cilinho", "Técnico com mais jogos pelo clube: 348."], "Oscar", [
        ["Carlos", "Bola de Prata em 1980 e 1982."], "Jair Picerni", ["Oscar", "Bola de Prata em 1977."], ["Polozzi", "Bola de Prata em 1977."], ["Odirlei", "Bola de Prata em 1978."],
        ["Zé Mário", "Bola de Prata em 1981."], ["Mineiro", "Bola de Prata em 2000."], ["Dicá", "155 gols."], ["Paulinho", "140 gols."], "Washington", ["William Pottker", "Bola de Prata em 2016."]]),
      xi("Reserva", ["Jorginho", "Vice-campeão da Copa Sul-Americana de 2013."], "Roberto", [
        "Roberto", "Artur", "César", "Diego Sacoman", "Uendel",
        "Fernando Bob", "Fellipe Bastos", "Elias", "Rildo", "Rui Rei", "Leonardo"]),
      insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Juninho", "ZAG"], ["Baraka", "VOL"], ["Osvaldo", "ATA"], ["Bibe", "ATA"], ["Nabor", "ATA"]],
    outrosTec: ["Nico", "Zé Duarte", "Gilson Kleina", "Marco Aurélio"],
    fontes: [["Wikipédia: artilheiros, técnicos e Bola de Prata", WIKI + "Associação_Atlética_Ponte_Preta"], ["Wikipédia (inglês): escalações das finais da Copa Sul-Americana de 2013", "https://en.wikipedia.org/wiki/2013_Copa_Sudamericana_finals"]] };

  R["sao-caetano"] = { status: "revisao", fundacao: 1989,
    capitao: "Russo", capitaoNota: "Capitão do time vice-campeão da Libertadores de 2002.",
    craques: [["Adhemar", "Artilheiro das campanhas do vice-campeonato brasileiro de 2000 e 2001."], ["Sílvio Luiz", "Goleiro titular dos vices brasileiros e da final da Libertadores de 2002."], ["Anaílson", "Meia titular na final da Libertadores de 2002."]],
    times: [
      xi("Titular", ["Jair Picerni", "Vice-campeão brasileiro (2000 e 2001) e da Libertadores (2002)."], "Russo", [
        "Sílvio Luiz", "Russo", "Daniel", "Dininho", "Rubens Cardoso",
        "Marcos Senna", "Adãozinho", "Anaílson", ["Aílton", "Gol na final da Libertadores de 2002."], "Adhemar", ["Somália", "Gol na final da Libertadores de 2002."]]),
      insuf("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Luciano", "GOL"], ["Serginho", "ZAG"], ["Marlon", "MEI"], ["Wágner", "MEI"], ["Robert", "ATA"]],
    outrosTec: ["Muricy Ramalho"],
    nota: "Clube fundado em 1989: tem ídolos para um time titular, mas não o bastante para as outras três seleções.",
    fontes: [["Wikipédia (inglês): escalações da final da Libertadores de 2002", "https://en.wikipedia.org/wiki/2002_Copa_Libertadores_finals"], ["Wikipédia: história e títulos", WIKI + "Associação_Desportiva_São_Caetano"]] };

  R["bragantino"] = { status: "revisao", fundacao: 1928,
    capitao: "Mauro Silva", capitaoNota: "Revelado no Bragantino, campeão paulista de 1990 e depois tetracampeão mundial com a Seleção (1994).",
    craques: [["Mauro Silva", "Campeão paulista de 1990 e vice brasileiro de 1991; tetracampeão mundial em 1994."], ["Claudinho", "Craque do Brasileiro de 2020 (prêmio da CBF), também revelação e artilheiro, com 18 gols."], ["Artur", "Ponta do time vice-campeão da Copa Sul-Americana de 2021."]],
    times: [
      xi("Titular", ["Vanderlei Luxemburgo", "Campeão paulista de 1990."], "Mauro Silva", [
        "Marcelo", "Gil Baiano", "Júnior", "Nei", "Biro-Biro",
        "Mauro Silva", "Alberto", "Mazinho", "Ivair", "Sílvio", "João Santos"]),
      xi("Reserva", ["Maurício Barbieri", "Vice-campeão da Copa Sul-Americana de 2021."], "Léo Ortiz", [
        "Cleiton", "Aderlan", "Fabrício Bruno", "Léo Ortiz", "Edimar",
        "Jadsom", "Bruno Praxedes", ["Claudinho", "Craque do Brasileiro de 2020."], "Artur", "Ytalo", "Helinho"]),
      insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Ronaldo Alfredo", "ATA"], ["Luís Müller", "ATA"], ["Franklin", "ATA"], ["Tomás Cuello", "MEI"], ["Luan Cândido", "LE"]],
    outrosTec: ["Carlos Alberto Parreira"],
    fontes: [["Wikipédia: escalações das finais do Brasileiro de 1991", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1991_-_Série_A"], ["Wikipédia (inglês): escalação da final da Copa Sul-Americana de 2021", "https://en.wikipedia.org/wiki/2021_Copa_Sudamericana_final"], ["Wikipédia (inglês): Prêmio Craque do Brasileirão", "https://en.wikipedia.org/wiki/Pr%C3%AAmio_Craque_do_Brasileir%C3%A3o"]] };

  /* ---------------- Rio de Janeiro ---------------- */
  R["bangu"] = { status: "revisao", fundacao: 1904,
    capitao: "Domingos da Guia", capitaoNota: "Revelado pelo Bangu, o \"Divino Mestre\" foi o maior zagueiro brasileiro da primeira metade do século XX.",
    craques: [["Zizinho", "Ídolo do clube e craque da Seleção na Copa de 1950."], ["Domingos da Guia", "O \"Divino Mestre\", revelado pelo clube."], ["Ladislau da Guia", "Maior artilheiro da história do clube: 229 gols em 333 jogos."]],
    times: [
      xi("Titular", ["Tim", "Campeão da International Soccer League de 1960."], "Domingos da Guia", [
        "Ubirajara Motta", "Fidélis", "Domingos da Guia", "Zózimo", ["Baby", "Bola de Prata em 1985."],
        ["Mário Marques", "Titular na final do Brasileiro de 1985."], "Zizinho", "Ademir da Guia",
        ["Paulo Borges", "Artilheiro do Carioca de 1966 e 1967."], ["Ladislau da Guia", "229 gols."], ["Marinho", "Bola de Ouro (melhor jogador) do Brasileiro de 1985."]]),
      pend("Reserva"), pend("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Gilmar", "GOL"], ["Márcio Nunes", "LD"], ["Jair", "ZAG"], ["Oliveira", "ZAG"], ["Israel", "MEI"], ["Lulinha", "MEI"], ["João Cláudio", "ATA"], ["Ado", "ATA"], ["Cláudio Adão", "ATA"], ["Cabralzinho", "ATA"], ["Aladim", "ATA"]],
    outrosTec: ["Moisés"],
    fontes: [["Wikipédia: ídolos, artilheiros, técnicos e títulos", WIKI + "Bangu_Atlético_Clube"], ["Wikipédia: final, Bola de Ouro e Bola de Prata do Brasileiro de 1985", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1985"]] };

  R["america-rj"] = { status: "revisao", fundacao: 1904,
    capitao: "Wilson Santos", capitaoNota: "Capitão do último título carioca do clube, em 1960.", craques: [["Luisinho", "Maior artilheiro da história do clube: 333 gols."], ["Edu", "Segundo maior artilheiro: 267 gols."], ["Danilo Alvim", "Craque do meio-campo na seleção do século do clube."]],
    times: [
      xi("Titular", ["Jorge Vieira", "Campeão carioca de 1960."], "", [
        "Pompéia", "Jorge", "Djalma Dias", "Alex", "Ivan",
        "Danilo Alvim", "Bráulio", ["Maneco", "227 gols."], ["Edu", "267 gols."], "Canário", ["Luisinho", "333 gols."]], "4-2-4"),
      pend("Reserva"), pend("Suplente 1"), pend("Suplente 2")
    ],
    outros: [["Ari", "GOL"], ["Wilson Santos", "VOL"], ["Sebastião Leônidas", "ZAG"], ["Amaro", "VOL"], ["João Carlos", "MEI"], ["Calazans", "ATA"], ["Nilo", "ATA"], ["Antoninho", "ATA"], ["Fontoura", "ATA"], ["Plácido", "ATA"], ["Carola", "ATA"], ["Chiquinho", "ATA"]],
    outrosTec: ["Gentil Cardoso", "Martim Francisco", "Dudu", "Edu Coimbra"],
    nota: "O time titular é a seleção do America do século XX, escolhida por torcedores ilustres do clube e publicada pelo Jornal do Brasil em 24 de janeiro de 2001.",
    fontes: [["Wikipédia: artilheiros, técnicos campeões, títulos e seleção do século XX (Jornal do Brasil, 2001)", WIKI + "America_Football_Club_(Rio_de_Janeiro)"], ["Trivela: os 60 anos do último título carioca", "https://trivela.com.br/brasil/os-60-anos-do-ultimo-titulo-carioca-do-america-surpreendente-campeao-que-superou-esquadroes-para-reviver-seus-dias-de-gloria/"]] };

  R["volta-redonda"] = { status: "revisao", fundacao: 1976,
    capitao: "", craques: [["Túlio Maravilha", "Artilheiro do Carioca de 2005, ano da Taça Guanabara."], ["Humberto", "Apontado como o maior artilheiro do clube (79 gols, dado ainda sem fonte confirmada)."], ["Bruno Barra", "Jogador com mais partidas pelo clube: 400 em 2025."]],
    times: [
      xi("Titular", ["Dário Lourenço", "Campeão da Taça Guanabara de 2005."], "", [
        ["Lugão", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Schneider", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Ailson", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Alemão", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Maciel", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."],
        ["Haroldo", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Jonílson", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Mário César", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Gláuber", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."],
        ["Humberto", "Titular na final da Taça Guanabara de 2005, o primeiro título de turno do clube."], ["Túlio Maravilha", "Artilheiro do Carioca de 2005, com 12 gols, e titular na final da Taça Guanabara."]], "4-4-2"),
      pend("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Sanchez", "LE"], ["Heliardo", "ATA"], ["Fábio", "ATA"], ["Tiago Amaral", "ATA"]],
    outrosTec: ["Rogério Corrêa"],
    nota: "Clube fundado em 1976. O Reserva pode sair do time campeão da Série C de 2024; os suplentes não têm nomes suficientes.",
    fontes: [["Tribuna PR: Volta Redonda campeão da Taça Guanabara de 2005 (escalação)", "https://www.tribunapr.com.br/esportes/volta-redonda-e-campeao-da-taca-guanabara/amp/"], ["Wikipédia: história, artilheiros e títulos", WIKI + "Volta_Redonda_Futebol_Clube"], ["Trivela: campeão da Série C de 2024", "https://trivela.com.br/brasil/volta-redonda-campeoes-serie-c-rio-de-janeiro/"]] };

  /* ---------------- Minas Gerais ---------------- */
  R["america-mg"] = { status: "revisao", fundacao: 1912,
    capitao: "Wellington Paulo", capitaoNota: "Capitão do título mineiro de 2001.",
    craques: [["Jair Bala", "Apontado como o maior ídolo do clube e campeão mineiro invicto em 1971."], ["Satyro Taboada", "Maior artilheiro da história do América."], ["Milagres", "Goleiro eleito pela torcida e segundo em número de jogos pelo clube."]],
    times: [
      xi("Titular", ["Givanildo Oliveira", "Campeão da Série B de 1997 e da Série C de 2009."], "Wellington Paulo", [
        ["Milagres", "Mais de 360 jogos pelo clube entre 1990 e 2001."], ["Danilo", "Lateral lançado pelo clube em 2009."], ["Wellington Paulo", "307 jogos e capitão do título mineiro de 2001."], ["Ricardo Evaristo", "279 jogos e titular na Série B de 1997."], ["Ronaldo Luiz", "Revelação do Campeonato Mineiro de 1988."], ["Gilberto Silva", "Campeão da Série B de 1997 e da Copa Sul-Minas de 2000."], ["Palhinha", "77 gols pelo clube."], ["Juca Show", "Destaque do time do Brasileirão de 1973."], ["Richarlison", "Eleito para o ataque pela torcida em 2022."], ["Satyro Taboada", "Maior artilheiro da história do clube."], ["Jair Bala", "Artilheiro do Mineiro em 1964 e 1971."]], "4-3-3"),
      xi("Reserva", ["Flávio Lopes", "Campeão da Copa Sul-Minas de 2000."], "", [
        ["Tonho", "325 jogos entre as décadas de 1940 e 1950."], ["Evanílson", "Revelado pelo clube nos anos 1990."], ["Vander", "Titular no título mineiro invicto de 1971."], ["Zé Horta", "Titular no título mineiro invicto de 1971."], ["Cláudio Mineiro", "Titular no título mineiro invicto de 1971."], ["Juninho", "Recordista de jogos, com mais de 400."], ["Pedro Omar", "Bola de Prata da Placar em 1973."], ["Zuca", "Mais de 70 gols pelo clube."], ["Amauri Horta", "Artilheiro do Mineiro de 1961 e campeão em 1971."], ["Euller", "79 gols e campeão mineiro de 1993."], ["Gunga", "109 gols em 153 jogos."]], "4-4-2"),
      xi("Suplente 1", ["Biju", "Campeão mineiro invicto em 1971."], "Boiadeiro", [
        ["Neneca", "Goleiro do time do Brasileirão de 1973."], ["Estevam", "304 jogos e campeão da Série B de 1997."], ["Gaia", "Mais de 360 jogos entre 1945 e 1958."], ["Luiz Carlos Marins", "273 jogos e campeão mineiro de 1993."], ["Marcos Paulo", "Campeão da Série B de 1997 e da Copa Sul-Minas de 2000."], ["Dirceu Alves", "Duas passagens e retorno no ano do título de 1971."], ["Pintado", "Campeão da Série B de 1997 e da Copa Sul-Minas de 2000."], ["Boiadeiro", "Capitão do título da Série B de 1997."], ["Irênio", "275 jogos e campeão da Série B de 1997."], ["Tupãzinho", "Artilheiro da Série B de 1997, com 13 gols."], ["Cândido", "15 gols no Brasileirão de 1973."]], "4-4-2"),
      insuf("Suplente 2")
    ],
    outros: [["Jardel", "GOL"], ["Dênis", "ZAG"], ["Dario Alegria", "ATA"], ["Fred", "ATA"], ["Éder", "ATA"], ["Petrônio", "ATA"], ["Gilberto", "GOL"], ["Nakazawa", "ZAG"], ["Marco Antônio Boiadeiro", "MEI"], ["Harvey", "ATA"], ["Alex Mineiro", "ATA"]],
    outrosTec: ["Orlando Fantoni"],
    nota: "O time titular é a seleção eleita pela torcida em 2022, nos 110 anos do clube. A história do América tem o decacampeonato mineiro de 1916 a 1925, dois títulos da Série B, em 1997 e 2017, a Série C de 2009 e a Copa Sul-Minas de 2000.",
    fontes: [["Wikipédia: revelações, artilheiros, mais jogos, títulos e escalação contra o Milan (1997)", WIKI + "América_Futebol_Clube_(Belo_Horizonte)"], ["Com Jair Bala e Richarlison, América apresenta seleção de todos os tempos", "https://www.otempo.com.br/sports/america/com-jair-bala-e-richarlison-america-apresenta-selecao-de-todos-os-tempos-1.2661343"], ["Torcedores e personalidades montam a seleção do América de todos os tempos", "https://www.mg.superesportes.com.br/app/noticias/especiais/america100/1,651,1,8/2012/05/01/noticia_america_mg,215948/torcedores-e-personalidades-montam-a-selecao-do-america-de-todos-os-tempos.shtml"], ["Acervo do Coelho: recordes", "https://web.archive.org/web/2023/http://acervodocoelho.com.br/recordes/"], ["Acervo do Coelho: era Mineirão", "https://web.archive.org/web/2023/http://acervodocoelho.com.br/1964-1979-era-mineirao/"], ["Acervo do Coelho: era Independência", "https://web.archive.org/web/2023/http://acervodocoelho.com.br/1990-2002-era-independencia/"], ["Futebol de Todos os Tempos: América-MG 1971", "http://ftt-futeboldetodosostempos.blogspot.com/2010/09/esquadrao-inesquecivel-america-mg-1971.html"], ["América Futebol Clube (Belo Horizonte), Wikipédia", "https://pt.wikipedia.org/wiki/América_Futebol_Clube_(Belo_Horizonte)"]] };


  /* ---------------- Rio Grande do Sul ---------------- */
  R["brasil-pelotas"] = { status: "revisao", fundacao: 1911,
    capitao: "", craques: [["Claudio Milar", "Maior ídolo da história do clube, com 111 gols."]],
    times: [
      xi("Titular", ["Rogério Zimmermann", "Apontado como o maior técnico da história do clube."], "", [
        ["João Luís", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Valdoir", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Silva", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Hélio", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Jorge Batata", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Doraci", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Lívio", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Andrezinho", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."], ["Júnior Brasília", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."],
        ["Claudio Milar", "Uruguaio, maior ídolo do clube: 111 gols."], ["Zezinho", "Titular na semifinal do Brasileiro de 1985, no 3º lugar do clube."]]),
      pend("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Eduardo Martini", "GOL"], ["Régis", "ZAG"], ["Fernando Cardozo", "ZAG"], ["Bira", "ATA"], ["Leandrão", "ATA"]],
    outrosTec: ["Walmir Louruz", "Luiz Felipe Scolari"],
    nota: "O Titular parte do time 3º colocado no Brasileiro de 1985, a melhor campanha de um clube do interior do Sul.",
    fontes: [["Wikipédia: ídolos, títulos e campanha de 1985", WIKI + "Grêmio_Esportivo_Brasil"]] };

  R["juventude"] = { status: "revisao", fundacao: 1913,
    capitao: "Flávio Campos", capitaoNota: "Capitão do Juventude no Campeonato Gaúcho invicto de 1998 e na Copa do Brasil de 1999.",
    craques: [["Lauro", "Recordista de jogos pelo Juventude, com mais de 500. Campeão da Série B de 1994, do Gaúcho de 1998 e da Copa do Brasil de 1999."], ["Mário Martini", "Maior artilheiro da história do Juventude, com 217 gols."], ["Flávio Campos", "Capitão dos títulos de 1998 e 1999. Fez dois gols no 3 a 1 sobre o Internacional, na final do Gaúcho de 1998."]],
    times: [
      xi("Titular", ["Valmir Louruz", "Campeão da Copa do Brasil de 1999."], "Flávio Campos", [
        ["Emerson", "Campeão da Copa do Brasil de 1999."], ["Itaqui", "Campeão da Série B de 1994."], ["Capone", "Cinco gols na Copa do Brasil de 1999."], ["Índio Alagoano", "Campeão em 1998 e 1999."], ["Dênis", "Campeão da Copa do Brasil de 1999."], ["Lauro", "Recordista de jogos pelo clube."], ["Flávio Campos", "Capitão em 1998 e 1999."], ["Alfredo Jaconi", "Dá nome ao estádio."], ["Mabília", "Campeão da Copa do Brasil de 1999."], ["Mário Martini", "Maior artilheiro do clube, 217 gols."], ["Lory Tonietto", "Artilheiro do Ca-Ju, 19 gols."]], "4-4-2"),
      xi("Reserva", ["Lori Sandri", "Campeão gaúcho invicto em 1998."], "", [
        ["Humberto", "Campeão gaúcho de 1998."], ["Marcos Teixeira", "Campeão da Copa do Brasil de 1999."], ["Picoli", "Campeão da Copa do Brasil de 1999."], ["Naldo", "Oito gols em 36 jogos."], ["Édson", "Campeão gaúcho de 1998."], ["Roberto", "Campeão da Copa do Brasil de 1999."], ["Galeano", "Gol do título da Série B de 1994."], ["Wallace", "Dois gols na Libertadores de 2000."], ["Renato Cajá", "Três gols no jogo do acesso de 2019."], ["Maurílio", "Campeão em 1998 e 1999."], ["Mário Maguila", "34 gols em 1994."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Márcio Mixirica", "ATA"], ["Sandro Sotilli", "ATA"], ["Everaldo", "LE"], ["Thiago Silva", "ZAG"], ["Dante", "ZAG"], ["Sandro Fonseca", "MEI"], ["Marcão", "VOL"], ["Borges Neto", "LD"], ["Rodrigo Gral", "ATA"]],
    outrosTec: ["Heron Ferreira", "Ivo Wortmann"],
    nota: "Campeão da Série B de 1994, do Gaúcho invicto de 1998 e da Copa do Brasil de 1999. Não achamos votação de torcida ou imprensa: a escolha parte de um onze publicado pelo Bola Clássica e das campanhas de 1994 a 1999.",
    fontes: [["Soccerway: o dia em que o Juventude conquistou a Copa do Brasil de 1999", "https://br.soccerway.com/noticias/futebol-copa-do-brasil-flashback-o-dia-em-que-o-juventude-frustrou-os-planos-do-bota-e-conquistou-a-copa-do-brasil/GzLFfk1S"], ["Juventude de Todos os Tempos (Bola Clássica)", "https://bolaclassica.wordpress.com/2023/06/01/juventude-de-todos-os-tempos/"], ["Esquadrão Imortal: Juventude 1998-1999 (Imortais do Futebol)", "https://imortaisdofutebol.com/2019/06/18/esquadrao-imortal-juventude-1998-1999"], ["O que aconteceu com os campeões da Copa do Brasil de 1999 (Última Divisão)", "https://www.ultimadivisao.com.br/copa-do-brasil-o-que-aconteceu-com-os-campeoes-do-juventude-de-1999/"], ["História, ídolos e conquistas: os 100 anos do Juventude (Última Divisão)", "https://www.ultimadivisao.com.br/historia-idolos-e-conquistas-os-100-anos-do-juventude/"], ["Copa do Brasil 1999, fichas das finais (RSSSF)", "https://rsssf.org/tablesb/brazcup99.html"], ["Por onde anda Itaqui (Lance!)", "https://www.lance.com.br/lancepedia/por-onde-anda-itaqui-gremio-juventude.html"], ["Mário Maguila relembra gols pelo Juventude (Pioneiro)", "https://gauchazh.clicrbs.com.br/pioneiro/esportes/noticia/2013/06/mario-maguila-relembra-historias-e-gols-da-sua-passagem-pelo-juventude-4179556.html"], ["Juventude campeão da Série B de 1994 (O Curioso do Futebol)", "https://www.ocuriosodofutebol.com.br/2019/11/juventude-campeao-da-serie-b-de-1994-o.html"], ["Linha do Tempo (site do Juventude)", "https://www.juventude.com.br/linha-do-tempo"], ["Ca-Ju (Wikipédia)", "https://pt.wikipedia.org/wiki/Ca-Ju"]] };

  R["caxias"] = { status: "revisao", fundacao: 1935,
    capitao: "",
    craques: [["Washington", "Formado no clube, onde se profissionalizou em 1993. Foi vice-artilheiro da Série C de 1995."], ["Gil Baiano", "Meia campeão gaúcho de 2000, abriu o placar no 3 a 0 da primeira final."], ["Gilmar Dal Pozzo", "Goleiro do título de 2000, não sofreu gol nas duas partidas da final."]],
    times: [
      xi("Titular", ["Tite", "Campeão gaúcho de 2000."], "", [
        ["Gilmar Dal Pozzo", "Campeão gaúcho de 2000, sem sofrer gol na final."], ["Jairo Santos", "Campeão gaúcho de 2000."], ["Émerson", "Campeão gaúcho de 2000."], ["Paulo Turra", "Campeão gaúcho de 2000, depois foi para o Palmeiras."], ["Sandro Neves", "Campeão gaúcho de 2000."], ["Ivair", "Campeão gaúcho de 2000, fez gol na primeira final."], ["Titi", "Campeão gaúcho de 2000."], ["Gil Baiano", "Campeão gaúcho de 2000, fez gol na primeira final."], ["Márcio Hahn", "Campeão gaúcho de 2000, fez gol na primeira final."], ["Washington", "Formado no clube, 11 gols na Série C de 1998."], ["Adão", "Campeão gaúcho de 2000."]], "4-4-2"),
      pend("Reserva"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Bagatini", "GOL"], ["Felipão", "ZAG"], ["Jajá", "PD"], ["Maurício", "MEI"]],
    outrosTec: [],
    nota: "O maior título é o Gauchão de 2000, vencido sobre o Grêmio com Tite no banco. A seleção parte do time daquela final e recebe Washington, centroavante formado no clube.",
    fontes: [["Lance: Gilmar Dal Pozzo relembra o título de 2000 (arquivo)", "https://web.archive.org/web/20230412034433/https://www.lance.com.br/futebol-nacional/gilmar-dal-pozzo-relembra-historico-titulo-do-caxias-contra-gremio-de-ronaldinho-gaucho.html"], ["Caxias tenta repetir feito do time de Tite que bateu o Grêmio de Ronaldinho", "https://www.jornaldocomercio.com/esportes/2020/08/753759-caxias-tenta-repetir-feito-do-time-de-tite-que-bateu-o-gremio-de-ronaldinho.html"], ["Campeonato Gaúcho de 2000", "https://pt.wikipedia.org/wiki/Campeonato_Gaúcho_de_Futebol_de_2000_-_Série_A"], ["Sociedade Esportiva e Recreativa Caxias do Sul", "https://pt.wikipedia.org/wiki/Sociedade_Esportiva_e_Recreativa_Caxias_do_Sul"], ["Washington Stecanela Cerqueira", "https://pt.wikipedia.org/wiki/Washington_Stecanela_Cerqueira"], ["S.E.R. Caxias, Guia de Caxias do Sul", "https://www.guiadecaxiasdosul.com/empresa/outros-atrativos-urbano/s-e-r-caxias-2621"], ["Bagatini, o goleiro de 1001 utilidades", "https://tardesdepacaembu.wordpress.com/2020/03/28/bagatini-o-goleiro-de-1001-utilidades/"]] };

  /* ---------------- Santa Catarina ---------------- */
  R["criciuma"] = { status: "revisao", fundacao: 1947,
    capitao: "Itá", capitaoNota: "Usava a braçadeira na Copa do Brasil de 1991.",
    craques: [["Vanderlei", "Maior artilheiro e recordista de jogos do clube nas contas do Meu Time na Rede, com 84 gols em 431 partidas."], ["Itá", "Capitão do título da Copa do Brasil de 1991, com 385 jogos na lateral esquerda."], ["Soares", "Centroavante de 82 gols, segundo maior artilheiro do clube e campeão da Copa do Brasil."]],
    times: [
      xi("Titular", ["Luiz Felipe Scolari", "Campeão da Copa do Brasil de 1991."], "Itá", [
        ["Alexandre", "302 jogos entre 1989 e 1998."], ["Paulo Baier", "42 gols em 173 jogos."], ["Vilmar", "296 jogos de 1989 a 1994."], ["Luciano", "282 jogos, Séries B e C."], ["Itá", "385 jogos, capitão em 1991."], ["Roberto Cavalo", "298 jogos e 19 gols."], ["Grizzo", "48 gols em 233 jogos."], ["Gelson", "278 jogos de 1989 a 1996."], ["Vanderlei", "84 gols em 431 jogos."], ["Soares", "82 gols em 271 jogos."], ["Jairo Lenzi", "51 gols, cinco na Libertadores."]], "4-3-3"),
      xi("Reserva", ["Edson Gaúcho", "Campeão da Série B de 2002."], "", [
        ["Fabiano", "296 jogos, Séries B e C."], ["Sarandí", "373 jogos, campeão em 1991."], ["Wilson", "426 jogos de 1987 a 1999."], ["Sílvio Criciúma", "279 jogos em duas passagens."], ["Marcelo Hermes", "225 jogos desde 2022."], ["Paulo da Pinta", "265 jogos e 23 gols."], ["Carlos Alberto", "208 jogos, campeão em 1986."], ["Douglas", "Campeão das Séries B e C."], ["Mabília", "Eleito na enquete de 2016."], ["Zé Carlos", "27 gols na Série B de 2012."], ["Jorge Veras", "64 gols em 182 jogos."]], "4-4-2"),
      xi("Suplente 1", ["Cláudio Tencati", "Bicampeão catarinense em 2023 e 2024."], "", [
        ["Luiz", "244 jogos de 2014 a 2019."], ["Claudinho", "Campeão em 2023 e 2024."], ["Rodrigo", "271 jogos desde 2021."], ["Silvio Laguna", "205 jogos, campeão em 1986."], ["Marlon", "186 jogos, campeão em 2013."], ["Barreto", "204 jogos em duas passagens."], ["Serrano", "183 jogos de 1978 a 1984."], ["Fellipe Mateus", "240 jogos desde 2021."], ["Dejair", "49 gols em 139 jogos."], ["Edemílson", "59 gols em 262 jogos."], ["Mahicon Librelato", "42 gols em 76 jogos."]], "4-4-2"),
      insuf("Suplente 2")
    ],
    outros: [["Altair", "ZAG"], ["Evandro", "ZAG"], ["Zé Roberto", "MEI"], ["Luiz Carlos Oliveira", "MEI"], ["Paulo César", "MEI"], ["Athos", "MEI"], ["Laerte", "ATA"], ["Delmer", "ATA"], ["Lucca", "ATA"], ["Ademir Patrício", "ATA"], ["Roberto", "GOL"], ["Álvaro", "LE"], ["Jairo Santos", "LD"]],
    outrosTec: ["Levir Culpi", "Lori Sandri", "Gonzaga Milioli"],
    nota: "Campeão da Copa do Brasil de 1991, da Série B de 2002 e da Série C de 2006, com doze estaduais na conta que inclui 1968, ainda como Comerciário. O Titular parte da enquete de 2016 com torcedores. As marcas vêm de um levantamento que começa em 1978.",
    fontes: [["Wikipédia: escalações das finais da Copa do Brasil de 1991", WIKI + "Copa_do_Brasil_de_Futebol_1991_-_Final"], ["Enquete: o Criciúma de todos os tempos (2016)", "http://gilbertocustodio.blogspot.com/2016/05/finalizado-o-criciuma-de-todos-os.html"], ["Meu Time na Rede: quem mais jogou pelo Criciúma", "https://www.meutimenarede.com.br/jogadores/atuando-pelo-criciuma/ordenacao:jogos"], ["Meu Time na Rede: artilheiros do Criciúma", "https://www.meutimenarede.com.br/jogadores/atuando-pelo-criciuma/ordenacao:gols"], ["Trivela: 30 anos da Copa do Brasil do Criciúma", "https://trivela.com.br/brasil/copa-do-brasil/ha-30-anos-o-criciuma-se-sagrava-campeao-e-escrevia-uma-das-historias-mais-fantasticas-da-copa-do-brasil/"], ["ND Mais: jogadores que marcaram a história do Tigre", "https://ndmais.com.br/futebol/criciuma-73-anos-confira-alguns-registros-e-jogadores-que-marcaram-historia-no-tigre/"], ["Meu Tigrão: os 10 maiores ídolos do Criciúma", "https://meutigrao.com.br/os-10-maiores-idolos-de-toda-a-historia-do-criciuma/"], ["Tribuna do Paraná: Criciúma campeão da Série B de 2002", "https://www.tribunapr.com.br/noticias/criciuma-goleia-o-fortaleza-e-e-campeao-brasileiro-da-serie-b/"], ["Criciúma: bicampeão no centenário do Catarinense (2024)", "https://www.criciuma.com.br/noticias/o-clube/tigre-e-bicampeao-no-centenario-do-campeonato-catarinense"]] };

  R["chapecoense"] = { status: "revisao", fundacao: 1973,
    capitao: "Cléber Santana", capitaoNota: "Capitão na final do Catarinense de 2016.",
    craques: [["Bruno Rangel", "Maior artilheiro da história do clube, com 81 gols."], ["Danilo", "Goleiro de 152 jogos, escolhido pela torcida para representar a Sul-Americana de 2016."], ["Índio", "Autor de 62 gols entre 1995 e 1997, campeão catarinense em 1996."]],
    times: [
      xi("Titular", ["Caio Júnior", "Levou o time à final da Sul-Americana de 2016."], "Cléber Santana", [
        ["Danilo", "152 jogos, símbolo de 2016."], ["Apodi", "138 jogos pelo clube."], ["Rafael Lima", "Mais de 200 jogos pelo clube."], ["Thiego", "Titular em 2016."], ["Dener", "119 jogos, titular em 2016."], ["Janga", "Campeão do primeiro título, em 1977."], ["Neném", "Recordista, com 305 jogos."], ["Cléber Santana", "Capitão do título de 2016."], ["Athos", "Eleito pelo acesso de 2012."], ["Bruno Rangel", "Maior artilheiro, 81 gols."], ["Índio", "62 gols entre 1995 e 1997."]], "4-4-2"),
      xi("Reserva", ["Umberto Louzer", "Campeão catarinense e da Série B de 2020."], "Alan Ruschel", [
        ["Nivaldo", "298 jogos, campeão em 2007."], ["Gimenez", "Campeão catarinense em 2016."], ["Neto", "Titular nas semifinais de 2016."], ["Luiz Otávio", "75 jogos, campeão da Série B."], ["Alan Ruschel", "Capitão em 2020."], ["Josimar", "Titular no título de 2016."], ["Gil", "Titular no título de 2016."], ["Cadu Gaúcho", "Eleito pelo acesso de 2009."], ["João Carlos Maringá", "Campeão catarinense em 1996."], ["Wellington Paulista", "Eleito pelo título de 2017."], ["Anselmo Ramon", "Gol do título da Série B."]], "4-4-2"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["João Ricardo", "GOL"], ["Fabiano", "LD"], ["Douglas Grolli", "ZAG"], ["Itá", "LE"], ["Matheus Biteco", "VOL"], ["Wanderson", "VOL"], ["Elicarlos", "VOL"], ["Aloísio", "ATA"], ["Ananias", "ATA"], ["Tiaguinho", "ATA"], ["Paulo Rink", "ATA"], ["Rodrigo Gral", "ATA"], ["Perotti", "ATA"], ["Leandro Pereira", "ATA"], ["Follmann", "GOL"], ["Sérgio Manoel", "MEI"], ["Kempes", "ATA"], ["Lucas Gomes", "ATA"]],
    outrosTec: ["Gilmar Dal Pozzo", "Guto Ferreira", "Vagner Mancini", "Mauro Ovelha", "Agenor Piccinin", "Edgar Ferreira"],
    nota: "Sete títulos catarinenses, entre 1977 e 2020, a Série B de 2020 e a Copa Sul-Americana de 2016, atribuída ao clube depois do acidente aéreo de 29 de novembro, que matou 71 pessoas antes da final. A escolha parte da Seleção Cinquentenária, votada pela torcida em 2023, e das marcas de jogos e gols.",
    fontes: [["O Imparcial: escalação da semifinal de ida contra o San Lorenzo (2016)", "https://oimparcial.com.br/esportes/2016/11/chapecoense-arranca-empate-com-o-san-lorenzo-na-argentina/"], ["Gazeta Esportiva: a classificação para a final de 2016", "https://www.gazetaesportiva.com/?p=2387600"], ["ClicRDC: a Seleção Cinquentenária da Chapecoense (2023)", "https://clicrdc.com.br/siga-chape/selecao-cinquentenaria-chapecoense-divulga-time-de-atletas-que-marcaram-epoca-no-clube/"], ["Wikipédia: Associação Chapecoense de Futebol", "https://pt.wikipedia.org/wiki/Associa%C3%A7%C3%A3o_Chapecoense_de_Futebol"], ["Wikipédia: final do Catarinense de 2016", "https://pt.wikipedia.org/wiki/Final_do_Campeonato_Catarinense_de_Futebol_de_2016"], ["Gazeta Esportiva: a saída de Rafael Lima", "https://www.gazetaesportiva.com/times/chapecoense/apos-cinco-temporadas-zagueiro-rafael-lima-deixa-chapecoense/"], ["Terra: a saída de Athos em 2013", "https://www.terra.com.br/esportes/futebol/em-carta-aberta-athos-expoe-insatisfacao-por-deixar-chapecoense,945f6350c0eb2410VgnCLD2000000ec6eb0aRCRD.html"], ["Meu Time na Rede: Criciúma x Chapecoense de 1996", "https://www.meutimenarede.com.br/partidas/1107/campeonato-catarinense-1-divisao/1996-06-22/criciuma-0-x-2-chapecoense-sc"], ["Ficha do jogo do título da Série B de 2020", "https://fichadojogo.wordpress.com/2021/01/30/chapecoense-3-x-1-confianca/"], ["ND Mais: Janga, campeão de 1977", "https://ndmais.com.br/futebol-catarinense/chapecoense/idolo-do-primeiro-titulo-da-chape-janga-vende-cachorro-quente-de-sucesso-na-arena-conda/"], ["Lance: Índio, campeão de 1996", "https://www.lance.com.br/chapecoense/idolo-chape-indio-diz-fama-internacional-interrompida-uma-forma-triste.html"], ["ND Mais: os 50 anos da Chapecoense", "https://ndmais.com.br/futebol/chapecoense-chega-aos-50-anos-com-trajetoria-de-paixao-e-conquistas/"], ["CBF: dez anos do acidente aéreo", "https://www.cbf.com.br/a-cbf/noticias/por-dentro-cbf-noticias/a/10-anos-do-acidente-aereo-da-chapecoense"]] };

  R["figueirense"] = { status: "revisao", fundacao: 1921,
    capitao: "Clebão", capitaoNota: "Capitão nos estaduais de 2003 e 2004, segundo o clube.",
    craques: [["Fernandes", "Maior artilheiro do clube, com 108 gols em 403 jogos entre 1999 e 2012."], ["Pinga", "Recordista de partidas, com 483 jogos, campeão estadual em 1972 e 1974."], ["Albeneir", "Centroavante de 93 gols em 221 jogos, eleito para a Seleção do Centenário."]],
    times: [
      xi("Titular", ["Lauro Búrigo", "Recordista, com 373 jogos no comando."], "Clebão", [
        ["Wilson", "Goleiro com mais jogos pelo clube."], ["Clebão", "Capitão em 2003 e 2004."], ["Márcio Goiano", "Capitão do estadual de 2002."], ["Chicão", "Campeão estadual em 2006."], ["Pinga", "Recordista, com 483 jogos."], ["Jeovânio", "Campeão em 2003 e 2004."], ["Fernandes", "Maior artilheiro, 108 gols."], ["Balduíno", "335 jogos e 75 clássicos."], ["Casagrande", "430 jogos, de 1973 a 1982."], ["Edmundo", "15 gols em 31 jogos em 2005."], ["Albeneir", "93 gols em 221 jogos."]], "3-5-2"),
      xi("Reserva", ["Jorge Ferreira", "Campeão em 1972 e segundo em jogos, com 220."], "Sérgio Lopes", [
        ["Edson Bastos", "208 jogos de 2000 a 2005."], ["Paulo Sérgio", "221 jogos de 2002 a 2005."], ["Reginaldo", "236 jogos de 1979 a 1983."], ["Adaírton", "234 jogos em três passagens."], ["Filipe Luís", "Revelado no clube, estreou em 2003."], ["Sérgio Lopes", "Capitão do título de 1974."], ["Cleiton Xavier", "Capitão do estadual de 2008."], ["Roberto Firmino", "Destaque da Série B de 2010."], ["Marcos", "57 gols em 171 jogos."], ["Ivo", "66 gols em 86 jogos."], ["Calico", "Seis estaduais e 94 gols."]], "4-3-3"),
      xi("Suplente 1", ["Abel Ribeiro", "Campeão catarinense em 1999, com 120 jogos."], "Jaílson", [
        ["Peçanha", "304 jogos em duas passagens."], ["Almir", "217 jogos de 1981 a 1986."], ["Jaílson", "Capitão do título de 1972."], ["Nelson", "Candidato à zaga do Centenário."], ["André Santos", "Vice da Copa do Brasil de 2007."], ["Marcinho Guerreiro", "Candidato a volante do Centenário."], ["Edison", "54 gols em 206 jogos."], ["Caco", "236 jogos de 1970 a 1976."], ["Sebinho", "205 jogos de 1976 a 1982."], ["Aldrovani", "62 gols em 104 jogos."], ["Marquinhos", "229 jogos de 1979 a 1983."]], "4-3-3"),
      insuf("Suplente 2")
    ],
    outros: [["Felipe Santana", "ZAG"], ["Vinícius", "ZAG"], ["Diogo", "LD"], ["Edson", "VOL"], ["Henrique", "VOL"], ["Ruy", "MEI"], ["Victor Simões", "ATA"], ["Vanusa", "VOL"], ["Gilmar Serafim", "MEI"], ["Moacir", "MEI"], ["Biro-Biro", "MEI"], ["Ronaldo", "PE"], ["Augusto", "ATA"], ["Genílson", "ATA"], ["Carlinhos", "ZAG"], ["Anderson Luís", "LD"]],
    outrosTec: ["Adilson Batista", "Nelson Garcia", "Dorival Júnior"],
    nota: "Dezoito títulos catarinenses, o primeiro em 1932 e o mais recente em 2018, e vice da Copa do Brasil de 2007. O Titular tem dez nomes da Seleção do Centenário, eleita em 2021 pelo público do ND Mais. Chicão, a cinco votos da zaga eleita, completa o time de três zagueiros.",
    fontes: [["Wikipédia: escalações das finais da Copa do Brasil de 2007", WIKI + "Copa_do_Brasil_de_Futebol_2007_-_Final"], ["ND Mais: a Seleção do Centenário do Figueirense (2021)", "https://ndmais.com.br/futebol-catarinense/confira-a-selecao-do-centenario-do-figueirense-eleita-pela-audiencia-do-nd"], ["ND Mais: os 22 jogadores que mais vestiram a camisa", "https://ndmais.com.br/futebol/os-22-jogadores-que-mais-vestiram-a-camisa-do-figueirense-veja-a-lista/"], ["ND Mais: números dos 100 anos do Figueirense", "https://ndmais.com.br/futebol/centenario-do-figueirense-confira-numeros-dos-100-anos-de-historia/"], ["ND Mais: seleção do Figueirense de todos os tempos, por um colunista", "https://ndmais.com.br/futebol/video-a-minha-selecao-do-figueirense-de-todos-os-tempos/"], ["NSC Total: seleção do Figueirense nos 101 anos", "https://www.nsctotal.com.br/?p=2507963"], ["Figueirense: homenagem aos campeões do centenário", "https://figueirense.com.br/homenagens-campeoes-do-centenario/"], ["Figueirense: o título estadual de 2003", "https://figueirense.com.br/memoria-alvinegra-conquista-do-12o-titulo-estadual-completa-16-anos/"], ["NSC Total: a carreira de Albeneir", "https://www.nsctotal.com.br/?p=6871269"], ["Federação Catarinense: campeões e vices", "https://fcf.com.br/departamento-de-competicoes/campeoes-e-vice-campeoes/"]] };

  R["avai"] = { status: "revisao", fundacao: 1923,
    capitao: "", craques: [["Zenon", "Revelado no clube e escolhido para a seleção histórica de 1998."], ["Saul", "Atacante dos títulos catarinenses dos anos 1940 e da seleção histórica."], ["Adolfinho", "Goleiro dos títulos dos anos 1940 e da seleção histórica."]],
    times: [
      xi("Titular", ["Roberto Cavalo", "Campeão da Série C de 1998, título nacional do clube."], "", [
        ["Adolfinho", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Loló", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Fateco", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Veneza", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Procópio", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Beck", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Bráulio", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Zenon", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Felipinho", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Saul", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."], ["Nizeta", "Escolhido para a seleção histórica do clube (votação de torcedores e jornalistas, 1998)."]], "2-3-5"),
      xi("Reserva", ["Silas", "Campeão catarinense de 2009."], "", [
        ["Eduardo Martini", "Titular no título catarinense de 2009."], ["Ferdinando", "Titular no título catarinense de 2009."], ["Turatto", "Titular no título catarinense de 2009."], ["Émerson", "Titular no título catarinense de 2009."], ["Uendel", "Titular no título catarinense de 2009."], ["Marcus Winícius", "Titular no título catarinense de 2009."], ["Léo Gago", "Titular no título catarinense de 2009."], ["Marquinhos Santos", "Titular no título catarinense de 2009."], ["Caio", "Titular no título catarinense de 2009."], ["Evando", "Titular no título catarinense de 2009."], ["William", "Titular no título catarinense de 2009."]], "4-4-2"),
      insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Chocolate", "ZAG"], ["Tião", "ATA"], ["Dão", "ATA"]],
    outrosTec: ["Péricles Chamusca", "Luiz Gonzaga Milioli", "Sérgio Lopes"],
    nota: "O Titular é a seleção histórica do clube, escolhida por torcedores e jornalistas em 1998; as posições seguem a ordem clássica da lista (goleiro, zagueiros, linha média e ataque).",
    fontes: [["Wikipédia: seleção histórica, títulos e escalações dos times campeões", WIKI + "Avaí_Futebol_Clube"]] };

  R["joinville"] = { status: "revisao", fundacao: 1976,
    capitao: "Nardela", capitaoNota: "Capitão do time octacampeão catarinense em 1985.",
    craques: [["Nardela", "680 jogos e 130 gols, capitão do time do octacampeonato."], ["Lima", "Maior artilheiro da história do clube, com 140 gols, e campeão da Série C de 2011."], ["Ivan", "Goleiro campeão da Série C de 2011 e da Série B de 2014."]],
    times: [
      xi("Titular", ["Hemerson Maria", "Campeão da Série B de 2014 e técnico com mais jogos no clube."], "Nardela", [
        ["Ivan", "Campeão da Série C de 2011 e da Série B de 2014."], ["Alfinete", "Octacampeão catarinense em 1985."], ["Leandro", "Octacampeão catarinense em 1985."], ["Léo", "Octacampeão catarinense em 1985."], ["Jacenir", "Octacampeão catarinense em 1985."], ["Ricardo", "Octacampeão catarinense em 1985."], ["Nardela", "680 jogos e 130 gols pelo clube."], ["João Carlos Maringá", "Fez gol na final do Catarinense de 1985."], ["Geraldo Pereira", "Octacampeão em 1985, deu o passe para o segundo gol da final."], ["Lima", "Maior artilheiro do clube, com 140 gols."], ["Paulo Egídio", "Fez gol na final do Catarinense de 1985."]], "4-3-3"),
      xi("Reserva", ["João Francisco", "Campeão catarinense de 1985, no título do octa."], "Osni Fontan", [
        ["Marcão", "Goleiro do clube de 1999 a 2005."], ["Edson Ratinho", "Campeão da Série B de 2014."], ["Vagner Bacharel", "Tricampeão catarinense de 1978 a 1980."], ["Bruno Aguiar", "Campeão da Série B de 2014."], ["Rogério", "Campeão da Série B de 2014."], ["Naldo", "Campeão da Série B de 2014."], ["Anselmo", "Campeão da Série B de 2014."], ["Marcelo Costa", "Campeão da Série B de 2014."], ["Osni Fontan", "Primeiro capitão e primeiro camisa 10 do clube."], ["Zé Carlos Paulista", "84 gols em três anos, tricampeão de 1980 a 1982."], ["Edigar Junio", "Campeão da Série B de 2014."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Walter", "GOL"], ["Guti", "ZAG"], ["Everton", "MEI"], ["Wagner", "ATA"], ["Fernando Viana", "ATA"], ["Jael", "ATA"]],
    outrosTec: ["Alcino Simas", "Arturzinho"],
    nota: "Octacampeão catarinense de 1978 a 1985, campeão da Série C de 2011 e da Série B de 2014. A seleção junta o time do octa aos nomes dos dois títulos nacionais e aos maiores artilheiros.",
    fontes: [["Wikipédia: ídolos, artilheiros e títulos", WIKI + "Joinville_Esporte_Clube"], ["Joinville Esporte Clube", "https://pt.wikipedia.org/wiki/Joinville_Esporte_Clube"], ["JEC 40 anos: o orgulho de torcer para o único time octacampeão em Santa Catarina", "https://ndmais.com.br/esportes/jec-40-anos-o-orgulho-de-torcer-para-o-unico-time-octacampeao-em-santa-catarina/"], ["30 anos do Octa: o histórico 2 a 0 de 1985", "https://ndmais.com.br/esportes/o-historico-2-a-0-de-1985/"], ["Invasão também aconteceu no Octa em 1985", "https://esportejoinville.com.br/torcida-do-joinville-esgota-carga-de-ingressos-para-jogo-contra-o-barra-invasao-tambem-aconteceu-no-octa-em-1985/"], ["JEC 40 anos: Nardela, o eterno ídolo de uma geração avassaladora", "https://ndmais.com.br/futebol/jec-40-anos-nardela-o-eterno-idolo-de-uma-geracao-avassaladora/"], ["Como estão os campeões pelo Joinville da Série B 2014", "https://www.nsctotal.com.br/esportes/como-estao-os-campeoes-pelo-joinville-da-serie-b-2014"], ["Joinville perde para Oeste, mas é campeão da Série B", "https://atarde.com.br/esportes/joinville-perde-para-oeste-mas-e-campeao-da-serie-b-653250"], ["Zé Carlos Paulista e Marcão são homenageados pelo Conselho Deliberativo do JEC", "https://esportejoinville.com.br/ze-carlos-paulista-e-marcao-sao-homenageados-pelo-conselho-deliberativo-do-jec/"], ["Santa Catarina em Pauta, sobre o volante Ricardo", "https://www.santacatarinaempauta.com.br/2025/04/10/mais-um-acidente-com-explosao-em-sc/"], ["Vágner Bacharel", "https://pt.wikipedia.org/wiki/Vágner_Bacharel"]] };

  /* ---------------- Paraná ---------------- */
  R["athletico-pr"] = { status: "revisao", fundacao: 1924,
    capitao: "Thiago Heleno", capitaoNota: "Capitão na final da Copa Sul-Americana de 2021 e titular nas finais de 2018.",
    craques: [["Kléberson", "Revelado no clube, Bola de Prata do título brasileiro de 2001 e depois pentacampeão mundial."], ["Alex Mineiro", "Bola de Prata e destaque das finais do Brasileiro de 2001."], ["Washington", "Recordista de gols numa edição do Brasileiro: 34 em 2004."]],
    times: [
      xi("Titular", ["Tiago Nunes", "Campeão da Copa Sul-Americana de 2018 e da Copa do Brasil de 2019."], "", [
        ["Flávio", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Rogério Corrêa", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Nem", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Gustavo", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube. Bola de Prata em 2001."],
        ["Alessandro", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Cocito", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Adriano", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."], ["Kléberson", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube. Bola de Prata em 2001."], ["Fabiano", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube."],
        ["Alex Mineiro", "Titular nas finais do Brasileiro de 2001, primeiro título nacional do clube. Bola de Prata em 2001."], ["Washington", "Recordista de gols numa edição do Brasileiro: 34 em 2004."]], "3-5-2"),
      xi("Reserva", ["Geninho", "Campeão brasileiro de 2001."], "Lucho González", [
        ["Santos", "Titular nas finais da Copa Sul-Americana de 2018."], ["Jonathan", "Titular nas finais da Copa Sul-Americana de 2018."], ["Thiago Heleno", "Titular nas finais da Copa Sul-Americana de 2018."], ["Léo Pereira", "Titular nas finais da Copa Sul-Americana de 2018."], ["Renan Lodi", "Titular nas finais da Copa Sul-Americana de 2018."], ["Bruno Guimarães", "Titular nas finais da Copa Sul-Americana de 2018."], ["Lucho González", "Capitão nas finais da Copa Sul-Americana de 2018."],
        ["Marcelo Cirino", "Titular nas finais da Copa Sul-Americana de 2018."], ["Raphael Veiga", "Titular nas finais da Copa Sul-Americana de 2018."], ["Nikão", "Titular nas finais da Copa Sul-Americana de 2018."], ["Pablo", "Titular nas finais da Copa Sul-Americana de 2018."]], "4-2-3-1"),
      pend("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Sicupira", "ATA"], ["Paulo Rink", "ATA"], ["Ilan", "ATA"], ["Kléber", "ATA"], ["Pedro Henrique", "ZAG"], ["Erick", "VOL"], ["Léo Cittadini", "MEI"], ["Renato Kayzer", "ATA"], ["David Terans", "MEI"]],
    outrosTec: ["Alberto Valentim"],
    fontes: [["Wikipédia: escalações e Bola de Prata do Brasileiro de 2001", WIKI + "Campeonato_Brasileiro_de_Futebol_de_2001_-_Série_A"], ["Wikipédia (inglês): escalações das finais da Copa Sul-Americana de 2018", "https://en.wikipedia.org/wiki/2018_Copa_Sudamericana_finals"], ["Wikipédia (inglês): escalação da final da Copa Sul-Americana de 2021", "https://en.wikipedia.org/wiki/2021_Copa_Sudamericana_final"]] };

  R["coritiba"] = { status: "revisao", fundacao: 1909,
    capitao: "Emerson", capitaoNota: "Capitão nas finais da Copa do Brasil de 2011.",
    craques: [["Alex", "Revelado no clube, depois ídolo do Palmeiras, do Cruzeiro e do Fenerbahçe."], ["Rafael", "Goleiro Bola de Prata do título brasileiro de 1985."], ["Dirceu Krüger", "Ídolo histórico do clube."]],
    times: [
      xi("Titular", ["Ênio Andrade", "Campeão brasileiro de 1985."], "", [
        ["Rafael", "Titular na final do Brasileiro de 1985, título nacional do clube. Bola de Prata em 1985."], ["André", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Gomes", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Heraldo", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Dida", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Almir", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Toby", "Titular na final do Brasileiro de 1985, título nacional do clube."],
        ["Alex", "Revelado no clube, depois ídolo do Palmeiras, do Cruzeiro e do Fenerbahçe."], ["Lela", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Índio", "Titular na final do Brasileiro de 1985, título nacional do clube."], ["Édson", "Titular na final do Brasileiro de 1985, título nacional do clube."]]),
      xi("Reserva", ["Marcelo Oliveira", "Vice-campeão da Copa do Brasil de 2011."], "Emerson", [
        ["Edson Bastos", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Jonas", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Demerson", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Emerson", "Capitão nas finais da Copa do Brasil de 2011."],
        ["Lucas Mendes", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Willian", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Léo Gago", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Rafinha", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Davi", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Anderson Aquino", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."], ["Bill", "Titular na primeira final da Copa do Brasil de 2011, no vice-campeonato."]], "4-4-2"),
      insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Marildo", "MEI"], ["Dirceu Krüger", "ATA"], ["Marcos Paulo", "VOL"], ["Keirrison", "ATA"]],
    outrosTec: [],
    fontes: [["Wikipédia: final e Bola de Prata do Brasileiro de 1985", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1985"], ["Wikipédia: escalações das finais da Copa do Brasil de 2011", WIKI + "Final_da_Copa_do_Brasil_de_Futebol_de_2011"]] };

  R["londrina"] = { status: "revisao", fundacao: 1956,
    capitao: "", craques: [["Paulinho", "Dois gols na final da Série B de 1980."], ["Éverton", "Ídolo histórico e titular na final de 1980."]],
    times: [
      xi("Titular", ["Jair Bala", "Campeão da Série B de 1980."], "", [
        ["Jorge", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Toquinho", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Gilberto", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Fernando", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Zé Antônio", "Titular na final da Série B de 1980, primeiro título nacional do clube. Fez um gol na final."],
        ["Wanderley", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Éverton", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Lívio", "Titular na final da Série B de 1980, primeiro título nacional do clube. Fez um gol na final."],
        ["Zé Dias", "Titular na final da Série B de 1980, primeiro título nacional do clube."], ["Paulinho", "Titular na final da Série B de 1980, primeiro título nacional do clube. Fez dois gols na final."], ["Nivaldo", "Titular na final da Série B de 1980, primeiro título nacional do clube."]]),
      pend("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Ado", "GOL"], ["Joel", "ATA"], ["Bruno Santos", "ATA"]],
    outrosTec: ["Floreal Garro", "Varlei de Carvalho", "Claudio Tencati"],
    fontes: [["Wikipédia: jogadores históricos, técnicos, títulos e escalação da final da Série B de 1980", WIKI + "Londrina_Esporte_Clube"]] };

  R["parana"] = { status: "revisao", fundacao: 1989,
    capitao: "",
    craques: [["Saulo", "Maior artilheiro do clube, com 104 gols, e primeiro no ranking dos 30 anos feito por jornalistas."], ["Adoílson", "Segundo no ranking dos 30 anos, com 241 jogos e 78 gols."], ["Régis", "Goleiro escolhido pela torcida na seleção dos 30 anos, com 317 jogos."]],
    times: [
      xi("Titular", ["Caio Júnior", "Eleito pela torcida; levou o clube à Libertadores em 2006."], "", [
        ["Régis", "317 jogos, de 1993 a 1999."], ["Gil Baiano", "Três passagens entre 1995 e 2000."], ["Edinho Baiano", "Campeão estadual de 1994 a 1997."], ["Ageu", "Cerca de 346 jogos pelo clube."], ["Ednelson", "Gol do título paranaense de 1991."], ["Hélcio", "326 jogos."], ["João Antônio", "Titular na final da Série B de 1992."], ["Adoílson", "241 jogos e 78 gols."], ["Ricardinho", "Campeão em 1996 e 1997."], ["Maurílio", "Campeão da Série B de 1992."], ["Saulo", "104 gols, recorde do clube."]], "4-4-2"),
      xi("Reserva", ["Otacílio Gonçalves", "Campeão da Série B de 1992 e paranaense de 1995."], "Beto", [
        ["Marcos", "Recordista de jogos, com mais de 360."], ["Balu", "Campeão da Série B de 1992."], ["Hílton", "Campeão do Módulo Amarelo de 2000."], ["Gralak", "Titular na final da Série B de 1992."], ["Eltinho", "Revelado no clube, campeão paranaense de 2006."], ["Beto", "Capitão no título paranaense de 2006."], ["Pierre", "Titular na campanha de 2006."], ["Lúcio Flávio", "306 jogos."], ["Serginho Prestes", "Campeão da Série B de 1992."], ["Renaldo", "30 gols no Brasileirão de 2003."], ["Caio Júnior", "Dois gols na final paranaense de 1997."]], "4-4-2"),
      xi("Suplente 1", ["Rubens Minelli", "Campeão paranaense de 1997."], "", [
        ["Flávio", "Goleiro do título paranaense de 2006."], ["Denílson", "Gol do título paranaense de 1995."], ["Marcão", "No clube de 1993 a 1997."], ["Nem", "Campeão do Módulo Amarelo de 2000."], ["Edinho", "Premiado no Paranaense de 2006."], ["Paulo Miranda", "Destaque em 1996."], ["Fernando Miguel", "Revelado no clube, campeão em 2000."], ["Thiago Neves", "Destaque em 2005."], ["Tadeu", "Camisa 10 no título de 1993."], ["Leonardo", "Premiado no Paranaense de 2006."], ["Carlinhos Sabiá", "Campeão paranaense de 1991."]], "4-4-2"),
      insuf("Suplente 2")
    ],
    outros: [["Vágner Bacharel", "ZAG"], ["Emerson", "ZAG"], ["Tcheco", "MEI"], ["Giuliano", "MEI"], ["Maicosuel", "MEI"], ["Sérgio Luiz", "PD"], ["Washington", "ATA"]],
    outrosTec: ["Geninho", "Luiz Carlos Barbieri"],
    nota: "Campeão da Série B de 1992 e pentacampeão paranaense (1993 a 1997, o último com Rubens Minelli). Saulo é o maior artilheiro da história do clube.",
    fontes: [["Wikipédia: títulos e história", WIKI + "Paraná_Clube"], ["Paraná Clube: seleção dos 30 anos (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/parana-jantar-de-30-anos/"], ["Craques históricos e nostalgia no jantar de 30 anos do Paraná (Gazeta do Povo)", "https://www.gazetadopovo.com.br/esportes/parana-clube/craques-historicos-nostalgia-jantar-de-aniversario-de-30-anos-do-parana/"], ["Paraná Clube 30 anos: os maiores jogadores, parte 1 (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/paranaclube/parana-clube-30-anos-jogadores-historia-parte-1/"], ["Paraná Clube 30 anos: os maiores jogadores, parte 2 (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/paranaclube/parana-clube-30-anos-jogadores-historia-parte-2/"], ["Paraná Clube 30 anos: os maiores jogadores, parte 3 (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/paranaclube/parana-clube-30-anos-jogadores-historia-parte-3lube-30-anos-os-maiores-jogadores-da-historia-parte-3/"], ["Paraná Clube 30 anos: os maiores jogadores, parte 4 (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/paranaclube/parana-clube-30-anos-jogadores-historia-parte-4/"], ["Jogadores com mais partidas pelo Paraná (UmDois Esportes)", "https://www.umdoisesportes.com.br/parana-clube/parana-clube-jogadores-com-mais-partidas-pelo-tricolor/"], ["33 anos do título da Série B (UmDois Esportes)", "https://www.umdoisesportes.com.br/parana-clube/parana-clube-33-anos-titulo-serie-b/"], ["20 anos do título paranaense de 2006 (UmDois Esportes)", "https://www.umdoisesportes.com.br/parana-clube/parana-clube-20-anos-titulo-paranaense-2006/"], ["Campeão brasileiro de 2000 (História Paranista)", "http://historiaparanista.blogspot.com/2009/04/campeao-brasileiro-2000.html"], ["Chuteira de Ouro 2006 (Tribuna do Paraná)", "https://www.tribunapr.com.br/esportes/parana-clube-leva-maioria-dos-premios-na-chuteira-de-ouro-2006/amp/"], ["Paraná Clube (Wikipédia)", "https://pt.wikipedia.org/wiki/Paran%C3%A1_Clube"], ["Renaldo, 30 gols no Brasileirão de 2003 (Tribuna do Paraná)", "https://www.tribunapr.com.br/arquivo/lendas-vivas/renaldo-foi-um-atacante-que-rodou-o-mundo-jogando-bola/"]] };


  /* ---------------- Bahia ---------------- */
  R["bahia"] = { status: "revisao", fundacao: 1931,
    capitao: "", craques: [["Bobô", "Craque do título brasileiro de 1988, Bola de Prata naquele ano."], ["Charles", "Atacante titular nas finais do Brasileiro de 1988."], ["Paulo Rodrigues", "Volante do título de 1988, Bola de Prata naquele ano."]],
    times: [
      xi("Titular", ["Evaristo de Macedo", "Campeão brasileiro de 1988."], "", [
        ["Ronaldo", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Tarantini", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["João Marcelo", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Claudir", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Edinho", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Paulo Rodrigues", "Titular nas finais do Brasileiro de 1988, título nacional do clube. Bola de Prata em 1988."],
        ["Zé Carlos", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Bobô", "Titular nas finais do Brasileiro de 1988, título nacional do clube. Bola de Prata em 1988."], ["Osmar", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Charles", "Titular nas finais do Brasileiro de 1988, título nacional do clube."], ["Marquinhos", "Titular nas finais do Brasileiro de 1988, título nacional do clube."]]),
      xi("Reserva", ["Geninho", "Campeão da Taça Brasil de 1959, sobre o Santos de Pelé."], "", [
        ["Nadinho", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Leone", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Henrique", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Beto", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Vicente", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Flávio", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Bombeiro", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Marito", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Alencar", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Léo", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."], ["Biriba", "Titular nas finais da Taça Brasil de 1959, primeiro título nacional do clube."]], "2-3-5"),
      pend("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Paulo Róbson", "LE"], ["Gil Sergipano", "ATA"], ["Beijoca", "ATA"], ["Nenzinho", "ZAG"]],
    outrosTec: ["Carlos Volante", "Rogério Ceni"],
    fontes: [["Wikipédia: escalações das finais e Bola de Prata do Brasileiro de 1988", WIKI + "Campeonato_Brasileiro_de_Futebol_de_1988"], ["Wikipédia: escalações das finais da Taça Brasil de 1959", WIKI + "Taça_Brasil_de_1959"]] };

  R["vitoria"] = { status: "revisao", fundacao: 1899,
    capitao: "Ramon Menezes", capitaoNota: "Capitão nas finais da Copa do Brasil de 2010.",
    craques: [["Petkovic", "O mais votado na seleção do Correio de 2019, com 11 dos 12 votos."], ["Mário Sérgio", "Campeão baiano de 1972, recebeu 10 votos na mesma eleição."], ["Osni", "Campeão baiano de 1972, com 271 jogos pelo clube."]],
    times: [
      xi("Titular", ["Vagner Mancini", "Eleito em votação no site do clube, campeão baiano em 2008."], "Ramon Menezes", [
        ["Detinho", "Goleiro de 1966 a 1970."], ["Rodrigo Chagas", "Vice-campeão brasileiro em 1993."], ["Romenil", "Bicampeão baiano em 1964 e 1965."], ["Nelinho", "342 jogos, recorde no total geral."], ["França", "Campeão baiano em 1972."], ["Bigu", "Campeão baiano em 1985 e 1989."], ["Petkovic", "Ídolo entre 1997 e 1999."], ["Ramon Menezes", "Vice da Copa do Brasil em 2010."], ["Osni", "Campeão baiano em 1972."], ["André Catimba", "Campeão baiano em 1972."], ["Mário Sérgio", "Bola de Prata pelo clube."]], "4-3-3"),
      xi("Reserva", ["Ricardo Silva", "Vice da Copa do Brasil e campeão do Nordeste em 2010."], "", [
        ["Dida", "Bola de Prata em 1993."], ["Valvir", "281 jogos pelo clube."], ["Flávio Tanajura", "Cinco Baianos e duas Copas do Nordeste."], ["Tinho", "Bicampeão baiano em 1964 e 1965."], ["Esquerdinha", "Quatro votos na eleição de 2019."], ["Vanderson", "Tetracampeão baiano de 2007 a 2010."], ["Roberto Cavalo", "Vice-campeão brasileiro em 1993."], ["Allan Dellon", "Quatro Baianos e três Copas do Nordeste."], ["Bida", "Tetracampeão baiano de 2007 a 2010."], ["Ricky", "Artilheiro baiano em 1984 e 1985."], ["Juvenal", "150 gols, maior artilheiro do clube."]], "4-4-2"),
      xi("Suplente 1", ["Fito Neves", "Vice-campeão brasileiro em 1993."], "", [
        ["Lucas Arcanjo", "280 jogos oficiais, recorde do clube."], ["Apodi", "Campeão baiano em 2007 e 2009."], ["Válter", "316 jogos pelo clube."], ["Wallace", "253 jogos pelo clube."], ["Joel", "323 jogos pelo clube."], ["Vampeta", "Vice-campeão brasileiro em 1993."], ["Fernando", "217 jogos oficiais pelo clube."], ["Arturzinho", "Campeão baiano em 1992."], ["Jackson", "No clube de 2007 a 2009."], ["Bebeto", "Revelado pelo clube."], ["Neto Baiano", "Maior artilheiro do Barradão."]], "4-4-2"),
      pend("Suplente 2")
    ],
    outros: [["Viáfara", "GOL"], ["Nadinho", "GOL"], ["Borges", "GOL"], ["Nino Paraíba", "LD"], ["David Luiz", "ZAG"], ["Anderson Martins", "ZAG"], ["Leonardo Silva", "ZAG"], ["Agnaldo Liz", "ZAG"], ["Egídio", "LE"], ["Leandrinho", "LE"], ["Elkeson", "MEI"], ["Quarentinha", "ATA"], ["Siri", "ATA"], ["Aristizábal", "ATA"], ["Índio", "ATA"], ["Nádson", "ATA"], ["Schwenck", "ATA"], ["Neto Coruja", "VOL"], ["Júnior", "ATA"], ["Hulk", "ATA"], ["Alex Alves", "ATA"]],
    outrosTec: [],
    nota: "Vice-campeão brasileiro em 1993 e da Copa do Brasil em 2010. Campeão da Série B de 2023 e da Copa do Nordeste pela quinta vez em 2026. O Titular segue a seleção de todos os tempos do Correio, com 12 votantes em 2019, e recebe Osni, eleito pelo mesmo jornal em 2011.",
    fontes: [["Wikipédia: escalações das finais da Copa do Brasil de 2010", WIKI + "Final_da_Copa_do_Brasil_de_Futebol_de_2010"], ["Correio: a seleção de todos os tempos do Vitória", "https://www.correio24horas.com.br/noticia/nid/so-idolos-qual-seria-a-selecao-de-todos-os-tempos-do-vitoria/"], ["iBahia: time dos sonhos BaVi, Osni", "https://www.ibahia.com/detalhe/noticia/time-dos-sonhos-bavi-osni-o-gigante-da-bola/"], ["iBahia: time dos sonhos BaVi, Detinho", "https://www.ibahia.com/esportes/time-dos-sonhos-bavi-detinho-o-goleiro-eleito-do-vitoria"], ["Bahia Notícias: jogadores com mais partidas pelo Vitória", "https://www.bahianoticias.com.br/esportes/vitoria/31921-lucas-arcanjo-termina-2026-como-jogador-com-mais-partidas-oficiais-na-historia-do-vitoria-aponta-levantamento"], ["Bem Paraná: o time dos sonhos eleito no site do Vitória", "https://www.bemparana.com.br/esportes/atletico-paranaense/sete-ex-atletico-pr-estao-no-time-dos-sonhos-do-vitoria/amp/"], ["Time dos sonhos: Esporte Clube Vitória", "https://majorsports772949483.wordpress.com/2019/02/18/time-dos-sonhos-futebol-16-esporte-clube-vitoria/"]] };

  /* ---------------- Pernambuco ---------------- */
  R["sport"] = { status: "revisao", fundacao: 1905,
    capitao: "Durval", capitaoNota: "Capitão que levantou a Copa do Brasil de 2008.",
    craques: [["Magrão", "Recordista de jogos pelo clube, com 732 partidas."], ["Leonardo", "Fez 367 jogos e ganhou sete Pernambucanos e duas Copas do Nordeste."], ["Raúl Bentancor", "Meia bicampeão pernambucano em 1961 e 1962, com cerca de 90 gols."]],
    times: [
      xi("Titular", ["Nelsinho Baptista", "Campeão da Copa do Brasil de 2008."], "Durval", [
        ["Magrão", "732 jogos pelo clube, recorde."], ["Betão", "Campeão brasileiro em 1987."], ["Durval", "472 jogos e capitão em 2008."], ["Aílton", "Eleito pela torcida em 2011."], ["Dutra", "Campeão da Copa do Brasil de 2008."], ["Givanildo Oliveira", "Tricampeão pernambucano de 1980 a 1982."], ["Leomar", "Eleito na seleção de 2011."], ["Ribamar", "Campeão brasileiro em 1987."], ["Raúl Bentancor", "Bicampeão pernambucano em 1961 e 1962."], ["Traçaia", "202 gols, contando amistosos."], ["Leonardo", "367 jogos e duas Copas do Nordeste."]], "4-4-2"),
      xi("Reserva", ["Emerson Leão", "Dirigiu o time na campanha de 1987 e voltou em 2000."], "Estevam Soares", [
        ["Manga", "Revelado pelo clube, campeão em 1955, 1956 e 1958."], ["Russo", "Lateral da seleção do UOL de 2014."], ["Estevam Soares", "Capitão do time campeão brasileiro de 1987."], ["Marco Antônio", "Autor do gol do título de 1987."], ["Dedé", "Eleito na seleção de 2011."], ["Dinho", "Campeão da Série B de 1990."], ["Rithely", "356 jogos entre 2011 e 2018."], ["Juninho Pernambucano", "Revelado pelo clube, campeão em 1994."], ["Jackson", "Bola de Prata de 1998."], ["Ademir", "Campeão e artilheiro pernambucano em 1941."], ["Dadá", "Dez gols em um jogo de 1976."]], "4-4-2"),
      xi("Suplente 1", ["Jair Picerni", "Técnico no quadrangular final do Brasileiro de 1987."], "", [
        ["Bosco", "Sete títulos pernambucanos."], ["Luisinho Netto", "Lateral na Copa do Brasil de 2008."], ["Bria", "Mais de 550 jogos entre 1949 e 1961."], ["Chico Monte Alegre", "Zagueiro de 1991 a 1997."], ["Zé Carlos Macaé", "Campeão brasileiro em 1987."], ["Merica", "Jogou no clube de 1980 a 1984."], ["Biro-Biro", "Revelado pelo clube, campeão em 1977."], ["Romerito", "Artilheiro da Copa do Brasil de 2008."], ["Diego Souza", "38 gols em Campeonatos Brasileiros pelo clube."], ["Roberto Coração de Leão", "89 gols pelo clube."], ["Djalma Freitas", "Cerca de 160 gols pelo clube."]], "4-4-2"),
      pend("Suplente 2")
    ],
    outros: [["Carlinhos Bala", "ATA"], ["Fumagalli", "MEI"], ["Igor", "ZAG"], ["Daniel Paulista", "VOL"], ["Sandro Goiano", "VOL"], ["Luciano Henrique", "MEI"], ["Neto Baiano", "ATA"], ["Luís Carlos", "ATA"], ["Fábio Gomes", "VOL"], ["Ademir de Menezes", "ATA"], ["Vavá", "ATA"], ["Dadá Maravilha", "ATA"]],
    outrosTec: [],
    nota: "Campeão brasileiro de 1987 e da Copa do Brasil de 2008. O Titular parte das seleções do site do clube em 2011, do UOL em 2014 e da Fox Sports em 2020. O time de 1987 tinha Flávio; Betão, Estevam, Marco Antônio e Zé Carlos Macaé; Rogério, Ribamar e Zico; Robertinho, Nando e Neco.",
    fontes: [["Wikipédia: escalações das finais da Copa do Brasil de 2008", WIKI + "Final_da_Copa_do_Brasil_de_Futebol_de_2008"], ["Wikipédia: artilheiros, mais jogos, técnicos e títulos", WIKI + "Sport_Club_do_Recife"], ["Os 22 feras inesquecíveis do Sport, com as seleções da Placar, do clube, do UOL e da Fox Sports", "https://vozesdazonanorte.blogspot.com/2021/06/os-22-feras-inesqueciveis-do-sport-club.html"], ["Folha de Pernambuco: elenco campeão em 87", "https://www.folhape.com.br/esportes/elenco-campeao-em-87-tinha-perfis-que-se-completavam/58211/"], ["Recordistas de jogos nos grandes clubes do Nordeste", "https://cassiozirpoli.com.br/os-recordistas-de-jogos-nos-grandes-clubes-do-nordeste-de-300-a-700/"], ["Diario de Pernambuco: a seleção pernambucana de todos os tempos", "https://www.diariodepernambuco.com.br/200anos/2025/11/11699919-a-selecao-pernambucana-de-todos-os-tempos.html"], ["Futuro Sport: recordes do Sport", "https://futurosportrecife.blogspot.com/2014/12/recordes-do-sport.html"], ["Wikipédia: Sport Club do Recife", "https://pt.wikipedia.org/wiki/Sport_Club_do_Recife"]] };

  R["santa-cruz"] = { status: "revisao", fundacao: 1914,
    capitao: "Aldemar", capitaoNota: "Capitão do time campeão pernambucano de 1957.",
    craques: [["Givanildo", "Volante que mais vestiu a camisa do clube, com 599 jogos."], ["Ramón", "Artilheiro do Brasileiro de 1973, com 21 gols."], ["Tará", "Maior artilheiro do clube, com 207 gols."]],
    times: [
      xi("Titular", ["Evaristo de Macedo", "Campeão pernambucano em 1972, 1978 e 1979."], "Aldemar", [
        ["Tiago Cardoso", "Eleito na seleção do centenário."], ["Carlos Alberto Barbosa", "299 jogos pelo clube."], ["Aldemar", "Capitão no título de 1957."], ["Ricardo Rocha", "Campeão pernambucano em 1983."], ["Pedrinho", "342 jogos entre 1974 e 1980."], ["Givanildo", "599 jogos, recorde do clube."], ["Zé do Carmo", "Doze anos de clube."], ["Luciano Veloso", "174 gols em 409 jogos."], ["Henágio", "Campeão pernambucano em 1983."], ["Ramón", "Artilheiro do Brasileiro de 1973."], ["Nunes", "86 gols em 152 jogos."]], "4-4-2"),
      xi("Reserva", ["Carlos Alberto Silva", "Campeão pernambucano em 1983."], "", [
        ["Detinho", "Campeão pernambucano de 1970 a 1973."], ["Gena", "Campeão pernambucano de 1970 a 1973."], ["Paranhos", "Bicampeão pernambucano em 1978 e 1979."], ["Alfredo Santos", "Seis votos na eleição do centenário."], ["Renatinho", "Cinco títulos estaduais entre 2011 e 2016."], ["Zequinha", "Campeão pernambucano em 1957."], ["Mazinho", "Eleito na seleção do centenário."], ["Betinho", "143 gols pelo clube."], ["Fumanchu", "Ponta do time semifinalista de 1975."], ["Tará", "207 gols, recorde do clube."], ["Pio", "Campeão pernambucano em 1976."]], "4-3-3"),
      pend("Suplente 1"),
      pend("Suplente 2")
    ],
    outros: [["Fernando Santana", "ATA"], ["Rivaldo", "MEI"], ["Grafite", "ATA"], ["Marlon", "ATA"], ["Levir Culpi", "ZAG"], ["Birigui", "GOL"], ["Aníbal", "GOL"], ["Everton Sena", "ZAG"], ["Edinho", "LD"], ["Cabral", "LE"], ["Lanzoninho", "MEI"], ["Siduca", "ATA"], ["Joãozinho", "ATA"], ["Keno", "ATA"], ["Arthur", "ATA"]],
    outrosTec: ["Alfredo González", "Milton Mendes"],
    nota: "Campeão da Série C de 2013 e da Copa do Nordeste de 2016, com 29 títulos pernambucanos. Foi semifinalista do Brasileiro de 1975. Em outubro de 2026 garantiu a volta à Série B. O Titular segue a seleção do centenário, eleita por 20 votantes em 2014, com Zé do Carmo no lugar de Mazinho para completar a dupla de volantes.",
    fontes: [["Wikipédia: história, títulos e escalações", WIKI + "Santa_Cruz_Futebol_Clube"], ["Superesportes: a seleção do centenário do Santa", "https://www.pe.superesportes.com.br/app/noticias/especiais/santa-cruz-100-anos/2014/02/03/noticia_santa100anos,28303/a-selecao-do-centenario-do-santa.shtml"], ["Os 22 feras inesquecíveis do Santa Cruz, com outras seleções publicadas", "https://vozesdazonanorte.blogspot.com/2026/01/os-22-feras-inesqueciveis-do-santa-cruz.html"], ["Recordistas de jogos nos grandes clubes do Nordeste", "https://cassiozirpoli.com.br/os-recordistas-de-jogos-nos-grandes-clubes-do-nordeste-de-300-a-700/"], ["Trivela: a década de ouro do Santa Cruz", "https://trivela.com.br/brasil/santa-cruz-100-anos-decada-de-ouro-dominio-em-pernambuco-e-projecao-nacional/"], ["Diario de Pernambuco: a seleção pernambucana de todos os tempos", "https://www.diariodepernambuco.com.br/200anos/2025/11/11699919-a-selecao-pernambucana-de-todos-os-tempos.html"], ["Wikipédia: Santa Cruz Futebol Clube", "https://pt.wikipedia.org/wiki/Santa_Cruz_Futebol_Clube"]] };

  R["nautico"] = { status: "revisao", fundacao: 1901,
    capitao: "Ivan Brondi", capitaoNota: "Capitão do hexacampeonato pernambucano de 1963 a 1968. Jogou 126 das 140 partidas da campanha.",
    craques: [["Bita", "Maior artilheiro da história do Náutico. Marcou quatro gols no 5 a 3 sobre o Santos de Pelé, em 1966."], ["Kuki", "Jogador que mais vestiu a camisa do Náutico, segundo a página do clube, com 387 jogos e 184 gols."], ["Bizu", "Fez 114 gols em 179 jogos, ganhou a Bola de Prata em 1989 e foi artilheiro da Copa do Brasil de 1990."]],
    times: [
      xi("Titular", ["Duque", "Campeão pernambucano em 1964, 1966, 1967 e 1968 e vice da Taça Brasil de 1967."], "Ivan Brondi", [
        ["Lula Monstrinho", "369 jogos, goleiro do hexa."], ["Gena", "Campeão nos seis anos do hexa."], ["Beliato", "Campeão pernambucano de 1974."], ["Sidcley", "Campeão pernambucano de 1974."], ["Clóvis", "Lateral-esquerdo do hexa."], ["Salomão", "125 jogos."], ["Ivan Brondi", "Capitão do hexa."], ["Nado", "Pré-convocado para a Copa de 1966."], ["Bita", "Maior artilheiro do clube."], ["Bizu", "114 gols em 179 jogos."], ["Kuki", "387 jogos e 184 gols."]], "4-2-4"),
      xi("Reserva", ["Orlando Fantoni", "Técnico do título pernambucano de 1974."], "", [
        ["Neneca", "1.636 minutos sem levar gol em 1974."], ["Borges", "Campeão pernambucano de 1974."], ["Mauro Calixto", "Tetracampeão de 1965 a 1968."], ["Fraga", "Dupla de Mauro no hexa."], ["Marinho Chagas", "No clube em 1971 e 1972."], ["Lourival", "385 jogos."], ["Vasconcelos", "Campeão pernambucano de 1974."], ["Jorge Mendonça", "95 gols entre 1973 e 1976."], ["Miruca", "Vice da Taça Brasil de 1967."], ["Baiano", "181 gols em 305 jogos."], ["Lala", "357 jogos, ponta do hexa."]], "4-3-3"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Fernando Carvalheira", "ATA"], ["Nino", "ATA"], ["Ivson de Freitas", "ATA"], ["Alberto Acosta", "ATA"], ["Derley", "VOL"], ["Ronaldo Alves", "ZAG"], ["Dedeu", "ATA"], ["Lúcio Surubim", "ZAG"]],
    outrosTec: ["Gentil Cardoso", "Palmeira", "Muricy Ramalho", "Zé Teodoro", "Roberto Fernandes"],
    nota: "Hexacampeão pernambucano (1963 a 1968) e vice da Taça Brasil de 1967. Bita é o maior artilheiro: 221 ou 223 gols, conforme a fonte. O Titular é a Seleção Alvirrubra escolhida em voto popular.",
    fontes: [["Wikipédia: artilheiros, títulos e técnicos", WIKI + "Clube_Náutico_Capibaribe"], ["Morre Beliato, ex-zagueiro do Náutico (Folha de Pernambuco)", "https://www.folhape.com.br/esportes/morre-beliato-ex-zagueiro-do-nautico/385012/"], ["Hexa do Náutico: curiosidades da conquista (Folha de Pernambuco)", "https://www.folhape.com.br/esportes/hexa-do-nautico-curiosidades-da-conquista/75540/"], ["O Supertime do Náutico da Década de 60 (Campeões do Futebol)", "https://www.campeoesdofutebol.com.br/nautico_supertime_decada_60.html"], ["Náutico, recordes (NáuticoNET)", "https://portal.nauticonet.com.br/nautico/"], ["Top 10: os maiores jogadores da história do Náutico (Futebol na Veia)", "https://www.futebolnaveia.com.br/top-10-os-maiores-jogadores-da-historia-do-nautico/"], ["Campeonato Pernambucano 1974 (Blog do Marcão)", "https://brfut.blogspot.com/2010/03/campeonato-pernambucano-1974-terceiro-e.html"], ["Memória esportiva: final de 1974", "https://www.blogdelenivaldoaragao.com.br/2025/11/memoria-esportiva_19.html"], ["Ainda pintando o sete (Diário do Nordeste)", "https://diariodonordeste.verdesmares.com.br/jogada/ainda-pintando-o-sete-1.687486"], ["Náutico de Todos os Tempos (Bola Clássica)", "https://bolaclassica.wordpress.com/2022/07/31/nautico-de-todos-os-tempos/"], ["Clube Náutico Capibaribe (Wikipédia)", "https://pt.wikipedia.org/wiki/Clube_Náutico_Capibaribe"], ["Taça Brasil de 1967 (Wikipédia)", "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1967_(Taça_Brasil)"]] };

  /* ---------------- Ceará ---------------- */
  R["fortaleza"] = { status: "revisao", fundacao: 1918,
    capitao: "Tinga", capitaoNota: "Capitão na final da Copa Sul-Americana de 2023.",
    craques: [["Mozart Gomes", "O único nome presente nas cinco seleções do centenário publicadas pelo O POVO."], ["Clodoaldo", "Cinco vezes campeão cearense e mais de 120 gols."], ["Geraldino Saravá", "Maior artilheiro do clube, com mais de 150 gols."]],
    times: [
      xi("Titular", ["Juan Pablo Vojvoda", "Vice da Sul-Americana de 2023 e bicampeão do Nordeste."], "", [
        ["Salvino", "Campeão cearense em 1982, 1983 e 1985."], ["Louro", "Bola de Prata de 1974."], ["Pedro Basílio", "Seis títulos cearenses."], ["Ronaldo Angelim", "Quatro títulos cearenses e dois acessos."], ["Carneiro", "Escalado em três seleções do centenário."], ["Dude", "Mais de 400 jogos e sete títulos cearenses."], ["Daniel Frasson", "Autor do gol do título cearense de 2000."], ["Mozart Gomes", "Vice da Taça Brasil de 1968."], ["Amilton Melo", "86 gols pelo clube."], ["Croinha", "Vice da Taça Brasil de 1968."], ["Clodoaldo", "Mais de 120 gols e cinco títulos cearenses."]], "4-4-2"),
      xi("Reserva", ["Rogério Ceni", "Campeão da Série B de 2018 e da Copa do Nordeste de 2019."], "Tinga", [
        ["Marcelo Boeck", "Capitão no acesso à Série B em 2017."], ["Tinga", "Capitão na final da Sul-Americana de 2023."], ["Zé Paulo", "Escalado em seleção do centenário."], ["Titi", "Três Cearenses e duas Copas do Nordeste."], ["Bruno Melo", "Gols nos acessos de 2017 e 2018."], ["Felipe", "Eleito na seleção da década."], ["Corrêa", "Bicampeão cearense em 2015 e 2016."], ["Moésio Gomes", "83 gols e quatro títulos cearenses."], ["Lúcio Bala", "Destaque na Série A de 2005."], ["Geraldino Saravá", "154 gols, maior artilheiro do clube."], ["Rinaldo", "108 gols e artilheiro da Série B de 2004."]], "4-4-2"),
      pend("Suplente 1"),
      pend("Suplente 2")
    ],
    outros: [["João Ricardo", "GOL"], ["Bosco", "GOL"], ["Pedrinho Simões", "GOL"], ["Brítez", "ZAG"], ["Quintero", "ZAG"], ["Bruno Pacheco", "LE"], ["Zé Welison", "VOL"], ["Caio Alexandre", "VOL"], ["Éderson", "VOL"], ["Zé Eduardo", "VOL"], ["Lucinho", "MEI"], ["Pochettino", "MEI"], ["Lucero", "ATA"], ["Marinho", "ATA"], ["Guilherme", "ATA"], ["Bececê", "ATA"], ["Sandro Gaúcho", "ATA"], ["Juracy Machado", "ATA"], ["Mirandinha", "ATA"], ["Yago Pikachu", "LD"], ["Lucas Crispim", "MEI"], ["Thiago Galhardo", "ATA"], ["Silvio Romero", "ATA"]],
    outrosTec: ["Moésio Gomes"],
    nota: "Vice-campeão da Taça Brasil em 1960 e 1968 e da Copa Sul-Americana em 2023. Campeão da Série B de 2018 e da Copa do Nordeste em 2019, 2022 e 2024. O Titular parte das cinco seleções do centenário publicadas pelo O POVO em 2018 e dos ídolos listados pelo clube.",
    fontes: [["Wikipédia (inglês): escalação da final da Copa Sul-Americana de 2023", "https://en.wikipedia.org/wiki/2023_Copa_Sudamericana_final"], ["O POVO: a seleção dos sonhos do Fortaleza em 100 anos", "https://www.opovo.com.br/esportes/futebol/times/fortaleza/2018/10/qual-a-selecao-dos-sonhos-do-fortaleza-em-100-anos-personalidades-opi.html"], ["O POVO: a seleção da década do Fortaleza", "https://www.opovo.com.br/esportes/futebol/times/fortaleza/2019/12/27/confira-a-selecao-da-decada-do-fortaleza--de-2010-ate-2019--eleita-pelo-o-povo-e-pela-torcida.html"], ["Fortaleza Esporte Clube: ídolos", "https://fortaleza1918.com.br/idolos/"], ["Goal: maiores artilheiros do Fortaleza", "https://www.goal.com/br/listas/maiores-artilheiros-fortaleza-historia/blt9ede8bbf1409ea68"], ["Diário do Nordeste: ídolos do Clássico-Rei", "https://diariodonordeste.verdesmares.com.br/opiniao/colunistas/tom-barros/idolos-do-classico-rei-1.3740790"], ["Wikipédia: Fortaleza Esporte Clube", "https://pt.wikipedia.org/wiki/Fortaleza_Esporte_Clube"], ["Wikipédia: final da Copa Sul-Americana de 2023", "https://pt.wikipedia.org/wiki/Final_da_Copa_Sul-Americana_de_2023"]] };

  R["ceara"] = { status: "revisao", fundacao: 1914,
    capitao: "Alexandre Nepomuceno", capitaoNota: "Zagueiro e capitão do Ceará no título cearense de 1957 e no tricampeonato de 1961, 1962 e 1963. Fez 444 jogos pelo clube.",
    craques: [["Gildo", "Maior artilheiro da história do Ceará, tricampeão cearense de 1961 a 1963 e campeão da Taça Norte-Nordeste de 1969."], ["Sérgio Alves", "Vice-campeão da Copa do Brasil de 1994 e artilheiro do Brasil em 2001, com 54 gols no ano."], ["Zé Eduardo", "Único nome unânime na eleição do Ceará de todos os tempos, em 2014. Ganhou seis títulos em nove anos de clube."]],
    times: [
      xi("Titular", ["Dimas Filgueiras", "Levou o Ceará ao vice da Copa do Brasil de 1994 e foi campeão cearense em 1996."], "Alexandre Nepomuceno", [
        ["Aloísio Linhares", "Tricampeão cearense de 1961 a 1963."], ["William Pontes", "Tricampeão cearense de 1961 a 1963."], ["Mauro Calixto", "Tricampeão de 1961 a 1963."], ["Alexandre Nepomuceno", "444 jogos, cinco estaduais."], ["Carneiro", "Tricampeão cearense de 1961 a 1963."], ["Edmar", "590 jogos, recorde do clube."], ["Artur", "Eleito no meio-campo em 2014."], ["Zé Eduardo", "Unânime na eleição de 2014."], ["Sérgio Alves", "O Carrasco, terceiro maior artilheiro."], ["Gildo", "Maior artilheiro do clube."], ["Da Costa", "Eleito no ataque em 2014."]], "4-3-3"),
      xi("Reserva", ["Janos Tatray", "Técnico húngaro, campeão cearense em 1961 e 1962. Trouxe Gildo para o clube."], "Lula Pereira", [
        ["Éverson", "Goleiro da seleção da década de 2010."], ["Samuel Xavier", "Seleção da década de 2010."], ["Lula Pereira", "235 jogos, quatro estaduais."], ["Luiz Otávio", "Seleção da década de 2010."], ["Carlindo", "Entre os dez com mais jogos."], ["João Marcos", "376 jogos entre 2009 e 2017."], ["Ricardinho", "Mais de 300 jogos e sete títulos."], ["Vina", "No clube de 2020 a 2023, de volta em 2025."], ["Mota", "89 gols em quatro passagens."], ["Magno Alves", "103 gols em 224 jogos."], ["Mitotônio", "151 gols em 221 jogos."]], "4-3-3"),
      xi("Suplente 1", ["Marcelo Chamusca", "Eleito técnico da seleção da década 2010-2019 do Ceará pelo O POVO."], "", [
        ["Chico", "Goleiro do vice da Copa do Brasil de 1994."], ["Arlindo Maracanã", "Lateral-direito de várias passagens pelo clube."], ["Airton", "Vice da Copa do Brasil de 1994."], ["Fabrício", "Seleção da década de 2010."], ["Vicente", "Mais de 120 jogos."], ["Michel", "Quase 300 jogos pelo clube."], ["Richardson", "Seleção da década de 2010."], ["Ivanildo", "Vice da Copa do Brasil de 1994."], ["Iarley", "Destaque do time de 2001."], ["Arthur Cabral", "24 gols em 2018."], ["Antonino", "Artilheiro do Cearense de 1951."]], "4-4-2"),
      insuf("Suplente 2")
    ],
    outros: [["Diego", "GOL"], ["Walter Barroso", "MEI"], ["Rubens Feijão", "ATA"], ["Pipiu", "ATA"]],
    outrosTec: ["Lisca", "Caiçara"],
    nota: "Tricampeão da Copa do Nordeste (2015, 2020 e 2023) e vice da Copa do Brasil de 1994. O Titular é o time eleito em 2014 na enquete do Diário do Nordeste.",
    fontes: [["Wikipédia: ídolos, títulos e técnicos", WIKI + "Ceará_Sporting_Club"], ["O Ceará de todos os tempos (Diário do Nordeste, 2014)", "https://diariodonordeste.verdesmares.com.br/jogada/o-ceara-de-todos-os-tempos-1.1027663"], ["Os maiores ídolos e artilheiros (Ceará Sporting Club, fascículo 6)", "https://nacaocervejeira.com.br/ebook-revista/clubes/ceara/fasciculo06.pdf"], ["Seleção da década do Ceará, 2010 a 2019 (O POVO)", "https://www.opovo.com.br/esportes/futebol/times/ceara/2019/12/26/confira-a-selecao-da-decada-do-ceara--de-2010-ate-2019--eleita-por-o-povo-e-pela-torcida.html"], ["Ceará de Todos os Tempos (Bola Clássica)", "https://bolaclassica.wordpress.com/2022/07/23/ceara-de-todos-os-tempos/"], ["8 maiores artilheiros da história do Ceará (Verminosos por Futebol)", "https://www.verminososporfutebol.com.br/8-maiores-artilheiros-da-historia-do-ceara/"], ["Há 15 anos o Ceará fazia história na Copa do Brasil (Diário do Nordeste)", "https://diariodonordeste.verdesmares.com.br/jogada/ha-15-anos-o-ceara-fazia-historia-na-copa-do-brasil-1.341538"], ["Ainda pintando o sete (Diário do Nordeste)", "https://diariodonordeste.verdesmares.com.br/jogada/ainda-pintando-o-sete-1.687486"], ["Ceará Sporting Club (Wikipédia)", "https://pt.wikipedia.org/wiki/Ceará_Sporting_Club"]] };

  /* ---------------- Alagoas e Rio Grande do Norte ---------------- */
  R["csa"] = { status: "revisao", fundacao: 1913,
    capitao: "", craques: [["Mimi", "Atacante titular nas finais da Copa Conmebol de 1999."], ["Missinho", "Atacante titular nas finais da Copa Conmebol de 1999."]],
    times: [
      xi("Titular", ["Otávio Oliveira", "Vice-campeão da Copa Conmebol de 1999."], "", [
        ["Veloso", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Mazinho", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Márcio Pereira", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Jivago", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Williams", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Roberto Alves", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Léo", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Bruno Alves", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Fábio Magrão", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Missinho", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."], ["Mimi", "Titular na primeira final da Copa Conmebol de 1999, no vice-campeonato."]], "4-4-2"),
      pend("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Ramon", "MEI"]],
    outrosTec: [],
    fontes: [["Wikipédia (inglês): escalações das finais da Copa Conmebol de 1999", "https://en.wikipedia.org/wiki/1999_Copa_CONMEBOL_Finals"]] };

  R["abc"] = { status: "revisao", fundacao: 1915,
    capitao: "", craques: [["Leandrão", "Centroavante do título da Série C de 2010."]],
    times: [
      xi("Titular", ["Leandro Campos", "Campeão da Série C de 2010."], "", [
        ["Wellington", "Titular no jogo decisivo do título da Série C de 2010."], ["Sueliton", "Titular no jogo decisivo do título da Série C de 2010."], ["Tiago Garça", "Titular no jogo decisivo do título da Série C de 2010."], ["Leonardo", "Titular no jogo decisivo do título da Série C de 2010."], ["Renatinho Potiguar", "Titular no jogo decisivo do título da Série C de 2010."], ["Basílio", "Titular no jogo decisivo do título da Série C de 2010."], ["Ricardo Oliveira", "Titular no jogo decisivo do título da Série C de 2010."], ["Pio", "Titular no jogo decisivo do título da Série C de 2010."], ["Jackson", "Titular no jogo decisivo do título da Série C de 2010."], ["Cascata", "Titular no jogo decisivo do título da Série C de 2010."], ["Leandrão", "Titular no jogo decisivo do título da Série C de 2010."]], "4-4-2"),
      insuf("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [],
    outrosTec: [],
    nota: "Maior campeão potiguar (57 títulos estaduais). O Titular é o time do título nacional, a Série C de 2010.",
    fontes: [["Wikipédia: títulos e escalação do jogo decisivo da Série C de 2010", WIKI + "ABC_Futebol_Clube"]] };


  /* ---------------- Maranhão, Paraíba e Sergipe ---------------- */
  R["sampaio-correa"] = { status: "revisao", fundacao: 1923,
    capitao: "", craques: [["Pelezinho", "Artilheiro do clube no título da Série B de 1972, com 8 gols."], ["Pimentinha", "Ponta com 285 jogos e 42 gols em 11 anos de clube."], ["Marcelo Baron", "Artilheiro da Série C de 1997, com 9 gols."]],
    times: [
      xi("Titular", ["Marçal Tolentino", "Campeão da Série B de 1972."], "", [
        ["Jurandir", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Célio Rodrigues", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Neguinho", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Nivaldo", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Valdecir Lima", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Gojoba", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Edmilson Leite", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Lima", "Titular no título da Série B de 1972, o primeiro título nacional do clube."], ["Djalma Campos", "Titular no título da Série B de 1972, o primeiro título nacional do clube."],
        ["Pelezinho", "Titular no título da Série B de 1972, o primeiro título nacional do clube. Artilheiro do clube na competição, com 8 gols."], ["Jaldemir", "Titular no título da Série B de 1972, o primeiro título nacional do clube."]], "4-2-4"),
      xi("Reserva", ["Roberto Fonseca", "Campeão da Copa do Nordeste de 2018."], "", [
        ["Andrey", "Titular no título da Copa do Nordeste de 2018."], ["Bruno Moura", "Titular no título da Copa do Nordeste de 2018."], ["Joécio", "Titular no título da Copa do Nordeste de 2018."], ["Maracás", "Titular no título da Copa do Nordeste de 2018."], ["Alyson", "Titular no título da Copa do Nordeste de 2018."], ["Willian Oliveira", "Titular no título da Copa do Nordeste de 2018."], ["Diego Silva", "Titular no título da Copa do Nordeste de 2018."], ["Fernando Sobral", "Titular no título da Copa do Nordeste de 2018."], ["João Paulo", "Titular no título da Copa do Nordeste de 2018."], ["Danielzinho", "Titular no título da Copa do Nordeste de 2018."],
        ["Uilliam", "Titular no título da Copa do Nordeste de 2018. Artilheiro do clube na competição, com 4 gols."]], "4-4-2"),
      xi("Suplente 1", ["Pinho", "Campeão da Série C de 1997."], "", [
        ["Geraldo", "Titular no título da Série C de 1997."], ["Erly", "Titular no título da Série C de 1997."], ["Gelásio", "Titular no título da Série C de 1997."], ["Nei", "Titular no título da Série C de 1997."], ["Lélis", "Titular no título da Série C de 1997."], ["Luís Almeida", "Titular no título da Série C de 1997."], ["Toninho", "Titular no título da Série C de 1997."], ["Ricardo", "Titular no título da Série C de 1997."], ["Jô", "Titular no título da Série C de 1997."],
        ["Marcelo Baron", "Titular no título da Série C de 1997. Artilheiro da competição, com 9 gols."], ["Adãozinho", "Titular no título da Série C de 1997."]]),
      xi("Suplente 2", ["Flávio Araújo", "Campeão da Série D de 2012."], "", [
        ["Rodrigo Ramos", "Titular no título da Série D de 2012."], ["Roniery", "Titular no título da Série D de 2012."], ["Mimica", "Titular no título da Série D de 2012."], ["Robinho", "Titular no título da Série D de 2012."], ["Deca", "Titular no título da Série D de 2012."], ["Dudu", "Titular no título da Série D de 2012."], ["Arlindo Maracanã", "Titular no título da Série D de 2012."], ["Eloir", "Titular no título da Série D de 2012."], ["Cleitinho", "Titular no título da Série D de 2012."], ["Wescley", "Titular no título da Série D de 2012."], ["Pimentinha", "Titular no título da Série D de 2012."]], "4-4-2")
    ],
    outros: [["Célio Codó", "ATA"], ["Caio Dantas", "ATA"], ["Gabriel Poveda", "ATA"], ["Mascote", "ATA"], ["Mundiquinho", "ATA"], ["Cabecinha", "ATA"]],
    outrosTec: ["Sérgio Ramírez", "Júlio Espinosa"],
    nota: "Único clube brasileiro campeão de três divisões nacionais diferentes (Séries B, C e D). Cada time é um elenco campeão, com escalação publicada.",
    fontes: [["Wikipédia: ídolos, artilheiros, técnicos, títulos e escalações dos times campeões", WIKI + "Sampaio_Corrêa_Futebol_Clube"]] };

  R["botafogo-pb"] = { status: "revisao", fundacao: 1931,
    capitao: "", craques: [["Pagé", "Goleiro, lenda do futebol paraibano e primeiro grande contratado do clube."], ["Warley", "Ídolo da campanha do título da Série D de 2013 e artilheiro do Paraibano daquele ano."]],
    times: [
      xi("Titular", "", "", [
        ["Pagé", "Titular no título paraibano de 1936."], ["Euclides", "Titular no título paraibano de 1936."], ["Márcio Teixeira", "Titular no título paraibano de 1936."], ["Pedro Macaco", "Titular no título paraibano de 1936."], ["Lemos", "Titular no título paraibano de 1936."], ["Américo Filho", "Titular no título paraibano de 1936."], ["Tonico", "Titular no título paraibano de 1936."], ["Ronal", "Titular no título paraibano de 1936."], ["Lucas", "Titular no título paraibano de 1936."], ["Hélio", "Titular no título paraibano de 1936."], ["Evan Holmes", "Titular no título paraibano de 1936."]], "2-3-5"),
      pend("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Remerson", "GOL"], ["Michel Alves", "GOL"], ["Magno Alves", "ZAG"], ["Djavan", "VOL"], ["Zaquel", "VOL"], ["Lenílson", "MEI"], ["Doda", "MEI"], ["Warley", "ATA"], ["Rafael Oliveira", "ATA"], ["Frontini", "ATA"]],
    outrosTec: ["Marcelo Vilar"],
    nota: "Campeão da Série D de 2013. O Titular é o time do primeiro título paraibano, em 1936; o Reserva deve sair do elenco de 2013, cuja escalação ainda não foi encontrada.",
    fontes: [["Wikipédia: jogadores de destaque, títulos e escalação de 1936", WIKI + "Botafogo_Futebol_Clube_(João_Pessoa)"]] };

  R["confianca"] = { status: "revisao", fundacao: 1936,
    capitao: "", craques: [["Audair", "Ídolo de 1985 a 1995, artilheiro do Sergipano de 1990."], ["Fábio", "Goleiro ídolo de 2001 a 2014."], ["Cristiano Alagoano", "Artilheiro da Copa do Nordeste de 2010, com 10 gols."]],
    times: [
      xi("Titular", "", "", [
        ["Fábio", "Entre os ídolos do clube. Goleiro de 2001 a 2014."], ["Cacau", "Entre os ídolos do clube."], ["Fiscina", "Entre os ídolos do clube."], ["Valdson", "Entre os ídolos do clube."], ["Lima Sergipano", "Entre os ídolos do clube."], ["Batista", "Entre os ídolos do clube."], ["Dinho", "Entre os ídolos do clube."], ["Luiz Carlos Bossa Nova", "Entre os ídolos do clube."],
        ["Audair", "Entre os ídolos do clube. Artilheiro do Sergipano de 1990, com 15 gols."], ["Nunes", "Entre os ídolos do clube. Artilheiro do Sergipano de 1974, com 17 gols."],
        ["Cristiano Alagoano", "Entre os ídolos do clube. Artilheiro da Copa do Nordeste de 2010, com 10 gols."]], "3-4-3"),
      insuf("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [["Éverson", "GOL"], ["Zé Luís", "GOL"], ["Geraldo", "MEI"], ["Richardson", "MEI"], ["Rocha", "MEI"], ["Edil Highlander", "ATA"], ["Iêdo", "ATA"], ["Joãozinho", "ATA"], ["Leandro Kivel", "ATA"], ["Merica", "ATA"], ["Nininho", "ATA"], ["Paulo Lumumba", "ATA"], ["Ruiter", "ATA"], ["Tito", "ATA"]],
    outrosTec: [],
    nota: "O Titular reúne os ídolos que o clube lista por posição; como a lista não tem laterais, o time joga num 3-4-3. Não há ídolos suficientes para os outros times.",
    fontes: [["Wikipédia: ídolos por posição, artilheiros e títulos", WIKI + "Associação_Desportiva_Confiança"]] };

  R["treze"] = { status: "revisao", fundacao: 1925,
    capitao: "",
    craques: [["Adelino", "O Leão do Galo, maior ídolo da torcida segundo o clube, com 151 gols em jogos oficiais."], ["Mário Buchudo", "Maior artilheiro da história do Treze, com 178 gols."], ["Harry Carey", "Goleiro dos anos 1950, o mais citado pelos torcedores antigos ouvidos pelo Museu Virtual do Esporte."]],
    times: [
      xi("Titular", ["Erandir Montenegro", "Campeão paraibano de 1989."], "", [
        ["Harry Carey", "Goleiro do time dos anos 1950."], ["Santana", "Lateral-direito do time de 1987."], ["Uray", "Campeão paraibano de 1950."], ["Hélio Carioca", "Destaque da defesa campeã de 1989."], ["Marco Antônio", "Lateral-esquerdo do time de 1987."], ["Germano", "Volante lembrado pelo toque refinado."], ["Roberto Nascimento", "Cabeça de área campeão de 1989."], ["Ruivo", "Meio-campo dos anos 1950."], ["Neto Surubim", "Gol do título de 1989."], ["Adelino", "151 gols em jogos oficiais."], ["Mário Buchudo", "178 gols, recorde do clube."]], "4-4-2"),
      pend("Reserva"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Jorge Hipólito", "GOL"], ["Rocha", "ATA"], ["Bola Sete", "MEI"], ["Dão", "ZAG"], ["Araújo", "ATA"], ["Rinaldo", "MEI"], ["Rodrigo Tabata", "MEI"], ["Julinho", "PE"]],
    outrosTec: ["Maurício Simões", "Janos Tatray"],
    nota: "Campeão paraibano 17 vezes, incluindo o título invicto de 1966, e participante da Série A de 1986. Sem votação publicada, a escolha usa os artilheiros, os ídolos citados por torcedores e os times de 1987 e 1989.",
    fontes: [["Wikipédia: títulos e história", WIKI + "Treze_Futebol_Clube"], ["Treze FC: perguntas frequentes", "https://trezefc.com.br/perguntas-frequentes/"], ["Jornal da Paraíba: Adelino, o Leão do Galo", "https://jornaldaparaiba.com.br/esportes/craques-do-passado-adelino-o-leao-do-galo"], ["Museu Virtual do Esporte: os maiores ídolos do futebol de Campina Grande", "https://museudoesportedecampinagrande.blogspot.com/2014/01/os-maiores-idolos-do-futebol-de-campina.html"], ["Museu Virtual do Esporte: Uray", "https://museudoesportedecampinagrande.blogspot.com/2012/12/idolos-do-futebol-de-campina-grande-uray.html"], ["Retalhos Históricos: Treze campeão paraibano de 1989", "https://cgretalhos.blogspot.com/2010/06/lembrancas-esportivas-treze-campeao.html"], ["Retalhos Históricos: Treze e Botafogo", "https://cgretalhos.blogspot.com/2017/03/memoria-futebolistica-treze-e-botafogo.html"], ["Retalhos Históricos: Jorge Hipólito", "https://cgretalhos.blogspot.com/2014/03/homenagem-jorge-hipolito-goleiro-que.html"], ["Meu Time na Rede: Treze 2 x 1 Criciúma, 1987", "https://www.meutimenarede.com.br/partidas/1766/campeonato-brasileiro-serie-b/1987-09-27/treze-pb-2-x-1-criciuma"]] };

  R["crb"] = { status: "revisao", fundacao: 1912,
    capitao: "",
    craques: [["Joãozinho Paulista", "Maior artilheiro da história do CRB e autor dos três gols na decisão de um dos turnos de 1976 contra o CSA."], ["Silva", "O Silva Cão, ponta-esquerda, marcou na vitória sobre o CSA que deu o tetracampeonato alagoano de 1979."], ["Roberval Davino", "Meia campeão alagoano em três décadas, depois escolhido pelo ge como melhor técnico do clube."]],
    times: [
      xi("Titular", ["Jorge Vasconcellos", "Oito estaduais entre 1964 e 1979."], "", [
        ["César", "Seis estaduais entre 1972 e 1979."], ["Melo", "Da geração do tetra de 1979."], ["Miguel Rosas", "Defensor do CRB de 1943 a 1963."], ["Zé Luiz", "Zagueiro campeão de 1964."], ["Carlinhos Pontal", "Lateral do tetra de 1979."], ["Roberto Menezes", "Campeão em 1970, 1972 e 1973."], ["Roberval Davino", "Oito estaduais como jogador."], ["Jorge da Sorte", "Abriu o ataque do tetra de 1979."], ["Joãozinho Paulista", "Maior artilheiro do clube."], ["Zé Carlos", "Zé do Gol, 19 na Série B de 2015."], ["Silva", "Marcou na decisão de 1979."]], "4-2-4"),
      xi("Reserva", ["Roberval Davino", "Melhor técnico do clube na escolha do ge em 2026."], "", [
        ["Vermelho", "Goleiro da decisão de 1973."], ["Ademir", "Titular na decisão de 1973."], ["Major", "Titular na decisão de 1973."], ["Adevaldo", "Titular na decisão de 1973."], ["Eraldo", "Titular na decisão de 1973."], ["Paulo Nylon", "Volante do time dos anos 1960."], ["Capeta", "Meio-campo da decisão de 1973."], ["Dario Marsiglia", "Pingo de Ouro, bi em 1950 e 1951."], ["Mano", "Ponta do time de 1973."], ["Canhoto", "Artilheiro alagoano em 1963 e 1964."], ["Santa Rita", "Ponta-esquerda dos anos 1950."]], "4-3-3"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Jadílson", "LE"], ["Wagner Diniz", "LD"], ["Júnior Amorim", "ATA"], ["Aloísio Chulapa", "ATA"], ["Pompéia", "GOL"], ["Naldo", "PD"], ["Wailton", "PE"]],
    outrosTec: [],
    nota: "Tetracampeão alagoano de 1976 a 1979 e campeão de todos os estaduais de 2022 a 2026. A escolha se apoia na lista de ídolos do clube, na seleção de revelados do ge e nas escalações das decisões de 1973 e 1979.",
    fontes: [["Wikipédia: títulos", WIKI + "Clube_de_Regatas_Brasil"], ["Conheça os grandes ídolos do CRB", "https://web.archive.org/web/20250207115612/https://brasileiraoserieb.com.br/conheca-os-grandes-idolos-do-crb/"], ["ge: seleção histórica dos jogadores revelados pelo CRB", "https://ge.globo.com/al/arquivo/futebol/times/crb/noticia/2026/06/04/iria-longe-na-copa-selecao-historica-dos-jogadores-revelados-pelo-crb-tem-firmino-e-pepe.ghtml"], ["CRB: reencontro com ídolos do tetracampeonato de 1979", "https://crboficial.com.br/futebol/crb-promove-reencontro-emocionante-com-idolos-do-tetracampeonato-de-1979"], ["Museu dos Esportes: os craques", "https://museudosesportes.blogspot.com/2014/01/os-craques.html"], ["Museu dos Esportes: jogos inesquecíveis", "https://museudosesportes.blogspot.com/2018/10/jogos-inesqueciveis-do-nosso-futebol.html"], ["Museu dos Esportes: fotos de lances do futebol", "https://museudosesportes.blogspot.com/2017/03/fotos-de-lances-do-futebol.html"], ["Campeões do Futebol: história do CRB", "https://www.campeoesdofutebol.com.br/hist_crb.html"], ["JBT Notícias: jogo beneficente com Carlinhos Pontal", "https://www.jbtnoticias.com.br/p/de-acordo-com-o-sindicato-dos-atletas.html"]] };


  /* ---------------- Goiás e Distrito Federal ---------------- */
  R["goias"] = { status: "revisao", fundacao: 1943,
    capitao: "Sílvio Criciúma", capitaoNota: "Capitão do título da Série B de 1999.",
    craques: [["Harlei", "Recordista de jogos pelo clube, com 831."], ["Araújo", "Maior artilheiro da história do Goiás, com 145 gols."], ["Luvanor", "Meia revelado no clube e campeão goiano em três anos."]],
    times: [
      xi("Titular", ["Paulo Gonçalves", "Técnico do time quinto colocado no Brasileirão de 1983."], "Sílvio Criciúma", [
        ["Harlei", "Recordista de jogos pelo clube, com 831."], ["Zé Teodoro", "Titular na campanha do Brasileirão de 1983."], ["Macalé", "118 jogos no Brasileirão e campeão goiano de 1966."], ["Sílvio Criciúma", "Capitão do título da Série B de 1999."], ["Jadílson", "Bola de Prata no Brasileirão de 2005."], ["Josué", "Campeão da Série B de 1999."], ["Uidemar", "Tricampeão goiano nos anos 1980."], ["Luvanor", "Campeão goiano em 1981, 1983 e 1990."], ["Fernandão", "108 gols e campeão da Série B de 1999."], ["Araújo", "Maior artilheiro do clube, com 145 gols."], ["Lincoln", "Mais de cem gols e artilheiro goiano nos anos 1970."]], "4-4-2"),
      xi("Reserva", ["Geninho", "Terceiro colocado no Brasileirão de 2005."], "Ernando", [
        ["Tadeu", "Goleiro com 400 jogos completados em 2026."], ["Paulo Baier", "78 gols em duas passagens."], ["Ernando", "405 jogos e campeão da Série B de 2012."], ["André Dias", "Escolhido em seleções de torcedores e cronistas."], ["Lira", "Campeão goiano de 1990."], ["Amaral", "373 jogos pelo clube."], ["Matinha", "No clube de 1971 a 1982."], ["Danilo", "Campeão da Série B de 1999 e sete vezes campeão goiano."], ["Tuíra", "63 jogos no Brasileirão entre 1973 e 1975."], ["Túlio Maravilha", "93 gols pelo clube."], ["Dill", "133 gols pelo clube."]], "4-4-2"),
      xi("Suplente 1", ["Hélio dos Anjos", "Campeão da Série B de 1999."], "", [
        ["Amauri", "Goleiro da seleção publicada em guia da CBF em 2015."], ["Triel", "No clube de 1973 a 1979."], ["Rafael Tolói", "Revelado no clube, com mais de 100 jogos."], ["Alexandre Neto", "Escolhido em seleções de torcedores e cronistas."], ["Augusto", "Tricampeão goiano de 1994 a 1996."], ["Túlio Guerreiro", "Campeão da Série B de 1999."], ["Carlos Alberto Santos", "Revelado no clube e titular em 1983."], ["Cacau", "105 jogos no Brasileirão pelo clube."], ["Alex Dias", "94 gols pelo clube."], ["Paghetti", "18 gols em 64 jogos no Brasileirão."], ["Michael", "Revelação do Brasileirão de 2019."]], "4-2-4"),
      insuf("Suplente 2")
    ],
    outros: [["Fabão", "ZAG"], ["Wilson Goiano", "LD"], ["Adalberto", "LE"], ["Cláudio Macedo", "LE"]],
    outrosTec: ["Artur Neto"],
    nota: "O time segue as seleções de todos os tempos escaladas por torcedores, dirigentes, cronistas e ex-jogadores e publicadas em 2020. O Goiás venceu a Série B em 1999 e 2012, foi vice da Copa do Brasil de 1990 e da Copa Sul-Americana de 2010 e terminou o Brasileirão de 2005 em terceiro.",
    fontes: [["Wikipédia (inglês): escalações das finais da Copa Sul-Americana de 2010", "https://en.wikipedia.org/wiki/2010_Copa_Sudamericana_finals"], ["A seleção do Goiás Esporte Clube", "https://sagresonline.com.br/a-selecao-do-goias-esporte-clube/"], ["Em guia da CBF, torcedores ilustres escalam seus times dos sonhos", "https://www.gremioavalanche.net/noticia/11543/em-guia-da-cbf-torcedores-ilustres-escalam-seus-times-dos-sonhos-veja"], ["Goiás 1999: campeão da Série B com um time recheado de ídolos", "https://sagresonline.com.br/goias-1999-campeao-brasileiro-serie-b-com-um-time-recheado-de-idolos/"], ["Os maiores artilheiros da história do Goiás", "https://www.minhatorcida.com.br/maiores-artilheiros-da-historia-do-goias/"], ["Tadeu completa 400 jogos pelo Goiás", "https://tribunadoplanalto.com.br/?p=109833"], ["Grandes ídolos, Portal do Torcedor Esmeraldino", "https://portalesmeraldino.wordpress.com/grandes-idolos/"], ["Morreu Adalberto, titular do Goiás de 1983", "https://jornalopcao.com.br/colunas-e-blogs/imprensa/morreu-adalberto-sabaozinho-titular-do-melhor-goias-de-todos-os-tempos-529275/"], ["Goiás Esporte Clube, Wikipédia", "https://pt.wikipedia.org/wiki/Goiás_Esporte_Clube"]] };

  R["brasiliense"] = { status: "revisao", fundacao: 2000,
    capitao: "", craques: [["Gil Baiano", "Meia titular nas finais da Copa do Brasil de 2002."], ["Wellington Dias", "Atacante titular nas finais da Copa do Brasil de 2002."]],
    times: [
      xi("Titular", ["Péricles Chamusca", "Vice-campeão da Copa do Brasil de 2002."], "", [
        ["Donizeti", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Moisés", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Aldo", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Tiago", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Emerson", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Evandro", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Carioca", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Maurício", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Gil Baiano", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Wellington Dias", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."], ["Jackson", "Titular nas finais da Copa do Brasil de 2002, no vice-campeonato."]], "4-4-2"),
      insuf("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [], outrosTec: [],
    nota: "Clube fundado em 2000: o Titular é o time vice-campeão da Copa do Brasil de 2002; não há ídolos suficientes para os outros times.",
    fontes: [["Wikipédia: escalações das finais da Copa do Brasil de 2002", WIKI + "Final_da_Copa_do_Brasil_de_Futebol_de_2002"]] };

  R["gama"] = { status: "revisao", fundacao: 1975,
    capitao: "Fantato", capitaoNota: "Capitão do Gama em 1981, ano do título do Torneio Centro-Oeste, do qual foi artilheiro com 7 gols.",
    craques: [["Fantato", "Centroavante campeão de 1979, com 49 gols em 68 jogos oficiais pelo Gama."], ["Rodrigo Beckham", "Meia destacado no título da Série B de 1998 e escalado no time dos sonhos de Manoel Silva."], ["Romualdo", "Atacante formado no clube, peça da conquista da Série B de 1998, com 109 jogos no estadual."]],
    times: [
      xi("Titular", ["Vagner Benazzi", "Campeão da Série B de 1998."], "Fantato", [
        ["Marcelo Cruz", "Campeão da Série B de 1998."], ["Paulo Henrique", "118 jogos no estadual pelo Gama."], ["Gerson", "Titular na final de 1998."], ["Nen", "Mais de 200 jogos pelo clube."], ["Rochinha", "Campeão da Série B de 1998."], ["Deda", "110 jogos no estadual pelo Gama."], ["Kabila", "Campeão da Série B de 1998."], ["Rodrigo Beckham", "Craque da campanha de 1998."], ["Lindomar", "Melhor do Brasiliense de 1999."], ["Fantato", "49 gols em 68 jogos oficiais."], ["Romualdo", "Formado no clube, campeão de 1998."]], "4-4-2"),
      xi("Reserva", ["Martim Francisco", "Campeão brasiliense de 1979."], "", [
        ["Rodolfo", "No time dos sonhos de Manoel Silva."], ["Carlão", "123 jogos no estadual pelo Gama."], ["Jairo", "Titular na final de 1998."], ["Zinha", "139 jogos no estadual pelo Gama."], ["Manoel Silva", "Lateral do Gama nos primeiros anos."], ["Santana", "Titular da equipe campeã de 1979."], ["Humberto", "Volante da Série B de 1998."], ["Rodriguinho", "Oitavo maior artilheiro do DF."], ["Manoel Ferreira", "Meio-campo campeão de 1979."], ["Dimba", "Artilheiro do Brasil em 2002."], ["Robertinho", "Atacante campeão de 1979."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Kidão", "ZAG"], ["Péricles", "MEI"], ["Roldão", "PD"], ["Lino", "ATA"], ["Hélio", "GOL"], ["Ésio", "VOL"], ["Nei Bala", "ATA"]],
    outrosTec: ["Orlando Lelé", "Airton Nogueira"],
    nota: "Campeão da Série B de 1998 e de 15 estaduais, o primeiro em 1979. A escolha cruza o time dos sonhos do ex-jogador Manoel Silva com os recordes de jogos e gols e com as equipes de 1979 e 1998.",
    fontes: [["Wikipédia: títulos e técnicos", WIKI + "Sociedade_Esportiva_do_Gama"], ["Almanaque do Futebol Brasiliense: Dream Team do Gama", "https://historiafutebolbrasiliense.blogspot.com/2017/02/dream-team-gama.html"], ["Superesportes: 20 anos do título da Série B", "https://www.df.superesportes.com.br/app/noticias/futebol/futebol-candango/2018/12/20/noticia_futebol_candango,63501/20-anos-titulo-serie-b-gama.shtml"], ["Almanaque: os vinte jogadores que mais defenderam o Gama", "https://historiafutebolbrasiliense.blogspot.com/2025/02/top-20-os-vinte-jogadores-que-mais.html"], ["Almanaque: Fantato", "https://historiafutebolbrasiliense.blogspot.com/2024/03/craques-de-ontem-e-de-hoje-fantato.html"], ["Almanaque: Lindomar", "https://historiafutebolbrasiliense.blogspot.com/2020/05/aniversariante-do-dia-lindomar.html"], ["Almanaque: Romualdo", "https://historiafutebolbrasiliense.blogspot.com/2026/11/esquecidos-pelo-tempo-romualdo.html"], ["Almanaque: Paulo Henrique", "https://historiafutebolbrasiliense.blogspot.com/2026/07/ficha-tecnica-paulo-henrique.html"], ["Almanaque: Gerson", "https://historiafutebolbrasiliense.blogspot.com/2018/03/ficha-tecnica-gerson.html"], ["Almanaque: Nen", "https://historiafutebolbrasiliense.blogspot.com/2023/03/craques-de-ontem-e-de-hoje-nen.html"], ["Almanaque: Chaguinha", "https://historiafutebolbrasiliense.blogspot.com/2020/04/ficha-tecnica-chaguinha.html"], ["Almanaque: Zinha", "https://historiafutebolbrasiliense.blogspot.com/2023/01/ficha-tecnica-zinha.html"], ["Almanaque: Dimba", "https://historiafutebolbrasiliense.blogspot.com/2017/12/craques-de-ontem-e-de-hoje-dimba.html"], ["Almanaque: Rodriguinho", "https://historiafutebolbrasiliense.blogspot.com/2023/12/serie-os-dez-maiores-artilheiros-do_01209457836.html"], ["Almanaque: formação de 1979", "https://historiafutebolbrasiliense.blogspot.com/2023/02/formacoes-gama-1979.html"], ["Meu Time na Rede: Criciúma 1 x 1 Gama, 1998", "https://www.meutimenarede.com.br/partidas/997/campeonato-brasileiro-serie-b/1998-11-19/criciuma-1-x-1-gama-df"], ["Meu Time na Rede: Gama 1 x 2 Criciúma, 2002", "https://www.meutimenarede.com.br/partidas/740/copa-do-brasil/2002-02-20/gama-df-1-x-2-criciuma"]] };

  R["vila-nova"] = { status: "revisao", fundacao: 1943,
    capitao: "Tim", capitaoNota: "Capitão no título goiano de 2005.",
    craques: [["Guilherme", "Centroavante eleito o maior jogador do clube em 2013 e unanimidade entre os comentaristas da Sagres."], ["Zé Henrique", "Ponta-direita do tetracampeonato goiano e artilheiro do estadual em 1980 e 1984."], ["Túlio Maravilha", "99 gols pelo clube e artilheiro da Série C de 2007 e da Série B de 2008."]],
    times: [
      xi("Titular", ["Márcio Fernandes", "Campeão da Série C em 2015 e 2020."], "Tim", [
        ["Serginho", "Goleiro do time de 1978 a 1980."], ["Zé Luís", "No clube entre 1969 e 1984."], ["Timoura", "Campeão goiano de 1978 a 1980 e em 1982."], ["Rafael Donato", "160 jogos e 17 gols."], ["Cândido", "138 jogos pelo clube."], ["Roberto Oliveira", "Seis títulos goianos."], ["Tim", "Goiano de 1995 e 2005, Série C de 1996."], ["Zé Henrique", "Artilheiro do Goiano em 1980 e 1984."], ["Guilherme", "Eleito o maior jogador do clube em 2013."], ["Túlio Maravilha", "99 gols pelo clube."], ["Paulinho", "No clube de 1978 a 1983."]], "4-2-4"),
      xi("Reserva", ["Roberval Davino", "Campeão invicto da Série C de 1996."], "", [
        ["Humberto", "Campeão da Série C de 1996."], ["Triel", "No clube de 1979 a 1981."], ["Wladimir", "Campeão da Série C de 1996."], ["Higo", "No clube de 2002 a 2009."], ["Willian Formiga", "Série C de 2020 e acesso de 2026."], ["Heleno", "Titular na final goiana de 2005."], ["João Vieira", "98 jogos de liga e 15 gols."], ["Alan Mineiro", "45 gols; marcou na final da Série C de 2020."], ["Danival", "No clube em 1979-80 e 1984."], ["Wando", "190 jogos e 30 gols."], ["Roni", "Campeão da Série C de 1996."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Georgemy", "GOL"], ["Jorge Vitório", "GOL"], ["Marquinhos Paraná", "LD"], ["Jorge Fernandes", "ZAG"], ["Luciano", "LE"], ["Sabino", "MEI"], ["Fernandinho", "PD"], ["Bé", "ATA"], ["Silvinho", "ATA"]],
    outrosTec: ["Guto Ferreira", "Vail Mota", "Teodorico"],
    nota: "Tricampeão da Série C (1996, 2015 e 2020) e promovido à Série A pela primeira vez em 2026. Túlio Maravilha é o maior artilheiro do clube, com 99 gols.",
    fontes: [["Wikipédia: artilheiro, técnicos e títulos", WIKI + "Vila_Nova_Futebol_Clube"], ["Qual o maior ídolo do Vila Nova? (Sagres)", "https://sagresonline.com.br/qual-o-maior-idolo-do-vila-nova-heroi-colorado-e-unanimidade-entre-comentaristas-da-sagres/"], ["Top 5 ídolos do Vila Nova (Futebol na Veia)", "https://www.futebolnaveia.com.br/top-5-idolos-do-futebol-vila-nova-go/"], ["Relembre o título de 1996 (Sagres)", "https://sagresonline.com.br/relembre-o-titulo-conquistado-pelo-vila-nova-em-1996/"], ["Vila Nova campeão da Série C de 2020 (FGF)", "https://www.fgf.esp.br/pt/noticias/view.php?q=22591"], ["Temporada 2026 do Vila Nova (Wikipédia em inglês)", "https://en.wikipedia.org/wiki/2026_Vila_Nova_Futebol_Clube_season"], ["Futebol de Goyaz, fichas de jogadores e partidas", "https://futeboldegoyaz.com.br/"], ["Tim, capitão do título goiano de 2005 (Mais Goiás)", "https://www.maisgoias.com.br/esportes/futebol/futebol-goiano/vila-nova/comparado-a-idolo-do-vila-joao-vieira-sonha-com-acesso-e-elege-melhor-jogo-pelo-tigrao/"]] };

  R["atletico-go"] = { status: "revisao", fundacao: 1937,
    capitao: "Márcio", capitaoNota: "Goleiro e capitão por mais de nove anos, com 532 jogos e 37 gols.",
    craques: [["Márcio", "Goleiro citado pelos seis comentaristas na lista da Sagres; 532 jogos e 37 gols."], ["Baltazar", "Fez 31 gols no Goiano de 1978, recorde do campeonato segundo o clube."], ["Robston", "Volante campeão da Série C de 2008 e melhor jogador do Goiano de 2010."]],
    times: [
      xi("Titular", ["Marcelo Cabo", "Campeão da Série B de 2016."], "Márcio", [
        ["Márcio", "532 jogos e 37 gols."], ["Rafael Cruz", "Campeão da Série C de 2008."], ["Gilson", "Campeão da Série C de 2008."], ["Jairo", "Campeão da Série C de 2008."], ["Chiquinho", "Campeão da Série C de 2008."], ["Robston", "Melhor jogador do Goiano de 2010."], ["Pituca", "Goiano de 2007, 2010 e 2011."], ["Lindomar", "Campeão da Série C em 1990 e 2008."], ["Anaílson", "Campeão da Série C de 2008."], ["Baltazar", "31 gols no Goiano de 1978."], ["Valdeir", "Campeão goiano em 1985 e 1988."]], "4-4-2"),
      xi("Reserva", ["Mauro Fernandes", "Técnico durante a Série C de 2008."], "", [
        ["Maurício Kozlinski", "Destaque do acesso de 2019."], ["Dudu", "139 jogos entre 2020 e 2022."], ["Gilvan", "129 jogos de liga e 8 gols."], ["Lino", "Campeão da Série B de 2016."], ["Thiago Feltri", "78 jogos de liga em duas passagens."], ["Marlon Freitas", "163 jogos entre 2020 e 2022."], ["Agenor", "Campeão goiano de 2011."], ["Jorginho", "329 jogos, segundo em partidas."], ["Elias", "12 gols no Brasileirão de 2010."], ["Marcão", "25 gols na Série C de 2008."], ["Luiz Fernando", "Artilheiro do Goiano em 2023 e 2024."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Kléver", "GOL"], ["Matheus Ribeiro", "LD"], ["Marllon", "ZAG"], ["Marçal", "ZAG"], ["Natanael", "LE"], ["Michel", "VOL"], ["Epitácio", "MEI"], ["Júlio César", "ATA"], ["Juninho", "ATA"], ["Júnior Viçosa", "ATA"], ["Tarzan", "ATA"], ["Dadi", "ATA"]],
    outrosTec: ["René Simões", "Geninho"],
    nota: "Campeão da Série B de 2016 e semifinalista da Copa Sul-Americana de 2022. Baltazar tem o recorde de gols numa temporada (31, em 1978).",
    fontes: [["Wikipédia: artilheiros e títulos", WIKI + "Atlético_Clube_Goianiense"], ["Top 5 do Atlético Goianiense nos seus 84 anos (Sagres)", "https://sagresonline.com.br/top-5-do-atletico-clube-goianiense-nos-seus-84-anos/"], ["Top 5 ídolos do Atlético-GO (Futebol na Veia)", "https://www.futebolnaveia.com.br/top-5-idolos-do-futebol-atletico-go/"], ["História do clube (site oficial)", "https://atleticogoianiense.com.br/historia.html"], ["Fim da era Márcio (O Hoje)", "https://ohoje.com/2016/07/27/fim-da-era-marcio/"], ["Elias relembra o ano de 2010 (Sagres)", "https://sagresonline.com.br/atletico-go-elias-relembra-o-emocionante-ano-de-2010-da-muitas-saudades/"], ["Atlético-GO 5 x 3 Tupi, Série B 2016 (Gazeta Esportiva)", "https://www.gazetaesportiva.com/?p=2383569"], ["O mais longevo do Atlético-GO (Dragão Goiano)", "https://dragaogoiano.com/noticias-do-atletico-goianiense/quem-e-o-mais-longevo-do-atletico-go-saida-de-baralhas-deixa-espaco-para-outro-jogador-com-mais-de-100-atuacoes/"], ["Futebol de Goyaz, fichas de jogadores", "https://futeboldegoyaz.com.br/"]] };

  /* ---------------- Mato Grosso e Mato Grosso do Sul ---------------- */
  R["cuiaba"] = { status: "revisao", fundacao: 2001,
    capitao: "Walter", capitaoNota: "Capitão do Cuiabá na Série A.",
    craques: [["Walter", "Recordista de jogos e eleito o maior ídolo do clube por jornalistas em 2023."], ["Fernando", "Maior artilheiro da história do Cuiabá, com 54 gols."], ["Bogé", "Volante com 177 jogos e quatro títulos estaduais."]],
    times: [
      xi("Titular", ["Ary Marques", "Técnico com mais jogos pelo clube, 124."], "Walter", [
        ["Walter", "Recordista de jogos pelo clube, com 203."], ["Matheus Alexandre", "102 jogos pelo clube."], ["Marllon Borges", "194 jogos entre 2021 e 2024."], ["Alan Empereur", "Terceiro em número de jogos pelo clube."], ["Natanael", "101 jogos pelo clube."], ["Bogé", "177 jogos e quatro títulos estaduais."], ["Jean", "171 jogos e quatro títulos estaduais."], ["Fernando", "Maior artilheiro do clube, com 54 gols."], ["Denilson", "149 jogos entre 2022 e 2025."], ["Elton", "Artilheiro do time no acesso à Série A em 2020."], ["Isidro Pitta", "33 gols em 108 jogos."]], "4-4-2"),
      xi("Reserva", ["Itamar Schulle", "95 jogos no comando do clube."], "", [
        ["João Carlos", "101 jogos pelo clube."], ["João Lucas", "84 jogos entre 2021 e 2022."], ["Anderson Conceição", "108 jogos, Copa Verde de 2019 e acesso de 2020."], ["Ednei", "101 jogos pelo clube."], ["Uendel", "84 jogos entre 2021 e 2023."], ["Lucas Mineiro", "109 jogos entre 2023 e 2025."], ["Fernando Sobral", "109 jogos entre 2023 e 2024."], ["Rafael Gava", "132 jogos e tricampeão estadual de 2021 a 2023."], ["Max", "102 jogos pelo clube."], ["Deyverson", "32 gols em 83 jogos."], ["Moreno", "31 gols e campeão estadual em 2011 e 2013."]], "4-4-2"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Jonathan Cafu", "ATA"], ["Jenison", "ATA"], ["Felipe Marques", "ATA"], ["Clayson", "ATA"], ["Robinho", "ATA"], ["Buiú", "ATA"]],
    outrosTec: ["Marcelo Chamusca", "António Oliveira"],
    nota: "O Cuiabá foi fundado em 2001 e não tem seleção de todos os tempos publicada. O time usa os recordes de jogos e gols e a votação de jornalistas de 2023, que elegeu Walter o maior ídolo. O clube venceu a Copa Verde em 2015 e 2019 e subiu à Série A em 2020.",
    fontes: [["Wikipédia: mais jogos (com posições), artilheiros, técnicos e títulos", WIKI + "Cuiabá_Esporte_Clube"], ["Cuiabá Esporte Clube, Wikipédia", "https://pt.wikipedia.org/wiki/Cuiabá_Esporte_Clube"], ["Jornalistas elegem goleiro Walter como maior ídolo da história do Cuiabá", "https://mtesporte.com.br/esporte/jornalistas-elegem-goleiro-walter-como-maior-idolo-da-historia-do-cuiaba-veja-o-top-4/"], ["Top 5 ídolos do futebol: Cuiabá", "https://www.futebolnaveia.com.br/top-5-idolos-do-futebol-cuiaba/"], ["Os 10 maiores artilheiros da história do Cuiabá", "https://www.minhatorcida.com.br/maiores-artilheiros-da-historia-do-cuiaba/"], ["Maiores artilheiros do Cuiabá, Vamos Dourado", "https://vamosdourado.com/maiores-artilheiros/"]] };

  R["operario-ms"] = { status: "revisao", fundacao: 1938,
    capitao: "",
    craques: [["Manga", "Goleiro da campanha do 3º lugar no Brasileiro de 1977. Sofreu 13 gols em 20 jogos."], ["Arturzinho", "Eleito o melhor jogador da Copa Presidente de 1982, na Coreia do Sul, torneio dividido com a seleção sul-coreana."], ["Lima", "Centroavante de 51 gols pelo clube, vendido ao Corinthians em 1984."]],
    times: [
      xi("Titular", ["Carlos Castilho", "Treinou o time do 3º lugar no Brasileiro de 1977."], "", [
        ["Manga", "13 gols sofridos em 20 jogos."], ["Paulinho", "Semifinalista do Brasileiro de 1977."], ["Silveira", "Semifinalista do Brasileiro de 1977."], ["Biluca", "Semifinalista do Brasileiro de 1977."], ["Escurinho", "Semifinalista do Brasileiro de 1977."], ["Edson", "Semifinalista do Brasileiro de 1977."], ["Arturzinho", "Melhor jogador do torneio da Coreia em 1982."], ["Roberto César", "8 gols no Brasileiro de 1977."], ["Tadeu Santos", "Gol da vitória sobre o São Paulo na semifinal."], ["Lima", "51 gols pelo clube."], ["Peri", "Titular no 1 a 0 sobre o São Paulo em 1978."]], "4-3-3"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Everaldo", "ATA"], ["Tadeu Macrini", "ATA"], ["Pastoril", "MEI"], ["Marinho", "MEI"], ["Cuca", "PE"], ["Amarildo Carvalho", "ZAG"], ["Jones", "ATA"]],
    outrosTec: [],
    nota: "Terceiro lugar no Brasileiro de 1977, o clube tem quatro títulos mato-grossenses e 15 sul-mato-grossenses. O Titular parte do time de 1977, com Arturzinho e Lima pelas marcas individuais nos anos 1980.",
    fontes: [["Wikipédia: títulos e história", WIKI + "Operário_Futebol_Clube"], ["Campo Grande News: Morenão, 55 anos", "https://www.campograndenews.com.br/beba-das-cronicas/morenao-55-anos-de-historias-e-muitas-aventuras"], ["Campeões do Futebol: Operário no Brasileiro de 1977", "https://www.campeoesdofutebol.com.br/bras77_operarioms.html"], ["Wikipédia: Campeonato Brasileiro de 1977", "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1977"], ["Campo Grande News: o título na Coreia do Sul", "https://www.campograndenews.com.br/esportes/ha-43-anos-o-operario-conquistava-o-seu-mundial-na-coreia-do-sul"], ["Campo Grande News: Tadeu Macrini e Lima", "https://www.campograndenews.com.br/esportes/tadeu-macrini-e-lima-encontro-de-idolos-dos-bons-tempos-do-operario"], ["Campo Grande News: Manga no Operário", "https://www.campograndenews.com.br/esportes/recorde-como-o-ex-goleiro-manga-chegou-ao-operario-em-1977"], ["Campo Grande News: Pastoril", "https://www.campograndenews.com.br/esportes/de-idolo-do-futebol-a-gerente-de-loja-de-tapecaria-a-vida-fora-dos-gramados"], ["Campeões do Futebol: Operário", "https://www.campeoesdofutebol.com.br/hist_operarioms.html"]] };

  /* ---------------- Norte ---------------- */
  R["paysandu"] = { status: "revisao", fundacao: 1914,
    capitao: "Gino", capitaoNota: "Capitão nas conquistas da Série B de 2001 e da Copa dos Campeões de 2002.",
    craques: [["Quarentinha", "Eleito o maior jogador do clube, com 12 títulos paraenses."], ["Bené", "Maior artilheiro da história do Paysandu."], ["Sandro Goiano", "Volante escolhido nas seleções de 2010 e de 2020."]],
    times: [
      xi("Titular", ["Givanildo Oliveira", "Campeão da Série B de 2001 e da Copa dos Campeões de 2002."], "Gino", [
        ["Castilho", "Eleito o maior goleiro do clube e campeão paraense de 1965."], ["Yago Pikachu", "221 jogos e 62 gols pelo clube."], ["Gino", "Capitão da Série B de 2001 e da Copa dos Campeões de 2002."], ["João Tavares", "Onze anos no clube e cinco títulos paraenses."], ["Paulo Tavares", "Escolhido nas seleções de 2010 e de 2020."], ["Sandro Goiano", "Campeão da Série B de 2001 e da Copa dos Campeões de 2002."], ["Quarentinha", "Cerca de 750 jogos e 12 títulos paraenses."], ["Chico Spina", "Destaque do time campeão paraense de 1981."], ["Bené", "Maior artilheiro do clube, com cerca de 250 gols."], ["Robilotta", "70 gols e quatro títulos paraenses."], ["Ércio", "104 gols pelo clube."]], "4-2-4"),
      xi("Reserva", ["Joel Martins", "Campeão da Série B de 1991."], "", [
        ["Marcão", "Campeão da Série B de 2001 e da Copa dos Campeões de 2002."], ["Gilvandro", "Zagueiro da seleção eleita em 2010."], ["Maurício", "Nove anos no clube e cinco títulos paraenses."], ["Sérgio", "Campeão da Série B de 2001 e da Copa dos Campeões de 2002."], ["Oliveira", "Lateral-direito da seleção eleita em 2010."], ["Rogerinho", "Campeão da Série B de 2001 e da Copa dos Campeões de 2002."], ["Iarley", "Autor do gol da vitória sobre o Boca Juniors em 2003."], ["Quarenta", "208 gols pelo clube entre 1927 e 1945."], ["Lino", "Titular na campanha da Série B de 2001."], ["Hélio", "237 gols e maior artilheiro do Re-Pa, com 48."], ["Robgol", "91 gols e destaque da Série A de 2005."]], "3-5-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Vandick", "ATA"], ["Vila", "PD"], ["Carlos Alberto Urubu", "ATA"], ["Cabinho", "ATA"], ["Zé Augusto", "ATA"], ["Pau Preto", "LD"], ["Marcos", "LD"], ["Luís Fernando", "LE"], ["Vélber", "MEI"], ["Jóbson", "MEI"], ["Jajá", "ATA"], ["Valentim", "LD"], ["Luís Carlos Trindade", "MEI"], ["Cacaio", "ATA"]],
    outrosTec: ["Darío Pereyra"],
    nota: "O time parte da seleção eleita por cem votantes em 2010 e da seleção de jornalistas de 2020. O Paysandu venceu a Série B em 1991 e 2001 e a Copa dos Campeões de 2002, título que abriu a vaga na Libertadores de 2003.",
    fontes: [["Wikipédia: títulos, técnicos e escalações de 2001 e 2002", WIKI + "Paysandu_Sport_Club"], ["Jornalistas e comentaristas esportivos escalam o melhor Paysandu de todos os tempos", "https://www.oliberal.com/esportes/paysandu/jornalistas-e-comentaristas-esportivos-escalam-o-melhor-paysandu-de-todos-os-tempos-1.273627"], ["Quarentinha, com a seleção eleita em 2010, Wikipédia", "https://pt.wikipedia.org/wiki/Paulo_Benedito_dos_Santos_Braga"], ["Paysandu lamenta morte de zagueiro histórico e multicampeão", "https://diariodopara.com.br/bola/paysandu-lamenta-morte-de-zagueiro-historico-e-multicampeao/"], ["Papão dá adeus a Maurício, um dos maiores zagueiros da história bicolor", "https://www.paysandu.com.br/noticias/6183/papao-da-adeus-a-mauricio-um-dos-maiores-zagueiros-da-historia-bicolor"], ["Top 5 ídolos do futebol: Paysandu", "https://www.futebolnaveia.com.br/top-5-idolos-do-futebol-paysandu/"], ["DOL escala negros que fizeram história no futebol paraense", "https://dol.com.br/esporte/esporte-para/noticia-557164-no-dia-da-consciencia-negra-dol-escala-negros-que-fizeram-historia-no-futebol-paraense.html"], ["Gilvandro: o craque galã", "https://pontadegol.blogspot.com/2018/12/gilvandro-o-craque-gala.html"], ["Remo x Paysandu: o infinito Re-Pa", "https://imortaisdofutebol.com/remo-x-paysandu-o-infinito-re-pa/"], ["Paysandu Sport Club, Wikipédia", "https://pt.wikipedia.org/wiki/Paysandu_Sport_Club"]] };

  R["remo"] = { status: "revisao", fundacao: 1905,
    capitao: "Mesquita", capitaoNota: "Meia do Remo nos anos 70 e 80. Era o capitão do time antes de Pagani, segundo o Diário do Pará.",
    craques: [["Alcino", "Tratado como maior ídolo do clube, ficou fora da votação de 2020 por ser considerado insuperável. Artilheiro do tricampeonato de 1973 a 1975."], ["Bira", "Fez 115 gols pelo Remo e foi artilheiro do Paraense em 1978 e 1979."], ["Dico", "Goleiro do Remo entre 1971 e 1981, com seis títulos paraenses. A imprensa do Pará o elegeu o melhor goleiro do estado no século 20."]],
    times: [
      xi("Titular", ["Joubert Meira", "Dirigiu o Remo em 1977 e 1978. É o técnico da seleção histórica do Bola Clássica."], "Mesquita", [
        ["Clemer", "Goleiro do Remo nos anos 90."], ["Marquinhos Belém", "Campeão da Série C de 2005."], ["Belterra", "Seis títulos paraenses pelo Remo."], ["Pagani", "Campeão paraense de 1986."], ["Cuca", "No clube de 1972 a 1976 e de 1979 a 1981."], ["Agnaldo de Jesus", "Eleito pela torcida em 2020, com 65,2% dos votos."], ["Artur", "Eleito pela torcida em 2020, com 59,2% dos votos."], ["Mesquita", "Eleito pela torcida em 2020, com 55,4% dos votos."], ["Ageu Sabiá", "Titular na Série A de 1993."], ["Alcino", "Fora de votação, por ser hors concours."], ["Bira", "115 gols pelo clube."]], "4-3-3"),
      xi("Reserva", ["Danilo Alvim", "Campeão paraense invicto em 1968."], "", [
        ["Dico", "Seis títulos paraenses."], ["Aranha", "Bola de Prata de 1972."], ["Chico Monte Alegre", "Terceiro da posição na votação de 2020, com 11,4% dos votos."], ["Dutra", "Zagueiro do tricampeonato dos anos 70."], ["Rômulo", "Segundo da posição na votação de 2020, com 23,4% dos votos."], ["Serginho", "Segundo da posição na votação de 2020, com 18,5% dos votos."], ["Gian", "Segundo da posição na votação de 2020, com 31,1% dos votos."], ["Rogério Belém", "Tetracampeão paraense em 1996."], ["Alex Dias", "Segundo da posição na votação de 2020, com 20,2% dos votos."], ["Luciano Viana", "Segundo da posição na votação de 2020, com 21,6% dos votos."], ["Roberto Diabo Louro", "Atacante do tricampeonato dos anos 70."]], "4-3-3"),
      xi("Suplente 1", ["Valdemar Carabina", "Campeão paraense de 1991, no terceiro título seguido do clube."], "", [
        ["Édson Cimento", "Bola de Prata de 1977."], ["Rosemiro", "Tricampeão paraense de 1973 a 1975."], ["Rui Azevedo", "Tricampeão paraense nos anos 70."], ["Mário César", "Titular na Série A de 1993."], ["Júnior", "Terceiro da posição na votação de 2020, com 20,8% dos votos."], ["Adérson", "Terceiro da posição na votação de 2020, com 11,2% dos votos."], ["Elias", "Volante do tricampeonato dos anos 70."], ["Alex Oliveira", "Terceiro da posição na votação de 2020, com 5,9% dos votos."], ["Luiz Müller", "Terceiro da posição na votação de 2020, com 15% dos votos."], ["Quiba", "Terceiro da posição na votação de 2020, com 19,3% dos votos."], ["Dadinho", "Quarto da posição na votação de 2020, com 12,1% dos votos."]], "4-4-2"),
      insuf("Suplente 2")
    ],
    outros: [["Francelísio", "GOL"], ["Orlando Brito", "GOL"], ["Lulu", "ZAG"], ["Coelho", "ZAG"], ["Rubilar", "ATA"], ["Amoroso", "ATA"], ["Robilotta", "ATA"], ["Neves", "ATA"], ["Júlio César Uri Geller", "ATA"]],
    outrosTec: ["Givanildo Oliveira", "Roberto Fernandes", "Agnaldo de Jesus"],
    nota: "Campeão da Série C de 2005 e da Copa Verde de 2021, com 48 títulos paraenses. Aranha (1972) e Édson Cimento (1977) foram Bola de Prata; Bira foi artilheiro do Paraense em 1978 e 1979. O Titular e o Reserva seguem a votação feita pelo clube em 2020, com Alcino fora da disputa por ser considerado insuperável.",
    fontes: [["Wikipédia: história, títulos e jogadores", WIKI + "Clube_do_Remo"], ["Remo de todos os tempos: percentuais da votação (Torcedores)", "https://www.torcedores.com/noticias/2020/05/torcida-do-remo-elege-melhor-time-de-todos-os-tempos"], ["Torcida azulina forma o Remo de todos os tempos (O Liberal)", "https://www.oliberal.com/esportes/remo/torcida-azulina-elege-jogadores-e-forma-o-remo-de-todos-os-tempos-1.272014"], ["Remo de todos os tempos: Bira fecha o elenco (ge)", "https://ge.globo.com/pa/futebol/times/remo/noticia/remo-de-todos-os-tempos-bira-e-eleito-o-melhor-centroavante-depois-de-alcino-e-fecha-elenco.ghtml"], ["Pagani, dois anos no Remo (Diário do Pará)", "https://diariodopara.com.br/noticias/pagani-dois-anos-no-remo-e-uma-eternidade-no-coracao-do-baenao/"], ["Dico, o gigante azulino (Diário do Pará)", "https://diariodopara.com.br/noticias/gratidao-e-reconhecimento-dico-o-gigante-azulino/"], ["Remo de Todos os Tempos (Bola Clássica)", "https://bolaclassica.wordpress.com/2024/06/03/remo-de-todos-os-tempos/"], ["Ídolo do Remo revela luta contra o câncer (DOL)", "https://dol.com.br/esporte/esporte-para/noticia-573161-idolo-do-remo-revela-luta-contra-o-cancer.html"], ["Grandes jogadores paraenses que serviram à Seleção (Trivela)", "https://trivela.com.br/brasil/nos-400-anos-de-belem-um-timaco-so-com-grandes-jogadores-paraenses-que-serviram-a-selecao/"], ["Clube do Remo (Wikipédia)", "https://pt.wikipedia.org/wiki/Clube_do_Remo"]] };

  R["amazonas"] = { status: "revisao", fundacao: 2019,
    capitao: "", craques: [["Sassá", "Titular na final da Série C de 2023 e artilheiro do clube em 2024."], ["Rafael Tavares", "Artilheiro da Série D de 2022, com 11 gols."], ["Ítalo", "Artilheiro da Série D de 2022, com 11 gols."]],
    times: [
      xi("Titular", ["Luizinho Vieira", "Campeão da Série C de 2023."], "", [
        ["Edson Marden", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Patrick", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Maycon", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Jackson", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["PH", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Julio Rusch", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Igor Bolt", "Titular na final de volta da Série C de 2023, título nacional do clube."],
        ["Ítalo", "Titular na final de volta da Série C de 2023, título nacional do clube. Artilheiro da Série D de 2022."], ["Rafael Tavares", "Titular na final de volta da Série C de 2023, título nacional do clube. Artilheiro da Série D de 2022."], ["Diego Torres", "Titular na final de volta da Série C de 2023, título nacional do clube."], ["Sassá", "Titular na final de volta da Série C de 2023, título nacional do clube."]], "4-4-2"),
      insuf("Reserva"), insuf("Suplente 1"), insuf("Suplente 2")
    ],
    outros: [], outrosTec: ["Rafael Lacerda"],
    nota: "Clube fundado em 2019. O Titular é o time campeão da Série C de 2023, com as posições pela ordem da escalação publicada.",
    fontes: [["Wikipédia: títulos, técnicos e escalação da final da Série C de 2023", WIKI + "Amazonas_Futebol_Clube"]] };

  /* ---------------- Espírito Santo ---------------- */
  R["rio-branco-es"] = { status: "revisao", fundacao: 1913,
    capitao: "",
    craques: [["Alcy Simões", "Maior artilheiro do clube, com 213 gols em 255 jogos, e apontado como o maior craque capixaba."], ["Paixão", "Primeiro grande ídolo, campeão em 1918, 1919, 1921 e 1924 e goleador do time de 1917 a 1928."], ["Jorge Reis", "Goleiro que passou 1.605 minutos sem sofrer gol em 1971."]],
    times: [
      xi("Titular", ["Laerte de Lima Soares", "Dirigia a equipe do Brasileiro de 1937."], "", [
        ["Jorge Reis", "1.605 minutos sem sofrer gol."], ["Reynaldo Ribeiro", "Campeão em 1919, técnico em 1938."], ["Hélio", "Zagueiro entre os ídolos do clube."], ["Alemão", "Médio do time de 1937."], ["José Pereira", "Centromédio do time de 1937."], ["Zemar", "Médio do time de 1937."], ["Marcionílio", "Ponta do time de 1937."], ["Paixão", "Campeão em 1918, 1919, 1921 e 1924."], ["Alcy Simões", "213 gols em 255 jogos."], ["Carlinhos Gabiru", "Segundo maior goleador do clube."], ["Renato", "Ponta do time de 1937."]], "2-3-5"),
      xi("Reserva", ["Paulinho de Almeida", "Técnico no Brasileiro de 1986."], "", [
        ["Rodolfo", "Goleiro do Brasileiro de 1986."], ["China", "Lateral do Brasileiro de 1986."], ["Edson Oliveira", "Zagueiro do Brasileiro de 1986."], ["Vicente", "Zagueiro do time de 1937."], ["Nonoca", "Lateral do Brasileiro de 1986."], ["Sidnei", "Volante do Brasileiro de 1986."], ["Cacau", "Volante do Brasileiro de 1986."], ["João Francisco", "91 gols pelo clube."], ["Baiano", "Cinco estaduais nos anos 1970."], ["Caxambu", "Centroavante do time de 1937."], ["Parafuso", "Atacante de 1925 a 1929."]], "4-4-2"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Lacínio", "MEI"], ["Humberto", "ZAG"], ["Wilson Pereira", "MEI"], ["Dias", "GOL"], ["Ronicley", "MEI"], ["Mazolinha", "ATA"], ["Jones", "ATA"]],
    outrosTec: ["Lulu Rocha"],
    nota: "Maior campeão capixaba, com 39 estaduais, incluindo o hexa de 1934 a 1939, e terceiro colocado no Brasileiro de 1937. A escolha une os ídolos do centenário no ge, os artilheiros e os times de 1937 e 1986.",
    fontes: [["Wikipédia: artilheiros, jogadores e títulos", WIKI + "Rio_Branco_Atlético_Clube"], ["ge: Rio Branco, 100 anos de história", "http://globoesporte.globo.com/es/noticia/2013/06/rio-branco-100-anos-de-historia-do-clube-que-nasceu-para-ser-do-povo.html"], ["Federação capixaba: ídolos do Rio Branco", "https://www.futebolcapixaba.com/arquivo/idolos-3/"], ["Campeões do Futebol: grandes craques do Rio Branco-ES", "https://www.campeoesdofutebol.com.br/rbrancoes_idolos.html"], ["Rio Branco: história", "https://site.riobrancoes.com.br/historia/"], ["História do Futebol: Rio Branco em 1937", "https://historiadofutebol.com/blog/?p=104548"], ["História do Futebol: Rio Branco em 1937, segunda página", "https://historiadofutebol.com/blog/?p=134895"], ["Meu Time na Rede: Rio Branco 1 x 1 Criciúma", "https://www.meutimenarede.com.br/partidas/1708/campeonato-brasileiro-serie-a/1987-01-25/rio-branco-es-1-x-1-criciuma"]] };

  window.LFB = window.LFB || {};
  R["mirassol"] = { status: "revisao", fundacao: 1925,
    capitao: "Reinaldo", capitaoNota: "Capitão no elenco de 2026 e lateral da seleção do Brasileirão de 2025.",
    craques: [["Xuxa", "Maior artilheiro do clube, com cerca de 55 gols em mais de 150 jogos."], ["Neto Moura", "Recordista de partidas, com 200 jogos, da Série D de 2020 à Libertadores de 2026."], ["Reinaldo", "Lateral com 13 gols na Série A de 2025, premiado com a Bola de Prata."]],
    times: [
      xi("Titular", ["Rafael Guanaes", "Quarto lugar na Série A de 2025, eleito o melhor técnico."], "Reinaldo", [
        ["Walter", "Bola de Prata de 2025."], ["Lucas Ramon", "Titular de 2023 a 2025."], ["João Victor", "Titular no acesso de 2024."], ["Jemmes", "Titular na Série A de 2025."], ["Reinaldo", "13 gols na Série A de 2025."], ["Neto Moura", "200 jogos, recorde do clube."], ["Xuxa", "Maior artilheiro do clube."], ["Camilo", "Nove gols na Série C de 2022."], ["Negueba", "Mais de 150 jogos."], ["Dellatorre", "17 gols em 2024."], ["Alesson", "Seis gols na Série A de 2025."]], "4-3-3"),
      xi("Reserva", ["Mozart", "Acesso à Série A em 2024."], "", [
        ["Alex Muralha", "Mais de 145 jogos."], ["Luiz Otávio", "Titular no acesso de 2024."], ["Rodrigo Sam", "Campeão da Série C de 2022."], ["Luiz Gustavo", "Campeão da Série C de 2022."], ["Daniel Borges", "Duas passagens desde 2018."], ["Danielzinho", "145 jogos."], ["Gabriel", "132 jogos e 20 gols."], ["Chico Kim", "Mais de 110 jogos."], ["Zeca", "Titular no acesso de 2024."], ["Fernandinho", "Titular no acesso de 2024."], ["Chico da Costa", "Seis gols em 20 jogos em 2025."]], "3-5-2"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["João Carlos", "ATA"], ["Vinícius Mingotti", "ATA"], ["Iury Castilho", "ATA"]],
    outrosTec: ["Ricardo Catalá", "Eduardo Baptista"],
    nota: "Campeão da Série C de 2022, estreou na Série A em 2025 com um quarto lugar. As escolhas refletem as campanhas recentes, as mais bem documentadas.",
    fontes: [["Recordes de jogos no Mirassol (Bolavip)", "https://br.bolavip.com/futebol/com-145-jogos-muralha-mira-recorde-de-partidas-no-mirassol-mas-sequencia-e-interrompida"], ["Trio do Mirassol pode quebrar recordes (Diário do Estado)", "https://diariodoestadogo.com.br/trio-de-astros-do-mirassol-pode-quebrar-recordes-em-2025-se-permanecer-no-clube/"], ["Volante recordista de jogos pelo Mirassol (Informa Noroeste)", "https://informanoroeste.com.br/novorizontino-anuncia-volante-recordista-de-jogos-pelo-mirassol/"], ["Bola de Prata 2025 (Itatiaia)", "https://www.itatiaia.com.br/esportes/futebol/futebol-nacional/brasileirao-serie-a/bola-de-prata-2025-veja-lista-de-premiados-e-selecao-do-brasileirao/"], ["Guia do Brasileirão 2025: Mirassol (Lance!)", "https://www.lance.com.br/brasileirao/guia-do-brasileirao-mirassol-chega-a-elite-pela-primeira-vez.html"], ["Mirassol campeão da Série C de 2022 (Trivela)", "https://trivela.com.br/brasil/lado-b-de-brasil/inspirado-por-camilo-o-mirassol-e-campeao-nacional-de-novo-e-fatura-tambem-a-serie-c/"], ["Mirassol x Chapecoense, 2024 (ESPN)", "https://africa.espn.com/football/match/_/gameId/700282"], ["Temporada 2024 do Mirassol (Wikipédia em inglês)", "https://en.wikipedia.org/wiki/2024_Mirassol_Futebol_Clube_season"], ["Temporada 2025 do Mirassol (Wikipédia em inglês)", "https://en.wikipedia.org/wiki/2025_Mirassol_Futebol_Clube_season"]] };

  R["operario-pr"] = { status: "revisao", fundacao: 1912,
    capitao: "Boschilia", capitaoNota: "Capitão e camisa 10 nos anos do bicampeonato paranaense.",
    craques: [["Simão", "Goleiro mais votado pela imprensa de Ponta Grossa em 2020 e campeão da Série C de 2018."], ["Boschilia", "Camisa 10 do bicampeonato paranaense, eleito o melhor jogador da edição de 2026."], ["Duílio Dias", "Maior artilheiro da história do clube, com 60 gols entre 1950 e 1954."]],
    times: [
      xi("Titular", ["Gerson Gusmão", "Campeão da Série C de 2018."], "Boschilia", [
        ["Simão", "Mais votado na eleição da imprensa em 2020, campeão da Série C."], ["Danilo Baia", "Campeão paranaense de 2015."], ["Sosa", "Campeão paranaense de 2015 e da Série C de 2018."], ["Alisson", "Campeão da Série C de 2018."], ["Peixoto", "Campeão paranaense de 2015 e da Série C de 2018, mais de 100 jogos."], ["Chicão", "Campeão paranaense de 2015 e da Série C de 2018."], ["Erick", "Campeão da Série C de 2018."], ["Boschilia", "Bicampeão paranaense em 2025 e 2026, maior artilheiro do clube no século."], ["Mário Carioca", "Meia canhoto dos anos 1990, entre os mais votados em 2020."], ["Lucas Batatinha", "31 gols em 135 jogos."], ["Duílio Dias", "Maior artilheiro da história do clube, com 60 gols."]], "4-4-2"),
      xi("Reserva", ["Itamar Schülle", "Campeão paranaense de 2015."], "", [
        ["Elias", "Campeão paranaense de 2025, decisivo nos pênaltis."], ["Diogo Mateus", "Campeão paranaense de 2025."], ["Gabriel", "Zagueiro votado pela imprensa em 2020."], ["Allan Godói", "Campeão paranaense de 2025."], ["Gabriel Feliciano", "Campeão paranaense de 2025."], ["Fransérgio", "Campeão paranaense de 2025."], ["Vinicius Diniz", "Campeão paranaense de 2026."], ["Leocádio", "Meia-esquerda, entre os mais votados em 2020."], ["Hélio Silvestre", "Meia do fim dos anos 1950 e dos anos 1960."], ["Bruno Batata", "Fez o gol do título da Série C de 2018."], ["Otavinho", "Ponta-esquerda do time de 1961, entre os mais votados em 2020."]], "4-4-2"),
      pend("Suplente 1"),
      pend("Suplente 2")
    ],
    outros: [["Arlindo", "GOL"], ["Jhonatan", "GOL"], ["Lisa", "LD"], ["Ribamar", "ZAG"], ["Douglas Mendes", "ZAG"], ["Nego Zeca", "MEI"], ["Ruy", "MEI"], ["Alex", "ATA"], ["Baiano", "ATA"], ["Joelson", "ATA"], ["Quirino", "ATA"]],
    outrosTec: ["Bruno Pivetti", "Luizinho Lopes"],
    nota: "Campeão da Série D de 2017, da Série C de 2018 e do Paranaense de 2015, 2025 e 2026. A escolha parte da votação da imprensa de Ponta Grossa, de 2020, e soma os campeões mais recentes.",
    fontes: [["Os maiores jogadores da história do Operário", "https://www.bandab.com.br/esporte/futebol/paranaense/os-maiores-jogadores-da-historia-do-operario/"], ["Final da Série C: Cuiabá x Operário", "https://www.tribunapr.com.br/esportes/final-serie-c-cuiaba-operario/"], ["Final do Paranaense de 2015, Banda B", "https://www.bandab.com.br/?p=69110"], ["Alô, Série C: o Fantasma chegou para assombrar", "https://radardabola.com/2017/08/alo-serie-c-o-fantasma-chegou-para-assombrar/"], ["Operário vence o Maringá nos pênaltis e é o campeão paranaense de 2025", "https://www.bemparana.com.br/esportes/operario-vence-o-maringa-nos-penaltis-e-e-o-campeao-paranaense-de-2025/"], ["Operário x Maringá: ficha técnica da final de 2025", "https://www.umdoisesportes.com.br/campeonatos/operario-maringa-resultado-gols-ficha-tecnica-final-campeonato-paranaense-2025/"], ["Operário vence o Londrina nos pênaltis e se consagra bicampeão paranaense", "https://www.bemparana.com.br/esportes/operario-vence-o-londrina-nos-penaltis-e-se-consagra-bicampeao-paranaense/"], ["Boschilia se torna o maior artilheiro do Operário no século XXI", "https://dpontanews.com.br/esporte/boschilia-se-torna-o-maior-artilheiro-do-operario-ferroviario-no-seculo-xxi/"], ["Maior artilheiro do século pelo Operário é confirmado no Paraná", "https://www.umdoisesportes.com.br/parana-clube/parana-confirma-lucas-batatinha-maior-artilheiro-operario/"], ["Campeonato Paranaense reconhece os melhores de 2026", "https://www.parana.pr.gov.br/aen/Noticia/Apoiado-pelo-Estado-Campeonato-Paranaense-reconhece-os-melhores-de-2026"], ["Operário Ferroviário Esporte Clube", "https://pt.wikipedia.org/wiki/Operário_Ferroviário_Esporte_Clube"]] };

  R["maringa"] = { status: "revisao", fundacao: 2010,
    capitao: "Léo Maringá", capitaoNota: "Capitão do time vice-campeão paranaense de 2014.",
    craques: [["Léo Maringá", "Volante e capitão, campeão nas divisões de acesso em 2010, 2013 e 2017."], ["Gabriel Barcos", "Melhor jogador do Paranaense de 2014, com 14 gols."], ["Cristiano", "26 gols pelo clube e nome da seleção dos dez anos."]],
    times: [
      xi("Titular", ["Fernando Marchiori", "Eleito o técnico dos dez anos do clube."], "Léo Maringá", [
        ["Ednaldo", "Campeão da segunda divisão em 2013 e 2017."], ["Reginaldo", "Melhor lateral-direito do Paranaense de 2014."], ["Fabiano", "Eleito para a seleção dos dez anos."], ["Marcelo Xavier", "Eleito para a seleção dos dez anos."], ["Edinho", "Jogou pelo clube em 2015, eleito para a seleção dos dez anos."], ["Serginho Paulista", "Jogou pelo clube em 2014 e 2015."], ["Léo Maringá", "Campeão de acesso em 2010, 2013 e 2017."], ["Max", "Camisa 10, melhor meia do Paranaense de 2014."], ["Andrezinho", "Jogou pelo clube em 2016 e 2017."], ["Cristiano", "26 gols pelo clube."], ["Gabriel Barcos", "Melhor jogador do Paranaense de 2014, com 14 gols."]], "4-4-2"),
      xi("Reserva", ["Jorge Castilho", "Vice-campeão paranaense de 2022, 2024 e 2025."], "Ronald", [
        ["Dheimison", "Titular nas finais do Paranaense de 2022, 2024 e 2025."], ["Marcos Vinícius", "Titular nas finais do Paranaense de 2022 e 2024."], ["Ronald", "Capitão no acesso à Série B em 2026."], ["Gustavo Vilar", "Na seleção do Paranaense de 2023."], ["Caíque", "Melhor lateral-esquerdo do Paranaense de 2023, 56 jogos."], ["Lucas Bonifácio", "Fez gol na final da Série C de 2026."], ["Matheus Bianqui", "Titular na final do Paranaense de 2022."], ["Zé Vitor", "Titular na final do Paranaense de 2024."], ["Negueba", "No elenco dos acessos de 2024 e 2026."], ["Matheus Moraes", "22 gols em 88 jogos."], ["Ronald Camarão", "Fez gol na final da Série C de 2026."]], "4-3-3"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Raphinha", "LD"], ["Tito", "ZAG"], ["Max Miller", "LE"], ["Iago Santana", "VOL"], ["João Denoni", "VOL"], ["Léo Ceará", "MEI"], ["Guilherme Pira", "MEI"], ["Robertinho", "ATA"], ["Júlio Rodrigues", "ATA"], ["Serginho", "ATA"], ["Caíque Calito", "ATA"]],
    outrosTec: ["Ivan Campanari"],
    nota: "Campeão da Série C de 2026 e da Copa Paraná de 2015 e 2017, além de quatro vices paranaenses. O Titular é a seleção dos dez anos, eleita por imprensa e torcida em 2020, e o Reserva reúne os nomes dos anos seguintes.",
    fontes: [["Maringá FC anuncia a seleção dos seus 10 anos", "https://gmconline.com.br/esportes/futebol/maringa-fc-anuncia-a-selecao-do-seus-10-anos-confira/"], ["Rádio Gol, sobre Léo Maringá", "https://radiogol.com.br/22650-2/"], ["Maringá vence Ferroviária e conquista título inédito da Série C", "https://gazetadoparana.com.br/esportes/maringa-vence-ferroviaria-e-conquista-titulo-inedito-da-serie-c"], ["Elenco do Maringá FC que subiu para a Série B tem cinco remanescentes do acesso de 2024", "https://gmconline.com.br/esportes/futebol/futebol-maringaense/elenco-do-maringa-fc-que-subiu-para-a-serie-b-tem-cinco-remanescentes-do-acesso-de-2024/"], ["Coritiba vence o Maringá e conquista o título de 2022", "https://www.bemparana.com.br/esportes/coritiba/coritiba-vence-o-maringa-conquista-o-titulo-e-termina-como-o-melhor-em-tudo/"], ["Athletico vence o Maringá e conquista o Paranaense 2024", "https://www.bemparana.com.br/esportes/atletico-paranaense/athletico-vence-o-maringa-conquista-o-paranaense-2024-e-coroa-o-centenario-com-titulo/"], ["Seleção do Campeonato Paranaense de 2023", "https://www.bemparana.com.br/esportes/atletico-paranaense/bem-parana-apresenta-a-selecao-do-campeonato-paranaense-de-2023/"], ["Seleção dos melhores do Campeonato Paranaense é dominada por veteranos", "https://www.bemparana.com.br/esportes/selecao-dos-melhores-do-campeonato-paranaense-e-dominada-por-veteranos/"], ["Seleção do Campeonato Paranaense 2026", "https://www.bemparana.com.br/esportes/confira-a-selecao-do-campeonato-paranaense-2026/"], ["Maringá FC renova o contrato de Matheus Moraes", "https://gmconline.com.br/esportes/futebol/futebol-maringaense/maringa-fc-renova-o-contrato-de-matheus-moraes-e-anuncia-a-contratacao-de-goleiro-e-rescisao-de-dois-jogadores/"], ["Adversário do Maringá na Série C tem antigos conhecidos da torcida", "https://maringapost.com.br/2026/07/27/adversario-do-maringa-na-serie-c-tem-no-elenco-antigos-conhecidos-da-torcida-tricolor/"], ["Maringá Futebol Clube (2010)", "https://pt.wikipedia.org/wiki/Maringá_Futebol_Clube_(2010)"]] };

  R["cascavel"] = { status: "revisao", fundacao: 2008,
    capitao: "",
    craques: [["Robinho", "Meia e maior artilheiro da história do clube, com 40 gols."], ["Libano", "Lateral-direito com mais de 150 jogos, vice paranaense em 2021 e 2023."], ["Léo Itaperuna", "Atacante do vice de 2021, chegou a ser o maior artilheiro do clube."]],
    times: [
      xi("Titular", ["Luís Carlos Cruz", "Vice paranaense e melhor técnico da edição de 2023."], "", [
        ["André Luiz", "Vice paranaense e na seleção da edição de 2023."], ["Libano", "Vice paranaense em 2021 e 2023, na seleção de 2023."], ["Willian Gomes", "Titular nas finais do Paranaense de 2021 e 2023."], ["Rafael", "Titular na final do Paranaense de 2023."], ["Wilian Simões", "Titular nas finais do Paranaense de 2021."], ["Jacy", "Vice paranaense e na seleção da edição de 2023."], ["Oberdan", "Jogou no time vice-campeão paranaense de 2021."], ["Gama", "Titular em finais do Paranaense de 2021 e 2023."], ["Robinho", "Maior artilheiro do clube, com 40 gols."], ["Léo Itaperuna", "Vice paranaense em 2021, 19 gols em 77 jogos."], ["Lucas Tocantins", "14 gols, foi o maior artilheiro do clube até 2021."]], "4-4-2"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Ricardo", "GOL"], ["Lucas Oliveira", "ZAG"], ["Afonso", "ZAG"], ["Matheus", "LE"], ["Duda", "VOL"], ["Lucas Coelho", "ATA"], ["Gaspar", "ATA"], ["Rogério", "ATA"]],
    outrosTec: ["Tcheco", "Paulo Foiani", "Marcelo Caranhato"],
    nota: "Vice-campeão paranaense de 2021 e 2023 e campeão da segunda divisão estadual de 2014. A escolha se apoia nesses dois vices, na seleção do Paranaense de 2023 e nos maiores artilheiros.",
    fontes: [["Futebol Clube Cascavel", "https://pt.wikipedia.org/wiki/Futebol_Clube_Cascavel"], ["Seleção do Campeonato Paranaense de 2023", "https://www.bemparana.com.br/esportes/atletico-paranaense/bem-parana-apresenta-a-selecao-do-campeonato-paranaense-de-2023/"], ["FC Cascavel x Athletico: ficha técnica da ida da final de 2023", "https://www.umdoisesportes.com.br/athletico/fccascavel-athletico-paranaense-2023-final-resultado-ficha-tecnica/"], ["Athletico x FC Cascavel: ficha técnica da volta da final de 2023", "https://www.umdoisesportes.com.br/athletico/athletico-x-fc-cascavel-paranaense-2023-final-resultado-ficha-tecnica/"], ["Londrina bate Cascavel nos pênaltis e conquista o Paranaense de 2021", "https://www.bandab.com.br/esporte/futebol-paranaense/nos-penaltis-londrina-bate-cascavel-e-conquista-o-paranaense-de-2021/amp/"], ["FC Cascavel empata com o Londrina na decisão do Paranaense", "https://www.bandab.com.br/esporte/futebol/paranaense/com-gol-no-fim-fc-cascavel-empata-com-o-londrina-na-decisao-do-paranaense/amp/"], ["Cascavel surpreende o Athletico e vai à final do Paranaense", "https://www.terra.com.br/esportes/atletico-pr/cascavel-surpreende-o-athletico-e-vai-a-final-do-paranaense,d132e1f7a37e94c938a9f65ccc6d680629zu1roh.html"], ["Uma despedida definitiva ou um até logo de Robinho no Cascavel", "https://gazetadoparana.com.br/esportes/uma-despedida-definitiva-ou-um-ate-logo-de-robinho-no-cascavel"], ["FC Cascavel apresenta elenco para 2025", "https://oparana.com.br/esportes/com-novo-comandante-e-reforcos-fc-cascavel-apresenta-elenco-para-2025/"], ["Léo Itaperuna se torna o maior artilheiro da história do Cascavel", "https://www.terra.com.br/esportes/futebol/leo-itaperuna-se-torna-o-maior-artilheiro-da-historia-do-cascavel,db01e929be8e7fb30e7dd2aad9a76021auetopkd.html"], ["Volante paranaense Oberdan conquista a Coreia", "https://www.umdoisesportes.com.br/futebol-paranaense/volante-paranaense-oberdan-conquista-coreia/"]] };

  R["ypiranga-rs"] = { status: "revisao", fundacao: 1924,
    capitao: "",
    craques: [["Paulo Gaúcho", "Artilheiro do Gauchão de 1994, com 24 gols, no ano do terceiro lugar."], ["Erick", "Artilheiro do Gauchão de 2022, com seis gols, e vice-campeão."], ["Edson", "Goleiro do vice de 2022 e da seleção do campeonato."]],
    times: [
      xi("Titular", ["Luizinho Vieira", "Vice gaúcho e melhor técnico da edição de 2022."], "", [
        ["Edson", "Vice gaúcho e na seleção da edição de 2022."], ["Gedeílson", "Vice gaúcho e na seleção da edição de 2022."], ["Carlos Alexandre", "Vice gaúcho em 2022."], ["Bruno Bispo", "Vice gaúcho em 2022."], ["Diego Porfírio", "Vice gaúcho e na seleção da edição de 2022."], ["Lorran", "Vice gaúcho em 2022."], ["Falcão", "Vice gaúcho e na seleção da edição de 2022."], ["Matheus Santos", "Vice gaúcho em 2022."], ["Marcelinho", "Vice gaúcho em 2022."], ["Erick", "Artilheiro do Gauchão de 2022, com seis gols."], ["Paulo Gaúcho", "Artilheiro do Gauchão de 1994, com 24 gols."]], "4-4-2"),
      pend("Reserva"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Pedruca", "MEI"], ["Maicon Sapucaia", "MEI"], ["Paulo Baier", "MEI"], ["Aílton", "ATA"], ["Sandro Pires", "ATA"], ["Vágner", "ATA"], ["João Paulo", "ATA"], ["Hugo Almeida", "ATA"], ["Galego", "ATA"]],
    outrosTec: [],
    nota: "Vice-campeão gaúcho de 2022, a melhor campanha de sua história, e cinco vezes campeão da Divisão de Acesso. A base é o time de 2022, com Paulo Gaúcho, artilheiro do Gauchão de 1994, no ataque.",
    fontes: [["Ypiranga Futebol Clube (Erechim)", "https://pt.wikipedia.org/wiki/Ypiranga_Futebol_Clube_(Erechim)"], ["Seleção do Gauchão surpreende com oito jogadores do Ypiranga", "https://www.torcedores.com/noticias/2022/04/gremio-selecao-gauchao-surpreende-oito-jogadores-ypiranga"], ["Grêmio x Ypiranga: escalações da final de 2022", "https://www.espn.com/soccer/lineups/_/gameId/633417"], ["Ypiranga x Brasil de Pelotas: escalação da semifinal de 2022", "https://www.goal.com/br/not%C3%ADcias/ypiranga-x-brasil-de-pelotas-escalacao-desfalques-e-mais-do-campeonato-gaucho-2022/blte033cdfdabe33e1d"], ["Grêmio é pentacampeão gaúcho", "https://gremio.net/noticias/detalhes/25134/gremio-e-pentacampeao-gaucho---"], ["Ypiranga se reapresenta com mudanças no elenco", "https://www.jornalbomdia.com.br/noticia/54294/ypiranga-se-reapresenta-com-mudancas-no-elenco"], ["A fórmula de sucesso do Ypiranga no Gauchão 2022", "https://jornalboavista.com.br/a-formula-de-sucesso-do-ypiranga-no-gauchao-2022/"], ["Galego do Ypiranga é o artilheiro do Campeonato Gaúcho 2025", "https://jornalboavista.com.br/galego-do-ypiranga-e-o-artilheiro-do-campeonato-gaucho-2025/"], ["Campeonato Gaúcho de 1994", "https://pt.wikipedia.org/wiki/Campeonato_Gaúcho_de_Futebol_de_1994_-_Série_A"]] };

  R["ipatinga"] = { status: "revisao", fundacao: 1998,
    capitao: "William", capitaoNota: "Líder do título mineiro de 2005, lembrado como eterno capitão.",
    craques: [["Rodrigo Posso", "Goleiro campeão mineiro de 2005 e recordista de jogos, com 217."], ["Alessandro", "Artilheiro da Série B de 2007, com 25 gols, e da de 2010, com 21."], ["Walter Minhoca", "Meia campeão mineiro de 2005, escolhido o melhor da final."]],
    times: [
      xi("Titular", ["Ney Franco", "Campeão mineiro de 2005."], "William", [
        ["Rodrigo Posso", "Campeão mineiro de 2005, recordista com 217 jogos."], ["Luizinho", "Campeão mineiro de 2005."], ["William", "Capitão e autor de gol na final do Mineiro de 2005."], ["Irineu", "Campeão mineiro de 2005."], ["Beto", "Campeão mineiro de 2005."], ["Fahel", "Campeão mineiro de 2005."], ["Leandro Salino", "Campeão mineiro de 2005."], ["Léo Medeiros", "Fez gol nas duas partidas da final do Mineiro de 2005."], ["Walter Minhoca", "Campeão mineiro de 2005, melhor da final."], ["Kanu", "Campeão mineiro de 2005."], ["Alessandro", "Artilheiro da Série B de 2007 e de 2010."]], "4-4-2"),
      pend("Reserva"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Gian", "ZAG"], ["Paulinho", "MEI"], ["Augusto Recife", "VOL"], ["Marinho", "ATA"], ["Gustavinho", "ATA"], ["Camanducaia", "ATA"], ["Adeílson", "ATA"]],
    outrosTec: [],
    nota: "Campeão mineiro de 2005, semifinalista da Copa do Brasil de 2006 e vice da Série B de 2007. A seleção é o time de 2005 com Alessandro, artilheiro da Série B de 2007 e de 2010, no ataque.",
    fontes: [["Ipatinga Futebol Clube, o campeão mineiro de 2005", "https://defatoonline.com.br/ipatinga-futebol-clube-o-campeao-mineiro-de-2005/"], ["No mês das bodas de prata, dois ícones do Ipatinga FC relembram momentos", "https://www.diariodoaco.com.br/noticia/0106763-no-mes-das-bodas-de-prata-dois-icones-do-ipatinga-fc-relembram-momentos-e-contam-sua-trajetoria"], ["Finais do Mineiro: Ipatinga foi a última das zebras a vencer o estadual", "https://www.otempo.com.br/sports/atletico/finais-do-mineiro-ipatinga-foi-ultima-das-zebras-a-vencer-o-estadual-relembre-1.2840798"], ["Ipatinga, campeão mineiro de 2005", "https://www.ocuriosodofutebol.com.br/2017/12/ipatinga-campeao-mineiro-de-2005.html"], ["Minhoca exibiu todo seu talento com a 10", "https://www.otempo.com.br/opiniao/super-historias/minhoca-exibiu-todo-seu-talento-com-a-10-1.2025492"], ["Ipatinga Futebol Clube", "https://pt.wikipedia.org/wiki/Ipatinga_Futebol_Clube"], ["Alessandro (futebolista, 1982)", "https://pt.wikipedia.org/wiki/Alessandro_(futebolista,_1982)"], ["Campeonato Mineiro de 2005", "https://pt.wikipedia.org/wiki/Campeonato_Mineiro_de_Futebol_de_2005"]] };

  R["comercial-ms"] = { status: "revisao", fundacao: 1943,
    capitao: "",
    craques: [["Cido", "Ponta e terceiro maior artilheiro do clube, com 115 gols."], ["Búfalo Gil", "Fez de cabeça o gol da vitória por 1 a 0 sobre o Santos de Pelé, em 1973."], ["Gonçalves", "Volante do time de 1973, ficou cinco anos no clube."]],
    times: [
      xi("Titular", ["Nestor Alves", "Estreou no 1 a 0 sobre o Santos, em 1973."], "", [
        ["Careca", "Destaque na vitória sobre o Santos em 1973."], ["Bira", "Vitória sobre o Santos de Pelé em 1973."], ["Morais", "Anulou Pelé no 1 a 0 de 1973."], ["Álvaro", "Vitória sobre o Santos de Pelé em 1973."], ["Henrique Pereira", "Vitória sobre o Santos de Pelé em 1973."], ["Gonçalves", "Cinco anos de clube a partir de 1973."], ["Ivo Sodré", "Vitória sobre o Santos de Pelé em 1973."], ["Copeu", "No clube de 1973 a 1975."], ["Adãozinho", "Vitória sobre o Santos de Pelé em 1973."], ["Búfalo Gil", "Autor do gol sobre o Santos em 1973."], ["Jurandir", "Vitória sobre o Santos de Pelé em 1973."]], "4-2-4"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Cido", "PD"], ["Pastoril", "MEI"], ["Paulinho Rezende", "ZAG"], ["Dias", "VOL"]],
    outrosTec: [],
    nota: "Campeão mato-grossense de 1975 e nove vezes campeão sul-mato-grossense, o clube chegou às quartas de final da Copa do Brasil de 1994. O Titular é o time que venceu o Santos de Pelé por 1 a 0 em 1973.",
    fontes: [["História do Futebol: Comercial 1 x 0 Santos, 1973", "https://historiadofutebol.com/blog/?p=92467"], ["Campo Grande News: ídolos dos tempos de glória", "https://www.campograndenews.com.br/esportes/idolos-dos-tempos-de-gloria-do-futebol-em-ms-sao-demitidos-pela-prefeitura"], ["Campo Grande News: Cido", "https://www.campograndenews.com.br/esportes/idolo-de-comercial-e-operario-ex-ponta-conta-historia-e-torce-por-bom-jogo"], ["Campo Grande News: Pelé em Campo Grande", "https://www.campograndenews.com.br/esportes/tricampeao-mundial-pele-reencontrou-velho-conhecido-em-derrota-para-comercial"], ["Campeões do Futebol: Comercial", "https://www.campeoesdofutebol.com.br/comercial_campo_grande.html"]] };

  R["river-pi"] = { status: "revisao", fundacao: 1946,
    capitao: "",
    craques: [["Sima", "Artilheiro do Piauiense pelo River em 1977, 1978 e 1979, com 33, 24 e 27 gols. Campeão em 1977, 1978 e 1980."], ["Vilmar", "Ídolo do River nos anos 1960, citado entre os maiores meias do futebol piauiense."], ["Tassu", "Ponta-esquerda, tratado como um dos maiores jogadores dos anos 1960 no estado."]],
    times: [
      xi("Titular", ["Flávio Araújo", "Vice-campeão da Série D de 2015, com acesso à Série C."], "", [
        ["Batista", "Na pré-lista do centenário piauiense."], ["Tuica", "Na pré-lista do centenário piauiense."], ["Marins", "Na pré-lista do centenário piauiense."], ["Zé Artur", "Na pré-lista do centenário piauiense."], ["Bitonho", "Convocado para a seleção sub-20."], ["Meinha", "Na pré-lista do centenário piauiense."], ["Vilmar", "Ídolo do clube nos anos 1960."], ["Sima", "Três vezes artilheiro do estadual pelo clube."], ["Edmar", "Na pré-lista do centenário piauiense."], ["Júlio", "Na pré-lista do centenário piauiense."], ["Tassu", "Um dos maiores do estado nos anos 1960."]], "4-3-3"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Derivaldo", "PE"], ["Isiris", "ZAG"], ["Nonato Leite", "VOL"], ["Gérson Andreoti", "VOL"], ["Waldeck", "PD"], ["Gringo", "PD"], ["Quincas", "LE"], ["Naylson", "GOL"], ["Nunes", "MEI"]],
    outrosTec: ["Mormaço", "Zé Barros"],
    nota: "O River tem 32 títulos piauienses e foi vice-campeão da Série D de 2015. O Titular usa os nomes do clube na pré-lista da seleção do centenário do futebol piauiense, de 2016.",
    fontes: [["Cidadeverde.com: a seleção piauiense do centenário", "https://cidadeverde.com/noticias/234535/a-selecao-piauiense-do-centenario-do-nosso-futebol"], ["Cidadeverde.com: homenagem a Sima", "https://cidadeverde.com/esporte/33964/homenagem-ao-maior-artilheiro-piauiense-de-todos-os-tempos"], ["Site do Buim: Eu fiz história", "https://sitedobuim.blogspot.com/p/eu-fiz-historia.html"], ["Cidadeverde.com: Flávio Araújo e o River de 2015", "https://cidadeverde.com/noticias/324635/a-classificacao-de-2015-marcou-flavio-araujo-no-river"], ["Wikipédia: River Atlético Clube", "https://pt.wikipedia.org/wiki/River_Atlético_Clube"], ["Última Divisão: a seleção da Série D 2015", "https://www.ultimadivisao.com.br/o-que-vimos-de-melhor-a-selecao-da-serie-d-2015/"]] };

  R["tocantinopolis"] = { status: "pesquisa", fundacao: 1989,
    capitao: "",
    craques: [],
    times: [
      pend("Titular"),
      insuf("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Jheimy", "ATA"]],
    outrosTec: ["Jairo Nascimento"],
    nota: "O Tocantinópolis ganhou o primeiro estadual profissional do Tocantins, em 1993, e soma sete títulos: 1993, 2002, 2015, 2021, 2022, 2023 e 2026. Em 2022, chegou à terceira fase da Copa do Brasil.",
    fontes: [["Wikipédia: Tocantinópolis Esporte Clube", "https://pt.wikipedia.org/wiki/Tocantinópolis_Esporte_Clube"], ["Wikipédia: Campeonato Tocantinense", "https://pt.wikipedia.org/wiki/Campeonato_Tocantinense_de_Futebol"], ["Goal: Tocantinópolis x Athletico, 2022", "https://www.goal.com/br/not%C3%ADcias/tocantinopolis-x-athletico-pr-escalacao-desfalques-e-mais-do/bltdeabb43815288438"]] };

  R["porto-velho"] = { status: "pesquisa", fundacao: 2018,
    capitao: "",
    craques: [["Digão", "Goleiro que defendeu dois pênaltis na final do Rondoniense de 2025 e foi decisivo contra Remo e Cuiabá na Copa do Brasil."], ["Emerson Bacas", "Meia campeão rondoniense em 2020 e 2021, em sua quarta passagem pelo clube em 2023."]],
    times: [
      pend("Titular"),
      insuf("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Digão", "GOL"], ["Emerson Bacas", "MEI"]],
    outrosTec: ["Wesley Edson"],
    nota: "Profissional desde 2018, o Porto Velho já soma cinco títulos rondonienses: 2020, 2021, 2023, 2024 e 2025. Digão e Emerson Bacas são os nomes com marca individual confirmada.",
    fontes: [["News Rondônia: o título de 2025", "https://newsrondonia.com.br/esportes/2025/04/17/gazin-porto-velho-conquista-o-pentacampeonato-rondoniense-com-brilho-de-digao-nos-penaltis/"], ["Rondônia em Pauta: Digão e o título de 2025", "https://rondoniaempauta.com.br/porto-velho-leva-gol-no-fim-conta-com-digao-milagreiro-e-se-torna-pentacampeao-rondoniense/"], ["Rolnews: a final de 2025", "https://www.rolnews.com.br/noticia/porto-velho-e-pentacampeao-rondoniense-em-final-historica-decidida-nos-penaltis-com-o-guapore"], ["Portal do Holanda: Emerson Bacas", "https://www.portaldoholanda.com.br/esportes/emerson-bacas-deixa-o-nacional-e-acerta-retorno-ao-porto-velho-ro"], ["Wikipédia: Porto Velho Esporte Clube", "https://pt.wikipedia.org/wiki/Porto_Velho_Esporte_Clube"], ["Wikipedia: 2020 Campeonato Rondoniense", "https://en.wikipedia.org/wiki/2020_Campeonato_Rondoniense"]] };

  R["rio-branco-ac"] = { status: "revisao", fundacao: 1919,
    capitao: "",
    craques: [["Juliano César", "Marcou 115 gols pelo clube e foi sete vezes artilheiro do Acreano."], ["Testinha", "Campeão da Copa Norte de 1997 e escolhido o melhor meio-campista da Série C de 2009."], ["Palmiro", "Centroavante que marcou na final da Copa Norte de 1997, contra o Remo, em Belém."]],
    times: [
      xi("Titular", ["Marcelo Altino", "Campeão da Copa Norte de 1997."], "", [
        ["Illimani", "No clube a partir de 1973, campeão de tudo em 1979."], ["Paulo Roberto", "Campeão do Copão da Amazônia de 1979."], ["Chicão", "Zagueiro dos campeões de 1979."], ["Neórico", "Zagueiro do Copão da Amazônia de 1984."], ["Duda", "Lateral driblador e cobrador de faltas."], ["Ico", "Campeão da Copa Norte de 1997."], ["Mário Sales", "Volante dos campeões de 1979."], ["Testinha", "Melhor meio-campista da Série C de 2009."], ["Mário Vieira", "Meia dos campeões de 1979."], ["Palmiro", "Gol na final da Copa Norte de 1997."], ["Juliano César", "115 gols pelo clube."]], "4-4-2"),
      xi("Reserva", ["Antônio Leó", "Reformulou o time campeão de tudo em 1979."], "", [
        ["Klowsbey", "Goleiro da base campeã acreana de 1992."], ["Ley", "Melhor lateral da Série C de 2008."], ["Carlos", "No time principal a partir de 1986."], ["Cleiber", "Zagueiro dos campeões de 1979."], ["Tião", "Lateral dos campeões de 1979."], ["Merica", "Volante campeão acreano de 1992."], ["Passada Larga", "Cinco títulos entre 1956 e 1962."], ["Mariceudo", "Meia do time dos anos 1980."], ["Eli", "Atacante dos campeões de 1979."], ["Nino", "Atacante dos campeões de 1979."], ["Irineu", "Atacante dos campeões de 1979."]], "4-3-3"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Tadeu", "VOL"], ["Zé Marco", "VOL"], ["Jorge Cubu", "LE"], ["Bruno Couro Velho", "ATA"], ["Gil", "PD"], ["Marcelo Brás", "ATA"], ["Venícius", "ATA"], ["Adalberto", "MEI"]],
    outrosTec: ["Paulo Roberto"],
    nota: "Campeão da Copa Norte de 1997 e três vezes do Copão da Amazônia, o clube é o maior vencedor do Acreano. Os times juntam os campeões de 1979 e de 1997 com nomes de marca individual.",
    fontes: [["Memórias do Futebol Acreano: textos", "https://memoriasdofutebolacreano.com/textos/"], ["Memórias do Futebol Acreano: verbetes", "https://memoriasdofutebolacreano.com/verbetes-de-a-a-z/"], ["A Gazeta do Acre: artilheiros do Rio Branco", "https://agazetadoacre.com/2010/03/noticias/esporte/ataque-do-rio-branco-tem-sete-titulos-de-artilheiros-no-acreano/"], ["O Alto Acre: artilharia do Campeonato Acreano", "https://oaltoacre.com/rio-branco-lidera-artilharia-do-campeonato-acreano-com-21-conquistas/"], ["Na Marca da Cal: a Copa Norte de 1997", "https://namarcadacal.com.br/ha-duas-decadas-o-rio-branco-conquistava-a-i-copa-norte-2/"], ["Wikipédia: Rio Branco Football Club", "https://pt.wikipedia.org/wiki/Rio_Branco_Football_Club"]] };

  R["trem"] = { status: "pesquisa", fundacao: 1947,
    capitao: "",
    craques: [["Mário Sérgio", "Está na lista de ídolos do site oficial e foi titular no terceiro jogo da final do Copão da Amazônia de 1986."], ["Fanta", "Está na lista de ídolos do site oficial e foi titular no terceiro jogo da final do Copão da Amazônia de 1986."], ["Maneca", "Está na lista de ídolos do site oficial e foi titular no terceiro jogo da final do Copão da Amazônia de 1986."]],
    times: [
      pend("Titular"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [],
    outrosTec: ["Roberto Foguetinho", "Vítor Jaime", "Temica", "Fran Costa"],
    nota: "O Trem é multicampeão do Copão da Amazônia, com cinco ou seis títulos conforme a fonte, e venceu o Amapaense de 2021 a 2025. Os destaques vêm da lista de ídolos do clube e do time campeão de 1986.",
    fontes: [["Trem Desportivo Clube: história", "https://tremdesportivoclub.com/historia/"], ["Campeões do Futebol: Trem", "https://www.campeoesdofutebol.com.br/trem_desportivo.html"], ["Wikipédia: Trem Desportivo Clube", "https://pt.wikipedia.org/wiki/Trem_Desportivo_Clube"]] };

  R["sao-raimundo-rr"] = { status: "revisao", fundacao: 1963,
    capitao: "Belão", capitaoNota: "Volante e capitão do octacampeonato roraimense, de 2016 a 2023. Chegou a 104 jogos pelo clube em 2022.",
    craques: [["Belão", "Volante e capitão do octacampeonato roraimense. Passou de 100 jogos pelo clube em 2022."], ["Tavinho", "Meia e artilheiro do time na Série D de 2023, com quatro gols."], ["Juninho", "Atacante titular na conquista do hexacampeonato, em 2021."]],
    times: [
      xi("Titular", ["Chiquinho Viana", "Chegou a 14 temporadas seguidas no comando em 2024."], "Belão", [
        ["André Regly", "Campeão roraimense de 2021."], ["Carlinhos", "Campeão roraimense de 2021."], ["Selson", "Campeão roraimense de 2021."], ["Lucão", "Campeão roraimense de 2021."], ["Maia", "Campeão roraimense de 2021."], ["Ygor", "Campeão roraimense de 2021."], ["Belão", "Capitão do octacampeonato."], ["Tavinho", "Artilheiro do time na Série D de 2023."], ["Fininho", "Campeão roraimense de 2021."], ["Juninho", "Campeão roraimense de 2021."], ["Eric", "Campeão roraimense de 2021."]], "4-4-2"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Marcos Felipe", "ATA"], ["Monga", "ATA"], ["Paulo Meneses", "VOL"], ["Pitoco", "GOL"], ["Teca", "VOL"], ["Gerson Viana", "ATA"]],
    outrosTec: [],
    nota: "O São Raimundo tem 14 títulos roraimenses, oito deles seguidos, de 2016 a 2023, e eliminou o Cuiabá na Copa do Brasil de 2023. O Titular é o time da final de 2021, a do hexacampeonato.",
    fontes: [["Assembleia Legislativa de Roraima: o hexacampeonato", "https://al.rr.leg.br/2021/06/04/sao-raimundo-conquista-o-hexacampeonato-roraimense-com-transmissao-ao-vivo-pela-tv-assembleia-canal-57-3/"], ["Folha BV: o hexacampeonato", "https://www.folhabv.com.br/esporte/sao-raimundo-conquista-o-hexacampeonato-roraimense/"], ["Folha BV: a temporada de 2024 do São Raimundo", "https://www.folhabv.com.br/?p=398576"], ["Folha BV: Belão, 104 jogos", "https://www.folhabv.com.br/?p=84890"], ["Folha BV: Belão", "https://www.folhabv.com.br/?p=399659"], ["Wikipédia: São Raimundo (Roraima)", "https://pt.wikipedia.org/wiki/São_Raimundo_Esporte_Clube_(Roraima)"]] };

  R["asa"] = { status: "revisao", fundacao: 1952,
    capitao: "",
    craques: [["Freitas", "Maior artilheiro do ASA, com 158 gols, e eleito maior ídolo do clube em enquete do ge."], ["Didira", "Meia revelado no clube, titular na campanha do vice da Copa do Nordeste de 2013."], ["Jaelson", "Volante que marcou o gol do título alagoano de 2000, o primeiro do ASA desde 1953."]],
    times: [
      xi("Titular", ["Vica", "Acesso à Série B e vice da Série C em 2009."], "", [
        ["Gilson", "Goleiro da final do Nordeste de 2013."], ["Osmar", "Lateral do vice do Nordeste de 2013."], ["Fabiano", "Zagueiro do vice do Nordeste de 2013."], ["Edson Veneno", "Marcou no jogo do acesso de 2009."], ["Chiquinho Baiano", "Lateral do vice do Nordeste de 2013."], ["Cal", "Volante do time de 2012 e 2013."], ["Jaelson", "Gol do título alagoano de 2000."], ["Didira", "Revelado no clube e finalista em 2013."], ["Jorginho", "Meia do vice do Nordeste de 2013."], ["Freitas", "158 gols, recorde do clube."], ["Lúcio Maranhão", "21 gols pelo ASA em 2012."]], "4-4-2"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Léo Gamalho", "ATA"], ["Berinho", "MEI"], ["Tutti", "GOL"], ["Leandro Cardoso", "ZAG"], ["Nena", "ATA"], ["Audálio", "VOL"], ["Júnior Viçosa", "ATA"]],
    outrosTec: ["Leandro Campos", "Paulo Roberto Guillardi"],
    nota: "Sete vezes campeão alagoano, vice da Série C de 2009 e da Copa do Nordeste de 2013. A escolha parte da enquete de maior ídolo do ge, da lista de artilheiros e dos times de 2000, 2009 e 2013.",
    fontes: [["ASA: história", "https://asadearapiraca.com/historia/"], ["ge: Freitas é eleito maior ídolo do ASA", "https://ge.globo.com/al/futebol/times/asa/noticia/eleito-maior-idolo-do-asa-freitas-revela-os-segredos-de-um-centroavante.ghtml"], ["BR104: as cinco maiores vitórias do ASA", "https://www.br104.com.br/esporte/cidades/asa-74-anos-relembre-as-cinco-maiores-vitorias-da-historia-do-alvinegro"], ["7Segundos: os goleadores da história do ASA", "https://www.7segundos.com.br/arapiraca/esportes/2017/03/19/8962-asa-e-seus-artilheiros-confira-os-goleadores-da-historia-do-clube"], ["Gazeta de Alagoas: Arapiraca é terra de campeões", "https://www.gazetadealagoas.com.br/esportes/853736/arapiraca-e-terra-de-campeoes"], ["Prefeitura de Arapiraca: encontro de ídolos do ASA", "https://web.arapiraca.al.gov.br/2024/04/centenario-esporte-promove-encontro-de-idolos-da-historia-do-asa-de-arapiraca/"], ["Meu Time na Rede: Criciúma 2 x 1 ASA, 2012", "https://www.meutimenarede.com.br/partidas/84/campeonato-brasileiro-serie-b/2012-09-14/criciuma-2-x-1-asa-al"]] };

  R["america-rn"] = { status: "revisao", fundacao: 1915,
    capitao: "",
    craques: [["Souza", "Meia revelado no clube, unânime na votação de 2011 e líder do acesso à Série A em 2006."], ["Ivan Silva", "Lateral-direito sete vezes campeão estadual, presente nas duas seleções votadas do América."], ["Scala", "Zagueiro presente nas duas seleções votadas do clube, chegou em 1973 e foi campeão em 1974."]],
    times: [
      xi("Titular", ["Adílson Batista", "Técnico mais votado em 2011, com 40%."], "", [
        ["Ubirajara", "Campeão em 1974 e 1975."], ["Ivan Silva", "Sete estaduais entre 1974 e 1982."], ["Scala", "Nas duas seleções votadas."], ["Gito", "Nove gols na Série A de 1997."], ["Olímpio", "Eleito para o time do Machadão."], ["Carioca", "Gol na final do Nordeste de 1998."], ["Moura", "Meia do título do Nordeste de 1998."], ["Souza", "Unânime na votação de 2011."], ["Paulo Isidoro", "Ponta mais votado em 2011."], ["Max", "Acesso à Série A em 2006."], ["Severinho", "Ponta mais votado em 2011."]], "4-3-3"),
      xi("Reserva", ["Ferdinando Teixeira", "Eleito técnico da seleção das seleções do RN."], "", [
        ["Rafael", "Goleiro da seleção do século."], ["Gilson", "Titular na final do Nordeste de 1998."], ["Djalma", "Zagueiro da seleção do século."], ["Lima", "Titular na final do Nordeste de 1998."], ["Sérgio Poti", "Lateral da seleção do século."], ["Baltazar", "Volante da seleção do século."], ["Hélcio", "Meio-campo da seleção do século."], ["Véscio", "Meio-campo da seleção do século."], ["Evaldo", "Irmão de Saquinho no ataque."], ["Saquinho", "65 gols pelo clube."], ["Aloísio", "Ataque da seleção do século."]], "4-3-3"),
      pend("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Helinho", "ATA"], ["Marinho Apolônio", "MEI"], ["Wallace Pernambucano", "ATA"], ["Biro-Biro", "MEI"], ["Paulinho Kobayashi", "ATA"], ["Rogers", "ATA"], ["Pancinha", "ATA"]],
    outrosTec: ["Arturzinho", "Sebastião Leônidas", "Roberto Fernandes"],
    nota: "Campeão da Copa do Nordeste de 1998, da Série D de 2022 e de 40 estaduais. O Titular segue a votação de internautas da Tribuna do Norte em 2011 e o Reserva parte da seleção do século do clube.",
    fontes: [["Tribuna do Norte: seleção do poema de concreto", "https://tribunadonorte.com.br/esportes/selecao-do-poema-de-concreto/"], ["Tribuna do Norte: as seleções do século", "https://tribunadonorte.com.br/?p=360654"], ["Tribuna do Norte: eleita a seleção das seleções no RN", "https://tribunadonorte.com.br/esportes/eleita-a-selecao-das-selecoes-no-rn/"], ["Vermelho de Paixão: morre Ubirajara, ex-goleiro do América", "http://www.vermelhodepaixao.com.br/2021/07/morre-ubirajara-ex-goleiro-do-america.html"], ["Wikipédia: América Futebol Clube (Rio Grande do Norte)", "https://pt.wikipedia.org/wiki/Am%C3%A9rica_Futebol_Clube_(Rio_Grande_do_Norte)"]] };

  R["paulistano"] = { status: "revisao", fundacao: 1900,
    capitao: "",
    craques: [["Friedenreich", "Centroavante da excursão à Europa em 1925, com 12 gols em 10 jogos, e várias vezes artilheiro paulista."], ["Rubens Salles", "Centromédio seis vezes campeão paulista e autor do gol do título da Copa Roca de 1914 pela Seleção."], ["Filó", "Ponta-direita tricampeão paulista e artilheiro de 1926, depois campeão do mundo pela Itália em 1934."]],
    times: [
      xi("Titular", ["Rubens Salles", "Técnico na seleção histórica do Bola Clássica."], "", [
        ["Nestor", "Campeão em 1926, 1927 e 1929."], ["Clodô", "Dez jogos na excursão de 1925."], ["Barthô", "Dez jogos na excursão de 1925."], ["Sérgio", "Dez jogos na excursão de 1925."], ["Rubens Salles", "Seis títulos paulistas."], ["Abate", "Dez jogos na excursão de 1925."], ["Filó", "Artilheiro paulista de 1926."], ["Mário", "Oito gols na excursão de 1925."], ["Friedenreich", "12 gols na excursão de 1925."], ["Seixas", "Seis jogos na excursão de 1925."], ["Netinho", "Dez jogos na excursão de 1925."]], "2-3-5"),
      pend("Reserva"),
      insuf("Suplente 1"),
      insuf("Suplente 2")
    ],
    outros: [["Formiga", "ATA"], ["Kuntz", "GOL"], ["Orlando Pereira", "ZAG"], ["Carlito", "ZAG"], ["Nondas", "VOL"], ["Zito", "VOL"], ["Mariano", "VOL"], ["Arnaldo", "GOL"]],
    outrosTec: ["Angelo Bernardelli"],
    nota: "Campeão paulista 11 vezes, com o único tetra seguido da competição, de 1916 a 1919, e campeão da Copa dos Campeões de 1920. A escolha segue a seleção do Bola Clássica e o time da excursão à Europa em 1925.",
    fontes: [["Bola Clássica: Paulistano de todos os tempos", "https://bolaclassica.wordpress.com/2025/11/13/paulistano-de-todos-os-tempos/"], ["Campeões do Futebol: os reis do futebol", "https://www.campeoesdofutebol.com.br/reis_do_futebol.html"], ["RSSSF: European Trip of CA Paulistano in 1925", "https://rsssf.org/tablesp/paultrip25.html"], ["Wikipédia: Club Athletico Paulistano", "https://pt.wikipedia.org/wiki/Club_Athletico_Paulistano"]] };

  window.LFB.regionais = R;
})();
