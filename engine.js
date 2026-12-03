/**
 * PÉGASUS 1.0 - ASTRO ENGINE & ORÁCULO CLÁSSICO INTEGRAL
 * Motor matemático e doutrinário da Tradição Astrológica Árabe e Medieval (ʿIlm Aḥkām al-Nujūm)
 */

const AstroEngine = {
    signs: ["Áries", "Touro", "Gêmeos", "Câncer", "Leão", "Virgem", "Libra", "Escorpião", "Sagitário", "Capricórnio", "Aquário", "Peixes"],
    signSymbols: ["♈\uFE0E", "♉\uFE0E", "♊\uFE0E", "♋\uFE0E", "♌\uFE0E", "♍\uFE0E", "♎\uFE0E", "♏\uFE0E", "♐\uFE0E", "♑\uFE0E", "♒\uFE0E", "♓\uFE0E"],
    bodySymbols: {
        Sol: "☉\uFE0E", Lua: "☽\uFE0E", Mercúrio: "☿\uFE0E", Vênus: "♀\uFE0E", Marte: "♂\uFE0E",
        Júpiter: "♃\uFE0E", Saturno: "♄\uFE0E", Urano: "♅\uFE0E", Netuno: "♆\uFE0E",
        Ceres: "⚳\uFE0E", Quíron: "⚷\uFE0E", NodoNorte: "☊\uFE0E", NodoSul: "☋\uFE0E"
    },
    rulers: ["Marte", "Vênus", "Mercúrio", "Lua", "Sol", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno", "Saturno", "Júpiter"],
    exaltations: ["Sol", "Lua", null, "Júpiter", null, "Mercúrio", "Saturno", null, null, "Marte", null, "Vênus"],
    falls: ["Saturno", null, null, "Marte", null, "Vênus", "Sol", "Lua", null, "Júpiter", null, "Mercúrio"],
    detriments: ["Vênus", "Marte", "Júpiter", "Saturno", "Saturno", "Júpiter", "Marte", "Vênus", "Mercúrio", "Lua", "Sol", "Mercúrio"],
    houseNames: [
        "O Ascendente",
        "Portal dos Bens",
        "Deusa (O Lugar da Lua)",
        "O Fundo do Céu",
        "Boa Fortuna",
        "Má Fortuna",
        "O Descendente",
        "O Portal Inativo",
        "Deus (O Lugar do Sol)",
        "O Meio do Céu",
        "Bom Daemon",
        "Mau Daemon"
    ],
    houseArabicNames: ["Bayt al-Ḥayāt", "Bayt al-Māl", "Bayt al-Ikhwa", "Bayt al-Ābāʾ", "Bayt al-Walad", "Bayt al-Maraḍ", "Bayt al-Azwāj", "Bayt al-Mawt", "Bayt al-Safar wa-l-Dīn", "Bayt al-Sulṭān", "Bayt al-Rajāʾ", "Bayt al-Aʿdāʾ"],

    hebrewAlphabet: [
        { name: "Alef", glyph: "א", latin: "A" },
        { name: "Bet", glyph: "ב", latin: "B" },
        { name: "Gimel", glyph: "ג", latin: "G" },
        { name: "Dalet", glyph: "ד", latin: "D" },
        { name: "He", glyph: "ה", latin: "H" },
        { name: "Vav", glyph: "ו", latin: "V" },
        { name: "Zayin", glyph: "ז", latin: "Z" },
        { name: "Het", glyph: "ח", latin: "Ch" },
        { name: "Tet", glyph: "ט", latin: "T" },
        { name: "Yod", glyph: "י", latin: "I" },
        { name: "Kaf", glyph: "כ", latin: "K" },
        { name: "Lamed", glyph: "ל", latin: "L" },
        { name: "Mem", glyph: "מ", latin: "M" },
        { name: "Nun", glyph: "נ", latin: "N" },
        { name: "Samekh", glyph: "ס", latin: "S" },
        { name: "Ayin", glyph: "ע", latin: "O" },
        { name: "Pe", glyph: "פ", latin: "P" },
        { name: "Tsadi", glyph: "צ", latin: "Tz" },
        { name: "Qof", glyph: "ק", latin: "Q" },
        { name: "Resh", glyph: "ר", latin: "R" },
        { name: "Shin", glyph: "ש", latin: "Sh" },
        { name: "Tav", glyph: "ת", latin: "Th" }
    ],

    // Termos Egípcios (Tradição Clássica Árabe e Medieval — Doroteu, Abū Maʿshar, Al-Bīrūnī e Bonatti)
    egyptianTerms: [
        [{ r: "Júpiter", max: 6 }, { r: "Vênus", max: 12 }, { r: "Mercúrio", max: 20 }, { r: "Marte", max: 25 }, { r: "Saturno", max: 30 }],
        [{ r: "Vênus", max: 8 }, { r: "Mercúrio", max: 14 }, { r: "Júpiter", max: 22 }, { r: "Saturno", max: 27 }, { r: "Marte", max: 30 }],
        [{ r: "Mercúrio", max: 6 }, { r: "Júpiter", max: 12 }, { r: "Vênus", max: 17 }, { r: "Marte", max: 24 }, { r: "Saturno", max: 30 }],
        [{ r: "Marte", max: 7 }, { r: "Vênus", max: 13 }, { r: "Mercúrio", max: 19 }, { r: "Júpiter", max: 26 }, { r: "Saturno", max: 30 }],
        [{ r: "Júpiter", max: 6 }, { r: "Vênus", max: 11 }, { r: "Saturno", max: 18 }, { r: "Mercúrio", max: 24 }, { r: "Marte", max: 30 }],
        [{ r: "Mercúrio", max: 7 }, { r: "Vênus", max: 17 }, { r: "Júpiter", max: 21 }, { r: "Marte", max: 28 }, { r: "Saturno", max: 30 }],
        [{ r: "Saturno", max: 6 }, { r: "Mercúrio", max: 14 }, { r: "Júpiter", max: 21 }, { r: "Vênus", max: 28 }, { r: "Marte", max: 30 }],
        [{ r: "Marte", max: 7 }, { r: "Vênus", max: 11 }, { r: "Mercúrio", max: 19 }, { r: "Júpiter", max: 24 }, { r: "Saturno", max: 30 }],
        [{ r: "Júpiter", max: 12 }, { r: "Vênus", max: 17 }, { r: "Mercúrio", max: 21 }, { r: "Saturno", max: 26 }, { r: "Marte", max: 30 }],
        [{ r: "Mercúrio", max: 7 }, { r: "Júpiter", max: 14 }, { r: "Vênus", max: 22 }, { r: "Saturno", max: 26 }, { r: "Marte", max: 30 }],
        [{ r: "Mercúrio", max: 7 }, { r: "Vênus", max: 13 }, { r: "Júpiter", max: 20 }, { r: "Marte", max: 25 }, { r: "Saturno", max: 30 }],
        [{ r: "Vênus", max: 12 }, { r: "Júpiter", max: 16 }, { r: "Mercúrio", max: 19 }, { r: "Marte", max: 28 }, { r: "Saturno", max: 30 }]
    ],

    chaldeanOrder: ["Marte", "Sol", "Vênus", "Mercúrio", "Lua", "Saturno", "Júpiter"],
    firdariaChaldeanOrder: ["Sol", "Vênus", "Mercúrio", "Lua", "Saturno", "Júpiter", "Marte"],
    firstFaceStartIdx: [0, 3, 6, 2, 5, 1, 4, 0, 3, 6, 2, 5],

    // Catálogo Integral de Estrelas Fixas (111 estrelas — Tabela Tradicional J2000.0 com Precessão)
    fixedStarsCatalog: [
        { name: "Deneb Kaitos (Cauda da Baleia)", lng2000: 2.58, mag: 2, nature: "Saturno", text: "Exige firmeza de caráter diante de pressões ou reviravoltas, ensinando prudência, paciência e controle emocional." },
        { name: "Algenib (Asa do Pégaso)", lng2000: 9.15, mag: 3, nature: "Marte e Mercúrio", text: "Traz mente ágil, ambição e franqueza, pedindo cuidado contra decisões precipitadas ou dispersão." },
        { name: "Alpheratz (Cabeça de Andrômeda)", lng2000: 14.30, mag: 2, nature: "Vênus e Júpiter", text: "Favorece independência, rapidez de raciocínio, harmonia social e conquista de estima." },
        { name: "Baten Kaitos (Barriga da Baleia)", lng2000: 21.95, mag: 4, nature: "Saturno", text: "Indica mudanças forçadas de ambiente ou necessidade de adaptação paciente diante de provas." },
        { name: "Al Pherg (Cauda do Peixe Norte)", lng2000: 26.82, mag: 4, nature: "Saturno e Júpiter", text: "Concede perseverança silenciosa e bom êxito final após preparação cuidadosa." },
        { name: "Vertex (Andrômeda — Galáxia)", lng2000: 27.85, mag: 5, nature: "Vênus e Marte", text: "Acentua a sensibilidade e o olhar atento, pedindo moderação e cuidado com a vista." },
        { name: "Mirach (Corrente de Andrômeda)", lng2000: 30.40, mag: 2, nature: "Vênus", text: "Concede sensibilidade estética, amabilidade no trato, boa reputação e apoio em vínculos afetuosos." },
        { name: "Mira (Da Baleia)", lng2000: 31.52, mag: 3, nature: "Saturno e Júpiter", text: "Traz prudência, espírito investigador e resistência serena diante de ciclos variáveis." },
        { name: "Sheratan (Corno Norte do Carneiro)", lng2000: 33.97, mag: 3, nature: "Marte e Saturno", text: "Dá energia corajosa e iniciativa para abrir caminhos, recomendando cautela contra impulsos bruscos." },
        { name: "Hamal (Cabeça do Carneiro)", lng2000: 37.67, mag: 2, nature: "Marte e Saturno", text: "Imprime força de vontade independente e iniciativa firme, pedindo medida contra teimosia." },
        { name: "Schedar (Cassiopeia)", lng2000: 37.78, mag: 2, nature: "Saturno e Vênus", text: "Combina dignidade, sobriedade e senso estético, favorecendo autoridade serena e respeito." },
        { name: "Almak (Pé de Andrômeda)", lng2000: 44.22, mag: 2, nature: "Vênus", text: "Traz bom gosto, talentos artísticos, cordialidade e sucesso através de boas parcerias." },
        { name: "Menkar (Mandíbula da Baleia)", lng2000: 44.32, mag: 3, nature: "Saturno", text: "Testa a resistência diante de imprevistos, ensinando cautela e sobriedade nos compromissos." },
        { name: "Zaurak (Rio Erídano)", lng2000: 53.87, mag: 3, nature: "Saturno", text: "Inclina à reflexão profunda e à seriedade, pedindo leveza para evitar excesso de preocupação." },
        { name: "Capulus (Espada de Perseu)", lng2000: 54.20, mag: 4, nature: "Marte e Mercúrio", text: "Concentra energia decisiva e foco penetrante, exigindo prudência no uso da força." },
        { name: "Algol (Cabeça da Medusa)", lng2000: 56.17, mag: 2, nature: "Saturno e Júpiter", text: "Estrela de intensidade extrema: concentra grande poder de foco e defesa, exigindo serenidade e autocontrole." },
        { name: "Plêiades / Alcyone (As Sete Irmãs)", lng2000: 59.98, mag: 3, nature: "Lua e Marte", text: "Aguça a sensibilidade profunda e a ambição de destaque, pedindo cuidado com a vista e serenidade emocional." },
        { name: "Hyades (As Sete Carpideiras)", lng2000: 66.87, mag: 4, nature: "Saturno e Mercúrio", text: "Traz emoções intensas e mente inquieta, recomendando equilíbrio para evitar desgastes." },
        { name: "Ain (Olho Norte do Touro)", lng2000: 68.47, mag: 3, nature: "Saturno e Vênus", text: "Concede perseverança nos propósitos, visão prática para negócios e conquista de bens pelo trabalho constante." },
        { name: "Aldebaran (Olho Sul do Touro)", lng2000: 69.78, mag: 1, nature: "Marte (Estrela Real)", text: "Estrela Real da Pérsia: promete sucesso material, eloquência firme e liderança honrada, exigindo integridade moral." },
        { name: "Rigel (Pé Esquerdo de Órion)", lng2000: 76.83, mag: 1, nature: "Júpiter e Saturno", text: "Confere habilidade técnica, inventividade, gosto pelo ensino e ascensão sólida através do mérito." },
        { name: "Bellatrix (Ombro Esquerdo de Órion)", lng2000: 80.95, mag: 2, nature: "Marte e Mercúrio", text: "Traz agilidade decisória, coragem intelectual e destaque rápido, pedindo prudência contra disputas." },
        { name: "Capella (A Cabrinha)", lng2000: 81.85, mag: 1, nature: "Marte e Mercúrio", text: "Desperta curiosidade viva, rapidez de aprendizado, honras intelectuais e proteção de pessoas influentes." },
        { name: "Phakt (Asa da Pomba)", lng2000: 82.17, mag: 3, nature: "Vênus e Mercúrio", text: "Favorece a busca pelo conhecimento, a diplomacia, as artes e o gosto por estudos elevados." },
        { name: "Mintaka (Cinturão de Órion)", lng2000: 82.40, mag: 2, nature: "Júpiter e Saturno", text: "Favorece raciocínio estruturado, planejamento metódico e boa sorte conquistada pela disciplina." },
        { name: "El Nath (Corno Norte do Touro)", lng2000: 82.57, mag: 2, nature: "Marte", text: "Concede impulso realizador e firmeza para abrir caminhos, recomendando estratégia sem atritos." },
        { name: "Ensis (Espada de Órion)", lng2000: 82.98, mag: 4, nature: "Marte e Lua", text: "Indica energia intensa e coragem em desafios, pedindo cuidado com a vista e com pressa excessiva." },
        { name: "Alnilam (Cinturão de Órion)", lng2000: 83.47, mag: 2, nature: "Júpiter e Saturno", text: "Promete projeção pública e boas oportunidades de destaque, pedindo organização para dar durabilidade às conquistas." },
        { name: "Al Hecka (Corno Sul do Touro)", lng2000: 84.78, mag: 3, nature: "Marte", text: "Dá determinação e vigor nas iniciativas, exigindo calma para não agir com impaciência." },
        { name: "Betelgeuse (Ombro Direito de Órion)", lng2000: 88.75, mag: 1, nature: "Marte e Mercúrio", text: "Outorga autoridade executiva, projeção e bons frutos materiais quando há firmeza de caráter." },
        { name: "Menkalinan (Ombro do Cocheiro)", lng2000: 89.92, mag: 2, nature: "Marte e Mercúrio", text: "Dá versatilidade prática e habilidade para conduzir situações exigentes com prudência." },
        { name: "Propus (Ombros de Gêmeos)", lng2000: 93.43, mag: 3, nature: "Mercúrio e Vênus", text: "Estimula a eloquência, o senso estético e a facilidade para comunicar ideias com elegância." },
        { name: "Tejat Posterior (Pé de Castor)", lng2000: 95.30, mag: 3, nature: "Mercúrio e Vênus", text: "Favorece inteligência ágil, escrita, estudos e habilidade diplomática nas trocas." },
        { name: "Alhena (Pé Esquerdo de Pollux)", lng2000: 99.10, mag: 2, nature: "Mercúrio e Vênus", text: "Favorece a sensibilidade artística, a diplomacia, a escrita elegante e o entendimento pelo diálogo." },
        { name: "Sirius (Boca do Cão Maior)", lng2000: 104.08, mag: 1, nature: "Júpiter e Marte", text: "A estrela mais brilhante do céu: faz com que o esforço dedicado produza grande projeção, honra e prosperidade." },
        { name: "Canopus (Piloto do Navio Argos)", lng2000: 104.97, mag: 1, nature: "Saturno e Júpiter", text: "Estrela de orientação: favorece estudos elevados, viagens longas, prudência e direção segura." },
        { name: "Wasat (Braço de Castor)", lng2000: 108.52, mag: 3, nature: "Saturno", text: "Traz rigor analítico e seriedade, pedindo cuidado com excesso de severidade nos julgamentos." },
        { name: "Castor (O Gêmeo do Norte)", lng2000: 110.25, mag: 2, nature: "Mercúrio", text: "Aguça a inteligência, a escrita, os estudos e a clareza para comunicar ideias complexas." },
        { name: "Pollux (O Gêmeo do Sul)", lng2000: 113.22, mag: 1, nature: "Marte", text: "Confere audácia, espírito competitivo e coragem para superar obstáculos, pedindo calma em disputas." },
        { name: "Procyon (Do Cão Menor)", lng2000: 115.80, mag: 1, nature: "Mercúrio e Marte", text: "Traz agilidade mental e oportunidades que surgem depressa, pedindo planejamento para conservar os frutos." },
        { name: "Praesepe (A Manjedoura)", lng2000: 127.33, mag: 4, nature: "Marte e Lua", text: "Acentua a sensibilidade interior e o recolhimento, recomendando cuidado com a vista e com tensões." },
        { name: "Asellus Borealis (Burro do Norte)", lng2000: 127.53, mag: 5, nature: "Sol e Marte", text: "Concede paciência heroica e disposição para sustentar tarefas difíceis com bravura." },
        { name: "Asellus Australis (Burro do Sul)", lng2000: 128.72, mag: 4, nature: "Sol e Marte", text: "Traz coragem em desafios exigentes, pedindo cautela contra imprudência ou excesso de calor." },
        { name: "Acubens (Pinça do Caranguejo)", lng2000: 133.63, mag: 4, nature: "Saturno e Mercúrio", text: "Estimula astúcia mental, memória longa e atenção aos detalhes em negociações." },
        { name: "Algenubi (Boca do Leão)", lng2000: 140.70, mag: 3, nature: "Saturno e Marte", text: "Imprime coragem incisiva e poder de expressão marcante, pedindo moderação nas palavras." },
        { name: "Alphard (Coração da Hidra)", lng2000: 147.28, mag: 2, nature: "Saturno e Vênus", text: "Imprime intensidade emocional, magnetismo e talento artístico ou investigativo, pedindo discernimento." },
        { name: "Adhafera (Juba do Leão)", lng2000: 147.57, mag: 3, nature: "Saturno e Mercúrio", text: "Dá mente perspicaz e senso crítico aguçado, recomendando transparência e medida." },
        { name: "Al Jabhah (Testa do Leão)", lng2000: 147.90, mag: 3, nature: "Saturno e Mercúrio", text: "Favorece firmeza de posição, estudo profundo e conquista de bens com paciência." },
        { name: "Regulus (Coração do Leão)", lng2000: 149.83, mag: 1, nature: "Marte e Júpiter (Estrela Real)", text: "A estrela dos reis: confere grandeza de ânimo, liderança, destaque público e ascensão, desde que se evite a vingança." },
        { name: "Zosma (Dorso do Leão)", lng2000: 161.32, mag: 2, nature: "Saturno e Vênus", text: "Desenvolve senso de responsabilidade e empatia diante de situações difíceis, equilibrando dever e autocuidado." },
        { name: "Denebola (Cauda do Leão)", lng2000: 171.62, mag: 2, nature: "Saturno e Vênus", text: "Indica pensamento independente, senso crítico apurado e disposição para prestar serviço útil." },
        { name: "Labrum (A Taça)", lng2000: 176.68, mag: 4, nature: "Vênus e Mercúrio", text: "Favorece a eloquência, o idealismo, o estudo e a conquista de respeito pelo saber." },
        { name: "Zavijava (Cabeça da Virgem)", lng2000: 177.17, mag: 4, nature: "Mercúrio e Marte", text: "Traz mente metódica, eficiência prática e capacidade de resolver problemas com precisão." },
        { name: "Markeb (Casco do Navio Argo)", lng2000: 178.88, mag: 3, nature: "Saturno e Júpiter", text: "Favorece viagens, estudos filosóficos, ensino e trabalho organizado de longo alcance." },
        { name: "Zaniah (Asa da Virgem)", lng2000: 184.52, mag: 4, nature: "Mercúrio e Vênus", text: "Concede refinamento intelectual, cortesia, ordem e boa aceitação no meio social." },
        { name: "Vindemiatrix (Asa da Virgem)", lng2000: 189.95, mag: 3, nature: "Saturno e Mercúrio", text: "Desperta espírito analítico e foco em estrutura, pedindo cuidado contra excesso de autocrítica." },
        { name: "Algorab (Asa do Corvo)", lng2000: 193.45, mag: 3, nature: "Marte e Saturno", text: "Concede mente estratégica e senso crítico severo, pedindo atenção em ambientes competitivos." },
        { name: "Seginus (Ombro do Boieiro)", lng2000: 197.67, mag: 3, nature: "Mercúrio e Saturno", text: "Favorece estudos jurídicos, raciocínio preciso e habilidade para lidar com acordos." },
        { name: "Foramen (Mastro do Navio Argos)", lng2000: 202.15, mag: 3, nature: "Saturno e Júpiter", text: "Promete liderança serena e prosperidade construída com prudência e visão ampla." },
        { name: "Spica (Espiga da Virgem)", lng2000: 203.85, mag: 1, nature: "Vênus e Marte", text: "A estrela mais benéfica da tradição: traz proteção notável, dons intelectuais e artísticos e prosperidade honrada." },
        { name: "Arcturus (Joelho do Boieiro)", lng2000: 204.25, mag: 1, nature: "Júpiter e Marte", text: "Concede senso de justiça, prosperidade pelo esforço próprio, sucesso em viagens e autoridade respeitada." },
        { name: "Princeps (Do Boieiro)", lng2000: 213.15, mag: 3, nature: "Mercúrio e Saturno", text: "Confere mente profunda, gosto pela pesquisa, clareza lógica e aptidão para estudos técnicos." },
        { name: "Khambalia (Pé da Virgem)", lng2000: 216.95, mag: 4, nature: "Mercúrio e Marte", text: "Estimula investigação minuciosa, raciocínio ágil e interesse por conhecimentos profundos." },
        { name: "Alphecca (Joia da Coroa Boreal)", lng2000: 222.30, mag: 2, nature: "Vênus e Mercúrio", text: "Favorece dons artísticos, refinamento estético, diplomacia e conquista de dignidade social." },
        { name: "Zuben Elgenubi (Pinça Sul)", lng2000: 225.08, mag: 3, nature: "Saturno e Marte", text: "Desperta forte senso de justiça e defesa de causas, pedindo cautela contra desgastes em disputas." },
        { name: "Zuben Eschamali (Pinça Norte)", lng2000: 229.37, mag: 3, nature: "Júpiter e Mercúrio", text: "Altamente favorável para honra pública, boa reputação, ambição justa e sucesso em estudos ou leis." },
        { name: "Unukalhai (Coração da Serpente)", lng2000: 232.07, mag: 3, nature: "Saturno e Marte", text: "Traz percepção aguda de riscos e bastidores, exigindo prudência e domínio próprio." },
        { name: "Agena (Perna do Centauro)", lng2000: 233.80, mag: 1, nature: "Vênus e Júpiter", text: "Estrela benéfica que favorece boa reputação, sucesso social e prosperidade através de alianças leais." },
        { name: "Rigel Centaurus / Toliman (Pé do Centauro)", lng2000: 239.53, mag: 1, nature: "Vênus e Júpiter", text: "Traz beneficência, capacidade de ensino, posição de respeito e facilidade para conquistar estima." },
        { name: "Yed Prior (Mão do Serpentário)", lng2000: 242.30, mag: 3, nature: "Saturno e Vênus", text: "Favorece o saber prático, a cura e a habilidade para administrar situações delicadas." },
        { name: "Dschubba (Cabeça do Escorpião)", lng2000: 242.57, mag: 2, nature: "Marte e Saturno", text: "Aguça a mente investigativa e a coragem diante de desafios ocultos, pedindo discrição." },
        { name: "Acrab (Cabeça do Escorpião)", lng2000: 243.18, mag: 3, nature: "Marte e Saturno", text: "Confere perseverança em pesquisas profundas e firmeza diante de provas exigentes." },
        { name: "Han (Joelho do Serpentário)", lng2000: 249.22, mag: 3, nature: "Saturno e Vênus", text: "Inclina à reserva e à prudência, ensinando a medir bem os compromissos." },
        { name: "Antares (Coração do Escorpião)", lng2000: 249.77, mag: 1, nature: "Marte e Júpiter (Estrela Real)", text: "Estrela Real da Pérsia: imprime intensidade extrema, coragem em crises e ambição estratégica, pedindo moderação." },
        { name: "Ras Algethi (Cabeça de Hércules)", lng2000: 256.15, mag: 3, nature: "Marte e Vênus", text: "Concede ousadia moral, inteligência estratégica e capacidade de sustentar grandes responsabilidades." },
        { name: "Graffias (Cabeça do Escorpião)", lng2000: 257.23, mag: 4, nature: "Marte e Saturno", text: "Traz foco investigativo intenso, recomendando serenidade para evitar atritos." },
        { name: "Sabik (Joelho do Serpentário)", lng2000: 257.97, mag: 2, nature: "Saturno e Vênus", text: "Exige firmeza moral e foco nos propósitos para não dispersar energia em projetos pouco produtivos." },
        { name: "Ras Alhague (Cabeça do Serpentário)", lng2000: 262.45, mag: 2, nature: "Saturno e Vênus", text: "Ligada ao conhecimento profundo, à cura e à capacidade de restaurar equilíbrios." },
        { name: "Lesath (Ferrão do Escorpião)", lng2000: 264.02, mag: 3, nature: "Mercúrio e Marte", text: "Confere mente penetrante e coragem rápida, pedindo cuidado com decisões bruscas." },
        { name: "Aculeus (Ferrão do Escorpião)", lng2000: 265.72, mag: 5, nature: "Marte e Lua", text: "Desperta espírito combativo e resistência diante de críticas, pedindo autocontrole." },
        { name: "Acumen (Ferrão do Escorpião)", lng2000: 268.75, mag: 3, nature: "Marte e Lua", text: "Aguça a capacidade de enfrentar pressões e superar desgastes com firmeza." },
        { name: "Sinistra (Mão do Serpentário)", lng2000: 269.75, mag: 3, nature: "Saturno e Vênus", text: "Inclina à cautela e à percepção sutil das intenções alheias, pedindo discernimento." },
        { name: "Spiculum (Flecha do Arqueiro)", lng2000: 271.05, mag: 6, nature: "Marte e Lua", text: "Concentra foco intenso em metas difíceis, recomendando cuidado com a vista e o descanso." },
        { name: "Polis (Arco do Arqueiro)", lng2000: 273.20, mag: 4, nature: "Júpiter e Marte", text: "Favorece ambição elevada, sucesso em estudos, domínio técnico e espírito realizador." },
        { name: "Facies (Face do Arqueiro)", lng2000: 278.30, mag: 6, nature: "Sol e Marte", text: "Imprime determinação cortante e foco absoluto, pedindo moderação para evitar rigidez." },
        { name: "Nunki (Flecha do Arqueiro)", lng2000: 282.38, mag: 2, nature: "Júpiter e Mercúrio", text: "Favorece clareza de palavra, estudos superiores, escrita, viagens longas e autoridade intelectual." },
        { name: "Ascella (Ombro do Arqueiro)", lng2000: 283.63, mag: 3, nature: "Júpiter e Mercúrio", text: "Traz boa sorte prática, amizades benévolas e alegria nas conquistas." },
        { name: "Manubrium (Do Arqueiro)", lng2000: 284.98, mag: 4, nature: "Sol e Marte", text: "Dá vigor e bravura nas ações, recomendando cautela para não exceder os próprios limites." },
        { name: "Wega / Vega (Da Lira)", lng2000: 285.32, mag: 1, nature: "Vênus e Mercúrio", text: "Outorga carisma sereno, talento artístico e científico, refinamento e magnetismo respeitável." },
        { name: "Deneb Okab (Cauda da Águia)", lng2000: 293.63, mag: 3, nature: "Marte e Júpiter", text: "Favorece sucesso em ações decisivas, liderança ativa e coragem para conquistar autonomia." },
        { name: "Terebellum (Cauda do Arqueiro)", lng2000: 295.83, mag: 5, nature: "Vênus e Saturno", text: "Traz pragmatismo e busca por segurança material, exigindo integridade nos negócios." },
        { name: "Albireo (Cabeça do Cisne)", lng2000: 301.23, mag: 3, nature: "Vênus e Mercúrio", text: "Confere trato agradável, senso estético, conciliação e facilidade para a escrita e as artes." },
        { name: "Altair (A Águia)", lng2000: 301.77, mag: 1, nature: "Marte e Júpiter", text: "Traz ambição corajosa, generosidade e impulso firme para alcançar posições de destaque e autonomia." },
        { name: "Giedi α1 (Corno Sul do Bode)", lng2000: 303.77, mag: 5, nature: "Vênus e Marte", text: "Indica determinação paciente e senso de dever diante de metas exigentes." },
        { name: "Giedi α2 (Corno Sul do Bode)", lng2000: 303.85, mag: 4, nature: "Vênus e Marte", text: "Combina sensibilidade e firmeza, favorecendo superação de obstáculos com estratégia." },
        { name: "Dabih (Olho Esquerdo do Bode)", lng2000: 304.05, mag: 3, nature: "Saturno e Vênus", text: "Favorece cargos de confiança, prudência administrativa e superação de provas pela constância." },
        { name: "Oculus (Olho Direito do Bode)", lng2000: 304.70, mag: 5, nature: "Saturno e Vênus", text: "Aguça a visão realista e a cautela na condução de projetos." },
        { name: "Bos (Face do Bode)", lng2000: 305.15, mag: 5, nature: "Saturno e Vênus", text: "Concede mente prática, paciência nos negócios e foco em resultados concretos." },
        { name: "Armus (Coração do Bode)", lng2000: 312.73, mag: 5, nature: "Marte e Mercúrio", text: "Estimula espírito inquieto e direto, pedindo diplomacia para evitar atritos." },
        { name: "Dorsum (Dorso do Bode)", lng2000: 313.83, mag: 4, nature: "Saturno e Júpiter", text: "Confere resistência e capacidade de sustentar responsabilidades duradouras." },
        { name: "Castra (Barriga do Bode)", lng2000: 320.18, mag: 5, nature: "Saturno e Júpiter", text: "Indica temperamento firme e independente, pedindo calma diante de contrariedades." },
        { name: "Nashira (Cauda do Bode)", lng2000: 321.78, mag: 4, nature: "Saturno e Júpiter", text: "Concede prudência para superar adversidades e transformar obstáculos em crédito pela razão." },
        { name: "Sadalsuud (Ombro do Aguadeiro)", lng2000: 323.38, mag: 3, nature: "Saturno e Mercúrio", text: "A Sorte das Sortes: favorece boa fortuna, honra pública, originalidade e sucesso em empreendimentos." },
        { name: "Deneb Algedi (Cauda do Bode)", lng2000: 323.53, mag: 3, nature: "Saturno e Júpiter", text: "Forma espíritos sábios, organizadores e conselheiros prudentes, favorecendo cargos de autoridade e justiça." },
        { name: "Sadalmelik (Ombro do Aguadeiro)", lng2000: 333.75, mag: 3, nature: "Saturno e Mercúrio", text: "Promete boa sorte, apoio de autoridades e realizações sólidas através da inteligência." },
        { name: "Fomalhaut (Boca do Peixe Austral)", lng2000: 333.85, mag: 1, nature: "Vênus e Mercúrio (Estrela Real)", text: "Estrela Real da Pérsia: promete renome duradouro, proteção e destaque em ideais elevados, exigindo pureza de intenções." },
        { name: "Deneb Adige (Cauda do Cisne)", lng2000: 335.33, mag: 1, nature: "Vênus e Mercúrio", text: "Confere inteligência criativa, imaginação fértil, agilidade mental e facilidade para aprender e ensinar." },
        { name: "Skat (Perna do Aguadeiro)", lng2000: 338.87, mag: 3, nature: "Saturno e Júpiter", text: "Traz boa sorte duradoura, amizades leais e estabilidade conquistada com serenidade." },
        { name: "Achernar (O Fim do Rio)", lng2000: 345.32, mag: 1, nature: "Júpiter", text: "Estrela benéfica de natureza jupiteriana: ampara planetas pressionados, trazendo integridade moral e sucesso em cargos ou estudos." },
        { name: "Markab (Asa do Pégaso)", lng2000: 353.48, mag: 2, nature: "Marte e Mercúrio", text: "Traz mente ativa, capacidade literária e honras pelo esforço intelectual, pedindo calma contra impaciência." },
        { name: "Scheat (Perna do Pégaso)", lng2000: 359.37, mag: 2, nature: "Marte e Mercúrio", text: "Estimula independência intelectual e pensamento original, recomendando prudência diante de riscos súbitos." }
    ],

    getPrecessedLongitude(lng2000, year) {
        const y = Number(year) || 2000;
        const deltaDeg = (y - 2000) * 0.013969;
        return ((lng2000 + deltaDeg) % 360 + 360) % 360;
    },

    getZodiacPosition(absoluteLongitude) {
        let normalized = Number(absoluteLongitude) % 360;
        if (isNaN(normalized)) normalized = 0;
        if (normalized < 0) normalized += 360;
        const signIndex = Math.floor(normalized / 30);
        const totalDegrees = normalized % 30;
        let degree = Math.floor(totalDegrees);
        let minute = Math.round((totalDegrees - degree) * 60);
        if (minute === 60) {
            minute = 0;
            degree += 1;
        }
        return {
            signIndex,
            signName: this.signs[signIndex],
            signSymbol: this.signSymbols[signIndex],
            degree,
            minute,
            abs: normalized
        };
    },

    getDignitiesAt(absLng, isDaySect = true) {
        const pos = this.getZodiacPosition(absLng);
        const sIdx = pos.signIndex;
        const deg = pos.abs % 30;

        const domicile = this.rulers[sIdx];
        const exaltation = this.exaltations[sIdx];
        const fall = this.falls[sIdx];
        const detriment = this.detriments[sIdx];

        const elemMod = sIdx % 4;
        let tripLords = ["Sol", "Júpiter", "Saturno"];
        if (elemMod === 0) tripLords = isDaySect ? ["Sol", "Júpiter", "Saturno"] : ["Júpiter", "Sol", "Saturno"];
        if (elemMod === 1) tripLords = isDaySect ? ["Vênus", "Lua", "Marte"] : ["Lua", "Vênus", "Marte"];
        if (elemMod === 2) tripLords = isDaySect ? ["Saturno", "Mercúrio", "Júpiter"] : ["Mercúrio", "Saturno", "Júpiter"];
        if (elemMod === 3) tripLords = isDaySect ? ["Vênus", "Marte", "Lua"] : ["Marte", "Vênus", "Lua"];
        const triplicity = tripLords[0];

        const terms = this.egyptianTerms[sIdx];
        let term = terms[terms.length - 1].r;
        let termRange = "0°–30°";
        let prevMax = 0;
        for (let t of terms) {
            if (deg < t.max) {
                term = t.r;
                termRange = `${prevMax}°–${t.max}° ${pos.signSymbol}`;
                break;
            }
            prevMax = t.max;
        }

        const decanNum = Math.min(2, Math.floor(deg / 10));
        const faceIdx = (this.firstFaceStartIdx[sIdx] + decanNum) % 7;
        const face = this.chaldeanOrder[faceIdx];

        return { domicile, exaltation, fall, detriment, triplicity, tripLords, term, termRange, face, decanNum: decanNum + 1 };
    },

    getPlanetCondition(planetName, planetAbs, sunAbs, isRetrograde, isDaySect) {
        const dig = this.getDignitiesAt(planetAbs, isDaySect);

        let solarState = "Livre dos raios solares";
        let solarTag = "";
        let isCombust = false;
        let isCazimi = false;
        let isUnderBeams = false;
        let isOriental = false;

        if (planetName !== "Sol" && planetName !== "ASC" && planetName !== "MC" && !planetName.includes("Nodo")) {
            let diff = Math.abs(planetAbs - sunAbs);
            if (diff > 180) diff = 360 - diff;

            let relAngle = (planetAbs - sunAbs + 360) % 360;
            isOriental = (relAngle > 180 && relAngle < 360);

            // Tradição Árabe (Al-Bīrūnī / Abū Maʿshar): a barreira do signo impede combustão e "sob os raios"
            const planetSignIdx = Math.floor(((planetAbs % 360) + 360) % 360 / 30);
            const sunSignIdx = Math.floor(((sunAbs % 360) + 360) % 360 / 30);
            const sameSignAsSun = (planetSignIdx === sunSignIdx);

            if (sameSignAsSun && diff <= 0.2833) {
                solarState = "Cazimi (no coração do Sol)";
                solarTag = "Cazimi";
                isCazimi = true;
            } else if (sameSignAsSun && diff <= 8.5 && planetName !== "Lua") {
                solarState = `Combusto (${diff.toFixed(1)}°)`;
                solarTag = "Comb.";
                isCombust = true;
            } else if (sameSignAsSun && diff <= 15) {
                solarState = `Sob os raios (${diff.toFixed(1)}°)`;
                solarTag = "SR";
                isUnderBeams = true;
            } else {
                solarState = isOriental ? "Oriental ao Sol e livre" : "Ocidental ao Sol e livre";
            }
        }

        let essentialList = [];
        let plainStrength = "atua sob a condução de " + dig.domicile + ", adaptando-se às circunstâncias do ambiente";

        if (dig.domicile === planetName) {
            essentialList.push("Domicílio próprio (+5)");
            plainStrength = "está em casa própria, o que lhe dá autonomia, clareza e facilidade para expressar o melhor de si";
        }
        if (dig.exaltation === planetName) {
            essentialList.push("Exaltação própria (+4)");
            plainStrength = "encontra-se exaltado, operando com brilho, destaque e resultados acima da média";
        }
        if (dig.triplicity === planetName || dig.tripLords.includes(planetName)) {
            essentialList.push("Triplicidade (+3)");
            if (dig.domicile !== planetName && dig.exaltation !== planetName) {
                plainStrength = "conta com bom apoio elemental, encontrando suporte e fluidez nas suas ações";
            }
        }
        if (dig.term === planetName) essentialList.push("Termo próprio (+2)");
        if (dig.face === planetName) essentialList.push("Face própria (+1)");
        if (dig.detriment === planetName) {
            essentialList.push("Exílio (-5)");
            plainStrength = "opera em terreno diferente da sua natureza habitual, pedindo mais paciência e jogo de cintura para alcançar bons resultados";
        }
        if (dig.fall === planetName) {
            essentialList.push("Queda (-4)");
            plainStrength = "exige mais atenção e maturidade, pois precisa vencer resistências iniciais antes de se firmar";
        }

        const essentialText = essentialList.length > 0 ? essentialList.join(", ") : `Peregrino (recebido por ${dig.domicile})`;

        const diurnalPlanets = ["Sol", "Júpiter", "Saturno"];
        const nocturnalPlanets = ["Lua", "Vênus", "Marte"];
        let inSect = true;
        if (diurnalPlanets.includes(planetName)) inSect = isDaySect;
        if (nocturnalPlanets.includes(planetName)) inSect = !isDaySect;

        const movText = `${isRetrograde ? 'Retrógrado (R)' : 'Direto'}; ${solarState}; ${inSect ? 'em Seita' : 'fora de Seita'}`;

        return {
            isRetrograde: !!isRetrograde,
            isCombust, isCazimi, isUnderBeams, isOriental,
            solarState, solarTag, essentialText, plainStrength, movText, inSect, dig
        };
    },

    getLocalSiderealTime(dateUtc, lon) {
        const astro = window.Astronomy;
        let gstHours = 0;
        if (astro && typeof astro.SiderealTime === 'function') {
            gstHours = astro.SiderealTime(dateUtc);
        } else {
            const d = (dateUtc.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
            gstHours = (18.697374558 + 24.06570982441908 * d) % 24;
            if (gstHours < 0) gstHours += 24;
        }
        let lst = (gstHours * 15) + lon;
        return ((lst % 360) + 360) % 360;
    },

    calculateAscendant(dateUtc, lat, lon) {
        const lst = this.getLocalSiderealTime(dateUtc, lon);
        const e = 23.4392911 * Math.PI / 180;
        const lstRad = lst * Math.PI / 180;
        const latRad = lat * Math.PI / 180;

        const y = Math.cos(lstRad);
        const x = -((Math.sin(lstRad) * Math.cos(e)) + (Math.tan(latRad) * Math.sin(e)));
        let asc = Math.atan2(y, x) * 180 / Math.PI;
        if (asc < 0) asc += 360;
        return asc;
    },

    calculateMidheaven(dateUtc, lon) {
        const lst = this.getLocalSiderealTime(dateUtc, lon);
        const e = 23.4392911 * Math.PI / 180;
        const lstRad = lst * Math.PI / 180;
        let mc = Math.atan2(Math.sin(lstRad), Math.cos(lstRad) * Math.cos(e)) * 180 / Math.PI;
        if (mc < 0) mc += 360;
        return mc;
    },

    calculateNode(dateUtc) {
        const t = (dateUtc.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
        let node = (125.044522 - (t * 0.0529537648)) % 360;
        if (node < 0) node += 360;
        return node;
    },

    getBodyLongitude(bodyName, dateUtc) {
        const astro = window.Astronomy;
        if (!astro) throw new Error("Astronomy Engine não disponível");
        if (bodyName === 'Sun') return astro.SunPosition(dateUtc).elon;
        if (bodyName === 'Moon') return astro.EclipticGeoMoon(dateUtc).lon;
        const vec = astro.GeoVector(astro.Body[bodyName], dateUtc, true);
        return astro.Ecliptic(vec).elon;
    },

    isBodyRetrograde(bodyName, dateUtc) {
        if (bodyName === 'Sun' || bodyName === 'Moon') return false;
        try {
            const l1 = this.getBodyLongitude(bodyName, dateUtc);
            const nextDate = new Date(dateUtc.getTime() + 6 * 3600 * 1000);
            const l2 = this.getBodyLongitude(bodyName, nextDate);
            let delta = l2 - l1;
            if (delta > 180) delta -= 360;
            if (delta < -180) delta += 360;
            return delta < 0;
        } catch (e) {
            return false;
        }
    },

    calculateEphemeris(dateUtc, lat, lon) {
        const mapBodies = { Sol: 'Sun', Lua: 'Moon', Mercúrio: 'Mercury', Vênus: 'Venus', Marte: 'Mars', Júpiter: 'Jupiter', Saturno: 'Saturn' };
        const res = {
            ASC: this.calculateAscendant(dateUtc, lat, lon),
            MC: this.calculateMidheaven(dateUtc, lon),
            NodoNorte: this.calculateNode(dateUtc),
            retrograde: {}
        };
        Object.entries(mapBodies).forEach(([ptName, enName]) => {
            res[ptName] = this.getBodyLongitude(enName, dateUtc);
            res.retrograde[ptName] = this.isBodyRetrograde(enName, dateUtc);
        });
        return res;
    },

    calculateQualitiesAndElements(celestialBodies) {
        const validNames = ["ASC", "MC", "Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"];
        const points = celestialBodies.filter(b => validNames.includes(b.name));
        const total = points.length || 1;

        const qualCounts = { Cardeal: 0, Fixo: 0, Mutável: 0 };
        const elemCounts = { Fogo: 0, Terra: 0, Ar: 0, Água: 0 };

        points.forEach(p => {
            const pos = this.getZodiacPosition(p.absLng);
            const sData = this.Oracle.signsData[pos.signName];
            if (sData) {
                qualCounts[sData.mod] = (qualCounts[sData.mod] || 0) + 1;
                elemCounts[sData.elem] = (elemCounts[sData.elem] || 0) + 1;
            }
        });

        const toPct = (n) => Math.round((n / total) * 100);
        return {
            qualities: {
                Cardeal: toPct(qualCounts.Cardeal),
                Fixo: toPct(qualCounts.Fixo),
                Mutável: toPct(qualCounts.Mutável)
            },
            elements: {
                Fogo: toPct(elemCounts.Fogo),
                Terra: toPct(elemCounts.Terra),
                Ar: toPct(elemCounts.Ar),
                Água: toPct(elemCounts.Água)
            }
        };
    },

    getAscendantModifiers(celestialBodies, houses) {
        const ascBody = celestialBodies.find(b => b.name === "ASC");
        if (!ascBody) return { inHouse1: [], aspectingAsc: [] };

        const classicalPlanets = ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"];
        const inHouse1 = houses[0].planets.filter(p => classicalPlanets.includes(p.name));

        const aspectingAsc = [];
        const aspectDefs = [
            { angle: 0, name: "Conjunção", orb: 7 },
            { angle: 60, name: "Sextil", orb: 5 },
            { angle: 90, name: "Quadratura", orb: 6 },
            { angle: 120, name: "Trígono", orb: 6 },
            { angle: 180, name: "Oposição", orb: 7 }
        ];

        celestialBodies.forEach(b => {
            if (!classicalPlanets.includes(b.name)) return;
            let diff = Math.abs(b.absLng - ascBody.absLng);
            if (diff > 180) diff = 360 - diff;

            for (let asp of aspectDefs) {
                const orb = Math.abs(diff - asp.angle);
                if (orb <= asp.orb) {
                    const pos = this.getZodiacPosition(b.absLng);
                    aspectingAsc.push({
                        name: b.name,
                        aspectName: asp.name,
                        signName: pos.signName,
                        orb: orb.toFixed(1)
                    });
                    break;
                }
            }
        });

        return { inHouse1, aspectingAsc };
    },

    // ==========================================
    // ESPÍRITO GUARDIÃO (DAIMON) — IBN EZRA (PURO) + AGRIPPA (TÉCNICA FINAL)
    // ==========================================
    calculateGuardianDaimon(positions, isDaySect, fortunaAbs, syzygyPos, syzygyType, lunarMansion) {
        // 1. Método puro de Ibn Ezra: apenas dignidades essenciais sobre os 5 lugares hilegíacos (sem pontos por casas)
        const pureScores = { "Sol": 0, "Lua": 0, "Mercúrio": 0, "Vênus": 0, "Marte": 0, "Júpiter": 0, "Saturno": 0 };
        const hylegDegrees = [positions.ASC, positions.Sol, positions.Lua, fortunaAbs, syzygyPos.abs];

        hylegDegrees.forEach(lng => {
            const d = this.getDignitiesAt(lng, isDaySect);
            if (d.domicile) pureScores[d.domicile] += 5;
            if (d.exaltation) pureScores[d.exaltation] += 4;
            if (d.triplicity) pureScores[d.triplicity] += 3;
            if (d.term) pureScores[d.term] += 2;
            if (d.face) pureScores[d.face] += 1;
        });

        const sortedPure = Object.entries(pureScores).sort((a, b) => b[1] - a[1]);
        const daimonPlanet = sortedPure[0][0];
        const daimonPts = sortedPure[0][1];
        const runnerUpPlanet = sortedPure[1][0];
        const runnerUpPts = sortedPure[1][1];

        // 2. Técnica final de Agrippa (Livro III, Cap. 26): 22 letras hebraicas a partir de 0° de Áries
        const diffMoonSun = (positions.Lua - positions.Sol + 360) % 360;
        const isWaxing = diffMoonSun < 180;

        const firstLum = isDaySect ? { label: "Sol", abs: positions.Sol } : { label: "Lua", abs: positions.Lua };
        const secondLum = isDaySect ? { label: "Lua", abs: positions.Lua } : { label: "Sol", abs: positions.Sol };
        const thirdPt = isWaxing ? { label: "Ascendente", abs: positions.ASC } : { label: "Fortuna", abs: fortunaAbs };
        const fourthPt = isWaxing ? { label: "Fortuna", abs: fortunaAbs } : { label: "Ascendente", abs: positions.ASC };
        const orderedHylegs = [firstLum, secondLum, thirdPt, fourthPt, { label: "Sizígia", abs: syzygyPos.abs }];

        const lettersChain = orderedHylegs.map(item => {
            const degIdx = Math.floor(((item.abs % 360) + 360) % 360);
            const letterObj = this.hebrewAlphabet[degIdx % 22];
            return { ...item, degIdx, ...letterObj };
        });

        const hebrewGlyphs = lettersChain.map(l => l.glyph).join(" ");
        const letterNames = lettersChain.map(l => l.name).join(" – ");
        const latinRoot = lettersChain.map(l => l.latin).join("");
        const angelNameEl = latinRoot + "el";
        const angelNameIah = latinRoot + "iah";

        const sphereGuide = {
            "Saturno": {
                angel: "Kasfiyāʾīl / Orifiel (Cassiel)",
                nature: "contemplação profunda, paciência arquitetônica, discernimento do tempo e firmeza moral",
                role: "atua como um mestre austero e protetor que afasta ilusões, ensina constância e transforma provações em sabedoria sólida"
            },
            "Júpiter": {
                angel: "Ṣarfiyāʾīl / Zachariel (Zadkiel)",
                nature: "justiça, generosidade, visão ampla, ensino e confiança ética",
                role: "atua como um conselheiro benevolente que abre portas, protege em momentos de crise e orienta a vida para propósitos honrados"
            },
            "Marte": {
                angel: "Samsamāʾīl (Samael)",
                nature: "coragem executiva, proteção ativa, firmeza de vontade e superação de entraves",
                role: "atua como um guardião firme que desperta brio, protege contra injustiças e ensina a agir com estratégia e retidão"
            },
            "Sol": {
                angel: "Rūqiyāʾīl / Mīkāʾīl (Rafael / Miguel)",
                nature: "clareza espiritual, nobreza de caráter, dignidade e lucidez de propósito",
                role: "atua como um guia luminoso que ilumina a vocação, afasta dúvidas e convida você a liderar pelo exemplo"
            },
            "Vênus": {
                angel: "ʿAnyāʾīl (Anael)",
                nature: "concórdia, beleza, diplomacia, afeto sincero e harmonia nas relações",
                role: "atua como um espírito conciliador que suaviza atritos, cultiva o bom gosto e fortalece os vínculos verdadeiros"
            },
            "Mercúrio": {
                angel: "Mīkāʾīl / Rūqiyāʾīl (Miguel / Rafael)",
                nature: "inteligência aguçada, clareza de linguagem, estudo, escrita e mediação",
                role: "atua como um mestre da razão e da interpretação, ajudando você a decifrar sistemas complexos e comunicar com precisão"
            },
            "Lua": {
                angel: "Jibrāʾīl (Gabriel)",
                nature: "intuição, memória afetiva, cuidado protetor e adaptação sábia às mudanças",
                role: "atua como um mensageiro acolhedor que aguça os pressentimentos, protege o lar e orienta os ciclos de renovação"
            }
        };

        return {
            daimonPlanet,
            daimonPts,
            runnerUpPlanet,
            runnerUpPts,
            pureScores,
            sphereInfo: sphereGuide[daimonPlanet] || sphereGuide["Vênus"],
            orderDesc: (isDaySect ? "Diurna" : "Noturna") + ", " + (isWaxing ? "Lua Crescente (Conjuncional)" : "Lua Minguante (Preventiva)"),
            lettersChain,
            hebrewGlyphs,
            letterNames,
            angelNameEl,
            angelNameIah,
            mansionAngel: (lunarMansion && lunarMansion.angel) ? lunarMansion.angel : "Amixiel",
            mansionName: lunarMansion ? lunarMansion.name : "",
            mansionNum: lunarMansion ? lunarMansion.num : 1
        };
    },

    // ==========================================
    // DIREÇÕES, PROFECÇÕES E TRÂNSITOS (PRÓXIMOS 6 MESES)
    // ==========================================
    calculateDirectionsAndTransits(parsedDate, isDaySect, celestialBodies, houses, refDate = new Date(), almutenName = null, fortunaObj = null, starContacts = []) {
        const findBody = (name) => {
            const b = celestialBodies.find(x => x.name === name);
            const pos = this.getZodiacPosition(b.absLng);
            const h = houses.findIndex(hx => hx.signIndex === pos.signIndex) + 1;
            return { ...b, ...pos, house: h };
        };

        const asc = findBody("ASC");
        const mc = findBody("MC");
        const sol = findBody("Sol");
        const lua = findBody("Lua");

        // 1. Profecção Anual (1 signo por ano completo)
        const birthMs = Date.UTC(parsedDate.ano, parsedDate.mes - 1, parsedDate.dia, 12, 0, 0);
        const ageYearsFloat = Math.max(0, (refDate.getTime() - birthMs) / (365.2425 * 86400000));
        const completedAge = Math.floor(ageYearsFloat);
        const profHouseNum = (completedAge % 12) + 1;
        const profHouseObj = houses[profHouseNum - 1];
        const lordOfYear = profHouseObj.ruler;
        const lordOfYearBody = findBody(lordOfYear);

        // Verifica se a Profecção Anual ativa alguma Estrela Fixa (na casa profectada ou no Senhor do Ano)
        let profStarNote = "";
        if (Array.isArray(starContacts) && starContacts.length > 0) {
            const profStars = starContacts.filter(st => st.houseNum === profHouseNum || st.bodyName === lordOfYear);
            if (profStars.length > 0) {
                const uniqueProfStars = [...new Map(profStars.map(s => [`${s.shortName}-${s.bodyName}`, s])).values()].slice(0, 2);
                const listTxt = uniqueProfStars.map(st => `<strong>${st.shortName}</strong> (${st.bodyName}, Casa ${st.houseNum})`).join(" e ");
                profStarNote = ` <strong>Estrela Fixa Ativada no Ano:</strong> Este ciclo anual "liga na tomada" ${listTxt}, elevando a intensidade e a projeção prática dos assuntos desta casa ao longo do ano.`;
            }
        }

        // 2. Direções pelo Arco de Naibod (0°59'08" por ano = 0.985555°/ano — Al-Bīrūnī, Valens & Bonatti)
        const arcNaibod = ageYearsFloat * 0.985555;
        const dirSpecs = [
            { key: "ASC", label: "Ascendente Dirigido", abs: (asc.absLng + arcNaibod) % 360, ownOrb: 8, theme: "a vitalidade, a postura pessoal e as decisões de vida" },
            { key: "MC", label: "Meio do Céu Dirigido", abs: (mc.absLng + arcNaibod) % 360, ownOrb: 8, theme: "a carreira, o reconhecimento público e o rumo profissional" },
            { key: "Sol", label: "Sol Dirigido", abs: (sol.absLng + arcNaibod) % 360, ownOrb: 15, theme: "o propósito central, a autoridade e os projetos de destaque" },
            { key: "Lua", label: "Lua Dirigida", abs: (lua.absLng + arcNaibod) % 360, ownOrb: 12, theme: "a vida emocional, o lar, as finanças cotidianas e a adaptação" }
        ];

        if (almutenName) {
            const almBody = celestialBodies.find(x => x.name === almutenName);
            const almOrbsMap = { "Sol": 15, "Lua": 12, "Saturno": 9, "Júpiter": 9, "Marte": 8, "Vênus": 7, "Mercúrio": 7 };
            if (almBody) {
                dirSpecs.push({
                    key: almutenName,
                    label: `Almuten Dirigido: ${almutenName}`,
                    abs: (almBody.absLng + arcNaibod) % 360,
                    ownOrb: almOrbsMap[almutenName] || 8,
                    theme: "o comando geral da carta, a vocação principal e as realizações de maior peso"
                });
            }
        }

        if (fortunaObj && fortunaObj.abs !== undefined) {
            dirSpecs.push({
                key: "Fortuna",
                label: "Lote da Fortuna Dirigido",
                abs: (fortunaObj.abs + arcNaibod) % 360,
                ownOrb: 8,
                theme: "o sustento material, a prosperidade prática, o corpo físico e o fluxo de recursos"
            });
        }

        const dirOrbs = { "Sol": 15, "Lua": 12, "Saturno": 9, "Júpiter": 9, "Marte": 8, "Vênus": 7, "Mercúrio": 7, "ASC": 8, "MC": 8 };
        const dirTargets = celestialBodies.filter(b => dirOrbs[b.name] !== undefined);
        const dirAspectBySignDiff = {
            0: { a: 0, n: "Conjunção", sym: "☌", tone: "une forças diretamente, trazendo visibilidade e acontecimentos concretos ligados" },
            2: { a: 60, n: "Sextil", sym: "✱", tone: "abre oportunidades práticas e facilita acordos construtivos ligados" },
            3: { a: 90, n: "Quadratura", sym: "□", tone: "exige esforço consciente, ajuste de rota e maturidade diante" },
            4: { a: 120, n: "Trígono", sym: "△", tone: "favorece fluidez, apoio e resultados harmoniosos" },
            6: { a: 180, n: "Oposição", sym: "☍", tone: "coloca em evidência contrastes e decisões importantes envolvendo" }
        };

        const formatTargetName = (name) => {
            if (name === "ASC") return "o Ascendente natal";
            if (name === "MC") return "o Meio do Céu natal";
            if (name === "Lua" || name === "Vênus") return `a ${name} natal`;
            return `o ${name} natal`;
        };

        const pad2 = (n) => String(n).padStart(2, '0');

        const activeDirections = dirSpecs.map(dp => {
            const dirPos = this.getZodiacPosition(dp.abs);
            const dirHouse = houses.findIndex(h => h.signIndex === dirPos.signIndex) + 1;
            const dirHouseObj = houses[dirHouse - 1];
            const dirDig = this.getDignitiesAt(dp.abs, isDaySect);
            const dirPosText = `${pad2(dirPos.degree)}°${pad2(dirPos.minute)}' ${dirPos.signName} (${dirPos.signSymbol}) — Casa ${dirHouse}`;
            const houseTheme = this.Oracle.houseThemes[dirHouse] || "assuntos centrais";

            // 1. Leitura da Casa ativada e do Divisor (Regente do Termo Egípcio — al-Qāsim)
            const houseParagraph = `<p><strong>Ativação da Casa ${dirHouse} (${dirHouseObj.name}):</strong> Ao percorrer <strong>${dirPos.signName}</strong> nos termos egípcios de <strong>${dirDig.term}</strong> (Divisor do período), este ponto direciona ${dp.theme} para os temas de <strong>${houseTheme}</strong>, pedindo atenção prática aos assuntos desta casa.</p>`;

            // 2. Busca do aspecto mais estreito por Signo Inteiro dentro da Mediedade (com Aplicativo/Separativo)
            let bestHit = null;
            dirTargets.forEach(nt => {
                if (nt.name === dp.key && arcNaibod < 10) return;
                const ntPos = this.getZodiacPosition(nt.absLng);
                let sDiff = Math.abs(dirPos.signIndex - ntPos.signIndex);
                if (sDiff > 6) sDiff = 12 - sDiff;

                const asp = dirAspectBySignDiff[sDiff];
                if (!asp) return; // Ignora signos em aversão

                let diff = Math.abs(dp.abs - nt.absLng);
                if (diff > 180) diff = 360 - diff;
                const orb = Math.abs(diff - asp.a);
                const moiety = (dp.ownOrb + dirOrbs[nt.name]) / 2;

                if (orb <= moiety && (!bestHit || orb < bestHit.orb)) {
                    const nextDirAbs = (dp.abs + 0.15) % 360;
                    let nextDiff = Math.abs(nextDirAbs - nt.absLng);
                    if (nextDiff > 180) nextDiff = 360 - nextDiff;
                    const isApplying = Math.abs(nextDiff - asp.a) < orb;
                    const ntHouse = houses.findIndex(h => h.signIndex === ntPos.signIndex) + 1;

                    bestHit = {
                        target: nt.name,
                        targetHouse: ntHouse,
                        aspName: asp.n,
                        aspSym: asp.sym,
                        tone: asp.tone,
                        orb,
                        isApplying
                    };
                }
            });

            let aspectParagraph = "";
            if (bestHit) {
                const oDeg = Math.floor(bestHit.orb);
                const oMin = Math.round((bestHit.orb - oDeg) * 60);
                const phaseLabel = bestHit.isApplying ? "Aplicativo" : "Separativo";
                const phaseDesc = bestHit.isApplying
                    ? "aproximando-se da exatidão e intensificando novos desdobramentos"
                    : "já consolidado e em fase de amadurecimento prático";
                const ntTheme = this.Oracle.houseThemes[bestHit.targetHouse] || "setor natal";

                aspectParagraph = `<p><strong>Aspecto no Mapa Natal (${bestHit.aspSym} ${bestHit.aspName} — ${pad2(oDeg)}°${pad2(oMin)}' ${phaseLabel}):</strong> Forma <strong>${bestHit.aspName.toLowerCase()}</strong> (${phaseDesc}) com <strong>${formatTargetName(bestHit.target)}</strong> na <strong>Casa ${bestHit.targetHouse}</strong>: ${bestHit.tone} a ${ntTheme}, conectando diretamente essa área com ${dp.theme}.</p>`;
            } else {
                const termBody = findBody(dirDig.term);
                aspectParagraph = `<p><strong>Testemunho e Regência do Período:</strong> Sem aspecto corporal dentro da mediedade neste grau, a condução prática deste ciclo passa pelo Divisor <strong>${dirDig.term}</strong> (posicionado na <strong>Casa ${termBody.house}</strong> em ${termBody.signName}), vinculando o avanço desta direção aos assuntos de ${this.Oracle.houseThemes[termBody.house]}.</p>`;
            }

            // 3. Verifica se o grau dirigido alcança alguma Estrela Fixa do catálogo (orbe rígida: 2° Mag 1 / 1° Mag 2)
            let dirStarParagraph = "";
            let bestDirStar = null;
            this.fixedStarsCatalog.forEach(star => {
                if (star.mag > 2) return;
                const stLng = this.getPrecessedLongitude(star.lng2000, parsedDate.ano);
                let dStar = Math.abs(dp.abs - stLng);
                if (dStar > 180) dStar = 360 - dStar;
                const maxO = star.mag === 1 ? 2.0 : 1.0;
                if (dStar <= maxO && (!bestDirStar || dStar < bestDirStar.orb)) {
                    bestDirStar = { star, orb: dStar };
                }
            });

            if (bestDirStar) {
                const shortSt = bestDirStar.star.name.split(' (')[0];
                const stOrbDeg = Math.floor(bestDirStar.orb);
                const stOrbMin = Math.round((bestDirStar.orb - stOrbDeg) * 60);
                dirStarParagraph = `<p class="text-amber-600 dark:text-amber-400"><strong>Estrela Fixa por Direção (★ ${shortSt} — orbe ${pad2(stOrbDeg)}°${pad2(stOrbMin)}'):</strong> Ao alcançar o grau desta estrela (natureza ${bestDirStar.star.nature}), esta direção ganha relevo biográfico especial: ${bestDirStar.star.text.charAt(0).toLowerCase() + bestDirStar.star.text.slice(1)}</p>`;
            }

            return {
                label: dp.label,
                dirPosText,
                dirHouse,
                hasHit: !!bestHit,
                reading: houseParagraph + aspectParagraph + dirStarParagraph
            };
        });

        // 3. Trânsitos Mês a Mês para os próximos 12 meses (Efemérides reais + períodos, pico e interpretação detalhada)
        const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const monthShort = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        const monthsForecast = [];
        const transitMap = [
            { pt: "Saturno", en: "Saturn", orb: 2.5, weight: 6 },
            { pt: "Júpiter", en: "Jupiter", orb: 2.5, weight: 5 },
            { pt: "Marte", en: "Mars", orb: 2.5, weight: 4 },
            { pt: "Sol", en: "Sun", orb: 2.0, weight: 3 },
            { pt: "Vênus", en: "Venus", orb: 2.0, weight: 2 },
            { pt: "Mercúrio", en: "Mercury", orb: 2.0, weight: 1 }
        ];

        // Inclui os 7 planetas clássicos + Ascendente e Meio do Céu como alvos natais dos trânsitos
        const transitNatalTargets = celestialBodies.filter(b =>
            ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno", "ASC", "MC"].includes(b.name)
        );

        const aspectBySignDiff = {
            0: { a: 0, n: "Conjunção", sym: "☌", kind: "conj" },
            2: { a: 60, n: "Sextil", sym: "✱", kind: "harm" },
            3: { a: 90, n: "Quadratura", sym: "□", kind: "tens" },
            4: { a: 120, n: "Trígono", sym: "△", kind: "harm" },
            6: { a: 180, n: "Oposição", sym: "☍", kind: "tens" }
        };

        const natalTargetLabel = (name) => {
            if (name === "ASC") return "seu Ascendente natal";
            if (name === "MC") return "seu Meio do Céu natal";
            if (name === "Lua" || name === "Vênus") return `sua ${name} natal`;
            return `seu ${name} natal`;
        };

        const explainTransitAspect = (tPlanet, aspObj, nTargetName, tHouse, nHouse) => {
            const tArea = (this.Oracle.houseThemes[tHouse] || "esta área").split(",")[0];
            const nArea = (this.Oracle.houseThemes[nHouse] || "esse setor").split(",")[0];
            const linkArea = (tHouse === nHouse)
                ? `concentrando os efeitos na <strong>Casa ${nHouse} (${nArea})</strong>`
                : `conectando a <strong>Casa ${tHouse} (${tArea})</strong> com a <strong>Casa ${nHouse} (${nArea})</strong>`;

            const specificKey = `${tPlanet}-${nTargetName}-${aspObj.kind}`;
            const specificReadings = {
                "Júpiter-Marte-conj": "Excelente período para iniciativas, decisões estratégicas e ação bem-sucedida: traz vigor, confiança e boa capacidade realizadora, pedindo apenas cuidado para não assumir mais compromissos do que o fôlego permite",
                "Júpiter-Marte-harm": "Favorece projetos ambiciosos, negociações proveitosas e decisões corajosas tomadas na hora certa, unindo iniciativa e bom senso",
                "Júpiter-Marte-tens": "Aumenta a pressa por resultados e o impulso competitivo; canalize essa energia em metas bem planejadas para evitar desgaste ou exageros",
                "Júpiter-Sol-conj": "Fase de expansão, reconhecimento e abertura de portas; bom momento para assumir responsabilidades maiores e apresentar projetos com confiança",
                "Júpiter-Sol-harm": "Traz otimismo realista, boas alianças e facilidade para avançar em estudos, carreira e planos pessoais",
                "Júpiter-Sol-tens": "Estimula grandes expectativas; convém manter os pés no chão, medir prazos e evitar promessas maiores do que a capacidade atual",
                "Júpiter-Lua-harm": "Suaviza o clima emocional e familiar, favorecendo bem-estar, acordos amigáveis e proteção prática nas finanças cotidianas",
                "Júpiter-Mercúrio-conj": "Abre horizontes intelectuais, favorecendo estudos, escrita, concursos, contratos e conversas decisivas",
                "Júpiter-Mercúrio-harm": "Excelente fluidez para estudar, negociar, ensinar e organizar projetos com visão ampla e clareza",
                "Júpiter-Mercúrio-tens": "Muitas ideias e informações ao mesmo tempo; filtre prioridades e revise detalhes antes de assumir novos compromissos",
                "Júpiter-Vênus-harm": "Um dos trânsitos mais favoráveis para harmonia nos relacionamentos, convívio social agradável e ganhos com leveza",
                "Júpiter-Saturno-harm": "Bom senso raro entre crescer e estruturar: favorece decisões maduras, estabilidade financeira e consolidação de projetos de longo prazo",
                "Marte-ASC-conj": "Aumenta a iniciativa, a coragem e a disposição física; ótimo para agir com autonomia, evitando apenas impaciência no trato com os outros",
                "Marte-ASC-harm": "Permite posicionar-se com firmeza, clareza e confiança natural, liderando tarefas sem gerar atritos desnecessários",
                "Marte-ASC-tens": "Eleva a disposição para resolver tudo depressa, mas aumenta o risco de irritação ou choque de vontades; aja com diplomacia e evite pressa",
                "Marte-MC-tens": "Pode gerar tensão entre demandas profissionais e assuntos domésticos; direcionar a energia para tarefas concretas evita discussões improdutivas",
                "Marte-MC-harm": "Impulsiona a produtividade e a coragem para defender seu espaço e avançar em metas de carreira",
                "Marte-Lua-tens": "Traz sensibilidade à flor da pele e reações emocionais mais rápidas, sobretudo em família; respire fundo antes de responder e evite pressa no dia a dia",
                "Marte-Lua-harm": "Dá prontidão de ânimo e coragem para cuidar de assuntos domésticos, proteger seus interesses e colocar a rotina em ordem",
                "Marte-Vênus-tens": "Intensifica desejos e expectativas afetivas, mas pode gerar impaciência ou falta de tato com pessoas queridas; diálogo sereno evita atritos",
                "Marte-Vênus-harm": "Traz magnetismo, entusiasmo criativo e boa sintonia entre iniciativa e cordialidade nas relações",
                "Marte-Marte-conj": "Renova o espírito empreendedor e a coragem para iniciar uma nova etapa; controle o excesso de velocidade para evitar desgaste ou pequenos acidentes",
                "Saturno-Sol-tens": "Fase de teste de resistência e cobrança por maturidade; em vez de forçar resultados imediatos, foque em disciplina, método e paciência",
                "Saturno-Sol-harm": "Favorece reconhecimento sólido, organização de longo prazo e firmeza diante de autoridades e responsabilidades",
                "Saturno-Lua-tens": "Pode trazer peso emocional, cansaço ou aumento de deveres domésticos; respeite seus limites, descanse bem e organize uma coisa de cada vez",
                "Saturno-Lua-harm": "Ajuda a estabilizar as emoções, organizar finanças e firmar compromissos duradouros com serenidade",
                "Saturno-Mercúrio-harm": "Excelente para concentração profunda, estudos exigentes, planejamento técnico e assinatura de acordos bem revisados",
                "Saturno-Mercúrio-tens": "Exige rigor redobrado com prazos, documentos e comunicação; evite pessimismo excessivo e transforme a cautela em qualidade de trabalho",
                "Saturno-Marte-harm": "Une disciplina e força de execução, permitindo sustentar trabalhos exigentes com constância até a conclusão",
                "Saturno-Marte-tens": "Sensação de freio diante da vontade de avançar; agir com estratégia e paciência traz muito mais resultado do que insistir na força bruta"
            };

            if (specificReadings[specificKey]) {
                return `${specificReadings[specificKey]}, ${linkArea}.`;
            }

            const aspectFlavor = {
                "conj": "concentra e intensifica diretamente as energias envolvidas",
                "harm": "abre um fluxo favorável de cooperação, apoio e resultados mais fluidos",
                "tens": "cria um ponto de tensão produtiva que pede consciência, ajuste de rota e calma"
            };

            const planetAction = {
                "Saturno": aspObj.kind === "harm"
                    ? "trazendo estabilidade, método e amadurecimento consistente"
                    : "pedindo paciência, organização realista e firmeza diante de limites",
                "Júpiter": aspObj.kind === "tens"
                    ? "despertando vontade de expandir, mas pedindo moderação contra excessos"
                    : "ampliando horizontes, proteção prática e boas oportunidades",
                "Marte": aspObj.kind === "harm"
                    ? "trazendo coragem executiva, vigor e rapidez para resolver pendências"
                    : "elevando o ritmo e o risco de impaciência, o que pede estratégia antes de agir",
                "Sol": aspObj.kind === "tens"
                    ? "trazendo à tona decisões que pedem clareza e postura firme"
                    : "trazendo vitalidade, destaque e lucidez sobre suas escolhas",
                "Vênus": aspObj.kind === "tens"
                    ? "pedindo equilíbrio nas expectativas afetivas, no trato social e nos gastos"
                    : "favorecendo concórdia, boa convivência, diplomacia e acordos agradáveis",
                "Mercúrio": aspObj.kind === "tens"
                    ? "acelerando conversas e prazos, recomendando revisar detalhes antes de decidir"
                    : "facilitando estudos, diálogos claros, escritos e negociações práticas"
            };

            return `${aspectFlavor[aspObj.kind].charAt(0).toUpperCase() + aspectFlavor[aspObj.kind].slice(1)}, ${planetAction[tPlanet] || "ativando eventos relevantes"} e ${linkArea}.`;
        };

        for (let m = 0; m < 12; m++) {
            const yr = new Date(Date.UTC(refDate.getUTCFullYear(), refDate.getUTCMonth() + m, 1)).getUTCFullYear();
            const mo = new Date(Date.UTC(refDate.getUTCFullYear(), refDate.getUTCMonth() + m, 1)).getUTCMonth();
            const daysInMonth = new Date(Date.UTC(yr, mo + 1, 0)).getUTCDate();
            const sampleDate = new Date(Date.UTC(yr, mo, 15, 12, 0, 0));
            const mName = monthNames[mo] + " de " + yr;
            const mAbbr = monthShort[mo];
            const isFirst = (m === 0);

            const tPositions = {};
            transitMap.forEach(item => {
                try {
                    const lng = this.getBodyLongitude(item.en, sampleDate);
                    const pos = this.getZodiacPosition(lng);
                    const hNum = houses.findIndex(h => h.signIndex === pos.signIndex) + 1;
                    const retro = this.isBodyRetrograde(item.en, sampleDate);
                    tPositions[item.pt] = { ...pos, house: hNum, retro };
                } catch (e) {
                    tPositions[item.pt] = { signName: "Áries", signSymbol: "♈\uFE0E", degree: 0, minute: 0, abs: 0, house: 1, retro: false };
                }
            });

            // Varredura a cada 2 dias ao longo do mês para detectar início, pico exato e término dos aspectos
            const sampleDays = [];
            for (let d = 1; d <= daysInMonth; d += 2) sampleDays.push(d);
            if (sampleDays[sampleDays.length - 1] !== daysInMonth) sampleDays.push(daysInMonth);

            const monthlyHitsMap = {};

            sampleDays.forEach(dayNum => {
                const dUtc = new Date(Date.UTC(yr, mo, dayNum, 12, 0, 0));
                transitMap.forEach(item => {
                    try {
                        const lng = this.getBodyLongitude(item.en, dUtc);
                        const tPos = this.getZodiacPosition(lng);
                        const tHouse = houses.findIndex(h => h.signIndex === tPos.signIndex) + 1;

                        transitNatalTargets.forEach(nt => {
                            const ntPos = this.getZodiacPosition(nt.absLng);
                            let sDiff = Math.abs(tPos.signIndex - ntPos.signIndex);
                            if (sDiff > 6) sDiff = 12 - sDiff;
                            const aspObj = aspectBySignDiff[sDiff];
                            if (!aspObj) return; // Bloqueio por aversão

                            let diff = Math.abs(lng - nt.absLng);
                            if (diff > 180) diff = 360 - diff;
                            const orb = Math.abs(diff - aspObj.a);

                            if (orb <= item.orb) {
                                const ntHouse = houses.findIndex(h => h.signIndex === ntPos.signIndex) + 1;
                                const key = `${item.pt}-${aspObj.n}-${nt.name}`;
                                if (!monthlyHitsMap[key]) {
                                    monthlyHitsMap[key] = {
                                        tPlanet: item.pt,
                                        nPlanet: nt.name,
                                        aspName: aspObj.n,
                                        aspSym: aspObj.sym,
                                        aspKind: aspObj.kind,
                                        tHouse,
                                        nHouse: ntHouse,
                                        weight: item.weight,
                                        minOrb: orb,
                                        peakDay: dayNum,
                                        startDay: dayNum,
                                        endDay: dayNum,
                                        reading: explainTransitAspect(item.pt, aspObj, nt.name, tHouse, ntHouse)
                                    };
                                } else {
                                    if (dayNum < monthlyHitsMap[key].startDay) monthlyHitsMap[key].startDay = dayNum;
                                    if (dayNum > monthlyHitsMap[key].endDay) monthlyHitsMap[key].endDay = dayNum;
                                    if (orb < monthlyHitsMap[key].minOrb) {
                                        monthlyHitsMap[key].minOrb = orb;
                                        monthlyHitsMap[key].peakDay = dayNum;
                                    }
                                }
                            }
                        });
                    } catch (e) { /* ignora erro pontual */ }
                });
            });

            const monthAspects = Object.values(monthlyHitsMap)
                .sort((a, b) => (b.weight - a.weight) || (a.minOrb - b.minOrb))
                .slice(0, 5)
                .map(hit => {
                    let periodText = `em torno de ${pad2(hit.peakDay)} de ${mAbbr}`;
                    if (hit.startDay <= 2 && hit.endDay >= daysInMonth - 2) {
                        periodText = `ao longo de todo o mês • mais intenso por volta de ${pad2(hit.peakDay)} de ${mAbbr}`;
                    } else if (hit.endDay > hit.startDay) {
                        periodText = `de ${pad2(hit.startDay)} a ${pad2(hit.endDay)} de ${mAbbr} • pico por volta de ${pad2(hit.peakDay)} de ${mAbbr}`;
                    }
                    return {
                        title: `${hit.tPlanet} em trânsito ${hit.aspSym} ${natalTargetLabel(hit.nPlanet)} (${hit.aspName})`,
                        period: periodText,
                        reading: hit.reading
                    };
                });

            const solT = tPositions["Sol"];
            const venT = tPositions["Vênus"];
            const marT = tPositions["Marte"];
            const jupT = tPositions["Júpiter"];
            const satT = tPositions["Saturno"];
            const merT = tPositions["Mercúrio"];

            const solTheme = (this.Oracle.houseThemes[solT.house] || "").split(",")[0];
            const jupTheme = (this.Oracle.houseThemes[jupT.house] || "").split(",")[0];
            const marTheme = (this.Oracle.houseThemes[marT.house] || "").split(",")[0];
            const satTheme = (this.Oracle.houseThemes[satT.house] || "").split(",")[0];
            const venTheme = (this.Oracle.houseThemes[venT.house] || "").split(",")[0];

            const summary = `O Sol ilumina a <strong>Casa ${solT.house} (${solT.signName})</strong>, colocando em foco ${solTheme}. No cenário de fundo, <strong>Júpiter na Casa ${jupT.house} (${jupT.signName}${jupT.retro ? " R" : ""})</strong> favorece ${jupTheme}, enquanto <strong>Saturno na Casa ${satT.house} (${satT.signName}${satT.retro ? " R" : ""})</strong> pede método e paciência em ${satTheme}.`;

            const opportunity = `Aproveitar a passagem de <strong>Vênus pela Casa ${venT.house} (${venT.signName})</strong> e o apoio de <strong>Júpiter na Casa ${jupT.house}</strong> para avançar em ${venTheme} e ${jupTheme}${merT.retro ? `, usando Mercúrio retrógrado na Casa ${merT.house} para revisar documentos e acordos antes de assinar.` : `, com Mercúrio direto na Casa ${merT.house} favorecendo diálogos e decisões claras.`}`;

            const caution = `Com <strong>Marte na Casa ${marT.house} (${marT.signName}${marT.retro ? " R" : ""})</strong>, evitar pressa, desgaste ou discussões impulsivas ligadas a ${marTheme}; respeitar o ritmo mais exigente de Saturno na Casa ${satT.house}.`;

            monthsForecast.push({
                monthLabel: mName,
                badge: isFirst ? "Mês Atual" : ("Mês +" + m),
                headline: `Sol na Casa ${solT.house} • Marte na Casa ${marT.house} • Júpiter na Casa ${jupT.house}`,
                summary,
                aspects: monthAspects,
                opportunity,
                caution
            });
        }

        return {
            completedAge,
            profHouseNum,
            profSignName: profHouseObj.signName,
            profSignSymbol: profHouseObj.signSymbol,
            lordOfYear,
            lordOfYearHouse: lordOfYearBody.house,
            lordOfYearSign: lordOfYearBody.signName,
            profStarNote,
            activeDirections,
            monthsForecast
        };
    },

    // ==========================================
    // SIZÍGIA PRÉ-NATAL EXATA (SAN) E HORA PLANETÁRIA REAL (NASCER/PÔR DO SOL)
    // ==========================================
    calculateExactSyzygy(dateUtc, positions) {
        let diff = (positions.Lua - positions.Sol + 360) % 360;
        const isPrevention = diff >= 180;
        const syzygyType = isPrevention ? "Lua Cheia (al-Istiqbāl)" : "Lua Nova (al-Ijtimāʿ)";
        const targetPhase = isPrevention ? 180 : 0;

        const astro = window.Astronomy;
        if (astro && typeof astro.SearchMoonPhase === 'function' && dateUtc instanceof Date) {
            try {
                let searchStart = new Date(dateUtc.getTime() - 16 * 86400000);
                let res = astro.SearchMoonPhase(targetPhase, searchStart, 17);
                if (!res || res.date.getTime() > dateUtc.getTime()) {
                    searchStart = new Date(dateUtc.getTime() - 31 * 86400000);
                    res = astro.SearchMoonPhase(targetPhase, searchStart, 31);
                }
                if (res && res.date) {
                    const syzAbs = isPrevention
                        ? this.getBodyLongitude('Moon', res.date)
                        : this.getBodyLongitude('Sun', res.date);
                    return { syzygyPos: this.getZodiacPosition(syzAbs), syzygyType, isPrevention };
                }
            } catch (e) {
                console.warn("Fallback no cálculo da Sizígia:", e);
            }
        }

        // Fallback caso a biblioteca não retorne SearchMoonPhase
        const daysBack = isPrevention ? (diff - 180) / 12.19075 : diff / 12.19075;
        let sunAtSyz = (positions.Sol - daysBack * 0.9856 + 360) % 360;
        let syzAbs = isPrevention ? (sunAtSyz + 180) % 360 : sunAtSyz;
        return { syzygyPos: this.getZodiacPosition(syzAbs), syzygyType, isPrevention };
    },

    getPlanetaryDayAndHour(dateUtc, lat, lon, fallbackHour = 9, fallbackMin = 0) {
        const dayRulersByDow = ["Sol", "Lua", "Marte", "Mercúrio", "Júpiter", "Vênus", "Saturno"];
        const astro = window.Astronomy;

        if (astro && typeof astro.SearchRiseSet === 'function' && dateUtc instanceof Date && typeof lat === 'number' && typeof lon === 'number') {
            try {
                const observer = new astro.Observer(lat, lon, 0);
                // Busca o último nascer do Sol anterior ao nascimento
                const searchBack = new Date(dateUtc.getTime() - 26 * 3600 * 1000);
                let rise1 = astro.SearchRiseSet(astro.Body.Sun, observer, +1, searchBack, 2);
                let rise2 = rise1 ? astro.SearchRiseSet(astro.Body.Sun, observer, +1, new Date(rise1.date.getTime() + 60000), 2) : null;

                let lastSunrise = rise1 ? rise1.date : null;
                if (rise2 && rise2.date.getTime() <= dateUtc.getTime()) {
                    lastSunrise = rise2.date;
                }

                if (lastSunrise) {
                    const nextSunsetObj = astro.SearchRiseSet(astro.Body.Sun, observer, -1, lastSunrise, 1);
                    const nextSunriseObj = astro.SearchRiseSet(astro.Body.Sun, observer, +1, new Date(lastSunrise.getTime() + 60000), 2);
                    const nextSunset = nextSunsetObj ? nextSunsetObj.date : null;
                    const nextSunrise = nextSunriseObj ? nextSunriseObj.date : null;

                    // Dia planetário contado a partir do nascer do Sol local
                    const localOffsetMs = Math.round(lon / 15) * 3600 * 1000;
                    const sunriseLocalDow = new Date(lastSunrise.getTime() + localOffsetMs).getUTCDay();
                    const dayRuler = dayRulersByDow[sunriseLocalDow];
                    const startIdx = this.chaldeanOrder.indexOf(dayRuler);

                    let isDayHour = true;
                    let hourNumber = 1;
                    let totalOffset = 0;

                    if (nextSunset && dateUtc.getTime() < nextSunset.getTime()) {
                        isDayHour = true;
                        const dayMs = nextSunset.getTime() - lastSunrise.getTime();
                        hourNumber = Math.min(12, Math.floor(((dateUtc.getTime() - lastSunrise.getTime()) / dayMs) * 12) + 1);
                        totalOffset = hourNumber - 1;
                    } else if (nextSunset && nextSunrise) {
                        isDayHour = false;
                        const nightMs = nextSunrise.getTime() - nextSunset.getTime();
                        hourNumber = Math.min(12, Math.floor(((dateUtc.getTime() - nextSunset.getTime()) / nightMs) * 12) + 1);
                        totalOffset = 12 + (hourNumber - 1);
                    }

                    const hourRuler = this.chaldeanOrder[(startIdx + totalOffset) % 7];
                    return { dow: sunriseLocalDow, dayRuler, hourRuler, hourNumber, isDayHour };
                }
            } catch (e) {
                console.warn("Fallback na hora planetária:", e);
            }
        }

        // Fallback clássico (06:00 / 18:00)
        const dow = dateUtc instanceof Date ? dateUtc.getUTCDay() : 0;
        const dayRuler = dayRulersByDow[dow];
        const startIdx = this.chaldeanOrder.indexOf(dayRuler);
        const hoursSinceSunrise = fallbackHour + (fallbackMin / 60) - 6;
        const isDayHour = hoursSinceSunrise >= 0 && hoursSinceSunrise < 12;
        const hourNumber = isDayHour
            ? Math.floor(hoursSinceSunrise) + 1
            : Math.floor(hoursSinceSunrise >= 12 ? hoursSinceSunrise - 12 : hoursSinceSunrise + 6) + 1;
        const totalOffset = isDayHour ? (hourNumber - 1) : (12 + hourNumber - 1);
        const hourRuler = this.chaldeanOrder[(startIdx + totalOffset) % 7];
        return { dow, dayRuler, hourRuler, hourNumber, isDayHour };
    },

    // ==========================================
    // HYLEG (MÉTODO DE GUIDO BONATTI) E ALCOCODEN (AL-KADKHUDAH)
    // ==========================================
    calculateHylegAndAlcocoden(positions, isDaySect, fortunaAbs, syzygyPos, isPrevention) {
        const ascSignIdx = this.getZodiacPosition(positions.ASC).signIndex;
        const getHouseOf = (absLng) => ((this.getZodiacPosition(absLng).signIndex - ascSignIdx + 12) % 12) + 1;
        const planetKeys = ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"];
        const orbs = { "Sol": 15, "Lua": 12, "Saturno": 9, "Júpiter": 9, "Marte": 8, "Vênus": 7, "Mercúrio": 7 };
        const aspectBySignDiff = { 0: 0, 2: 60, 3: 90, 4: 120, 6: 180 };

        // Verifica se um planeta aspecta um grau alvo (por signo inteiro dentro da mediedade)
        const planetAspectsPoint = (pName, targetAbs, targetName = null) => {
            if (targetName && pName === targetName) return true;
            const pAbs = positions[pName];
            const pSign = this.getZodiacPosition(pAbs).signIndex;
            const tSign = this.getZodiacPosition(targetAbs).signIndex;
            let sDiff = Math.abs(pSign - tSign);
            if (sDiff > 6) sDiff = 12 - sDiff;
            if (aspectBySignDiff[sDiff] === undefined) return false;

            let diff = Math.abs(pAbs - targetAbs);
            if (diff > 180) diff = 360 - diff;
            const targetOrb = (targetName && orbs[targetName]) ? orbs[targetName] : 8;
            const moiety = (orbs[pName] + targetOrb) / 2;
            return Math.abs(diff - aspectBySignDiff[sDiff]) <= moiety;
        };

        // Retorna os regentes essenciais de um ponto que o aspectam (critério de Bonatti)
        const getAspectingRulers = (targetAbs, targetName = null) => {
            const d = this.getDignitiesAt(targetAbs, isDaySect);
            const scores = {};
            const addScore = (p, pts, label) => {
                if (!p) return;
                if (!scores[p]) scores[p] = { planet: p, pts: 0, dignities: [] };
                scores[p].pts += pts;
                scores[p].dignities.push(label);
            };
            addScore(d.domicile, 5, "Domicílio");
            addScore(d.exaltation, 4, "Exaltação");
            addScore(d.triplicity, 3, "Triplicidade");
            addScore(d.term, 2, "Termo");
            addScore(d.face, 1, "Face");

            return Object.values(scores)
                .filter(item => planetAspectsPoint(item.planet, targetAbs, targetName))
                .sort((a, b) => b.pts - a.pts);
        };

        const checkCandidate = (name, absLng, allowedHouses, reasonBase) => {
            const hNum = getHouseOf(absLng);
            if (!allowedHouses.includes(hNum)) return null;
            const aspRulers = getAspectingRulers(absLng, planetKeys.includes(name) ? name : null);
            if (aspRulers.length === 0) return null;
            const pos = this.getZodiacPosition(absLng);
            return {
                name,
                abs: absLng,
                pos,
                house: hNum,
                aspectingRulers: aspRulers,
                reason: `${reasonBase}, situado na Casa ${hNum} e testemunhado por ${aspRulers[0].planet} (${aspRulers[0].dignities.join(" e ")})`
            };
        };

        // Sequência clássica de Guido Bonatti (Liber Astronomiae)
        let hyleg = null;
        if (isDaySect) {
            // 1. Sol nas casas 1, 10 ou 11 (ou 9/7 se não qualificar nas primeiras)
            hyleg = checkCandidate("Sol", positions.Sol, [1, 10, 11], "Luminar da seita diurna em casa hilegíaca");
            if (!hyleg) hyleg = checkCandidate("Sol", positions.Sol, [9, 7], "Sol em casa angular/sucessiva hilegíaca");
            // 2. Lua nas casas hilegíacas
            if (!hyleg) hyleg = checkCandidate("Lua", positions.Lua, [1, 10, 11, 9, 7, 4, 5], "Segundo luminar em lugar hilegíaco");
        } else {
            // 1. Lua em casa hilegíaca
            hyleg = checkCandidate("Lua", positions.Lua, [1, 10, 11, 9, 7, 4, 5], "Luminar da seita noturna em casa hilegíaca");
            // 2. Sol em casa hilegíaca
            if (!hyleg) hyleg = checkCandidate("Sol", positions.Sol, [1, 10, 11, 9, 7, 4], "Segundo luminar em lugar hilegíaco");
        }

        // 3. Caso nenhum luminar qualifique: Ascendente (Conjuncional) ou Lote da Fortuna (Preventiva) e Sizígia Pré-Natal
        if (!hyleg) {
            if (!isPrevention) {
                hyleg = checkCandidate("Ascendente", positions.ASC, [1], "Natividade conjuncional (Lua Nova pré-natal)");
                if (!hyleg) hyleg = checkCandidate("Lote da Fortuna", fortunaAbs, [1, 10, 11, 9, 7], "Lote da Fortuna em casa hilegíaca");
            } else {
                hyleg = checkCandidate("Lote da Fortuna", fortunaAbs, [1, 10, 11, 9, 7], "Natividade preventiva (Lua Cheia pré-natal)");
                if (!hyleg) hyleg = checkCandidate("Ascendente", positions.ASC, [1], "Ascendente como fonte da vitalidade corporal");
            }
            if (!hyleg && syzygyPos) {
                hyleg = checkCandidate("Sizígia Pré-Natal", syzygyPos.abs, [1, 10, 11, 9, 7], "Grau da Sizígia Pré-Natal em lugar hilegíaco");
            }
        }

        // Fallback clássico: Ascendente assume a função de Hyleg
        if (!hyleg) {
            const ascPos = this.getZodiacPosition(positions.ASC);
            hyleg = {
                name: "Ascendente",
                abs: positions.ASC,
                pos: ascPos,
                house: 1,
                aspectingRulers: getAspectingRulers(positions.ASC, null),
                reason: "Horizonte natal assumindo a função de Doador da Vida"
            };
        }

        // Alcocoden (al-Kadkhudāh): regente essencial mais forte do grau do Hyleg que o aspecta
        let alcocoden = null;
        const planetYears = {
            "Saturno": { minor: 30, mean: 43.5, major: 57 },
            "Júpiter": { minor: 12, mean: 45.5, major: 79 },
            "Marte": { minor: 15, mean: 40.5, major: 66 },
            "Sol": { minor: 19, mean: 69.5, major: 120 },
            "Vênus": { minor: 8, mean: 45, major: 82 },
            "Mercúrio": { minor: 20, mean: 48, major: 76 },
            "Lua": { minor: 25, mean: 66.5, major: 108 }
        };

        if (hyleg.aspectingRulers && hyleg.aspectingRulers.length > 0) {
            const top = hyleg.aspectingRulers[0];
            const alcAbs = positions[top.planet];
            const alcPos = this.getZodiacPosition(alcAbs);
            const alcHouse = getHouseOf(alcAbs);
            const alcDig = this.getDignitiesAt(alcAbs, isDaySect);

            const isAngular = [1, 4, 7, 10].includes(alcHouse);
            const isSuccedent = [2, 5, 8, 11].includes(alcHouse);
            const isDignified = (alcDig.domicile === top.planet || alcDig.exaltation === top.planet);
            const isDebilitated = (alcDig.detriment === top.planet || alcDig.fall === top.planet);

            let strengthLabel = "Vigor equilibrado (anos médios)";
            let practicalNote = "indica reserva vital estável, sustentada por boa rotina e cuidados preventivos";
            if ((isAngular || isDignified) && !isDebilitated) {
                strengthLabel = "Forte amparo vital (anos maiores)";
                practicalNote = "promete excelente resistência física, boa recuperação e vitalidade duradoura";
            } else if (!isAngular && !isSuccedent && isDebilitated) {
                strengthLabel = "Vitalidade sensível (anos menores — pede cuidado)";
                practicalNote = "recomenda atenção constante à saúde, ao descanso e ao equilíbrio do temperamento";
            }

            const yrs = planetYears[top.planet] || { minor: 15, mean: 45, major: 75 };
            alcocoden = {
                planet: top.planet,
                pos: alcPos,
                house: alcHouse,
                dignitiesOnHyleg: top.dignities.join(", "),
                strengthLabel,
                practicalNote,
                yearsText: `Referência clássica: ${yrs.minor} / ${yrs.mean} / ${yrs.major} anos`
            };
        } else {
            const fallbackLord = this.rulers[hyleg.pos.signIndex];
            const alcPos = this.getZodiacPosition(positions[fallbackLord]);
            alcocoden = {
                planet: fallbackLord,
                pos: alcPos,
                house: getHouseOf(positions[fallbackLord]),
                dignitiesOnHyleg: "Domicílio (sem aspecto direto)",
                strengthLabel: "Guardião indireto",
                practicalNote: "sem aspecto direto ao Hyleg, a vitalidade apoia-se na condução geral do Almuten e do regente do Ascendente",
                yearsText: "Sem testemunho direto (avaliar pelo Almuten)"
            };
        }

        return { hyleg, alcocoden };
    },

    // ==========================================
    // CÁLCULO AUTOMÁTICO DOS GRÁFICOS E MÉTRICAS (IBN EZRA, AL-BĪRŪNĪ & BONATTI)
    // ==========================================
    calculateChartMetrics(positions, isDaySect, fortunaAbs, dateUtc = null, lat = null, lon = null) {
        const scores = { "Vênus": 0, "Júpiter": 0, "Lua": 0, "Mercúrio": 0, "Saturno": 0, "Marte": 0, "Sol": 0 };
        const syz = this.calculateExactSyzygy(dateUtc, positions);
        const syzygyPos = syz.syzygyPos;
        const syzygyType = syz.syzygyType;

        // 1. Dignidades essenciais nos 5 lugares hilegíacos (Ibn Ezra)
        const hylegPlaces = [positions.ASC, positions.Sol, positions.Lua, fortunaAbs, syzygyPos.abs];
        hylegPlaces.forEach(lng => {
            const d = this.getDignitiesAt(lng, isDaySect);
            if (d.domicile) scores[d.domicile] += 5;
            if (d.exaltation) scores[d.exaltation] += 4;
            if (d.triplicity) scores[d.triplicity] += 3;
            if (d.term) scores[d.term] += 2;
            if (d.face) scores[d.face] += 1;
        });

        // 2. Pontuação acidental de Casas segundo Ibn Ezra (12 a 1)
        const ascSignIdx = this.getZodiacPosition(positions.ASC).signIndex;
        const houseWeights = { 1: 12, 10: 11, 7: 10, 4: 9, 11: 8, 5: 7, 2: 6, 9: 5, 8: 4, 3: 3, 12: 2, 6: 1 };
        const planetKeys = ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"];

        planetKeys.forEach(pName => {
            const pSignIdx = this.getZodiacPosition(positions[pName]).signIndex;
            const hNum = ((pSignIdx - ascSignIdx + 12) % 12) + 1;
            scores[pName] += (houseWeights[hNum] || 0);
        });

        // 3. Pontos de Regente do Dia (+7) e Regente da Hora Planetária (+6) (Ibn Ezra / Janus)
        const dayHour = this.getPlanetaryDayAndHour(dateUtc, lat, lon);
        if (scores[dayHour.dayRuler] !== undefined) scores[dayHour.dayRuler] += 7;
        if (scores[dayHour.hourRuler] !== undefined) scores[dayHour.hourRuler] += 6;

        const almutenArray = [
            scores["Vênus"], scores["Júpiter"], scores["Lua"],
            scores["Mercúrio"], scores["Saturno"], scores["Marte"], scores["Sol"]
        ];

        const sortedPlanets = Object.entries(scores).sort((a, b) => b[1] - a[1]);
        const almutenWinner = sortedPlanets[0][0];
        const almutenWinnerPts = sortedPlanets[0][1];
        const almutenRunnerUp = sortedPlanets[1][0];
        const almutenRunnerUpPts = sortedPlanets[1][1];

        // 4. Temperamento e Humores Tradicionais (al-Mizāj — Padrão Clássico / Janus)
        const humorCounts = { Colérico: 0, Melancólico: 0, Sanguíneo: 0, Fleumático: 0 };

        const addSignHumor = (sIdx, w = 1) => {
            const em = sIdx % 4;
            if (em === 0) humorCounts.Colérico += w;      // Fogo: Quente e Seco
            if (em === 1) humorCounts.Melancólico += w;   // Terra: Frio e Seco
            if (em === 2) humorCounts.Sanguíneo += w;     // Ar: Quente e Úmido
            if (em === 3) humorCounts.Fleumático += w;    // Água: Frio e Úmido
        };

        const addPlanetHumor = (pName, w = 1) => {
            if (pName === "Sol" || pName === "Marte") humorCounts.Colérico += w;
            else if (pName === "Júpiter") humorCounts.Sanguíneo += w;
            else if (pName === "Vênus" || pName === "Lua") humorCounts.Fleumático += w;
            else if (pName === "Saturno" || pName === "Mercúrio") humorCounts.Melancólico += w;
        };

        const addPhaseHumor = (phaseDeg, w = 1) => {
            if (phaseDeg < 90) humorCounts.Sanguíneo += w;        // 1.º Quarto: Quente e Úmido
            else if (phaseDeg < 180) humorCounts.Colérico += w;   // 2.º Quarto: Quente e Seco
            else if (phaseDeg < 270) humorCounts.Melancólico += w;// 3.º Quarto: Frio e Seco
            else humorCounts.Fleumático += w;                     // 4.º Quarto: Frio e Úmido
        };

        const addSeasonHumor = (sunSignIdx, w = 1) => {
            if (sunSignIdx <= 2) humorCounts.Sanguíneo += w;      // Primavera (Áries–Gêmeos)
            else if (sunSignIdx <= 5) humorCounts.Colérico += w;  // Verão (Câncer–Virgem)
            else if (sunSignIdx <= 8) humorCounts.Melancólico += w;// Outono (Libra–Sagitário)
            else humorCounts.Fleumático += w;                     // Inverno (Capricórnio–Peixes)
        };

        const sunSignIdx = this.getZodiacPosition(positions.Sol).signIndex;
        const moonSignIdx = this.getZodiacPosition(positions.Lua).signIndex;
        const phaseAngle = (positions.Lua - positions.Sol + 360) % 360;
        const ptolemaicAngles = [0, 60, 90, 120, 180];
        const planetOrbs = { "Sol": 15, "Lua": 12, "Júpiter": 9, "Saturno": 9, "Marte": 8, "Vênus": 7, "Mercúrio": 7 };

        // (a) Signo do Ascendente e signo do seu Regente
        addSignHumor(ascSignIdx, 1);
        const ascRuler = this.rulers[ascSignIdx];
        addSignHumor(this.getZodiacPosition(positions[ascRuler]).signIndex, 1);

        // (b) Planetas e Nodos Lunares na Casa 1
        planetKeys.forEach(pName => {
            const pSign = this.getZodiacPosition(positions[pName]).signIndex;
            if (pSign === ascSignIdx) addPlanetHumor(pName, 1);
        });
        if (positions.NodoNorte !== undefined) {
            const nnSign = this.getZodiacPosition(positions.NodoNorte).signIndex;
            const nsSign = this.getZodiacPosition((positions.NodoNorte + 180) % 360).signIndex;
            if (nnSign === ascSignIdx) humorCounts.Sanguíneo += 1;     // Nodo Norte: Quente e Úmido
            if (nsSign === ascSignIdx) humorCounts.Melancólico += 1;   // Nodo Sul: Frio e Seco
        }

        // (c) Aspectos ao Ascendente (orbe 8°, ignorando signos em aversão)
        planetKeys.forEach(pName => {
            const pAbs = positions[pName];
            const pSign = this.getZodiacPosition(pAbs).signIndex;
            let sDiff = Math.abs(pSign - ascSignIdx);
            if (sDiff > 6) sDiff = 12 - sDiff;
            if ([0, 2, 3, 4, 6].includes(sDiff)) {
                let dA = Math.abs(pAbs - positions.ASC);
                if (dA > 180) dA = 360 - dA;
                if (ptolemaicAngles.some(ang => Math.abs(dA - ang) <= 8)) {
                    if (pName === "Sol") addSeasonHumor(sunSignIdx, 1);
                    else if (pName === "Lua") addPhaseHumor(phaseAngle, 1);
                    else if (sDiff === 0) addPlanetHumor(pName, 1);
                    else addSignHumor(pSign, 1);
                }
            }
        });

        // (d) Lua: Signo, Fase Lunar e Regente do Signo da Lua
        addSignHumor(moonSignIdx, 1);
        addPhaseHumor(phaseAngle, 1);
        const moonRuler = this.rulers[moonSignIdx];
        if (moonRuler === "Lua") addPhaseHumor(phaseAngle, 1);
        else if (moonRuler === "Sol") addSeasonHumor(sunSignIdx, 1);
        else addSignHumor(this.getZodiacPosition(positions[moonRuler]).signIndex, 1);

        // (e) Planetas em aspecto à Lua (por signo inteiro dentro da mediedade / moiety, padrão Janus)
        planetKeys.forEach(pName => {
            if (pName === "Lua") return;
            const pAbs = positions[pName];
            const pSign = this.getZodiacPosition(pAbs).signIndex;
            let sDiff = Math.abs(pSign - moonSignIdx);
            if (sDiff > 6) sDiff = 12 - sDiff;
            if ([0, 2, 3, 4, 6].includes(sDiff)) {
                let dM = Math.abs(pAbs - positions.Lua);
                if (dM > 180) dM = 360 - dM;
                const moiety = (planetOrbs[pName] + planetOrbs["Lua"]) / 2;
                if (Math.abs(dM - sDiff * 30) <= moiety) {
                    if (pName === "Sol") addSeasonHumor(sunSignIdx, 1);
                    else if (sDiff === 0) addPlanetHumor(pName, 1);
                    else addSignHumor(pSign, 1);
                }
            }
        });

        // (f) Estação do Sol
        addSeasonHumor(sunSignIdx, 1);

        // (g) Lord of the Geniture (LOG — maior dignidade essencial na própria posição, padrão Janus)
        const getEssentialScore = (pName) => {
            const d = this.getDignitiesAt(positions[pName], isDaySect);
            let dig = 0;
            let deb = 0;
            if (d.domicile === pName) dig += 5;
            if (d.exaltation === pName) dig += 4;
            if (d.triplicity === pName) dig += 3;
            if (d.term === pName) dig += 2;
            if (d.face === pName) dig += 1;
            if (d.detriment === pName) deb -= 5;
            if (d.fall === pName) deb -= 4;
            if (dig === 0) deb -= 5; // Peregrino (-5, padrão Janus)
            return dig + deb;
        };

        const getSignHumorKey = (sIdx) => ["Colérico", "Melancólico", "Sanguíneo", "Fleumático"][sIdx % 4];
        const getPlanetHumorKey = (pName) => {
            if (pName === "Sol") return ["Sanguíneo", "Colérico", "Melancólico", "Fleumático"][Math.floor(sunSignIdx / 3)];
            if (pName === "Lua") return phaseAngle < 90 ? "Sanguíneo" : (phaseAngle < 180 ? "Colérico" : (phaseAngle < 270 ? "Melancólico" : "Fleumático"));
            if (pName === "Marte") return "Colérico";
            if (pName === "Júpiter") return "Sanguíneo";
            if (pName === "Vênus") return "Fleumático";
            return "Melancólico"; // Saturno e Mercúrio
        };

        const logList = planetKeys
            .map(pName => ({ name: pName, score: getEssentialScore(pName) }))
            .sort((a, b) => b.score - a.score);

        const topLogScore = logList[0].score;
        const logWinners = logList.filter(item => (topLogScore - item.score) <= 1).slice(0, 2);

        logWinners.forEach(item => {
            const pSignIdx = this.getZodiacPosition(positions[item.name]).signIndex;
            const signKey = getSignHumorKey(pSignIdx);
            const planetKey = getPlanetHumorKey(item.name);
            humorCounts[signKey] += 1;
            if (planetKey !== signKey) {
                humorCounts[planetKey] += 1;
            }
        });

        // Proporções percentuais dos 4 humores (arredondamento idêntico ao Janus)
        const totalHumors = (humorCounts.Colérico + humorCounts.Melancólico + humorCounts.Sanguíneo + humorCounts.Fleumático) || 1;
        const humors = {
            Colérico: Math.floor((humorCounts.Colérico / totalHumors) * 100),
            Melancólico: Math.floor((humorCounts.Melancólico / totalHumors) * 100),
            Sanguíneo: Math.floor((humorCounts.Sanguíneo / totalHumors) * 100),
            Fleumático: Math.floor((humorCounts.Fleumático / totalHumors) * 100)
        };

        // Qualidades elementares derivadas diretamente dos 4 humores
        const hot = humorCounts.Colérico + humorCounts.Sanguíneo;
        const cold = humorCounts.Melancólico + humorCounts.Fleumático;
        const moist = humorCounts.Sanguíneo + humorCounts.Fleumático;
        const dry = humorCounts.Colérico + humorCounts.Melancólico;
        const temperamentArray = [moist, hot, cold, dry];

        // Classificação nominal (reconhece temperamento misto quando há empate no topo)
        const sortedHumors = Object.entries(humorCounts).sort((a, b) => b[1] - a[1]);
        const top1 = sortedHumors[0];
        const top2 = sortedHumors[1];
        const humorFullLabel = {
            "Sanguíneo": "Sanguíneo (Quente e Úmido)",
            "Colérico": "Colérico (Quente e Seco)",
            "Fleumático": "Fleumático (Frio e Úmido)",
            "Melancólico": "Melancólico (Frio e Seco)"
        };

        let temperamentName = humorFullLabel[top1[0]];
        if (top1[1] === top2[1]) {
            const pairKey = [top1[0], top2[0]].sort().join("-");
            if (pairKey === "Fleumático-Melancólico") temperamentName = "Melancólico-Fleumático (Predomínio Frio)";
            else if (pairKey === "Colérico-Sanguíneo") temperamentName = "Sanguíneo-Colérico (Predomínio Quente)";
            else if (pairKey === "Fleumático-Sanguíneo") temperamentName = "Sanguíneo-Fleumático (Predomínio Úmido)";
            else if (pairKey === "Colérico-Melancólico") temperamentName = "Colérico-Melancólico (Predomínio Seco)";
            else temperamentName = `${top1[0]}-${top2[0]} (Temperamento Misto)`;
        }

        const jupH = ((this.getZodiacPosition(positions.Júpiter).signIndex - ascSignIdx + 12) % 12) + 1;
        const venH = ((this.getZodiacPosition(positions.Vênus).signIndex - ascSignIdx + 12) % 12) + 1;
        const baseScore = 82 + ([1, 5, 9, 10, 11].includes(jupH) ? 5 : 2) + ([1, 5, 9, 10, 11].includes(venH) ? 4 : 1);
        const electionsArray = [Math.min(98, baseScore), Math.min(95, baseScore - 4), Math.min(93, baseScore - 6)];

        const { hyleg, alcocoden } = this.calculateHylegAndAlcocoden(positions, isDaySect, fortunaAbs, syzygyPos, syz.isPrevention);

        return {
            almutenArray, almutenWinner, almutenRunnerUp, almutenWinnerPts, almutenRunnerUpPts,
            temperamentArray, temperamentName, humors, humorCounts, electionsArray,
            syzygyPos, syzygyType, dayHour, hyleg, alcocoden
        };
    },

    findFixedStarContacts(celestialBodies, houses, birthYear = 2000, allLots = []) {
        const contacts = [];
        const baseTargets = celestialBodies.filter(b => !b.name.includes("Nodo"));
        const targets = [...baseTargets];

        // Inclui DSC e IC (Ângulos opostos a ASC e MC)
        const ascB = celestialBodies.find(b => b.name === "ASC");
        const mcB = celestialBodies.find(b => b.name === "MC");
        if (ascB) targets.push({ name: "DSC", absLng: (ascB.absLng + 180) % 360 });
        if (mcB) targets.push({ name: "IC", absLng: (mcB.absLng + 180) % 360 });

        // Inclui Lote da Fortuna e Lote do Espírito
        if (Array.isArray(allLots)) {
            const fort = allLots.find(l => l.name === "Fortuna");
            const esp = allLots.find(l => l.name === "Espírito");
            if (fort) targets.push({ name: "Lote da Fortuna", absLng: fort.abs });
            if (esp) targets.push({ name: "Lote do Espírito", absLng: esp.abs });
        }

        const primaryAnglesAndLuminaries = ["Sol", "Lua", "ASC", "MC", "DSC", "IC"];

        this.fixedStarsCatalog.forEach(star => {
            const precessedLng = this.getPrecessedLongitude(star.lng2000, birthYear);
            const starPos = this.getZodiacPosition(precessedLng);

            targets.forEach(b => {
                let diff = Math.abs(b.absLng - precessedLng);
                if (diff > 180) diff = 360 - diff;

                // Regra prática medieval: até 2°00' (Mag. 1), até 1°00' (Mag. 2) e até 0°45' (Mag. 3 a 6)
                const allowedOrb = (star.mag === 1) ? 2.0 : (star.mag === 2 ? 1.0 : 0.75);

                if (diff <= allowedOrb) {
                    const bPos = this.getZodiacPosition(b.absLng);
                    const hNum = houses.findIndex(h => h.signIndex === bPos.signIndex) + 1;
                    const oDeg = Math.floor(diff);
                    const oMin = Math.round((diff - oDeg) * 60);
                    // Aspecto Partil clássico: mesmo signo e mesmo grau inteiro (ex.: 25°00' a 25°59')
                    const isPartile = (starPos.signIndex === bPos.signIndex) && (starPos.degree === bPos.degree);

                    contacts.push({
                        orbVal: diff,
                        houseNum: hNum,
                        shortName: star.name.split(' (')[0],
                        starName: star.name,
                        starPosText: `${String(starPos.degree).padStart(2, '0')}°${String(starPos.minute).padStart(2, '0')}' ${starPos.signName}`,
                        bodyName: b.name,
                        bodyText: `${b.name} (${String(bPos.degree).padStart(2, '0')}°${String(bPos.minute).padStart(2, '0')}' ${bPos.signSymbol} — Casa ${hNum})`,
                        orbText: `${oDeg}°${String(oMin).padStart(2, '0')}'${isPartile ? ' (Partil)' : ''}`,
                        nature: star.nature,
                        text: this.Oracle.getFixedStarConjunctionReading(star, b.name, hNum, isPartile),
                        stone: star.stone,
                        herb: star.herb
                    });
                }
            });
        });

        return contacts.sort((a, b) => a.orbVal - b.orbVal);
    },

    // ==========================================
    // MOTOR INTEGRAL DE FIRDARIAS E SUBFIRDARIAS (0 AOS 75 ANOS)
    // ==========================================
    calculateFullFirdaria(parsedDate, isDaySect, celestialBodies, houses, starContacts = []) {
        const getStarNoteForPlanets = (p1, p2) => {
            if (!Array.isArray(starContacts) || starContacts.length === 0) return "";
            const targets = [p1, p2].filter(Boolean);
            const matched = starContacts.filter(st => targets.includes(st.bodyName));
            if (matched.length === 0) return "";
            const unique = [...new Map(matched.map(s => [`${s.shortName}-${s.bodyName}`, s])).values()].slice(0, 2);
            const desc = unique.map(st => `<strong>${st.shortName}</strong> sobre <strong>${st.bodyName}</strong> (Casa ${st.houseNum})`).join(" e ");
            return ` <strong>Ativação de Estrela Fixa:</strong> Como há conjunção natal de ${desc}, este período tira o potencial desta estrela do papel, trazendo maior visibilidade e acontecimentos marcantes ligados a essa casa.`;
        };
        const majorSeq = isDaySect
            ? [
                { planet: "Sol", years: 10 },
                { planet: "Vênus", years: 8 },
                { planet: "Mercúrio", years: 13 },
                { planet: "Lua", years: 9 },
                { planet: "Saturno", years: 11 },
                { planet: "Júpiter", years: 12 },
                { planet: "Marte", years: 7 },
                { planet: "Nodo Norte", years: 3 },
                { planet: "Nodo Sul", years: 2 }
            ]
            : [
                { planet: "Lua", years: 9 },
                { planet: "Saturno", years: 11 },
                { planet: "Júpiter", years: 12 },
                { planet: "Marte", years: 7 },
                { planet: "Sol", years: 10 },
                { planet: "Vênus", years: 8 },
                { planet: "Mercúrio", years: 13 },
                { planet: "Nodo Norte", years: 3 },
                { planet: "Nodo Sul", years: 2 }
            ];

        const birthMs = Date.UTC(parsedDate.ano, parsedDate.mes - 1, parsedDate.dia, 12, 0, 0);
        const msPerYear = 365.2425 * 86400000;
        const nowMs = Date.now();

        const fmtDate = (ms) => {
            const d = new Date(ms);
            const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            return `${String(d.getUTCDate()).padStart(2, '0')} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
        };

        const getBodyHouse = (pName) => {
            const b = celestialBodies.find(x => x.name === pName);
            if (!b) return { house: 1, signName: "" };
            const pos = this.getZodiacPosition(b.absLng);
            const h = houses.findIndex(hx => hx.signIndex === pos.signIndex) + 1;
            return { house: h, signName: pos.signName };
        };

        const periods = [];
        let cursorAge = 0;

        majorSeq.forEach(maj => {
            const startAge = cursorAge;
            const endAge = cursorAge + maj.years;
            const startMs = birthMs + (startAge * msPerYear);
            const endMs = birthMs + (endAge * msPerYear);
            const isCurrentMajor = (nowMs >= startMs && nowMs < endMs);
            const majInfo = getBodyHouse(maj.planet);

            const subperiods = [];
            if (!maj.planet.includes("Nodo")) {
                const startIdx = this.firdariaChaldeanOrder.indexOf(maj.planet);
                const subDur = maj.years / 7;

                for (let i = 0; i < 7; i++) {
                    const subPlanet = this.firdariaChaldeanOrder[(startIdx + i) % 7];
                    const sAge = startAge + (i * subDur);
                    const eAge = startAge + ((i + 1) * subDur);
                    const sMs = birthMs + (sAge * msPerYear);
                    const eMs = birthMs + (eAge * msPerYear);
                    const isCurrentSub = (nowMs >= sMs && nowMs < eMs);
                    const subInfo = getBodyHouse(subPlanet);

                    subperiods.push({
                        majorPlanet: maj.planet,
                        subPlanet,
                        startDate: fmtDate(sMs),
                        endDate: fmtDate(eMs),
                        startAge: sAge.toFixed(1).replace('.', ','),
                        endAge: eAge.toFixed(1).replace('.', ','),
                        midAge: (sAge + eAge) / 2,
                        isCurrent: isCurrentSub,
                        text: this.Oracle.getFirdariaReading(maj.planet, subPlanet, (sAge + eAge) / 2, majInfo, subInfo) + getStarNoteForPlanets(maj.planet, subPlanet)
                    });
                }
            } else {
                subperiods.push({
                    majorPlanet: maj.planet,
                    subPlanet: null,
                    startDate: fmtDate(startMs),
                    endDate: fmtDate(endMs),
                    startAge: startAge.toFixed(1).replace('.', ','),
                    endAge: endAge.toFixed(1).replace('.', ','),
                    midAge: (startAge + endAge) / 2,
                    isCurrent: isCurrentMajor,
                    text: this.Oracle.getFirdariaReading(maj.planet, null, (startAge + endAge) / 2, majInfo, null)
                });
            }

            periods.push({
                planet: maj.planet,
                years: maj.years,
                startDate: fmtDate(startMs),
                endDate: fmtDate(endMs),
                startYear: new Date(startMs).getUTCFullYear(),
                endYear: new Date(endMs).getUTCFullYear(),
                startAge: startAge.toFixed(1).replace('.', ','),
                endAge: endAge.toFixed(1).replace('.', ','),
                isCurrent: isCurrentMajor,
                house: majInfo.house,
                signName: majInfo.signName,
                subperiods
            });

            cursorAge = endAge;
        });

        return periods;
    },

    getAngelicGuardians(year, month, day, hour, min, lunarMansion, dayHourOverride = null) {
        const d = new Date(year, month - 1, day);
        const dow = (dayHourOverride && dayHourOverride.dow !== undefined) ? dayHourOverride.dow : d.getDay();
        const dayData = [
            { dayPt: "Domingo", ruler: "Sol", angel: "Rūqiyāʾīl (Rafael)", gift: "clareza de espírito, nobreza de propósito e autoridade justa" },
            { dayPt: "Segunda-feira", ruler: "Lua", angel: "Jibrāʾīl (Gabriel)", gift: "boa memória, sensibilidade receptiva e adaptação fértil às mudanças" },
            { dayPt: "Terça-feira", ruler: "Marte", angel: "Samsamāʾīl (Samael)", gift: "coragem executiva, firmeza perante adversidades e poder de decisão" },
            { dayPt: "Quarta-feira", ruler: "Mercúrio", angel: "Mīkāʾīl (Miguel)", gift: "engenho agudo, raciocínio lógico, domínio da escrita e transmissão do saber" },
            { dayPt: "Quinta-feira", ruler: "Júpiter", angel: "Ṣarfiyāʾīl / Zādqīʾīl (Sachiel)", gift: "sabedoria superior, temperança ética, ensino e prosperidade honrada" },
            { dayPt: "Sexta-feira", ruler: "Vênus", angel: "ʿAnyāʾīl (Anael)", gift: "harmonia estética, conciliação diplomática, afeição e cortesia no trato" },
            { dayPt: "Sábado", ruler: "Saturno", angel: "Kasfiyāʾīl (Cassiel)", gift: "reflexão profunda, paciência no trabalho e edificação de obras duradouras" }
        ];

        const angelByPlanet = {
            "Sol": "Rūqiyāʾīl (Rafael — Luz e Vitalidade)",
            "Vênus": "ʿAnyāʾīl (Anael — Harmonia e Conciliação)",
            "Mercúrio": "Mīkāʾīl (Miguel — Razão e Eloquência)",
            "Lua": "Jibrāʾīl (Gabriel — Mensagem e Nutrição)",
            "Saturno": "Kasfiyāʾīl (Cassiel — Tempo e Sabedoria Antiga)",
            "Júpiter": "Ṣarfiyāʾīl / Zādqīʾīl (Sachiel — Graça e Expansão)",
            "Marte": "Samsamāʾīl (Samael — Coragem e Vitória)"
        };

        const dayInfo = dayData[dow];
        let isDayHour = true;
        let hourNumber = 1;
        let hourRuler = dayInfo.ruler.split(' ')[0];

        if (dayHourOverride && dayHourOverride.hourRuler) {
            isDayHour = dayHourOverride.isDayHour;
            hourNumber = dayHourOverride.hourNumber;
            hourRuler = dayHourOverride.hourRuler;
        } else {
            const startIdx = this.chaldeanOrder.indexOf(hourRuler);
            let hoursSinceSunrise = hour + (min / 60) - 6;
            let totalHoursOffset = 0;
            if (hoursSinceSunrise >= 0 && hoursSinceSunrise < 12) {
                isDayHour = true;
                hourNumber = Math.floor(hoursSinceSunrise) + 1;
                totalHoursOffset = hourNumber - 1;
            } else {
                isDayHour = false;
                let nightOffset = hoursSinceSunrise >= 12 ? hoursSinceSunrise - 12 : hoursSinceSunrise + 6;
                hourNumber = Math.floor(nightOffset) + 1;
                totalHoursOffset = 12 + (hourNumber - 1);
            }
            hourRuler = this.chaldeanOrder[(startIdx + totalHoursOffset) % 7];
        }

        return {
            dayName: dayInfo.dayPt,
            dayRuler: dayInfo.ruler,
            dayAngel: dayInfo.angel,
            dayGift: dayInfo.gift,
            hourNumber,
            isDayHour,
            hourRuler,
            hourAngel: angelByPlanet[hourRuler],
            mansionName: lunarMansion.name,
            mansionNum: lunarMansion.num,
            mansionAngel: lunarMansion.angel
        };
    },

    calculateClassicalAspects(celestialBodies, houses) {
        // Tabela Clássica de Orbes Totais (Al-Bīrūnī / Abū Maʿshar)
        const orbs = { "Sol": 15, "Lua": 12, "Saturno": 9, "Júpiter": 9, "Marte": 8, "Vênus": 7, "Mercúrio": 7 };
        const avgDailySpeed = { "Lua": 13.18, "Mercúrio": 1.38, "Vênus": 1.20, "Sol": 0.99, "Marte": 0.52, "Júpiter": 0.08, "Saturno": 0.03 };
        const angleNames = ["ASC", "MC"];

        // Inclui os 7 Planetas Tradicionais + ASC e MC (sem Lotes Árabes)
        const bodies = celestialBodies.filter(b => orbs[b.name] !== undefined || angleNames.includes(b.name));
        const aspectsList = [];

        const aspectBySignDiff = {
            0: { angle: 0, name: "Conjunção (0°)", sym: "☌", kind: "conj" },
            2: { angle: 60, name: "Sextil (60°)", sym: "✱", kind: "harm" },
            3: { angle: 90, name: "Quadratura (90°)", sym: "□", kind: "tens" },
            4: { angle: 120, name: "Trígono (120°)", sym: "△", kind: "harm" },
            6: { angle: 180, name: "Oposição (180°)", sym: "☍", kind: "tens" }
        };

        for (let i = 0; i < bodies.length; i++) {
            for (let j = i + 1; j < bodies.length; j++) {
                const p1 = bodies[i];
                const p2 = bodies[j];
                const p1IsAngle = angleNames.includes(p1.name);
                const p2IsAngle = angleNames.includes(p2.name);

                // Não calcula aspecto entre ASC e MC entre si
                if (p1IsAngle && p2IsAngle) continue;

                // Planeta–Planeta: soma das mediedades. Planeta–Ângulo: apenas a mediedade do planeta envolvido.
                const moiety = (p1IsAngle || p2IsAngle)
                    ? (orbs[p1IsAngle ? p2.name : p1.name] / 2)
                    : ((orbs[p1.name] + orbs[p2.name]) / 2);

                // 1. Condição básica: aspecto por signo inteiro (ignora aversões e aspectos dissociados)
                const pos1 = this.getZodiacPosition(p1.absLng);
                const pos2 = this.getZodiacPosition(p2.absLng);
                let signDiff = Math.abs(pos1.signIndex - pos2.signIndex);
                if (signDiff > 6) signDiff = 12 - signDiff;

                const asp = aspectBySignDiff[signDiff];
                if (!asp) continue;

                // 2. Alcance do corpo: distância em graus dentro da mediedade (100%)
                let diff = Math.abs(p1.absLng - p2.absLng);
                if (diff > 180) diff = 360 - diff;
                const orbDist = Math.abs(diff - asp.angle);
                if (orbDist > moiety) continue;

                // 3. Aspecto Partil clássico: mesmo grau inteiro dentro dos signos
                const isPartile = (pos1.degree === pos2.degree);

                // 4. Aplicação vs. Separação (ângulos permanecem fixos)
                const v1 = p1IsAngle ? 0 : (p1.isRetrograde ? -(avgDailySpeed[p1.name] * 0.5) : avgDailySpeed[p1.name]);
                const v2 = p2IsAngle ? 0 : (p2.isRetrograde ? -(avgDailySpeed[p2.name] * 0.5) : avgDailySpeed[p2.name]);
                const next1 = (p1.absLng + v1 * 0.05 + 360) % 360;
                const next2 = (p2.absLng + v2 * 0.05 + 360) % 360;
                let nextDiff = Math.abs(next1 - next2);
                if (nextDiff > 180) nextDiff = 360 - nextDiff;
                const isApplying = Math.abs(nextDiff - asp.angle) < orbDist;

                const h1 = houses.findIndex(h => h.signIndex === pos1.signIndex) + 1;
                const h2 = houses.findIndex(h => h.signIndex === pos2.signIndex) + 1;
                const deg = Math.floor(orbDist);
                const min = Math.round((orbDist - deg) * 60);

                let hasRec = false;
                if (!p1IsAngle && !p2IsAngle) {
                    const r1 = this.rulers[pos1.signIndex];
                    const r2 = this.rulers[pos2.signIndex];
                    const e1 = this.exaltations[pos1.signIndex];
                    const e2 = this.exaltations[pos2.signIndex];
                    hasRec = (r1 === p2.name || r2 === p1.name || e1 === p2.name || e2 === p1.name);
                }

                let baseMeaning = "";
                if (p1IsAngle || p2IsAngle) {
                    const planetObj = p1IsAngle ? p2 : p1;
                    const angleObj = p1IsAngle ? p1 : p2;
                    const pHouse = p1IsAngle ? h2 : h1;
                    const angleDesc = angleObj.name === "ASC"
                        ? "o Ascendente (postura pessoal, corpo físico e iniciativa vital)"
                        : "o Meio do Céu (carreira, reputação pública e direção profissional)";
                    const tone = asp.kind === "conj"
                        ? "concentra força direta e grande visibilidade sobre"
                        : (asp.kind === "harm" ? "oferece apoio fluido e oportunidades concretas para" : "cria tensão produtiva que exige maturidade e ajuste em");
                    baseMeaning = `${planetObj.name} (Casa ${pHouse}) ${tone} ${angleDesc}, trazendo relevo biográfico aos assuntos desta casa.`;
                } else {
                    baseMeaning = this.Oracle.getAspectMeaning(p1.name, p2.name, asp.kind, hasRec, h1, h2);
                }

                const partileNote = isPartile
                    ? " <strong>(Partil — mesmo grau inteiro)</strong>: contato de máxima precisão e força manifesta na carta."
                    : "";
                const phaseNote = isApplying
                    ? " <strong>(Aplicativo)</strong>: aspecto em formação que tende a ganhar força e se consolidar ao longo da vida."
                    : " <strong>(Separativo)</strong>: aspecto já formado que atua como bagagem inicial e se acomoda com o tempo.";

                aspectsList.push({
                    orbValue: orbDist,
                    withinMoiety: true,
                    isPartile,
                    isApplying,
                    phaseTag: isApplying ? "Aplicativo" : "Separativo",
                    p1Name: p1.name,
                    p2Name: p2.name,
                    pairText: `${p1.name} (${String(pos1.degree).padStart(2, '0')}°${String(pos1.minute).padStart(2, '0')}' ${pos1.signSymbol}, C.${h1}) ${asp.sym} ${p2.name} (${String(pos2.degree).padStart(2, '0')}°${String(pos2.minute).padStart(2, '0')}' ${pos2.signSymbol}, C.${h2})`,
                    typeText: `${asp.name} • ${isApplying ? 'Aplic.' : 'Separ.'}${isPartile ? ' • Partil' : ''}`,
                    orbText: `${deg}°${String(min).padStart(2, '0')}'${isPartile ? ' (P)' : ''}`,
                    moietyText: `${moiety.toFixed(1)}°`,
                    hasReception: hasRec,
                    receptionText: baseMeaning + partileNote + phaseNote
                });
            }
        }

        return aspectsList.sort((a, b) => a.orbValue - b.orbValue);
    },

    getHouseSystem(ascAbs) {
        const ascPos = this.getZodiacPosition(ascAbs);
        const houses = [];
        for (let i = 0; i < 12; i++) {
            let signIdx = (ascPos.signIndex + i) % 12;
            houses.push({
                houseNumber: i + 1,
                name: this.houseNames[i],
                arabicName: this.houseArabicNames[i],
                signIndex: signIdx,
                signName: this.signs[signIdx],
                signSymbol: this.signSymbols[signIdx],
                ruler: this.rulers[signIdx],
                degree: ascPos.degree,
                minute: ascPos.minute,
                planets: []
            });
        }
        return houses;
    },

    populateHouses(houses, celestialBodies) {
        celestialBodies.forEach(body => {
            if (body.name === "ASC" || body.name === "MC") return;
            const pos = this.getZodiacPosition(body.absLng);
            const house = houses.find(h => h.signIndex === pos.signIndex);
            if (house) {
                house.planets.push({
                    name: body.name,
                    symbol: body.symbol || '',
                    degree: pos.degree,
                    minute: pos.minute,
                    absLng: body.absLng,
                    isRetrograde: !!body.isRetrograde,
                    solarTag: body.solarTag || '',
                    extra: body.extra || ''
                });
            }
        });
        return houses;
    },

    calculateTwelfthPart(absLng) {
        const pos = this.getZodiacPosition(absLng);
        const degInSign = pos.abs % 30;
        const portionIndex = Math.min(11, Math.floor(degInSign / 2.5));
        const startDeg = portionIndex * 2.5;
        const endDeg = startDeg + 2.5;
        const fmt = (d) => `${Math.floor(d)}°${d % 1 === 0 ? '00' : '30'}'`;
        const twelfthSignIdx = (pos.signIndex + portionIndex) % 12;
        const twelfthSign = this.signs[twelfthSignIdx];
        const twelfthRuler = this.rulers[twelfthSignIdx];

        return {
            portionText: `${portionIndex + 1}.ª porção (${fmt(startDeg)}–${fmt(endDeg)})`,
            signName: twelfthSign,
            signAr: this.Oracle.signsData[twelfthSign].ar,
            ruler: twelfthRuler
        };
    },

    getLunarMansion(moonAbsLng) {
        const mansions = [
            { num: 1, name: "al-Sharaṭān", tr: "Os Dois Sinais", star: "Sheratan (Beta Arietis)", angel: "Geniel (Geriz)", nat: "favorável para iniciativas corajosas, viagens e abertura de caminhos" },
            { num: 2, name: "al-Buṭayn", tr: "O Pequeno Ventre", star: "Botein (Delta Arietis)", angel: "Enediel (Enedil)", nat: "benéfica (Saʿd) para colheitas, comércio, achados e conciliação com autoridades" },
            { num: 3, name: "al-Thurayyā", tr: "As Plêiades", star: "Alcyone (Eta Tauri)", angel: "Amixiel (Annuncia)", nat: "fortemente benéfica (Saʿd) para estudos científicos, artes do fogo, afeição e fortuna" },
            { num: 4, name: "al-Dabarān", tr: "O Seguidor", star: "Aldebaran (Alpha Tauri)", angel: "Azariel (Assarez)", nat: "intensa e executiva; confere vigor nos trabalhos e exige retidão nas ambições" },
            { num: 5, name: "al-Haqʿa", tr: "A Marca Branca", star: "Meissa (Lambda Orionis)", angel: "Gabiel (Cabil)", nat: "favorável ao aprendizado superior, ao regresso seguro de viagens e às construções" },
            { num: 6, name: "al-Hanʿa", tr: "A Marca", star: "Alhena (Gamma Geminorum)", angel: "Dirachiel (Nedeyrahe)", nat: "benéfica e afortunada (Saʿd) para alianças produtivas, casamento, amizade e comércio" },
            { num: 7, name: "al-Dhirāʿ", tr: "O Braço", star: "Castor & Pollux", angel: "Scheliel (Selehe)", nat: "benéfica (Saʿd) para lucros mercantis, amizades leais, escrita e bom êxito" },
            { num: 8, name: "al-Nathra", tr: "O Presépio", star: "Praesepe (M44 Cancri)", angel: "Amnediel (Annediex)", nat: "afortunada para concórdia familiar, afeição conjugal, saúde e viagens por terra" },
            { num: 9, name: "al-Ṭarf", tr: "O Olhar do Leão", star: "Alterf (Lambda Leonis)", angel: "Barbiel (Raubel)", nat: "austera; ensina prudência, defesa do que é próprio e reserva no trato com estranhos" },
            { num: 10, name: "al-Jabha", tr: "A Fronte do Leão", star: "Regulus & Algieba", angel: "Ardesiel (Aredafir)", nat: "favorável ao fortalecimento de edifícios, sociedades duradouras, comando e vigor físico" },
            { num: 11, name: "al-Zubra", tr: "A Juba do Leão", star: "Zosma (Delta Leonis)", angel: "Neciel (Necol)", nat: "benéfica para honras públicas, comércio, aumento do patrimônio e crédito" },
            { num: 12, name: "al-Ṣarfa", tr: "A Mudança do Clima", star: "Denebola (Beta Leonis)", angel: "Abdizuel (Abdizu)", nat: "favorável à colheita de frutos, ao aperfeiçoamento técnico e à renovação de cargos" },
            { num: 13, name: "al-ʿAwwāʾ", tr: "As Asas / O Latidor", star: "Porrima (Gamma Virginis)", angel: "Jazeriel (Azerut)", nat: "muito benéfica (Saʿd) para casamentos, contratos, liberdade intelectual e ganhos" },
            { num: 14, name: "al-Simāk", tr: "O Desarmado (A Espiga)", star: "Spica (Alpha Virginis)", angel: "Ergediel (Erdegal)", nat: "altamente afortunada para o saber clássico, a riqueza, a graça social e o amparo" },
            { num: 15, name: "al-Ghafr", tr: "A Cobertura", star: "Syrma (Iota Virginis)", angel: "Ataliel (Achalich)", nat: "excelente para investigar coisas ocultas, guardar bens e firmar acordos de paz" },
            { num: 16, name: "al-Zubānā", tr: "As Pinças", star: "Zubenelgenubi & Zubeneschamali", angel: "Azaruel (Azeruch)", nat: "ensina ponderação nos juízos, equidade nas compras e vendas e resgate de dívidas" },
            { num: 17, name: "al-Iklīl", tr: "A Coroa da Fronte", star: "Dschubba (Delta Scorpii)", angel: "Adriel (Adrieb)", nat: "favorável à segurança da casa própria, às amizades firmes e aos pactos duradouros" },
            { num: 18, name: "al-Qalb", tr: "O Coração do Escorpião", star: "Antares (Alpha Scorpii)", angel: "Egibiel (Egribel)", nat: "favorece a defesa estratégica, a firmeza de governo e a coragem nas crises" },
            { num: 19, name: "al-Shawla", tr: "O Ferrão", star: "Shaula (Lambda Scorpii)", angel: "Amutiel (Annucel)", nat: "voltada para a ação decidida, o alcance de metas difíceis e o corte de entraves" },
            { num: 20, name: "al-Naʿāʾim", tr: "As Avestruzes", star: "Kaus Australis", angel: "Kyriel (Queyhuc)", nat: "afortunada (Saʿd) para viagens rápidas, estudos filosóficos e edificações" },
            { num: 21, name: "al-Balda", tr: "A Cidade", star: "Pi Sagittarii", angel: "Bethnael (Bectue)", nat: "favorável a investimentos em terras, fundações de obras e colheitas" },
            { num: 22, name: "Saʿd al-Dhābiḥ", tr: "A Sorte do Sacrificador", star: "Dabih (Beta Capricorni)", angel: "Geliel (Geyel)", nat: "propícia à cura de enfermidades, à superação de obstáculos e ao discernimento rápido" },
            { num: 23, name: "Saʿd Bulaʿ", tr: "A Sorte do Devorador", star: "Albali (Epsilon Aquarii)", angel: "Requiel (Zequebin)", nat: "favorável à recuperação da saúde, aos acordos políticos e à restauração da ordem" },
            { num: 24, name: "Saʿd al-Suʿūd", tr: "A Sorte das Sortes", star: "Sadalsuud (Beta Aquarii)", angel: "Abrinael (Abrine)", nat: "supremamente benéfica (Saʿd) para vitória, prosperidade, honra pública e governo" },
            { num: 25, name: "Saʿd al-Akhbiya", tr: "A Sorte das Tendas", star: "Sadachbia (Gamma Aquarii)", angel: "Aziel", nat: "protege o lar, as propriedades familiares, os escritos e os aliados" },
            { num: 26, name: "al-Fargh al-Muqaddam", tr: "O Primeiro Vertedouro", star: "Markab & Scheat (Pégaso)", angel: "Tagriel", nat: "afortunada para união afetiva, concórdia entre sócios e nobreza de espírito" },
            { num: 27, name: "al-Fargh al-Muʾakhkhar", tr: "O Segundo Vertedouro", star: "Algenib & Alpheratz", angel: "Alheniel (Abliemel)", nat: "favorável ao aumento de rendimentos, à prontidão mental e à conclusão de contratos" },
            { num: 28, name: "Baṭn al-Ḥūt", tr: "O Ventre do Peixe", star: "Mirach (Beta Andromedae)", angel: "Amnixiel (Abliemel)", nat: "benéfica (Saʿd) para o comércio, o casamento harmonioso, o saber e as viagens seguras" }
        ];
        const norm = ((moonAbsLng % 360) + 360) % 360;
        const idx = Math.min(27, Math.floor(norm / (360 / 28)));
        return mansions[idx];
    },

    calcSingleLot(ascAbs, aAbs, bAbs, isDaySect, reverseForNight) {
        let lotAbs = (isDaySect || !reverseForNight) ? (ascAbs + aAbs - bAbs) : (ascAbs + bAbs - aAbs);
        return this.getZodiacPosition(lotAbs);
    },

    calculateAllLots(bodies, isDaySect) {
        const getPos = (name) => {
            const b = bodies.find(b => b.name === name);
            return b ? b.absLng : null;
        };

        const asc = getPos("ASC");
        const sol = getPos("Sol");
        const lua = getPos("Lua");
        const mer = getPos("Mercúrio");
        const ven = getPos("Vênus");
        const mar = getPos("Marte");
        const jup = getPos("Júpiter");
        const sat = getPos("Saturno");

        const lots = [];
        if (asc === null || sol === null || lua === null) return lots;

        const dsc = (asc + 180) % 360;
        const fortPos = this.calcSingleLot(asc, lua, sol, isDaySect, true);
        const espPos = this.calcSingleLot(asc, sol, lua, isDaySect, true);
        const fortAbs = fortPos.abs;
        const espAbs = espPos.abs;

        // 1 a 7 (Lotes Herméticos) + 10 (Fé): reverteNoite = true | 8 (Casamento) e 9 (Filhos): reverteNoite = false
        lots.push({ order: 1, name: "Fortuna", ar: "Sahm al-Saʿāda", reverteNoite: true, formula: isDaySect ? "ASC + Lua − Sol" : "ASC + Sol − Lua", ...fortPos });
        lots.push({ order: 2, name: "Espírito", ar: "Sahm al-Ghayb", reverteNoite: true, formula: isDaySect ? "ASC + Sol − Lua" : "ASC + Lua − Sol", ...espPos });
        lots.push({ order: 3, name: "Eros", ar: "Sahm al-ʿIshq", reverteNoite: true, formula: isDaySect ? "ASC + Vênus − Espírito" : "ASC + Espírito − Vênus", ...this.calcSingleLot(asc, ven, espAbs, isDaySect, true) });
        lots.push({ order: 4, name: "Necessidade", ar: "Sahm al-Ḍarūra", reverteNoite: true, formula: isDaySect ? "ASC + Fortuna − Mercúrio" : "ASC + Mercúrio − Fortuna", ...this.calcSingleLot(asc, fortAbs, mer, isDaySect, true) });
        lots.push({ order: 5, name: "Coragem", ar: "Sahm al-Shajāʿa", reverteNoite: true, formula: isDaySect ? "ASC + Fortuna − Marte" : "ASC + Marte − Fortuna", ...this.calcSingleLot(asc, fortAbs, mar, isDaySect, true) });
        lots.push({ order: 6, name: "Vitória", ar: "Sahm al-Ghalaba", reverteNoite: true, formula: isDaySect ? "ASC + Júpiter − Espírito" : "ASC + Espírito − Júpiter", ...this.calcSingleLot(asc, jup, espAbs, isDaySect, true) });
        lots.push({ order: 7, name: "Nêmesis", ar: "Sahm al-Qiṣāṣ", reverteNoite: true, formula: isDaySect ? "ASC + Fortuna − Saturno" : "ASC + Saturno − Fortuna", ...this.calcSingleLot(asc, fortAbs, sat, isDaySect, true) });
        lots.push({ order: 8, name: "Casamento", ar: "Sahm al-Tazwīj", reverteNoite: false, formula: "ASC + DSC − Vênus", ...this.calcSingleLot(asc, dsc, ven, isDaySect, false) });
        lots.push({ order: 9, name: "Filhos", ar: "Sahm al-Awlād", reverteNoite: false, formula: "ASC + Júpiter − Saturno", ...this.calcSingleLot(asc, jup, sat, isDaySect, false) });
        lots.push({ order: 10, name: "Fé", ar: "Sahm al-Dīn", reverteNoite: true, formula: isDaySect ? "ASC + Mercúrio − Lua" : "ASC + Lua − Mercúrio", ...this.calcSingleLot(asc, mer, lua, isDaySect, true) });

        return lots;
    },

    // ==========================================
    // O ORÁCULO CLÁSSICO (DIALÉTICO, CLARO E COM BASE TRADICIONAL)
    // ==========================================
    Oracle: {
        signsData: {
            "Áries": {
                ar: "al-Ḥamal", elem: "Fogo", mod: "Cardeal",
                temperament: "Quente e Seco (Colérico / Ṣafrāwī)",
                practicalQuality: "iniciativa pronta, franqueza e coragem executiva",
                partnerTrait: "direta, decidida, entusiasmada e corajosa, que aprecia transparência e ritmo ativo na vida a dois",
                ascIntro: "Você tende a encarar o mundo de frente, com franqueza, rapidez de decisão e aversão a demoras. Prefere abrir o próprio caminho a esperar permissão e sente-se mais vivo quando há um desafio claro pela frente. A sua coragem natural é uma grande aliada; o cuidado está apenas em moderar a pressa e não agir no calor do impulso antes de medir as consequências.",
                sunSignText: "Com o Sol em Áries, a sua vitalidade expressa-se pelo pioneirismo, pela autonomia e pela vontade de conquistar espaço pelo próprio mérito. Você valoriza a sinceridade direta e tem energia de sobra para iniciar projetos, precisando apenas cultivar a constância para levar adiante aquilo que começou com entusiasmo.",
                moonSignText: "A Lua em Áries faz com que você reaja emocionalmente de forma rápida, intensa e transparente. Não costuma guardar mágoas por muito tempo: prefere resolver os atritos na hora e seguir em frente. Precisa de espaço para agir com independência e de atividade física ou mental para descarregar a inquietação.",
                ascText: "Áries é um signo de fogo, cardeal e domicílio de Marte. Quando sobe no Ascendente, faz você resoluto, franco nas palavras, pronto para a ação e avesso a sujeições. Quando Marte está bem disposto, dá liderança justa e generosidade; quando pressionado, pede calma contra a impaciência.",
                bodyText: "Estatura mediana e enxuta, ossatura firme e membros fortes; rosto um pouco longo, sobrancelhas marcadas, pescoço comprido, ombros largos e olhar vivo e direto.",
                voiceText: "Voz clara, firme e incisiva; cabelos castanhos ou com reflexos avermelhados e expressão facial franca.",
                gaitText: "Passos rápidos, decididos e enérgicos, caminhando com o corpo ligeiramente inclinado à frente.",
                healthText: "Governa a cabeça, o rosto, os olhos e o calor do sangue arterial. As queixas mais comuns vêm de dores de cabeça, cansaço visual ou inflamações por excesso de calor; convém moderar estimulantes e descansar a mente."
            },
            "Touro": {
                ar: "al-Thawr", elem: "Terra", mod: "Fixo",
                temperament: "Frio e Seco temperado pela umidade de Vênus",
                practicalQuality: "constância, prudência prática e busca por obras seguras e duradouras",
                partnerTrait: "estável, leal, afetuosa e prática, que valoriza segurança material, conforto no lar e fidelidade",
                ascIntro: "Você tende a enfrentar o mundo de forma prática, cautelosa e perseverante. Suas grandes mudanças costumam acontecer sem pressa, mas quando você toma uma decisão, dificilmente volta atrás. Preza a paz, o conforto sólido e a lealdade com quem escolhe manter por perto; o seu maior ponto de atenção é evitar a teimosia excessiva quando a vida pede adaptação.",
                sunSignText: "Com o Sol em Touro, a sua identidade apoia-se na estabilidade, na paciência produtiva e no apreço por tudo o que é concreto e duradouro. Você prefere construir devagar e com segurança a correr riscos vazios, colhendo frutos sólidos através da constância e do bom gosto.",
                moonSignText: "A Lua em Touro (sua exaltação clássica) traz calma emocional, memória afetiva firme e busca por segurança no lar e nas finanças. Você se tranquiliza quando tem rotina previsível, ambiente agradável e pessoas confiáveis ao redor, evitando dramas desnecessários.",
                ascText: "Touro é um signo de terra, fixo e domicílio de Vênus. Quem nasce com este Ascendente tem vontade firme, paciência nos trabalhos e grande constância no que empreende. É lento a irar-se, mas quando provocado mostra-se inflexível; governa os seus bens com prudência.",
                bodyText: "Estatura mediana, corpo cheio, forte e bem proporcionado; testa ampla, rosto simétrico e afável, olhos grandes e expressivos, pescoço e ombros bem estruturados, com tendência a ganhar volume corporal se houver sedentarismo.",
                voiceText: "Voz clara, modulada, persuasiva e agradável ao ouvido; cabelos fartos, macios a levemente ondulados.",
                gaitText: "Modo de andar direito, calmo, firme e composto, transmitindo segurança no trato social.",
                healthText: "Governa o pescoço, a garganta, as cordas vocais, a tireoide e a região cervical. Dá sensibilidade a dores de garganta, rouquidão e rigidez na nuca e nos ombros; convém proteger o pescoço do frio e manter atividade física regular."
            },
            "Gêmeos": {
                ar: "al-Jawzāʾ", elem: "Ar", mod: "Mutável",
                temperament: "Quente e Úmido (Sanguíneo / Damawī)",
                practicalQuality: "agilidade mental, estudo, diálogo e destreza nas negociações",
                partnerTrait: "comunicativa, inteligente, curiosa e versátil, com quem a conversa flui facilmente e mantém o interesse sempre vivo",
                ascIntro: "Você se aproxima da vida com curiosidade, mente desperta e facilidade para conversar com todo tipo de pessoa. Aprende depressa, adapta-se com leveza e gosta de manter mais de um interesse em movimento. O desafio natural é não dispersar a atenção em dezenas de frentes ao mesmo tempo, escolhendo prioridades claras.",
                sunSignText: "Com o Sol em Gêmeos, a sua essência brilha na troca de ideias, no aprendizado contínuo e na habilidade de ligar pessoas e informações. Você precisa de variedade intelectual e liberdade de diálogo para sentir-se realizado.",
                moonSignText: "A Lua em Gêmeos inclina você a compreender e organizar os sentimentos por meio do pensamento e da conversa. Quando algo o inquieta, você busca respostas rápidas, lê, questiona e procura colocar em palavras o que está sentindo. Equilibrar a mente agitada com momentos de silêncio renova a sua paz interior.",
                ascText: "Gêmeos é um signo de ar, mutável e domicílio de Mercúrio. Confere engenho vivo, facilidade para aprender qualquer ofício, boa fala e trato cortês. É pessoa amiga dos livros, das contas e das negociações.",
                bodyText: "Estatura mediana a alta, corpo direito, ágil e desempenado; braços e mãos compridos e expressivos, olhar vivo e atento.",
                voiceText: "Fala pronta, bem articulada e engenhosa; feições móveis, sorriso fácil e expressão de viva inteligência.",
                gaitText: "Passos leves e rápidos, acompanhados de gesticulação expressiva das mãos enquanto conversa.",
                healthText: "Governa os ombros, os braços, as mãos, os pulmões e os nervos. Predispõe ao cansaço nervoso, sono agitado por excesso de pensamentos à noite e sensibilidade respiratória; exercício ao ar livre e pausa mental antes de dormir ajudam muito."
            },
            "Câncer": {
                ar: "al-Saraṭān", elem: "Água", mod: "Cardeal",
                temperament: "Frio e Úmido (Fleumático / Balghamī)",
                practicalQuality: "zelo protetor, memória longa e cuidado com o patrimônio e a família",
                partnerTrait: "carinhosa, protetora, sensível e dedicada à família, buscando um vínculo de cuidado mútuo e segurança emocional",
                ascIntro: "Você costuma observar o ambiente com cautela antes de se abrir, mas quando cria vínculo é profundamente leal e protetor. A família, as raízes e a sensação de pertencimento têm peso real nas suas escolhas. A sua sensibilidade percebe detalhes que outros ignoram; basta evitar guardar ressentimentos em silêncio.",
                sunSignText: "Com o Sol em Câncer, o seu propósito está ligado a cuidar, construir um porto seguro e preservar aquilo que tem valor afetivo e histórico. Você lidera melhor pelo acolhimento e pela constância silenciosa do que pela imposição.",
                moonSignText: "A Lua em Câncer (em seu próprio domicílio) confere intuição muito aguçada, memória longa e forte apego ao lar e às pessoas queridas. Suas emoções são profundas e genuínas; quando o ambiente doméstico está em paz, toda a sua vida prospera com fluidez.",
                ascText: "Câncer é um signo de água, cardeal e domicílio da Lua. Imprime memória longa, afeição profunda pela família, apego à terra natal e grande zelo na conservação do lar e do patrimônio.",
                bodyText: "Estatura mediana, com a parte superior do tronco mais larga do que a inferior; rosto redondo e cheio, tez clara e olhos acolhedores.",
                voiceText: "Voz branda, pausada e empática; cabelos castanhos e macios, e semblante tranquilo.",
                gaitText: "Andar sereno, cauteloso e compassado, observando bem o ambiente antes de avançar.",
                healthText: "Governa o peito, o estômago, a digestão e a linfa. O estômago ressente-se facilmente das preocupações domésticas, gerando digestão lenta ou acidez; convém preferir refeições leves e manter a paz no lar."
            },
            "Leão": {
                ar: "al-Asad", elem: "Fogo", mod: "Fixo",
                temperament: "Quente e Seco (Colérico / Ṣafrāwī)",
                practicalQuality: "nobreza de ânimo, lealdade firme e autoridade natural",
                partnerTrait: "calorosa, marcante, orgulhosa e generosa, com forte presença pessoal e desejo de admiração e lealdade mútua",
                ascIntro: "Você transmite presença, confiança e calor humano logo no primeiro contato. Valoriza a palavra empenhada, detesta mesquinharias e gosta de fazer as coisas bem feitas e com orgulho do resultado. O cuidado é não deixar o orgulho ferido falar mais alto quando alguém discorda de você.",
                sunSignText: "Com o Sol em Leão (em seu próprio domicílio), você tem brilho próprio, coração generoso e desejo natural de assumir responsabilidades de destaque. A sua força cresce quando você inspira os outros pelo exemplo e pela lealdade.",
                moonSignText: "A Lua em Leão indica sentimentos calorosos, orgulhosos e fiéis. Você precisa sentir-se admirado e respeitado por quem ama, e retribui com dedicação generosa e proteção ativa.",
                ascText: "Leão é um signo de fogo, fixo e único domicílio do Sol. Confere grandeza de ânimo, lealdade aos amigos, fala segura e desejo natural por lugares de honra e crédito público.",
                bodyText: "Estatura acima da média, corpo forte e bem composto, ombros largos e peito amplo; cabeça grande, olhos firmes e luminosos e tez corada.",
                voiceText: "Voz grave, clara e ressonante, falando com ponderação e autoridade; cabelos fartos.",
                gaitText: "Porte ereto, altivo e digno, caminhando com passo firme e cabeça erguida.",
                healthText: "Governa o coração, as artérias, o dorso e a espinha dorsal. Pede cuidado com excesso de calor, tensões nas costas e sobrecarga sob estresse; exercício moderado e lazer preservam o vigor."
            },
            "Virgem": {
                ar: "al-Sunbula", elem: "Terra", mod: "Mutável",
                temperament: "Frio e Seco (Melancólico / Sawdāwī)",
                practicalQuality: "rigor técnico, método, estudo e discernimento prático",
                partnerTrait: "atenciosa, organizada, inteligente e prestativa, que demonstra afeto por meio do cuidado concreto no dia a dia",
                ascIntro: "Você olha para o mundo com espírito observador, organizado e atento aos detalhes que fazem tudo funcionar. Prefere a clareza e a utilidade prática a promessas exageradas. A sua perícia e senso de responsabilidade inspiram confiança; procure apenas não se cobrar perfeição absoluta o tempo todo.",
                sunSignText: "Com o Sol em Virgem, você realiza-se aperfeiçoando processos, estudando com método e entregando trabalho útil e bem acabado. O seu discernimento separa rapidamente o que funciona do que é perda de tempo.",
                moonSignText: "A Lua em Virgem busca paz emocional na ordem, na rotina saudável e na sensação de dever cumprido. Você demonstra afeto cuidando de detalhes práticos para quem ama, mas precisa cuidar para que a preocupação excessiva não roube o descanso.",
                ascText: "Virgem é um signo de terra, mutável, domicílio e exaltação de Mercúrio. Produz um espírito arguto, prudente, amigo do estudo, da escrita e da boa ordem em todas as coisas.",
                bodyText: "Estatura mediana, corpo esguio, proporcional e bem composto; testa bem modelada, traços finos e olhar atento e observador.",
                voiceText: "Voz clara, precisa e comedida, escolhendo as palavras com exatidão; aparência limpa e bem cuidada.",
                gaitText: "Movimentos precisos, discretos e ordenados, sem gestos excessivos.",
                healthText: "Governa o ventre, os intestinos e a assimilação dos alimentos. O excesso de preocupação afeta diretamente a digestão; pede horários regulares nas refeições, comida simples e pausas mentais."
            },
            "Libra": {
                ar: "al-Mīzān", elem: "Ar", mod: "Cardeal",
                temperament: "Quente e Úmido (Sanguíneo / Damawī)",
                practicalQuality: "equidade, conciliação diplomática e senso de proporção",
                partnerTrait: "educada, diplomática, sociável e de bom gosto, que valoriza o diálogo civilizado e a parceria equilibrada",
                ascIntro: "Você se apresenta com cortesia, diplomacia e senso estético apurado. Prefere resolver impasses pelo diálogo justo a entrar em conflitos bruscos, e valoriza ambientes harmoniosos e parcerias equilibradas. O cuidado é não adiar decisões importantes só para tentar agradar a todos ao mesmo tempo.",
                sunSignText: "Com o Sol em Libra, a sua jornada passa por construir pontes, pesar os dois lados das questões e cultivar relações baseadas em respeito e justiça. Você tem talento natural para negociações, acordos e trabalho em parceria.",
                moonSignText: "A Lua em Libra precisa de paz, diálogo civilizado e beleza ao redor para sentir-se em equilíbrio. Ambientes hostis drenam o seu ânimo; já a companhia de pessoas educadas e afetuosas renova rapidamente as suas forças.",
                ascText: "Libra é um signo de ar, cardeal, domicílio de Vênus e exaltação de Saturno. Dá índole civilizada, amor pela justiça e notável talento para conciliar partes em conflito.",
                bodyText: "Estatura mediana a alta, corpo direito, elegante e muito bem proporcionado; rosto simétrico, tez clara e olhos expressivos.",
                voiceText: "Timbre suave, cortês e harmonioso; sorriso afável e trato urbano que atrai simpatia imediata.",
                gaitText: "Andar composto, leve e equilibrado, mantendo sempre boa postura.",
                healthText: "Governa os rins, a região lombar e a bexiga. Longas horas sentado podem gerar desconforto lombar; beber bastante água e alongar a coluna são cuidados essenciais."
            },
            "Escorpião": {
                ar: "al-ʿAqrab", elem: "Água", mod: "Fixo",
                temperament: "Frio e Úmido com vigor marcial",
                practicalQuality: "firmeza inabalável, reserva estratégica e investigação profunda",
                partnerTrait: "magnética, reservada no início, extremamente leal e de percepção profunda, que não se contenta com vínculos rasos",
                ascIntro: "Você observa muito antes de falar e raramente se deixa enganar por aparências. Tem determinação silenciosa, coragem para atravessar crises e lealdade absoluta com quem conquista a sua confiança. O desafio é não carregar desconfianças antigas por mais tempo do que o necessário.",
                sunSignText: "Com o Sol em Escorpião, você não se contenta com respostas rasas: vai até o fundo das questões, transforma dificuldades em força e atua com foco intenso quando abraça um objetivo.",
                moonSignText: "A Lua em Escorpião vive as emoções com grande profundidade e reserva. Você sente tudo de maneira intensa, protege ferozmente quem ama e precisa de privacidade e confiança genuína para baixar a guarda.",
                ascText: "Escorpião é um signo de água, fixo e domicílio noturno de Marte. Confere ânimo resoluto, mente penetrante, reserva nos planos e grande resistência nos trabalhos difíceis.",
                bodyText: "Corpo forte, denso e resistente, de estatura média; rosto largo ou marcante, sobrancelhas expressivas, pescoço forte e olhar profundo.",
                voiceText: "Voz firme, contida e segura, falando apenas o necessário; cabelos fartos e escuros.",
                gaitText: "Passo firme, silencioso e decidido, demonstrando domínio sobre si mesmo.",
                healthText: "Governa o baixo-ventre, os órgãos reprodutores e as vias de eliminação. Guardar tensões por muito tempo sobrecarrega o organismo; exercício físico regular e alimentação moderada ajudam a manter o equilíbrio."
            },
            "Sagitário": {
                ar: "al-Qaws", elem: "Fogo", mod: "Mutável",
                temperament: "Quente e Seco temperado por Júpiter",
                practicalQuality: "franqueza, nobreza ética, visão ampla e amor pelo saber superior",
                partnerTrait: "franca, otimista, culta e bem-humorada, que traz horizontes amplos, honestidade e desejo de crescer juntos",
                ascIntro: "Você encara a vida com espírito aberto, otimismo e busca por sentido. Valoriza a liberdade, a honestidade direta e o aprendizado que amplia horizontes — seja pelos estudos, pelas viagens ou por boas conversas. O cuidado é apenas dosar a franqueza e não assumir compromissos maiores do que o tempo permite.",
                sunSignText: "Com o Sol em Sagitário, o seu propósito ganha força quando você aprende, ensina, viaja ou defende princípios éticos em que acredita. Você se recupera bem de tropeços porque mantém o olhar voltado para o futuro.",
                moonSignText: "A Lua em Sagitário precisa de espaço, esperança e propósito para sentir-se bem. Rotinas sufocantes incomodam o seu ânimo; já novos aprendizados, metas claras e boa convivência devolvem rapidamente o entusiasmo.",
                ascText: "Sagitário é um signo de fogo, mutável e domicílio diurno de Júpiter. Torna você franco, generoso com os amigos e inclinado a estudos superiores, viagens, ensino ou cargos de confiança.",
                bodyText: "Estatura mediana a alta, corpo forte, direito e bem conformado, com pernas e coxas vigorosas; testa ampla, tez corada ou trigueira e olhar franco.",
                voiceText: "Voz clara, animada e persuasiva, própria de quem ensina ou aconselha; expressão aberta.",
                gaitText: "Passos largos, ágeis e confiantes, com gestos francos e postura direita.",
                healthText: "Governa os quadris, as coxas, o nervo ciático e o fígado. Caminhadas ao ar livre e moderação nos excessos à mesa conservam a sua vitalidade."
            },
            "Capricórnio": {
                ar: "al-Jady", elem: "Terra", mod: "Cardeal",
                temperament: "Frio e Seco (Melancólico / Sawdāwī)",
                practicalQuality: "paciência estratégica, senso de dever, economia e governo seguro",
                partnerTrait: "madura, responsável, reservada e confiável, que leva compromissos a sério e constrói estabilidade no longo prazo",
                ascIntro: "Você transmite seriedade, maturidade e senso de responsabilidade. Não confia em atalhos fáceis: prefere planejar com realismo, trabalhar com disciplina e construir resultados que resistam ao tempo. O cuidado é não carregar o peso do mundo sozinho e permitir-se descansar sem culpa.",
                sunSignText: "Com o Sol em Capricórnio, a sua realização vem da competência comprovada, da autonomia material e da constância no longo prazo. O tempo costuma jogar a seu favor, trazendo respeito e estabilidade crescente.",
                moonSignText: "A Lua em Capricórnio é reservada e prudente no terreno afetivo. Você demonstra cuidado mais por atitudes concretas e proteção prática do que por grandes discursos, sentindo-se seguro quando tem controle sobre os próprios compromissos.",
                ascText: "Capricórnio é um signo de terra, cardeal e domicílio de Saturno. Dá gravidade nos modos, paciência no trabalho, prudência nos conselhos e capacidade para governar negócios difíceis a longo prazo.",
                bodyText: "Estatura média, corpo seco e de ossatura bem marcada; rosto alongado e sério, olhar circunspecto e maduro, ganhando vigor com os anos.",
                voiceText: "Voz sóbria, pausada e ponderada, transmitindo experiência e autoridade.",
                gaitText: "Andar metódico, firme e paciente, sem pressa mas sem deter o passo.",
                healthText: "Governa os joelhos, as articulações, os ossos, os dentes e a pele. Convém aquecer o corpo com exercício moderado e evitar rigidez por excesso de trabalho."
            },
            "Aquário": {
                ar: "al-Dalw", elem: "Ar", mod: "Fixo",
                temperament: "Quente e Úmido com a ponderação de Saturno",
                practicalQuality: "razão clara, constância nos princípios e domínio de sistemas clássicos",
                partnerTrait: "independente, inteligente, companheira e original, que preza amizade verdadeira, respeito à liberdade e afinidade mental",
                ascIntro: "Você combina sociabilidade urbana com pensamento independente. Gosta de compreender como as coisas funcionam, valoriza amizades baseadas em afinidade intelectual e mantém firmeza nos seus princípios. O ponto de atenção é não se apegar demais às próprias opiniões quando a realidade pede flexibilidade.",
                sunSignText: "Com o Sol em Aquário, a sua identidade realiza-se ao unir inteligência lógica, independência e contribuição para projetos coletivos ou sistemas bem estruturados.",
                moonSignText: "A Lua em Aquário busca leveza, espaço pessoal e afinidade de ideias nos vínculos. Você lida com as emoções com certa distância analítica, mas quando cria amizade verdadeira, mostra grande companheirismo e lealdade.",
                ascText: "Aquário é um signo de ar, fixo e domicílio diurno de Saturno. Combina a clareza racional do ar com a profundidade, a memória e o método saturnino.",
                bodyText: "Estatura mediana, corpo forte, compacto e bem feito; fronte ampla e aberta, tez clara e olhar sereno e atento.",
                voiceText: "Voz clara, polida e bem ordenada, excelente para explicar matérias difíceis.",
                gaitText: "Porte direito, calmo e civilizado, aliando gravidade e afabilidade.",
                healthText: "Governa as pernas (canelas e panturrilhas), os tornozelos e a circulação venosa. Caminhadas diárias evitam cansaço nas pernas e má circulação."
            },
            "Peixes": {
                ar: "al-Ḥūt", elem: "Água", mod: "Mutável",
                temperament: "Frio e Úmido (Fleumático / Balghamī)",
                practicalQuality: "conciliação, sabedoria pacífica, empatia e auxílio de aliados",
                partnerTrait: "sensível, empática, afetuosa e acolhedora, que valoriza cumplicidade emocional, paz e ideais compartilhados",
                ascIntro: "Você aborda a vida com empatia, imaginação fértil e disposição pacífica. Percebe com facilidade o clima emocional dos lugares e prefere conquistar espaço pela conciliação e pelo entendimento do que pela força. O cuidado é manter limites claros para não absorver problemas alheios como se fossem seus.",
                sunSignText: "Com o Sol em Peixes, você busca sentido profundo naquilo que faz e tem grande sensibilidade para compreender pessoas e situações. Alterna momentos de convívio afetuoso com a necessidade de recolhimento para recarregar as forças; ter um propósito claro evita dispersão ou fuga da realidade.",
                moonSignText: "A Lua em Peixes traz coração generoso, intuição forte e grande sensibilidade às artes, à fé e ao bem-estar dos outros. Você precisa de ambientes serenos e de boas companhias para preservar a calma emocional.",
                ascText: "Peixes é um signo de água, mutável, domicílio de Júpiter e exaltação de Vênus. Inclina à bondade, à hospitalidade, à fé e ao gosto pelo saber pacífico e pelas artes.",
                bodyText: "Estatura mediana, corpo de formas suaves; rosto amplo, tez clara, cabelos macios e olhos grandes e expressivos.",
                voiceText: "Voz branda, suave e acolhedora; feições pacíficas e trato caridoso.",
                gaitText: "Andar tranquilo e flexível, adaptando-se facilmente aos lugares e pessoas.",
                healthText: "Governa os pés e os humores linfáticos. Há propensão a friagens pelos pés e retenção de líquidos; manter os pés secos e aquecidos e preferir ambientes arejados ajuda bastante."
            }
        },

        houseThemes: {
            1: "identidade pessoal, vitalidade, aparência e iniciativas próprias",
            2: "sustento material, ganhos financeiros, bens móveis e segurança prática",
            3: "comunicação, estudos práticos, escrita, irmãos, vizinhos e pequenas viagens",
            4: "lar, família de origem, raízes, casa própria e patrimônio imóvel",
            5: "alegria, criatividade, prazeres honestos, romances e filhos",
            6: "rotina de trabalho, saúde do corpo, organização diária e serviço útil",
            7: "relacionamento, parcerias duradouras, contratos, acordos e vida a dois",
            8: "recursos compartilhados, bens do cônjuge, heranças e transformações profundas",
            9: "estudos superiores, fé, filosofia de vida, leis e viagens longas",
            10: "carreira, profissão, reputação pública, liderança e legado",
            11: "amizades fiéis, grupos, alianças profissionais e realização de projetos",
            12: "vida interior, privacidade, recolhimento, bastidores e superação de limites ocultos"
        },

        planetInHouseMeanings: {
            "Sol": "traz clareza, protagonismo e desejo de realizar algo respeitável neste setor",
            "Lua": "traz movimento constante, envolvimento emocional e atenção diária aos assuntos desta área",
            "Mercúrio": "coloca inteligência prática, diálogo, estudo e habilidade de organização aqui",
            "Vênus": "suaviza o ambiente e atrai harmonia, boas relações, bom gosto e resultados mais leves",
            "Marte": "traz coragem, energia executiva e pulso firme, pedindo apenas calma para evitar atritos desnecessários",
            "Júpiter": "oferece proteção, crescimento honrado, conselhos sábios e boas oportunidades nesta área",
            "Saturno": "pede paciência, método e compromisso sério, recompensando o esforço contínuo com estabilidade duradoura",
            "Nodo Norte": "amplia e multiplica as oportunidades de crescimento ligadas a este setor",
            "Nodo Sul": "pede discernimento para soltar excessos e concentrar-se no que realmente tem valor aqui"
        },

        planetBodyModifiers: {
            "Sol": "acrescenta porte firme, presença luminosa, rosto mais expressivo e ar de dignidade",
            "Lua": "suaviza as feições, arredonda o contorno do rosto e dá expressão mais receptiva e mutável",
            "Mercúrio": "torna o corpo mais ágil e esguio, com olhar vivo, mãos expressivas e fala pronta",
            "Vênus": "suaviza qualquer aspereza do signo, trazendo harmonia nas proporções, charme natural e trato agradável",
            "Marte": "reforça a energia física, a musculatura e a intensidade do olhar, imprimindo postura mais decidida",
            "Júpiter": "amplia a presença física, dando porte mais nobre, sorriso franco e tendência a constituição mais cheia",
            "Saturno": "traz sobriedade ao semblante, ossatura mais marcada, postura séria e ar de maturidade"
        },

        getSectDetailedProse(isDaySect, solHouse, jupHouse, venHouse, marHouse, satHouse) {
            if (isDaySect) {
                return `<strong>A Seita da Carta:</strong> A sua natividade é <strong>Diurna</strong> (o Sol está acima do horizonte, na Casa ${solHouse}). Na astrologia clássica, isso define quais planetas atuam com maior naturalidade no seu mapa. Os <strong>planetas em seita</strong> são <strong>Sol, Júpiter e Saturno</strong>, que funcionam como os grandes construtores da sua trajetória — com destaque para <strong>Júpiter (Casa ${jupHouse})</strong>, o benéfico mais protetor da carta diurna, trazendo amparo, livramentos e boas recompensas. Já os <strong>planetas fora de seita</strong> são <strong>Lua, Vênus e Marte</strong>: neste cenário, <strong>Marte (Casa ${marHouse})</strong> representa o ponto de maior atrito e exigência de energia, pedindo serenidade e esforço consciente para evitar embates desgastantes nessa área.`;
            }
            return `<strong>A Seita da Carta:</strong> A sua natividade é <strong>Noturna</strong> (o Sol está abaixo do horizonte, na Casa ${solHouse}). Na astrologia clássica, isso mostra quais astros operam com mais fluidez. Os <strong>planetas em seita</strong> são <strong>Lua, Vênus e Marte</strong>, que atuam de modo mais equilibrado e construtivo — com destaque para <strong>Vênus (Casa ${venHouse})</strong>, a fortuna mais benéfica da carta noturna, trazendo proteção, concórdia e facilidade nas conquistas. Já os <strong>planetas fora de seita</strong> são <strong>Sol, Júpiter e Saturno</strong>: aqui, <strong>Saturno (Casa ${satHouse})</strong> tende a representar o ponto de maior exigência e teste de paciência, pedindo método e perseverança para transformar obstáculos em resultados sólidos.`;
        },

        getAlmutenDetailedProse(winnerName, winnerPts, runnerUpName, runnerUpPts, winnerHouse, winnerSign, nomeNativo) {
            const hTheme = this.houseThemes[winnerHouse] || "assuntos centrais da vida";
            const sData = this.signsData[winnerSign] || this.signsData["Touro"];
            return `<strong>O Senhor da Natividade (Almuten Figuris — ${winnerName}):</strong> Entre todos os planetas, <strong>${winnerName}</strong> vence a pontuação geral com <strong>${winnerPts} pontos</strong> (tendo <strong>${runnerUpName}</strong> como segundo em força, com ${runnerUpPts} pontos). Na prática, <strong>${winnerName}</strong> atua como o grande regente e patrono do mapa de <strong>${nomeNativo}</strong>. Posicionado na <strong>Casa ${winnerHouse}</strong> em <strong>${winnerSign}</strong>, ele mostra que a sua capacidade de realização, autoridade e sucesso vital concentra-se em ${hTheme}, conduzida por ${sData.practicalQuality}. É alinhando suas decisões à natureza de ${winnerName} que os seus esforços rendem os frutos mais consistentes.`;
        },

        getQualitiesProse(q) {
            return `
                <p>As três qualidades (Cardeal, Fixo e Mutável) mostram como você inicia projetos, sustenta o esforço e se adapta às mudanças:</p>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-blue-500 block mb-1">${q.Cardeal}% Cardeal (Áries, Câncer, Libra, Capricórnio)</span>
                        <p class="text-xs leading-relaxed">Indica impulso para começar coisas novas, iniciativa direta e vontade de assumir o controle. Quanto maior esta marca, mais você busca movimento e liderança, precisando apenas cuidar para concluir tudo o que inicia.</p>
                    </div>
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-amber-500 block mb-1">${q.Fixo}% Fixo (Touro, Leão, Escorpião, Aquário)</span>
                        <p class="text-xs leading-relaxed">Representa perseverança, foco constante e lealdade às próprias decisões. Uma marca forte aqui garante grande capacidade de construir resultados duradouros, pedindo apenas cuidado contra a teimosia ou rigidez excessiva.</p>
                    </div>
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-emerald-500 block mb-1">${q.Mutável}% Mutável (Gêmeos, Virgem, Sagitário, Peixes)</span>
                        <p class="text-xs leading-relaxed">Mostra flexibilidade, facilidade de adaptação e talento para mediar situações e pessoas. Em destaque, traz versatilidade e rapidez de aprendizado; convém apenas manter metas firmes para não se dispersar.</p>
                    </div>
                </div>
            `;
        },

        getElementsProse(e) {
            return `
                <p>Os quatro elementos revelam a fonte principal da sua motivação no dia a dia — ação, segurança prática, intelecto ou vida emocional:</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-red-500 block mb-1">${e.Fogo}% Fogo (Áries, Leão, Sagitário)</span>
                        <p class="text-xs leading-relaxed">Ligado à coragem, entusiasmo, franqueza e desejo de conquista. Dá energia proativa e confiança para enfrentar desafios, pedindo apenas paciência quando os resultados demoram a aparecer.</p>
                    </div>
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-amber-600 block mb-1">${e.Terra}% Terra (Touro, Virgem, Capricórnio)</span>
                        <p class="text-xs leading-relaxed">Ligado ao pragmatismo, segurança material, paciência e senso de realidade. Permite transformar ideias em realizações concretas e estáveis, cuidando apenas para não se apegar demais à rotina.</p>
                    </div>
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-cyan-500 block mb-1">${e.Ar}% Ar (Gêmeos, Libra, Aquário)</span>
                        <p class="text-xs leading-relaxed">Ligado ao raciocínio claro, comunicação, sociabilidade e liberdade de ideias. Estimula o aprendizado e as conexões humanas, pedindo apenas equilíbrio entre pensar e agir na prática.</p>
                    </div>
                    <div class="p-3 rounded-lg border border-outline-variant bg-subtle/60">
                        <span class="font-bold text-blue-500 block mb-1">${e.Água}% Água (Câncer, Escorpião, Peixes)</span>
                        <p class="text-xs leading-relaxed">Ligado à sensibilidade, intuição, memória afetiva e profundidade emocional. Traz empatia e percepção fina das pessoas, recomendando proteger o equilíbrio emocional de ambientes desgastantes.</p>
                    </div>
                </div>
            `;
        },

        getTemperamentDetailedProse(tempName, tempArr, ascSignName, almutenName, humors = null) {
            const [moist, hot, cold, dry] = tempArr;
            let perfilPratico = "";
            if (tempName.includes("Melancólico-Fleumático") || tempName.includes("Fleumático-Melancólico")) {
                perfilPratico = "Na prática, o equilíbrio entre Melancólico e Fleumático (ambos de natureza Fria) combina profundidade analítica, prudência e memória longa com empatia, calma e boa capacidade de adaptação. Você prefere observar bem antes de agir, evita decisões precipitadas e constrói segurança passo a passo, beneficiando-se de metas claras e movimento físico regular para não se fechar demais nem adiar escolhas importantes.";
            } else if (tempName.includes("Sanguíneo")) {
                perfilPratico = "Na prática, o predomínio Sanguíneo (Quente e Úmido) traduz-se em agilidade mental, boa memória associativa, facilidade de comunicação e disposição para conectar ideias e pessoas. Você tende a aprender depressa e a encontrar soluções criativas, beneficiando-se de disciplina e rotina clara para não desperdiçar energia em excesso de estímulos.";
            } else if (tempName.includes("Colérico")) {
                perfilPratico = "Na prática, o predomínio Colérico (Quente e Seco) confere prontidão de espírito, determinação firme, coragem para tomar a frente e pouca paciência para enrolação. Você entrega resultados com vigor e clareza de propósito, ganhando muito quando equilibra a pressa com momentos de calma e escuta diplomática.";
            } else if (tempName.includes("Fleumático")) {
                perfilPratico = "Na prática, o predomínio Fleumático (Frio e Úmido) revela serenidade, empatia, boa memória e capacidade de manter a calma onde outros se agitam. Você prefere construir sem conflitos desnecessários e adapta-se bem às pessoas, precisando apenas de metas estimulantes e atividade física regular para evitar acomodação.";
            } else {
                perfilPratico = "Na prática, o predomínio Melancólico (Frio e Seco) traz foco profundo, rigor analítico, paciência para tarefas complexas e constância nos compromissos. Você prefere qualidade e solidez a pressa superficial, devendo apenas evitar excesso de autocrítica ou preocupação prolongada.";
            }

            let humorsBlock = "";
            if (humors) {
                const sorted = Object.entries(humors).sort((a, b) => b[1] - a[1]);
                const topHumor = sorted[0];
                const secondHumor = sorted[1];
                const lowestHumor = sorted[sorted.length - 1];
                const isTie = topHumor[1] === secondHumor[1];

                const humorEssence = {
                    "Sanguíneo": "expansão, otimismo e boa disposição para conectar ideias",
                    "Colérico": "iniciativa direta, coragem e poder de decisão",
                    "Melancólico": "foco analítico, cautela e rigor no planejamento",
                    "Fleumático": "calma, empatia e estabilidade emocional"
                };

                const destaqueTxt = isTie
                    ? `<strong>Na sua natividade</strong>, há um equilíbrio direto na liderança entre os humores <strong>${topHumor[0]} (${topHumor[1]}%)</strong> e <strong>${secondHumor[0]} (${secondHumor[1]}%)</strong>. Isso forma um temperamento composto em que ${humorEssence[topHumor[0]]} caminha lado a lado com ${humorEssence[secondHumor[0]]}.`
                    : `<strong>Na sua natividade</strong>, a maior força pertence ao humor <strong>${topHumor[0]} (${topHumor[1]}%)</strong> — que imprime ${humorEssence[topHumor[0]]} como marca principal —, sustentado pelo apoio secundário do humor <strong>${secondHumor[0]} (${secondHumor[1]}%)</strong>.`;

                const balanceNote = lowestHumor[1] <= 15
                    ? ` Já o humor <strong>${lowestHumor[0]} (${lowestHumor[1]}%)</strong> aparece de forma mais discreta, indicando ${humorEssence[lowestHumor[0]]} para equilibrar a rotina.`
                    : ` A presença distribuída dos demais humores oferece boa margem de adaptação diante das diferentes fases da vida.`;

                humorsBlock = `
                    <p><strong>Os quatro humores:</strong> Na tradição astrológica, as quatro qualidades elementares combinam-se em quatro humores que governam a disposição do corpo, o ritmo da mente e a maneira como você responde às circunstâncias. O humor <strong>Sanguíneo (${humors.Sanguíneo}%)</strong> (Quente e Úmido) está ligado à vitalidade expansiva, à curiosidade, ao bom humor e à facilidade de comunicação; o <strong>Colérico (${humors.Colérico}%)</strong> (Quente e Seco) expressa prontidão para agir, firmeza de vontade, coragem diante de disputas e foco em resultados; o <strong>Melancólico (${humors.Melancólico}%)</strong> (Frio e Seco) manifesta-se como profundidade reflexiva, senso crítico apurado, organização realista e constância nos compromissos; e o <strong>Fleumático (${humors.Fleumático}%)</strong> (Frio e Úmido) traduz serenidade, memória longa, diplomacia conciliadora e paciência diante do tempo. ${destaqueTxt}${balanceNote}</p>
                `;
            }

            return `
                <p><strong>Como isso aparece no dia a dia:</strong> ${perfilPratico}</p>
                ${humorsBlock}
                <p><strong>O balanço das quatro qualidades:</strong> O <strong>Calor (${hot} pts)</strong> dá iniciativa, coragem e movimento ativo; a <strong>Umidade (${moist} pts)</strong> confere flexibilidade, sociabilidade e facilidade para conciliar e absorver conhecimento; o <strong>Frio (${cold} pts)</strong> traz ponderação, paciência e calma antes de julgar; e a <strong>Secura (${dry} pts)</strong> imprime foco, critério técnico e firmeza nas determinações. Combinado à base do Ascendente em <strong>${ascSignName}</strong> e ao governo de <strong>${almutenName}</strong>, este temperamento constitui a forma de percepção e reação à vida.</p>
            `;
        },

        getFortunaDetailedProse(fortunaObj, fortunaHouseNum, lordName, lordHouseNum, lordSignName) {
            const fTheme = this.houseThemes[fortunaHouseNum] || "assuntos práticos da vida";
            const lTheme = this.houseThemes[lordHouseNum] || "recursos pessoais";
            const sameHouse = (fortunaHouseNum === lordHouseNum);

            const lordLink = sameHouse
                ? `Como o seu regente (<strong>${lordName}</strong>) está na própria <strong>Casa ${lordHouseNum}</strong> em ${lordSignName}, a sua prosperidade e proteção prática fortalecem-se de forma direta e autônoma sempre que você investe energia nesta área.`
                : `Sendo regido por <strong>${lordName}</strong> (posicionado na <strong>Casa ${lordHouseNum}</strong> em ${lordSignName}), a sua sorte material e o seu sustento são ativados quando você coloca os assuntos da <strong>Casa ${fortunaHouseNum}</strong> em movimento para alimentar ${lTheme}.`;

            return `
                <p><strong>${String(fortunaObj.degree).padStart(2, '0')}°${String(fortunaObj.minute).padStart(2, '0')}' de ${fortunaObj.signName} (${fortunaObj.signSymbol}) — Casa ${fortunaHouseNum}:</strong> Na tradição árabe, o Lote da Fortuna (<em>Sahm al-Saʿāda</em>) indica a sua âncora material, a vitalidade do corpo, a sorte prática e as circunstâncias concretas que sustentam o seu patrimônio.</p>
                <p>Cair na <strong>Casa ${fortunaHouseNum}</strong> direciona a sua base de prosperidade diretamente para <strong>${fTheme}</strong>. ${lordLink}</p>
            `;
        },

        getPartnerProfileProse(dscSignName, dscRulerName, dscRulerSignName, dscRulerHouseNum, venSignName, venHouseNum, isDscRulerRetro, house7Planets = []) {
            const dscData = this.signsData[dscSignName] || this.signsData["Touro"];
            const rulerSignData = this.signsData[dscRulerSignName] || this.signsData["Leão"];
            const rulerHouseTheme = this.houseThemes[dscRulerHouseNum] || "projetos de vida";
            const venHouseTheme = this.houseThemes[venHouseNum] || "convivência diária";
            const retroNote = isDscRulerRetro
                ? " Como o regente da Casa VII encontra-se retrógrado, a consolidação de uma união definitiva tende a pedir mais maturação, paciência ou até reencontros significativos que amadurecem com o tempo."
                : "";

            const hasNode7 = house7Planets.some(p => p.name === "Nodo Norte");
            const nodeNote = hasNode7
                ? " A presença do <strong>Nodo Norte (Cabeça do Dragão)</strong> na Casa VII amplia a busca pelo outro e pode aproximar pessoas marcantes, de contextos diferentes ou com forte poder de transformar a sua visão de mundo."
                : "";

            return `
                <p><strong>Perfil e Características da Parceria Amorosa:</strong> Com a cúspide da Sétima Casa em <strong>${dscSignName}</strong>, você tende a atrair uma pessoa <strong>${dscData.partnerTrait}</strong>. Observando o regente da parceria — <strong>${dscRulerName} em ${dscRulerSignName}</strong> — acrescenta-se a esse perfil um temperamento marcado por ${rulerSignData.practicalQuality}, mostrando alguém com personalidade definida e presença clara na relação.${nodeNote}</p>
                <p>Por estar <strong>${dscRulerName} na Casa ${dscRulerHouseNum}</strong>, essa parceria tende a ter impacto direto sobre ${rulerHouseTheme}, sendo frequentemente através deste ambiente ou propósito em comum que o vínculo ganha força e estabilidade. A posição de <strong>Vênus em ${venSignName} (Casa ${venHouseNum})</strong> reforça que o afeto floresce melhor quando há respeito, admiração mútua e compatibilidade de valores no dia a dia.${retroNote}</p>
            `;
        },

        getCareerDetailedProse(mcSignName, mcRulerName, mcRulerSignName, mcRulerHouseNum, merSignName, merHouseNum, venSignName, venHouseNum, marSignName, marHouseNum, almutenName) {
            const profByPlanet = {
                "Mercúrio": "análise de dados, sistemas e tecnologia, administração, escrita técnica, ensino, contabilidade, pesquisa, comércio especializado e mediação de informações",
                "Vênus": "design, arquitetura, comunicação diplomática, relações públicas, curadoria, artes, consultoria estética ou funções que exigem conciliação e bom trato social",
                "Marte": "engenharia, operações estratégicas, logística, gestão de crises, segurança, liderança executiva ou atividades técnicas que demandam decisão rápida e pulso firme",
                "Júpiter": "direito, magistratura, ensino superior, gestão pública, consultoria financeira ou institucional, administração de grandes recursos e cargos de conselho",
                "Saturno": "administração pública, auditoria, planejamento de longo prazo, engenharia estrutural, gestão patrimonial, história, arquivos e sistemas de alto rigor técnico",
                "Sol": "direção institucional, coordenação de equipes, cargos de confiança, liderança de projetos estratégicos e funções de representação e autoridade",
                "Lua": "atendimento ao público, gestão de serviços cotidianos, logística de suprimentos, saúde, nutrição e atividades voltadas ao cuidado e bem-estar coletivo"
            };

            const mcData = this.signsData[mcSignName] || this.signsData["Virgem"];
            const mcRulerSignData = this.signsData[mcRulerSignName] || this.signsData["Virgem"];
            const mcRulerTheme = this.houseThemes[mcRulerHouseNum] || "projetos de longo prazo";

            const isSameSignificator = (mcRulerName === almutenName);
            const vocationCore = isSameSignificator
                ? `a autoridade concentrada em <strong>${mcRulerName}</strong> — que acumula a regência da Décima Casa e o governo geral do mapa — aponta inclinação clara para áreas ligadas a ${profByPlanet[mcRulerName] || "ofícios de perícia e organização"}`
                : `a aliança entre <strong>${mcRulerName}</strong> (${profByPlanet[mcRulerName] || "ofícios de perícia"}) e <strong>${almutenName}</strong> (${profByPlanet[almutenName] || "funções de estrutura e método"}) aponta forte aptidão para unir essas duas frentes em uma atuação versátil e respeitada`;

            const houseBridge = (mcRulerHouseNum === 10)
                ? `Como o regente da profissão (<strong>${mcRulerName}</strong>) está instalado na própria <strong>Casa 10</strong> em ${mcRulerSignName}, você possui autonomia natural para construir reputação pelo próprio mérito, destacando-se onde há espaço para exercer ${mcRulerSignData.practicalQuality}.`
                : `Como o regente da profissão (<strong>${mcRulerName}</strong>) atua a partir da <strong>Casa ${mcRulerHouseNum}</strong> em ${mcRulerSignName}, o seu crescimento profissional ganha tração quando você conecta o seu ofício a <strong>${mcRulerTheme}</strong>, aplicando ${mcRulerSignData.practicalQuality} no dia a dia.`;

            const actionTriad = `No ritmo prático do trabalho, os três planetas clássicos da ação mostram como você executa o que planeja: <strong>Mercúrio em ${merSignName} (Casa ${merHouseNum})</strong> orienta o raciocínio e a comunicação profissional; <strong>Vênus em ${venSignName} (Casa ${venHouseNum})</strong> define o estilo de convivência e negociação; e <strong>Marte em ${marSignName} (Casa ${marHouseNum})</strong> mostra onde você coloca energia combativa para vencer obstáculos.`;

            return `
                <p><strong>Vocação e Natureza do Ofício:</strong> Na tradição clássica — de Al-Bīrūnī e Abū Maʿshar à delineação da Décima Casa —, a vocação não se lê apenas pelo desejo passageiro, mas pelos planetas que governam o Meio do Céu (<strong>${mcSignName}</strong>, marcado por ${mcData.practicalQuality}), o seu regente e o Almuten da natividade. No seu mapa, ${vocationCore}.</p>
                <p>${houseBridge} ${actionTriad}</p>
            `;
        },

        getFamilyProse(icSignName, icRulerName, icRulerSignName, icRulerHouseNum, house4Planets, solHouseNum, satHouseNum, luaHouseNum, venHouseNum, almutenName) {
            const icData = this.signsData[icSignName] || this.signsData["Leão"];
            const rulerHouseTheme = this.houseThemes[icRulerHouseNum] || "outras áreas importantes da vida";

            let occText = `Sem planetas dentro da Quarta Casa, a dinâmica do lar e das raízes familiares reflete principalmente a serenidade ou os desafios vividos por <strong>${icRulerName} na Casa ${icRulerHouseNum}</strong>.`;
            if (house4Planets && house4Planets.length > 0) {
                const details = house4Planets.map(p => `<strong>${p.name}${p.isRetrograde ? ' (R)' : ''}</strong> (${this.planetInHouseMeanings[p.name] || 'atua fortemente no lar'})`).join(" e ");
                occText = `A presença de ${details} na Quarta Casa torna o ambiente familiar um espaço bastante vivo e marcante na sua história, pedindo sabedoria para canalizar essa energia em favor da união e da segurança doméstica.`;
            }

            const hasMarsIn4 = house4Planets && house4Planets.some(p => p.name === "Marte");
            const woundsAndGrowth = hasMarsIn4
                ? `<strong>Raízes, Memórias do Passado e Amadurecimento Pessoal:</strong> Com Marte posicionado na Quarta Casa em ${icSignName}, as vivências da infância e do ambiente doméstico podem ter trazido momentos de tensão, cobrança por autonomia ou necessidade de defender o próprio espaço emocional desde cedo. Quando essas memórias ficam guardadas sem diálogo, podem gerar autodefesa excessiva ou impaciência dentro de casa. O caminho de evolução mostrado pelo seu mapa consiste em transformar essa força combativa em proteção madura: usar a disciplina de <strong>${almutenName}</strong> e a clareza de <strong>${icRulerName}</strong> (na Casa ${icRulerHouseNum}) para construir um lar próprio mais sereno, onde a firmeza caminha junto com o acolhimento.`
                : `<strong>Raízes, Memórias do Passado e Amadurecimento Pessoal:</strong> As marcas da história familiar (Casa IV em ${icSignName}) moldam a forma como você busca segurança emocional hoje. Mesmo quando houve exigências, distâncias ou responsabilidades precoces ligadas aos pais e à origem, o seu mapa mostra que o passado não é uma prisão, mas um alicerce de experiência. Ao integrar as lições de <strong>${icRulerName}</strong> (na Casa ${icRulerHouseNum}) com os talentos do seu regente geral (<strong>${almutenName}</strong>), você conquista autonomia emocional para preservar o que há de sólido nas suas raízes e renovar o que precisa de leveza.`;

            return `
                <h4 class="font-bold text-base text-blue-500 mt-2">Questões Familiares e Raízes (Casa IV em ${icSignName})</h4>
                <p>A Quarta Casa revela o clima do lar, os laços com os pais, as raízes de origem e a construção do seu patrimônio imóvel. Com <strong>${icSignName}</strong> nesta posição, a vida familiar tende a ser conduzida com ${icData.practicalQuality}. O regente desta casa é <strong>${icRulerName}</strong>, situado na <strong>Casa ${icRulerHouseNum}</strong> em <strong>${icRulerSignName}</strong>, ligando as suas raízes familiares diretamente a ${rulerHouseTheme}.</p>
                <p>${occText}</p>
                <p>${woundsAndGrowth}</p>
            `;
        },

        getHealthFixedStarsProse(starContacts, ascRulerName, hylegName, house6RulerName) {
            if (!Array.isArray(starContacts) || starContacts.length === 0) {
                return `
                    <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant text-xs leading-relaxed avoid-break">
                        <span class="font-bold uppercase tracking-wider text-amber-500 block mb-1">Estrelas Fixas e o Corpo Físico</span>
                        <p>Na medicina astrológica medieval, as estrelas fixas influenciam a saúde física apenas quando fazem conjunção estreita com pontos ligados ao organismo (Ascendente, seu regente, Hyleg, Lua ou Casa 6). Neste mapa, não há estrelas fixas tocando diretamente esses pontos vitais — o que preserva o corpo de interferências estelares abruptas.</p>
                    </div>
                `;
            }

            const bodilyTargets = new Set(["ASC", "Lua", ascRulerName, house6RulerName]);
            if (hylegName) {
                bodilyTargets.add(hylegName === "Ascendente" ? "ASC" : hylegName);
            }

            const healthStars = starContacts.filter(st => bodilyTargets.has(st.bodyName) || st.houseNum === 6);

            if (healthStars.length === 0) {
                return `
                    <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant text-xs leading-relaxed avoid-break">
                        <span class="font-bold uppercase tracking-wider text-amber-500 block mb-1">Estrelas Fixas e o Corpo Físico</span>
                        <p>Na tradição clássica, as estrelas fixas só recaem sobre a saúde quando tocam diretamente o Ascendente, o seu regente, o Hyleg, a Lua ou a Casa 6. Como as estrelas fixas do seu mapa atuam em outras áreas, a influência delas volta-se sobretudo para acontecimentos, projetos e reputação — sem pesar diretamente sobre a constituição física.</p>
                    </div>
                `;
            }

            const itemsHtml = healthStars.map(st => {
                const natLower = (st.nature || "").toLowerCase();
                let bodilyEffect = "imprime uma marca particular sobre o ritmo físico e a vitalidade, pedindo atenção equilibrada à rotina";
                if (natLower.includes("vênus") || natLower.includes("júpiter")) {
                    if (!natLower.includes("marte") && !natLower.includes("saturno")) {
                        bodilyEffect = "atua como fator de proteção e resiliência física, favorecendo boa recuperação e estabilidade orgânica";
                    } else {
                        bodilyEffect = "combina vigor e capacidade de recuperação com intensidade física, pedindo moderação para não exceder os limites do corpo";
                    }
                } else if (natLower.includes("marte") || natLower.includes("saturno")) {
                    bodilyEffect = "na medicina tradicional, estrelas de natureza marcial ou saturnina ligadas a pontos vitais pedem prevenção contra inflamações, excesso de tensão, cansaço ocular ou desgaste por esforço excessivo";
                }

                return `<li><strong>${st.starName}</strong> em conjunção com <strong>${st.bodyName}</strong> (orbe ${st.orbText}, Casa ${st.houseNum}): de natureza <em>${st.nature}</em>, ${bodilyEffect}.</li>`;
            }).join('');

            return `
                <div class="p-4 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-1.5 avoid-break">
                    <span class="text-xs font-bold uppercase tracking-wider text-amber-500">Influência das Estrelas Fixas no Corpo e na Saúde</span>
                    <p class="text-xs leading-relaxed">Quando uma estrela fixa toca de perto um ponto vital do organismo (Ascendente, seu regente, Hyleg, Lua ou Casa 6), ela acrescenta uma tonalidade específica à constituição física:</p>
                    <ul class="list-disc pl-5 text-xs leading-relaxed flex flex-col gap-1">${itemsHtml}</ul>
                </div>
            `;
        },

        getHealthHabitsProse(tempName, ascSignName, h6SignName) {
            let dietAndHabits = "";
            let principleNote = "";

            if (tempName.includes("Melancólico-Fleumático") || tempName.includes("Fleumático-Melancólico")) {
                principleNote = "Como o seu temperamento reúne dois humores de natureza Fria (Melancólico e Fleumático), o segredo clássico da vitalidade está em cultivar calor suave, movimento constante e boa digestão.";
                dietAndHabits = `
                    <li><strong>Alimentação Morna e Nutritiva:</strong> Dê preferência a pratos bem preparados e servidos mornos (sopas, legumes assados, grãos, proteínas leves e temperos digestivos suaves como gengibre, alecrim e canela), evitando excesso de comidas muito frias, geladas ou pesadas à noite.</li>
                    <li><strong>Movimento Regular para Ativar o Calor Vital:</strong> Caminhadas em bom ritmo, musculação moderada ou natação estimulam a circulação, combatem a rigidez articular e evitam tanto o cansaço mental quanto a retenção de líquidos.</li>
                    <li><strong>Pausa Emocional e Clareza de Rotina:</strong> Reservar momentos de lazer leve, exposição moderada ao sol da manhã e boa higiene do sono ajuda a dissolver preocupações silenciosas antes que elas afetem o estômago ou o vigor diário.</li>
                `;
            } else if (tempName.includes("Sanguíneo")) {
                principleNote = "Como o seu temperamento tem predomínio Quente e Úmido (Sanguíneo), a medicina clássica recomenda manter leveza, moderação à mesa e constância nos horários para evitar sobrecarga por excesso de estímulos.";
                dietAndHabits = `
                    <li><strong>Alimentação Leve e Equilibrada:</strong> Prefira refeições frescas, naturais e fracionadas em horários regulares — verduras, frutas, proteínas magras e boa hidratação —, moderando excessos de açúcar, massas pesadas, frituras e bebidas muito estimulantes.</li>
                    <li><strong>Práticas Físicas Arejadas:</strong> Atividades aeróbicas moderadas (caminhada ao ar livre, ciclismo, corrida leve ou natação) ajudam a circular o calor vital, descarregar a inquietação mental e manter o peso equilibrado.</li>
                    <li><strong>Higiene do Sono e Foco Mental:</strong> Desacelerar o ritmo e reduzir telas ou leituras intensas cerca de 40 minutos antes de deitar protege o sistema nervoso e garante sono verdadeiramente reparador.</li>
                `;
            } else if (tempName.includes("Colérico")) {
                principleNote = "Como o seu temperamento tem predomínio Quente e Seco (Colérico), o equilíbrio vem de refrescar o organismo, manter boa hidratação e dosar a intensidade física e mental.";
                dietAndHabits = `
                    <li><strong>Alimentação Refrescante e Hidratante:</strong> Priorize frutas frescas, folhas verdes, água pura em abundância e preparos simples, moderando excesso de cafeína, pimentas fortes, frituras, álcool e alimentos muito salgados ou secos.</li>
                    <li><strong>Exercício com Medida e Recuperação:</strong> Práticas físicas regulares canalizam muito bem a energia executiva, desde que acompanhadas de alongamento e descanso adequado para evitar inflamações ou desgaste muscular.</li>
                    <li><strong>Ritmo e Serenidade Diária:</strong> Intercalar blocos de trabalho intenso com pausas breves de respiração ou caminhada reduz a tensão acumulada e preserva a lucidez nas decisões.</li>
                `;
            } else if (tempName.includes("Fleumático")) {
                principleNote = "Como o seu temperamento tem predomínio Frio e Úmido (Fleumático), a vitalidade cresce quando você aquece o metabolismo, evita a estagnação e mantém o corpo em movimento.";
                dietAndHabits = `
                    <li><strong>Alimentação Morna e Digestiva:</strong> Prefira refeições cozidas e mornas, temperos aromáticos suaves (gengibre, cúrcuma, alecrim, erva-doce) e jantares mais leves, reduzindo o excesso de laticínios frios, doces refinados e bebidas geladas.</li>
                    <li><strong>Práticas Físicas Estimulantes:</strong> Exercícios constantes que ativem a circulação e elevem levemente a temperatura corporal (caminhada vigorosa, treino de força moderado, dança ou bicicleta) combatem a lentidão metabólica e a retenção de líquidos.</li>
                    <li><strong>Ambiente Arejado e Proteção Térmica:</strong> Buscar luz solar pela manhã, manter os ambientes ventilados e proteger os pés e a garganta contra friagens fortalece a resistência natural do organismo.</li>
                `;
            } else {
                principleNote = "Como o seu temperamento tem predomínio Frio e Seco (Melancólico), a tradição orienta nutrir o corpo com calor úmido, hidratação constante e pausas que aliviem a autocobrança.";
                dietAndHabits = `
                    <li><strong>Alimentação Nutritiva, Morna e Hidratante:</strong> Dê preferência a pratos mornos, caldos nutritivos, azeite de boa qualidade, frutas maduras e boa ingestão de água ao longo do dia, evitando jejuns prolongados e alimentos excessivamente secos ou ultraprocessados.</li>
                    <li><strong>Flexibilidade e Cuidado Articular:</strong> Caminhadas regulares, alongamento e exercícios de mobilidade mantêm ossos, articulações e coluna soltos, prevenindo rigidez por longas horas de concentração.</li>
                    <li><strong>Descanso, Convívio e Leveza:</strong> Programar pausas reais de descanso e momentos agradáveis de convívio impede que o excesso de responsabilidade ou preocupação prolongada sobrecarregue a digestão e o sono.</li>
                `;
            }

            return `
                <div class="p-4 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-2 avoid-break">
                    <span class="text-xs font-bold uppercase tracking-wider text-emerald-500">Recomendações de Alimentação, Práticas e Hábitos Saudáveis</span>
                    <p class="text-xs leading-relaxed">Na medicina astrológica, conserva-se a saúde equilibrando o temperamento natal (<strong>${tempName}</strong>) e cuidando preventivamente dos setores sensíveis do Ascendente (<strong>${ascSignName}</strong>) e da Sexta Casa (<strong>${h6SignName}</strong>). ${principleNote}</p>
                    <ul class="list-disc pl-5 text-xs leading-relaxed flex flex-col gap-1.5">
                        ${dietAndHabits}
                    </ul>
                </div>
            `;
        },

        getBodySynthesisProse(ascSignName, ascRulerName, ascRulerSignName, ascRulerCond, ascModifiers) {
            const ascData = this.signsData[ascSignName] || this.signsData["Touro"];
            const rulerSignData = this.signsData[ascRulerSignName] || this.signsData["Aquário"];
            const rulerMod = this.planetBodyModifiers[ascRulerName] || "refina as características de base";

            const bodyLower = ascData.bodyText.charAt(0).toLowerCase() + ascData.bodyText.slice(1);
            const voiceLower = ascData.voiceText.charAt(0).toLowerCase() + ascData.voiceText.slice(1);

            const modifiersSentences = [];
            if (ascModifiers.inHouse1 && ascModifiers.inHouse1.length > 0) {
                const pList = ascModifiers.inHouse1
                    .map(p => `<strong>${p.name}</strong> (${this.planetBodyModifiers[p.name] || "imprime traços marcantes na aparência"})`)
                    .join(" e ");
                modifiersSentences.push(`A presença direta de ${pList} na Primeira Casa personaliza visivelmente essa base, tornando o semblante e o porte ainda mais expressivos.`);
            }

            if (ascModifiers.aspectingAsc && ascModifiers.aspectingAsc.length > 0) {
                const aList = ascModifiers.aspectingAsc
                    .slice(0, 3)
                    .map(a => `<strong>${a.name}</strong> (${a.aspectName} a partir de ${a.signName})`)
                    .join(", ");
                modifiersSentences.push(`O Ascendente recebe ainda o testemunho de ${aList}, que acrescenta nuances sutis à expressão do rosto, ao olhar e à forma como você ocupa os ambientes.`);
            }

            if (ascRulerCond && ascRulerName !== "Sol") {
                const phaseNote = ascRulerCond.isOriental
                    ? `Estando <strong>${ascRulerName} Oriental ao Sol</strong> (nascendo antes dele), a constituição tende a ganhar mais verticalidade, leveza nos contornos e postura mais ereta.`
                    : `Estando <strong>${ascRulerName} Ocidental ao Sol</strong> (pondo-se depois dele), a compleição tende a mostrar proporções mais compactas, harmoniosas e comedidas.`;
                modifiersSentences.push(phaseNote);
            }

            return `
                <p><strong>Regra Clássica da Fisionomia:</strong> Na astrologia tradicional, a aparência física e a primeira impressão não são julgadas pelo signo solar, mas pelo <strong>Ascendente</strong> — sempre em harmonia com a herança genética familiar. A partir dessa matriz inicial, o planeta que governa o Ascendente, os astros presentes na Casa 1 e os aspectos exatos ao horizonte refinam o porte, o rosto e os gestos.</p>
                <p><strong>O Ascendente como base (${ascSignName}) e seu Regente (${ascRulerName} em ${ascRulerSignName}):</strong> O Ascendente em <strong>${ascSignName}</strong> desenha a estrutura principal do corpo: ${bodyLower} Sobre essa base, atua o regente do corpo — <strong>${ascRulerName} em ${ascRulerSignName}</strong> (elemento ${rulerSignData.elem}) — que ${rulerMod}, ajustando o conjunto com uma tonalidade de ${rulerSignData.practicalQuality}. ${modifiersSentences.join(" ")} Na expressão cotidiana, nota-se ${voiceLower} ${ascData.gaitText}</p>
            `;
        },

        getDodecatemoriaMeaning(pointName, origSign, twelfthSign, twelfthRuler, rulerHouseNum) {
            const tData = this.signsData[twelfthSign] || this.signsData["Touro"];
            const hTheme = this.houseThemes[rulerHouseNum] || "assuntos importantes do mapa";
            if (origSign === twelfthSign) {
                return `Pureza de expressão: ${pointName} mantém a natureza integral de ${origSign}, reforçando ${tData.practicalQuality} e ligando-se diretamente a ${hTheme} (Casa ${rulerHouseNum}, onde está ${twelfthRuler}).`;
            }
            return `Sob a superfície de ${origSign}, ${pointName} guarda uma tonalidade interna de <strong>${twelfthSign}</strong> (${tData.practicalQuality}), conectando discretamente este ponto a ${hTheme} (Casa ${rulerHouseNum}, por meio de ${twelfthRuler}).`;
        },

        getFixedStarConjunctionReading(star, bodyName, houseNum, isPartile = false) {
            const shortStar = star.name.split(' (')[0];
            const hTheme = this.houseThemes[houseNum] || "assuntos centrais da vida";
            const hFocus = hTheme.split(',')[0];

            const pointRole = {
                "Sol": {
                    label: "o Sol",
                    domain: "o propósito de vida, a vitalidade, a honra e a autoridade pessoal",
                    verb: "imprime brilho, protagonismo e projeção pública sobre"
                },
                "Lua": {
                    label: "a Lua",
                    domain: "o temperamento emocional, a memória, o corpo físico e o ritmo cotidiano",
                    verb: "molda os instintos, a sensibilidade e a fortuna prática em"
                },
                "Mercúrio": {
                    label: "Mercúrio",
                    domain: "o raciocínio, a escrita, os estudos, a fala e a habilidade de negociação",
                    verb: "aguça a inteligência, o discernimento e a expressão intelectual em"
                },
                "Vênus": {
                    label: "Vênus",
                    domain: "os afetos, a diplomacia, o bom gosto, as alianças e a harmonia social",
                    verb: "refina o trato social, o magnetismo e os vínculos construídos em"
                },
                "Marte": {
                    label: "Marte",
                    domain: "a coragem, a iniciativa executiva, a defesa de limites e o vigor físico",
                    verb: "intensifica a determinação, o impulso de ação e a capacidade de enfrentamento em"
                },
                "Júpiter": {
                    label: "Júpiter",
                    domain: "a sabedoria ética, o crescimento honrado, a proteção e a visão de longo prazo",
                    verb: "amplia as oportunidades, o prestígio e a proteção natural sobre"
                },
                "Saturno": {
                    label: "Saturno",
                    domain: "a disciplina, a paciência, a responsabilidade e a construção de estruturas duradouras",
                    verb: "dá peso, seriedade e exigência de amadurecimento aos assuntos de"
                },
                "ASC": {
                    label: "o Ascendente",
                    domain: "a postura diante do mundo, a primeira impressão, o porte físico e o rumo pessoal",
                    verb: "marca diretamente a identidade, o caráter e a forma de agir em"
                },
                "MC": {
                    label: "o Meio do Céu",
                    domain: "a vocação, a carreira, a reputação pública e o legado profissional",
                    verb: "eleva a visibilidade, a ambição e o reconhecimento público ligados a"
                },
                "DSC": {
                    label: "o Descendente",
                    domain: "os relacionamentos, o casamento, as parcerias duradouras e os acordos",
                    verb: "atrai encontros marcantes e define o tom das alianças em"
                },
                "IC": {
                    label: "o Fundo do Céu",
                    domain: "as raízes familiares, o lar, a história de origem e o patrimônio imóvel",
                    verb: "atua de forma profunda sobre a base doméstica e a herança familiar em"
                },
                "Lote da Fortuna": {
                    label: "o Lote da Fortuna",
                    domain: "o sustento material, a sorte prática, a saúde e as circunstâncias concretas",
                    verb: "potencializa os recursos, a estabilidade e os ganhos ligados a"
                },
                "Lote do Espírito": {
                    label: "o Lote do Espírito",
                    domain: "a vontade consciente, a direção vocacional e as escolhas de propósito",
                    verb: "orienta a mente, o sentido de missão e as iniciativas voltadas para"
                }
            };

            const pInfo = pointRole[bodyName] || {
                label: bodyName,
                domain: "os assuntos governados por este ponto natal",
                verb: "projeta sua influência diretamente sobre"
            };

            // Combinações clássicas de destaque (Estrela + Planeta/Ângulo específico)
            const specificCombos = {
                "Aldebaran-Lua": "Unir esta Estrela Real à Lua confere coragem emocional, eloquência marcante e grande capacidade de prosperar pelo próprio mérito. Em contrapartida, pede integridade absoluta e calma diante de pressões, pois decisões tomadas por orgulho ou impaciência podem desgastar o que foi construído.",
                "Aldebaran-Sol": "A conjunção de Aldebaran com o Sol é um testemunho clássico de liderança firme, determinação e potencial de destaque público. O sucesso tende a ser sólido quando sustentado por retidão de caráter e palavra honrada.",
                "Aldebaran-ASC": "Imprime presença marcante, franqueza e coragem para abrir caminhos próprios, atraindo posições de responsabilidade que testam a firmeza moral.",
                "Aldebaran-MC": "Promete ascensão profissional por mérito e firmeza de comando, favorecendo cargos de liderança desde que haja ética rigorosa nas decisões.",
                "Regulus-Sol": "A Estrela dos Reis sobre o Sol confere grandeza de ânimo, magnetismo natural e potencial de alcançar posições de honra e autoridade. A advertência tradicional é clara: a vitória permanece duradoura enquanto se evita a vingança e o orgulho desmedido.",
                "Regulus-MC": "Um dos testemunhos mais célebres de projeção na carreira e respeito público, elevando o nativo a funções de liderança ou confiança — sempre protegido pela generosidade e pelo senso de justiça.",
                "Regulus-ASC": "Traz porte nobre, confiança e espírito de comando, inclinando você a buscar realizações dignas e a defender seus princípios com firmeza.",
                "Antares-Marte": "Concentra coragem estratégica, vigor incomum e resistência em momentos de crise. Por unir duas forças intensas de natureza marcial, o segredo do êxito está em usar essa energia com autocontrole e estratégia, evitando disputas desnecessárias.",
                "Antares-Sol": "Confere ambição forte, ousadia e capacidade de superar cenários competitivos, pedindo equilíbrio emocional para não transformar determinação em obsessão.",
                "Spica-Vênus": "Combinação altamente afortunada: traz refinamento, carisma sereno, proteção nos vínculos afetivos e facilidade para atrair boas alianças e prosperidade com leveza.",
                "Spica-Mercúrio": "Favorece brilho intelectual, escrita elegante, bom julgamento e reconhecimento em estudos, ciências, ensino ou negociações.",
                "Spica-Sol": "Derrama proteção notável sobre o propósito de vida, facilitando o reconhecimento honrado, a boa reputação e o apoio de pessoas benévolas.",
                "Spica-Lua": "Abençoa a sensibilidade, a intuição e a vida prática, trazendo alívio em fases difíceis e habilidade para prosperar sem perder a serenidade.",
                "Sirius-Sol": "A estrela mais brilhante do céu junto ao Sol amplia o alcance das suas obras: o esforço dedicado tende a render prestígio, lealdade de aliados e projeção acima do comum.",
                "Sirius-Júpiter": "Aliança rara de expansão e integridade, favorecendo sucesso em estudos superiores, gestão, viagens ou funções de conselho e autoridade.",
                "Procyon-Lua": "Acelera a resposta emocional e a agilidade para aproveitar oportunidades que surgem de repente. Como o ganho pode vir depressa, o mapa recomenda planejamento e prudência para conservar os frutos a longo prazo.",
                "Procyon-Mercúrio": "Traz raciocínio veloz, sagacidade prática e facilidade para resolver problemas urgentes, pedindo apenas calma para revisar detalhes antes de concluir acordos.",
                "Altair-MC": "Eleva a ambição profissional e a coragem para conquistar autonomia e destaque público, favorecendo iniciativas ousadas sustentadas por competência.",
                "Altair-Sol": "Confere espírito independente, generosidade e disposição firme para assumir protagonismo e vencer desafios difíceis.",
                "Achernar-Saturno": "Atua como um verdadeiro amparo benéfico de natureza jupiteriana sobre Saturno: suaviza rigores, protege em provas difíceis e converte paciência e retidão moral em sucesso sólido nos estudos, cargos públicos ou projetos de longo prazo.",
                "Achernar-Júpiter": "Reforça a integridade ética, o gosto pelo saber elevado e a conquista de posições respeitáveis por mérito e confiança.",
                "Alphecca-Vênus": "Acentua o senso estético, o charme discreto, a diplomacia e a capacidade de conquistar estima e harmonia nos relacionamentos e no meio social.",
                "Vega-Vênus": "Confere refinamento, talento artístico e magnetismo elegante, favorecendo vínculos baseados em admiração mútua e bom gosto.",
                "Vega-MC": "Promete boa reputação em meios cultos, criativos ou especializados, unindo carisma sereno e competência técnica.",
                "Algol-Lua": "Traz grande intensidade emocional e poder de resiliência diante de crises. Na tradição, pede cuidado para não absorver tensões alheias nem reagir sob impulso extremo, canalizando essa força para proteção e lucidez.",
                "Algol-Marte": "Concentra energia executiva e combativa fora do comum; exige disciplina rigorosa e sangue-frio para direcionar esse vigor a obras construtivas em vez de conflitos.",
                "Fomalhaut-Sol": "Inspira ideais elevados e promete renome duradouro em áreas ligadas ao saber, à arte ou ao serviço de propósito maior, desde que mantida a coerência entre discurso e prática.",
                "Fomalhaut-Vênus": "Refina a sensibilidade afetiva e estética, atraindo simpatia e proteção quando os vínculos são cultivados com sinceridade.",
                "Deneb Algedi-Mercúrio": "Alia inteligência prática, senso de justiça e prudência administrativa, favorecendo quem organiza sistemas, aconselha ou conduz decisões técnicas complexas.",
                "Deneb Algedi-Saturno": "Fortalece a autoridade serena, a sabedoria construída pelo tempo e a capacidade de sustentar cargos de grande responsabilidade.",
                "Arcturus-Júpiter": "Promete prosperidade conquistada pelo próprio esforço, espírito justo, sucesso em deslocamentos e reconhecimento em funções de liderança ou orientação.",
                "Rigel-Mercúrio": "Aguça a habilidade técnica, a inventividade e o talento para ensinar ou estruturar projetos práticos com método.",
                "Betelgeuse-MC": "Concede firmeza executiva e potencial de ascensão rápida quando você assume responsabilidades com clareza e integridade."
            };

            const comboKey = `${shortStar}-${bodyName}`;
            const partileNote = isPartile
                ? " Por ser uma conjunção <strong>partil (exata)</strong>, a voz desta estrela atua com intensidade máxima e nitidez ao longo da vida."
                : "";

            const rawJoin = `Ao unir-se a <strong>${pInfo.label}</strong> — planeta/ponto que governa ${pInfo.domain} —, <strong>${shortStar}</strong> ${pInfo.verb} os temas desta área: ${star.text.charAt(0).toLowerCase() + star.text.slice(1)}`;
            const cleanJoin = rawJoin
                .replace(/a <strong>o /g, 'ao <strong>')
                .replace(/a <strong>a /g, 'à <strong>')
                .replace(/em os temas/g, 'nos temas')
                .replace(/a os temas/g, 'aos temas');

            const specificText = specificCombos[comboKey] ? specificCombos[comboKey] : cleanJoin;

            return `
                <div class="flex flex-col gap-1">
                    <span><strong>Natureza Tradicional:</strong> ${star.nature}.</span>
                    <span><strong>Influência em ${bodyName} (Casa ${houseNum}):</strong> ${specificText}${partileNote}</span>
                    <span class="text-on-surface-variant"><strong>Onde se manifesta na prática:</strong> Reflete-se diretamente nos assuntos da <strong>Casa ${houseNum}</strong> (${hTheme}), dando destaque especial a ${hFocus}.</span>
                </div>
            `;
        },

        getPlanetInSignProse(planetName, signName) {
            const s = this.signsData[signName] || this.signsData["Touro"];
            if (planetName === "Sol") return s.sunSignText;
            if (planetName === "Lua") return s.moonSignText;

            const elem = s.elem.toLowerCase();
            const q = s.practicalQuality;

            const signTemplates = {
                "Mercúrio": `Com Mercúrio em <strong>${signName}</strong> (signo de ${elem}), a sua maneira de pensar, aprender e comunicar-se destaca-se por ${q}. Você assimila informações no ritmo próprio deste signo e defende bem o seu ponto de vista, rendendo muito mais quando transforma ideias em soluções práticas.`,
                "Vênus": `Com Vênus em <strong>${signName}</strong> (signo de ${elem}), o seu modo de amar, cultivar amizades e apreciar a beleza passa por ${q}. Você valoriza vínculos que respeitem o seu ritmo e sente-se atraído por pessoas e ambientes que transmitam afinidade genuína.`,
                "Marte": `Com Marte em <strong>${signName}</strong> (signo de ${elem}), a sua força de vontade, iniciativa e forma de enfrentar obstáculos expressam-se com ${q}. Quando se compromete com um objetivo, age com firmeza; o segredo para bons frutos é dosar o impulso com estratégia.`,
                "Júpiter": `Com Júpiter em <strong>${signName}</strong> (signo de ${elem}), a sua visão de mundo, senso ético e capacidade de expansão apoiam-se em ${q}. As melhores oportunidades de crescimento e respeito chegam quando você alia confiança, estudo e bom senso.`,
                "Saturno": `Com Saturno em <strong>${signName}</strong> (signo de ${elem}), a sua disciplina, senso de dever e maturidade constroem-se através de ${q}. Onde outros desistem cedo, você aprende a estruturar passo a passo, transformando constância em autoridade duradoura.`
            };
            return signTemplates[planetName] || "";
        },

        getPlanetInHouseProse(planetName, houseNum) {
            const hTheme = this.houseThemes[houseNum] || this.houseThemes[1];
            const specificHouse = {
                "Sol": {
                    1: "Na 1.ª Casa, o Sol reforça a sua presença pessoal, vitalidade e desejo de autonomia: você precisa ser protagonista da própria história.",
                    2: "Na 2.ª Casa, o seu brio volta-se para a independência financeira e para a boa administração dos recursos próprios.",
                    3: "Na 3.ª Casa, você se destaca pelo estudo, pela escrita, pelo diálogo e pelo papel ativo junto a irmãos, vizinhos e projetos de comunicação.",
                    4: "Na 4.ª Casa, o lar, a família e a construção de patrimônio sólido ocupam o centro da sua vida, trazendo força na maturidade.",
                    5: "Na 5.ª Casa, a sua vitalidade brilha na criatividade, nos projetos autorais, nos prazeres honestos e no vínculo com filhos ou obras próprias.",
                    6: "Na 6.ª Casa, você encontra realização no trabalho útil, na perícia técnica e no cuidado disciplinado com a rotina e a saúde.",
                    7: "Na 7.ª Casa, as parcerias, o casamento e os acordos têm papel decisivo: você cresce muito ao somar forças com pessoas de valor.",
                    8: "Na 8.ª Casa, você lida bem com recursos compartilhados, finanças de terceiros, auditorias e processos profundos de renovação.",
                    9: "Na 9.ª Casa, o seu horizonte amplia-se por meio do ensino superior, da filosofia, das leis, da fé e das viagens longas.",
                    10: "Na 10.ª Casa (Meio do Céu), o Sol ilumina a carreira e a reputação pública, favorecendo cargos de confiança, liderança e reconhecimento.",
                    11: "Na 11.ª Casa, você tende a ter papel relevante em grupos, redes profissionais e amizades influentes, realizando projetos por meio de alianças.",
                    12: "Na 12.ª Casa, você valoriza a privacidade e o trabalho nos bastidores, encontrando clareza quando reserva tempo para reflexão e recolhimento."
                },
                "Lua": {
                    1: "Na 1.ª Casa, as suas emoções ficam visíveis no semblante e nas atitudes; você se adapta com rapidez às pessoas e valoriza o bem-estar físico.",
                    2: "Na 2.ª Casa, há forte ligação entre segurança emocional e estabilidade financeira. Como a Lua traz movimento, os ganhos podem oscilar, mas você tem faro prático para atrair recursos.",
                    3: "Na 3.ª Casa, a mente está sempre ativa: leitura, conversas, deslocamentos curtos e troca de informações alimentam o seu equilíbrio diário.",
                    4: "Na 4.ª Casa, o lar e a família são o seu verdadeiro porto seguro; cuidar da casa e preservar boas memórias fortalece o seu ânimo.",
                    5: "Na 5.ª Casa, o coração busca alegria na criatividade, no afeto espontâneo e no convívio com filhos ou atividades que deem prazer genuíno.",
                    6: "Na 6.ª Casa, o seu humor acompanha de perto o clima do trabalho diário e os cuidados com o corpo; uma rotina organizada faz toda a diferença.",
                    7: "Na 7.ª Casa, a vida a dois e as parcerias próximas são muito importantes para a sua paz emocional, pedindo diálogo e sensibilidade mútua.",
                    8: "Na 8.ª Casa, você tem percepção aguçada para lidar com assuntos profundos, recursos do cônjuge, partilhas e mudanças importantes de ciclo.",
                    9: "Na 9.ª Casa, o seu bem-estar cresce quando você amplia horizontes por meio de estudos, fé, leituras elevadas ou viagens.",
                    10: "Na 10.ª Casa, a carreira ganha visibilidade e contato com o público; você se envolve de coração com o seu ofício e busca reconhecimento.",
                    11: "Na 11.ª Casa, os amigos, os grupos e os projetos em comum trazem apoio afetivo e boas oportunidades ao longo do caminho.",
                    12: "Na 12.ª Casa, você possui vida interior rica e precisa de momentos de silêncio e privacidade para recarregar as energias."
                }
            };

            if (specificHouse[planetName] && specificHouse[planetName][houseNum]) {
                return specificHouse[planetName][houseNum];
            }

            const meaning = this.planetInHouseMeanings[planetName] || "atua diretamente sobre esta área";
            return `Na <strong>Casa ${houseNum}</strong>, ${planetName} volta a sua força para ${hTheme}, onde ${meaning}.`;
        },

        getPlanetFullReading(planetName, signName, houseNum, condObj = null) {
            const signProse = this.getPlanetInSignProse(planetName, signName);
            const houseProse = this.getPlanetInHouseProse(planetName, houseNum);

            let condPlain = "";
            if (condObj) {
                const retroNote = condObj.isRetrograde ? " Por estar retrógrado, pede mais reflexão e revisão antes de agir." : "";
                const combustNote = condObj.isCombust ? " Por estar muito próximo do Sol (combusto), atua de modo mais reservado e pede esforço consciente para ganhar visibilidade." : "";
                condPlain = ` Neste mapa, ${planetName} ${condObj.plainStrength}.${retroNote}${combustNote}`;
            }

            return `
                <div class="border-l-4 border-outline pl-3.5 py-1.5 flex flex-col gap-1.5">
                    <h4 class="font-bold text-base text-blue-500">${planetName} em ${signName} — Casa ${houseNum}</h4>
                    <p><strong>No Signo (${signName}):</strong> ${signProse}${condPlain}</p>
                    <p><strong>Na Casa ${houseNum}:</strong> ${houseProse}</p>
                </div>
            `;
        },

        getAspectMeaning(p1, p2, kind, hasRec, h1, h2) {
            const pairKey = [p1, p2].sort().join("-");
            const custom = {
                "Lua-Sol": {
                    conj: "União entre razão e emoção: você tende a agir de acordo com o que sente, com foco concentrado.",
                    harm: "Boa sintonia entre a sua vontade consciente e a sua vida emocional, facilitando equilíbrio interior e bom convívio.",
                    tens: "Contraste entre o que você quer realizar e o que precisa emocionalmente, estimulando amadurecimento e decisões mais claras."
                },
                "Lua-Vênus": {
                    conj: "Afetuosidade natural, bom gosto e facilidade para criar ambientes acolhedores e relações harmoniosas.",
                    harm: "Refinamento, trato agradável e facilidade nas relações afetivas e sociais; valoriza conforto, beleza e ternura.",
                    tens: "Forte desejo de carinho e prazer, pedindo moderação para não exagerar nos gastos ou depender demais da aprovação alheia."
                },
                "Lua-Marte": {
                    conj: "Emoções intensas e prontidão para agir: você reage rápido e defende com vigor o que considera importante.",
                    harm: "Sincronia entre sentimento e iniciativa: facilita começar projetos, manter-se ativo e defender os seus interesses com coragem.",
                    tens: "Impaciência emocional e reações rápidas diante de contrariedades; contar até dez antes de responder evita desgastes."
                },
                "Lua-Júpiter": {
                    conj: "Coração generoso, otimismo e proteção natural nas fases difíceis; atrai apoio de pessoas benévolas.",
                    harm: "Natureza prestativa, bom humor e facilidade para expandir horizontes nos estudos, nas viagens e no patrimônio.",
                    tens: "Anseio por grandes experiências e generosidade espontânea, pedindo apenas cuidado contra excessos ou promessas maiores do que o possível."
                },
                "Lua-Saturno": {
                    conj: "Seriedade emocional, senso de responsabilidade cedo na vida e reserva para expor sentimentos íntimos.",
                    harm: "Constância afetiva, paciência e capacidade de assumir compromissos duradouros com maturidade.",
                    tens: "Tendência a cobrar-se demais ou sentir o peso das responsabilidades familiares; aprender a descansar e partilhar o que sente traz alívio."
                },
                "Mercúrio-Vênus": {
                    conj: "Fala agradável, diplomacia e talento para unir raciocínio claro com estética, escrita ou negociação.",
                    harm: "Comunicação cortês e persuasiva, facilitando acordos, amizades e atividades ligadas ao ensino, comércio ou artes.",
                    tens: "Contraste entre lógica e afeto, pedindo clareza para expressar expectativas sem rodeios."
                },
                "Mercúrio-Marte": {
                    conj: "Mente rápida, incisiva e corajosa para debater, resolver problemas técnicos e defender ideias.",
                    harm: "Agilidade mental aliada à ação prática: excelente para tomar decisões rápidas e colocar planos em movimento.",
                    tens: "Comunicação muito direta e mente acelerada; excelente para debates, mas pede cuidado com respostas cortantes por impaciência."
                },
                "Mercúrio-Júpiter": {
                    conj: "Visão ampla, gosto pelo estudo e facilidade para ensinar, escrever ou lidar com projetos de maior escala.",
                    harm: "Boa comunicação, otimismo equilibrado e talento para conectar detalhes técnicos a uma visão geral inteligente.",
                    tens: "Muitas ideias ao mesmo tempo: convém filtrar prioridades para não se dispersar nem prometer além do prazo."
                },
                "Mercúrio-Saturno": {
                    conj: "Raciocínio metódico, boa memória e concentração profunda para lidar com estudos sérios e sistemas complexos.",
                    harm: "Organização mental, prudência nos contratos e capacidade de construir conhecimento sólido passo a passo.",
                    tens: "Exigência intelectual alta e tendência à autocrítica; lembrar que o feito bem planejado vale mais do que a dúvida paralisante."
                },
                "Sol-Vênus": {
                    conj: "Presença agradável, apreço pela beleza e desejo de ser reconhecido pela cordialidade e pelo bom gosto.",
                    harm: "Facilidade no trato social e busca natural por harmonia e prazer honesto.",
                    tens: "Oscilação entre o desejo de destaque e a busca por aprovação afetiva."
                },
                "Sol-Marte": {
                    conj: "Grande vigor, coragem e espírito competitivo para conquistar metas pelo próprio esforço.",
                    harm: "Iniciativa firme, determinação e boa capacidade de liderança quando há um objetivo claro.",
                    tens: "Energia intensa que pede canalização construtiva para não virar teimosia ou disputas de ego."
                },
                "Sol-Júpiter": {
                    conj: "Confiança, generosidade e impulso natural para crescer e assumir posições de respeito.",
                    harm: "Boa sorte prática, otimismo saudável e facilidade para atrair apoio e oportunidades de expansão.",
                    tens: "Ambição de crescer rápido; manter os pés no chão e evitar exageros financeiros garante ótimos frutos."
                },
                "Sol-Saturno": {
                    conj: "Pragmatismo, seriedade e consciência de que conquistas duradouras exigem disciplina e paciência.",
                    harm: "Persistência, organização e autoridade conquistada de forma constante e segura ao longo do tempo.",
                    tens: "Desafios com figuras de autoridade ou excesso de autocobrança; a constância transforma cada obstáculo em maturidade."
                },
                "Vênus-Marte": {
                    conj: "Forte magnetismo, paixão e energia criativa nos relacionamentos e projetos pessoais.",
                    harm: "Equilíbrio entre iniciativa e encanto social, favorecendo a vida afetiva e as parcerias.",
                    tens: "Tensão entre desejar proximidade e preservar a independência; o diálogo honesto evita ciúmes ou disputas."
                },
                "Vênus-Júpiter": {
                    conj: "Um dos contatos mais afortunados: traz simpatia, proteção, prazer de viver e boas alianças.",
                    harm: "Natureza afetuosa e sociável que atrai pessoas benévolas e facilita ganhos com leveza.",
                    tens: "Gosto acentuado por conforto e boas experiências; manter moderação evita exageros."
                },
                "Vênus-Saturno": {
                    conj: "Lealdade profunda e cautela no amor: prefere poucos vínculos, porém sérios e duradouros.",
                    harm: "Estabilidade afetiva, fidelidade e boa administração de recursos no longo prazo.",
                    tens: "Reserva emocional ou exigência elevada nas relações; o tempo traz segurança e escolhas mais maduras."
                },
                "Marte-Júpiter": {
                    conj: "Audácia, senso de oportunidade e grande capacidade realizadora em projetos ambiciosos.",
                    harm: "Excelente senso de momento certo, energia produtiva e coragem equilibrada pela justiça.",
                    tens: "Impulso de agir em grande escala depressa demais; planejar os passos evita desgaste desnecessário."
                },
                "Marte-Saturno": {
                    conj: "Resistência notável para trabalhos duros, exigindo paciência quando as coisas andam devagar.",
                    harm: "Disciplina executiva: une a força de ação de Marte com o método e a constância de Saturno.",
                    tens: "Sensação de freio e acelerador ao mesmo tempo; avançar com estratégia em vez de forçar barreiras traz vitória."
                },
                "Júpiter-Saturno": {
                    conj: "Combinação de visão ampla com estrutura realista, própria de quem constrói projetos de longo prazo.",
                    harm: "Bom senso nos negócios e na vida pública, equilibrando crescimento com prudência.",
                    tens: "Alternância entre fases de expansão e fases de cautela; encontrar o meio-termo entre ousar e consolidar é a chave."
                }
            };

            const base = (custom[pairKey] && custom[pairKey][kind])
                ? custom[pairKey][kind]
                : (kind === "harm"
                    ? "Boa cooperação entre estes dois planetas, trazendo fluidez para as áreas que eles governam."
                    : (kind === "conj"
                        ? "União direta de forças no mesmo signo, concentrando energia sobre os assuntos desta casa."
                        : "Contraste que pede ajuste consciente e paciência para equilibrar duas exigências diferentes."));

            const t1 = (this.houseThemes[h1] || "").split(',')[0];
            const t2 = (this.houseThemes[h2] || "").split(',')[0];
            const areaNote = (h1 && h2)
                ? (h1 === h2
                    ? ` Na vida prática, este aspecto concentra-se na Casa ${h1} (${t1}).`
                    : ` Na vida prática, conecta a Casa ${h1} (${t1}) com a Casa ${h2} (${t2}).`)
                : "";

            const recNote = hasRec
                ? " Como há Recepção entre os planetas, esse contato é acolhido com favor e tende a produzir resultados construtivos."
                : "";

            return base + areaNote + recNote;
        },

        getFirdariaReading(majorPlanet, subPlanet, midAge, majInfo, subInfo) {
            const isChild = midAge < 13;
            const isTeen = midAge >= 13 && midAge < 21;
            const isYoungAdult = midAge >= 21 && midAge < 38;
            const isMidLife = midAge >= 38 && midAge < 58;

            const stagePhrase = isChild
                ? "Na infância, este ciclo reflete-se sobretudo no ambiente familiar, no cuidado dos pais e nos primeiros passos da escola."
                : isTeen
                    ? "Na adolescência e início da juventude, este ciclo molda as amizades, os estudos e as primeiras escolhas de autonomia."
                    : isYoungAdult
                        ? "Na fase jovem-adulta, este período atua diretamente sobre a construção da carreira, a independência financeira e as decisões afetivas."
                        : isMidLife
                            ? "Na maturidade, este ciclo destaca a consolidação do patrimônio, as responsabilidades familiares e o reconhecimento profissional."
                            : "Na maturidade avançada, este período convida a colher os frutos do que foi construído, cuidar da saúde e partilhar sabedoria.";

            const planetTone = {
                "Sol": "um tempo de maior clareza pessoal, protagonismo e busca por reconhecimento digno",
                "Vênus": "uma fase mais leve e favorável aos afetos, à concórdia, às boas companhias e ao bem-estar material",
                "Mercúrio": "um período movimentado, voltado para estudos, conversas decisivas, contratos, trabalho intelectual e ajustes de rotina",
                "Lua": "um ciclo de mudanças importantes, maior sensibilidade emocional e atenção redobrada ao lar, à família e aos recursos diários",
                "Saturno": "uma etapa mais séria e estruturante, que pede paciência, organização, cuidado com a saúde e decisões realistas de longo prazo",
                "Júpiter": "uma fase de abertura de portas, alívio após esforços anteriores, bons conselhos, estudos elevados e crescimento honrado",
                "Marte": "um período dinâmico e decisivo, que desperta coragem para mudar de direção, defender interesses e superar inércias, pedindo calma contra atritos",
                "Nodo Norte": "um ciclo afortunado de abertura social, novos contatos, oportunidades inesperadas e expansão de horizontes",
                "Nodo Sul": "um período de fechamento de ciclo, desapego do que já cumpriu o seu papel e simplificação da vida para iniciar uma nova etapa"
            };

            const majTheme = this.houseThemes[majInfo.house] || "assuntos centrais do mapa";
            if (!subPlanet) {
                return `<strong>${majorPlanet} (Casa ${majInfo.house} — ${majInfo.signName}):</strong> Representa ${planetTone[majorPlanet]}. No seu mapa, este ciclo ativa diretamente ${majTheme}. ${stagePhrase}`;
            }

            const subTheme = this.houseThemes[subInfo.house] || "assuntos cotidianos";
            const isSame = (majorPlanet === subPlanet);
            if (isSame) {
                return `Início do ciclo maior de <strong>${majorPlanet}</strong>, trazendo com força pura ${planetTone[majorPlanet]}. Ativa diretamente a <strong>Casa ${majInfo.house}</strong> (${majTheme}). ${stagePhrase}`;
            }

            return `Sob o ciclo maior de <strong>${majorPlanet}</strong> (Casa ${majInfo.house}) com sub-regência de <strong>${subPlanet}</strong> (Casa ${subInfo.house}), combina-se ${planetTone[majorPlanet]} com ${planetTone[subPlanet]}. Na prática, os assuntos de ${majTheme.split(',')[0]} conectam-se diretamente a ${subTheme}. ${stagePhrase}`;
        },

        getDetailedHouseAnalysis(houseObj, rulerHouseNum, rulerSignName, occupantsList, lotsInHouse) {
            const hNum = houseObj.houseNumber;
            const sName = houseObj.signName;
            const sData = this.signsData[sName] || this.signsData["Touro"];
            const hTheme = this.houseThemes[hNum];
            const rulerTheme = this.houseThemes[rulerHouseNum];

            let text = `<strong>Leitura Prática:</strong> Esta casa trata de ${hTheme}. Com <strong>${sName}</strong> (${sData.elem}, ${sData.mod}) nesta posição, você tende a conduzir esta área com ${sData.practicalQuality}. `;

            if (rulerHouseNum === hNum) {
                text += `O regente da casa é <strong>${houseObj.ruler}</strong>, que está em casa própria (Casa ${hNum}): isso lhe dá autonomia e firmeza, mostrando que os resultados dependem principalmente da sua própria condução.`;
            } else {
                text += `O regente da casa é <strong>${houseObj.ruler}</strong>, posicionado na <strong>Casa ${rulerHouseNum}</strong> em ${rulerSignName}: na prática, isso conecta ${hTheme.split(',')[0]} (Casa ${hNum}) a ${rulerTheme} (Casa ${rulerHouseNum}), mostrando por onde esta área se desenvolve.`;
            }

            if (occupantsList && occupantsList.length > 0) {
                const occDetails = occupantsList.map(p => {
                    const m = this.planetInHouseMeanings[p.name] || "atua fortemente sobre os temas desta casa";
                    return `a presença de <strong>${p.symbol} ${p.name}${p.isRetrograde ? ' (R)' : ''}</strong> (${String(p.degree).padStart(2, '0')}°${String(p.minute).padStart(2, '0')}') ${m}`;
                }).join("; enquanto ");
                text += ` Além disso, ${occDetails}.`;
            } else {
                text += ` Sem planetas dentro da casa, o andamento desta área acompanha de perto a condição de <strong>${houseObj.ruler}</strong> na Casa ${rulerHouseNum}.`;
            }

            if (lotsInHouse && lotsInHouse.length > 0) {
                const lotNames = lotsInHouse.map(l => `<strong>Lote de ${l.name}</strong> (${String(l.degree).padStart(2, '0')}°${String(l.minute).padStart(2, '0')}')`).join(" e ");
                text += ` Cai também aqui o ${lotNames}, destacando este setor ao longo da vida.`;
            }

            return text;
        },

        getLotJudgment(lotOrder, lotSignName, lotHouseNum, lordName, lordHouseNum, termLord) {
            const hTheme = this.houseThemes[lotHouseNum] || "assuntos fundamentais da vida";
            const lordTheme = this.houseThemes[lordHouseNum] || "assuntos fundamentais da vida";
            const sameHouse = (lotHouseNum === lordHouseNum);

            const baseTexts = {
                1: sameHouse
                    ? `Cai na Casa ${lotHouseNum} em ${lotSignName}, onde o seu próprio regente (${lordName}) também se encontra (termo de ${termLord}). Indica que o sustento e a prosperidade vêm diretamente de ${hTheme}.`
                    : `Cai na Casa ${lotHouseNum} em ${lotSignName}, tendo ${lordName} na Casa ${lordHouseNum} como dispositor (termo de ${termLord}). Indica que o sustento e os bens vêm de ${hTheme}, apoiados por ${lordTheme}.`,
                2: `Cai na Casa ${lotHouseNum} em ${lotSignName}, regido por ${lordName} na Casa ${lordHouseNum}. Mostra o rumo da vontade e da carreira: você encontra propósito ao dedicar o intelecto a ${hTheme}.`,
                3: `Cai na Casa ${lotHouseNum} em ${lotSignName}, regido por ${lordName} na Casa ${lordHouseNum}. Indica que as afeições, amizades escolhidas e inclinações do coração nascem no ambiente de ${hTheme}.`,
                4: `Cai na Casa ${lotHouseNum} em ${lotSignName}, regido por ${lordName} na Casa ${lordHouseNum}. Aponta onde recaem os deveres mais rigorosos e o esforço obrigatório, pedindo paciência e método em ${hTheme}.`,
                5: `Cai na Casa ${lotHouseNum} em ${lotSignName}, sob o comando de ${lordName} na Casa ${lordHouseNum}. Mostra onde você exerce maior audácia e poder de decisão, agindo com o estilo de ${termLord} sobre ${hTheme}.`,
                6: sameHouse
                    ? `Cai na Casa ${lotHouseNum} em ${lotSignName}, com ${lordName} na mesma casa. Revela que você vence obstáculos e alcança êxito ao firmar-se em ${hTheme}.`
                    : `Cai na Casa ${lotHouseNum} em ${lotSignName}, tendo ${lordName} na Casa ${lordHouseNum} como regente. Revela que o triunfo vem ao aliar ${hTheme} à força de ${lordTheme}.`,
                7: `Cai na Casa ${lotHouseNum} em ${lotSignName}, regido por ${lordName} na Casa ${lordHouseNum}. Assinala o ponto que exige maior cautela para evitar desgastes ou perdas ocultas, pedindo prudência em ${hTheme}.`,
                8: sameHouse
                    ? `Cai na Casa ${lotHouseNum} em ${lotSignName}, com ${lordName} na mesma casa. Mostra que o vínculo conjugal e as alianças duradouras firmam-se diretamente em torno de ${hTheme}.`
                    : `Cai na Casa ${lotHouseNum} em ${lotSignName}, sob a regência de ${lordName} na Casa ${lordHouseNum}. Mostra que o vínculo conjugal e as alianças firmam-se através de ${hTheme} e ${lordTheme}.`,
                9: `Cai na Casa ${lotHouseNum} em ${lotSignName}, regido por ${lordName} na Casa ${lordHouseNum}. Indica a descendência, a continuidade do nome e as obras deixadas para o futuro, ligadas a ${hTheme}.`,
                10: `Cai na Casa ${lotHouseNum} em ${lotSignName}, sob o governo de ${lordName} na Casa ${lordHouseNum}. Mostra que a fé, a consciência moral e a busca pela verdade apoiam-se em ${hTheme}, com a marca de ${termLord}.`
            };
            return baseTexts[lotOrder] || `Atua sobre a Casa ${lotHouseNum} sob regência de ${lordName}.`;
        },

        getGeneralScenarioProse(nomeNativo, isDaySect, asc, ascRuler, sol, lua, mcHouse, jup, ven, mar, sat, nodN, nodS, almutenBody, fortuna, espirito, metrics, houses, aspects, starContacts) {
            const fortHouse = houses.findIndex(h => h.signIndex === fortuna.signIndex) + 1;
            const espHouse = houses.findIndex(h => h.signIndex === espirito.signIndex) + 1;
            const ascData = this.signsData[asc.signName] || this.signsData["Touro"];
            const mcData = this.signsData[mcHouse.signName] || this.signsData["Aquário"];

            const busyHouses = houses
                .map(h => ({
                    num: h.houseNumber,
                    sign: h.signName,
                    count: h.planets.filter(p => !p.name.includes("Nodo")).length
                }))
                .filter(h => h.count >= 2)
                .sort((a, b) => b.count - a.count);

            const focusHousesText = busyHouses.length > 0
                ? busyHouses.slice(0, 2).map(h => `<strong>Casa ${h.num} (${h.sign})</strong> — voltada para ${this.houseThemes[h.num]}`).join(" e ")
                : `<strong>Casa ${ascRuler.house} (${ascRuler.signName})</strong> — onde atua o regente do Ascendente — e <strong>Casa ${sol.house} (${sol.signName})</strong>, palco da vitalidade solar`;

            const mainBenefic = isDaySect ? jup : ven;
            const mainMalefic = isDaySect ? mar : sat;

            const topAspect = (aspects && aspects.length > 0) ? aspects[0] : null;
            const aspectHighlight = topAspect
                ? `No diálogo entre os planetas, o aspecto mais estreito da carta é <strong>${topAspect.pairText}</strong> (${topAspect.typeText}, orbe de ${topAspect.orbText}), atuando como um fio condutor constante: ${topAspect.receptionText.charAt(0).toLowerCase() + topAspect.receptionText.slice(1)}`
                : `Os aspectos distribuem-se de maneira equilibrada, permitindo que cada área da vida amadureça no seu próprio tempo.`;

            const topStar = (starContacts && starContacts.length > 0) ? starContacts[0] : null;
            const starNote = topStar
                ? ` No plano das <strong>Estrelas Fixas</strong>, destaca-se o contato estreito de <strong>${topStar.shortName}</strong> sobre <strong>${topStar.bodyName} (Casa ${topStar.houseNum})</strong>, acrescentando projeção e relevo especial aos temas dessa casa.`
                : ``;

            return `
                <p><strong>Contexto Geral, Seita, Temperamento e Almuten:</strong> Observando a natividade de <strong>${nomeNativo}</strong> em conjunto, a estrutura da vida apoia-se em uma carta <strong>${isDaySect ? 'Diurna' : 'Noturna'}</strong>, de temperamento <strong>${metrics.temperamentName}</strong>, com Ascendente em <strong>${asc.signName}</strong> (${ascData.practicalQuality}). O regente do Ascendente (<strong>${ascRuler.name} na Casa ${ascRuler.house}</strong>) e o comandante geral da figura (<strong>Almuten Figuris: ${metrics.almutenWinner}</strong>, na <strong>Casa ${almutenBody.house}</strong> com ${metrics.almutenWinnerPts} pontos) mostram que a sua trajetória se constrói pela coerência entre a sua base pessoal e a dedicação constante às metas concretas que você escolhe abraçar.</p>

                <p><strong>Temas Mais Importantes e Eixo dos Nodos:</strong> A concentração planetária indica que os capítulos mais decisivos da sua história giram em torno da ${focusHousesText}. Somado a isso, o eixo dos <strong>Nodos Lunares</strong> aponta onde a vida pede expansão e onde pede medida: o <strong>Nodo Norte na Casa ${nodN.house} (${nodN.signName})</strong> amplia oportunidades e aprendizado ligados a ${this.houseThemes[nodN.house]}, enquanto o <strong>Nodo Sul na Casa ${nodS.house} (${nodS.signName})</strong> convida você a evitar excessos ou teimosias em ${this.houseThemes[nodS.house]}.${starNote}</p>

                <p><strong>Propósito e Direção (Espírito, Fortuna e Meio do Céu):</strong> Na tradição árabe, o propósito consciente lê-se na aliança entre o <strong>Lote do Espírito</strong> (na <strong>Casa ${espHouse}</strong> em ${espirito.signName}), o <strong>Meio do Céu</strong> (em <strong>${mcHouse.signName}</strong>, marcado por ${mcData.practicalQuality}) e o <strong>Lote da Fortuna</strong> (na <strong>Casa ${fortHouse}</strong> em ${fortuna.signName}). Na prática, você sente plenitude e direção clara quando une a vocação intencional ligada a ${this.houseThemes[espHouse].split(',')[0]} com a base prática e material de ${this.houseThemes[fortHouse].split(',')[0]}, construindo um legado sólido através do seu trabalho.</p>

                <p><strong>Desafios e Pontos de Amadurecimento:</strong> Pela condição da Seita (${isDaySect ? 'diurna' : 'noturna'}), o ponto que mais testa o seu equilíbrio e exige paciência estratégica é <strong>${mainMalefic.name} na Casa ${mainMalefic.house} (${mainMalefic.signName})</strong>, ligado a ${this.houseThemes[mainMalefic.house]}. Longe de ser um obstáculo intransponível, esse setor funciona como escola de disciplina, autocontrole e maturidade.</p>

                <p><strong>Compreensão das Dinâmicas da Vida:</strong> ${aspectHighlight} Como contrapeso protetor, o seu maior amparo natural encontra-se em <strong>${mainBenefic.name} na Casa ${mainBenefic.house} (${mainBenefic.signName})</strong> — apoiado por <strong>${isDaySect ? 'Vênus na Casa ' + ven.house : 'Júpiter na Casa ' + jup.house}</strong>. Compreender o seu mapa é reconhecer onde avançar com confiança e onde agir com método e serenidade para colher frutos duradouros.</p>
            `;
        }
    },

    // ==========================================
    // GERENCIADOR DE ARQUIVO (LOCALSTORAGE)
    // ==========================================
    Storage: {
        _persistCharts(db) {
            try {
                localStorage.setItem('pegasus_db', JSON.stringify(db));
                return true;
            } catch (e) {
                return false;
            }
        },
        ensureDefaultChart() {
            return true;
        },
        saveChart(chartId, chartData) {
            const db = this.getAllCharts();
            db[chartId] = {
                ...chartData,
                updatedAt: new Date().toISOString()
            };
            return this._persistCharts(db);
        },
        loadChart(chartId) {
            const db = this.getAllCharts();
            return db[chartId] || null;
        },
        getAllCharts() {
            try {
                const data = localStorage.getItem('pegasus_db');
                if (!data) return {};
                const parsed = JSON.parse(data);
                return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
            } catch (e) {
                return {};
            }
        }
    }
};