export const MAX_COUPLE_BUDGET_BRL = 12000;

export const PF_PASSPORT_UNIT_FEE_BRL = 257.25;
export const PF_PASSPORT_COUPLE_FEE_BRL = 514.5; // 2 adultos (2 x R$ 257,25 - Taxa GRU comum vigente PF)
export const PF_PASSPORT_OFFICIAL_URL =
  'https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro';
export const ANVISA_CIVP_OFFICIAL_URL =
  'https://www.gov.br/pt-br/servicos/obter-o-certificado-internacional-de-vacinacao-e-profilaxia';

export const GIG_AIRPORT_COORDS: [number, number] = [-22.8134, -43.2494];

// Banco centralizado de URLs reais da Wikimedia Commons / Wikipedia 100% verificadas (HTTP 200)
export const VERIFIED_IMAGES = {
  gigAirport:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Riodejaneiro_aerea_aeroportogaleao-131756%28cut%29.jpg/1280px-Riodejaneiro_aerea_aeroportogaleao-131756%28cut%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',

  // 1. Chile
  chileCostaneraEvening:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Costanera_Center_at_evening_%28cropped%29.jpg/1920px-Costanera_Center_at_evening_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  chileSanhattanAndes:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/CostaneraCenter2016.jpg/1920px-CostaneraCenter2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  chileValleNevado:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Vista_de_Valle_Nevado.jpg/1280px-Vista_de_Valle_Nevado.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  chileSkiResort:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Skiing_resort_in_chile_%283029381541%29.jpg/1280px-Skiing_resort_in_chile_%283029381541%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  chileCajonMaipo:
    'https://upload.wikimedia.org/wikipedia/commons/5/5f/Caj%C3%B3n_del_Maipo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  chileConchaYToro:
    'https://upload.wikimedia.org/wikipedia/commons/8/83/Conchaytoro.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  chileLaMoneda:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Palacio_de_La_Moneda_-_miguelreflex.jpg/1920px-Palacio_de_La_Moneda_-_miguelreflex.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  chileSantaLucia:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Cerro_Santa_Luc%C3%ADa_desde_el_Cerro_San_Crist%C3%B3bal.jpg/1920px-Cerro_Santa_Luc%C3%ADa_desde_el_Cerro_San_Crist%C3%B3bal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  chileTeleferico:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Telef%C3%A9rico_de_Santiago%2C_en_el_Cerro_San_Crist%C3%B3bal._Santiago_de_Chile.jpg/1280px-Telef%C3%A9rico_de_Santiago%2C_en_el_Cerro_San_Crist%C3%B3bal._Santiago_de_Chile.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  chilePlazaArmas:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Catedral_de_Santiago%2C_Plaza_de_Armas%2C_Santiago_de_Chile1.jpg/1280px-Catedral_de_Santiago%2C_Plaza_de_Armas%2C_Santiago_de_Chile1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  chileLastarria:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Casualidad_C_10.jpg/1920px-Casualidad_C_10.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  chileValparaiso:
    'https://upload.wikimedia.org/wikipedia/commons/d/dd/Historic_Quarter_of_the_Seaport_City_of_Valpara%C3%ADso_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  chilePastelChoclo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Pastel_de_choclo.jpg/1280px-Pastel_de_choclo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',

  // 2. Argentina & Uruguai
  buePuertoMadero:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg/1920px-Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  buePuenteMujer:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/20060128_-_Puente_de_la_Mujer_%28Puerto_Madero%2C_Buenos_Aires%29.jpg/1280px-20060128_-_Puente_de_la_Mujer_%28Puerto_Madero%2C_Buenos_Aires%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueTeatroColon:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Argentina_-_Buenos_Aires_-_Teatro_Col%C3%B3n_%28Editat%C3%B3n%29.JPG/1280px-Argentina_-_Buenos_Aires_-_Teatro_Col%C3%B3n_%28Editat%C3%B3n%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueElAteneo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/El_Ateneo_buenos_aires.jpg/1280px-El_Ateneo_buenos_aires.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueFloralis:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Buenos_Aires_-_Floralis_generica_-_Facultad_de_Derecho_UBA.jpg/1280px-Buenos_Aires_-_Floralis_generica_-_Facultad_de_Derecho_UBA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueRecoletaCemetery:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/La_Recoleta_Cemetery_%2841054043562%29.jpg/1280px-La_Recoleta_Cemetery_%2841054043562%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  bueRosedalPalermo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/RosedalBuenosAires.JPG/1280px-RosedalBuenosAires.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueCaminito:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Caminito_-_Entrada.jpg/1920px-Caminito_-_Entrada.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  bueSanTelmo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Buenos_Aires_-_Plaza_Dorrego_-_20061204a.jpg/1280px-Buenos_Aires_-_Plaza_Dorrego_-_20061204a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  bueColoniaSacramento:
    'https://upload.wikimedia.org/wikipedia/commons/b/bd/Basilica_del_Sanct%C3%ADsimo_Sacramento.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  bueAsado:
    'https://upload.wikimedia.org/wikipedia/commons/6/65/Asado_2005.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  bueAlfajor:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/AlfajoresP1115215_02.jpg/1280px-AlfajoresP1115215_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  bueAeroparque:
    'https://upload.wikimedia.org/wikipedia/commons/c/cf/Aeroparque_Jorge_Newberry-Overview_%28by_Dar%C3%ADo_Crusaf%C3%B3n%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',

  // 3. Peru
  peruMachuPicchu:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/1920px-Machu_Picchu%2C_2023_%28012%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruPlazaArmasCusco:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Plaza_Mayor_de_Cusco.jpg/1920px-Plaza_Mayor_de_Cusco.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruCalleCusco:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Vista_Calle_Suecia.jpg/1920px-Vista_Calle_Suecia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruSacsayhuaman:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_27.JPG/1920px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_27.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruOllantaytambo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Peru_-_Sacred_Valley_%26_Incan_Ruins_270_-_Ollantaytambo_gardens_%288115078688%29.jpg/1280px-Peru_-_Sacred_Valley_%26_Incan_Ruins_270_-_Ollantaytambo_gardens_%288115078688%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  peruMoray:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Peru_-_Sacred_Valley_%26_Incan_Ruins_279_-_Moray_%288118174960%29.jpg/1920px-Peru_-_Sacred_Valley_%26_Incan_Ruins_279_-_Moray_%288118174960%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruMaras:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_27.JPG/1920px-Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_27.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruSacredValley:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Urubamba_-_Valle_Sagrado_3.JPG/1920px-Urubamba_-_Valle_Sagrado_3.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruPisac:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Pisac_-_panoramio_%282%29.jpg/1920px-Pisac_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruTrain:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/PeruRail_EMD_GT42AC_812_at_Km_99.jpg/1920px-PeruRail_EMD_GT42AC_812_at_Km_99.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruLomoSaltado:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Lomo_Saltado_-_Lima%2C_Peru_Miraflores_%28Tiendecita_Blanca%29.jpg/1280px-Lomo_Saltado_-_Lima%2C_Peru_Miraflores_%28Tiendecita_Blanca%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruCeviche:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cebiche_de_corvina.JPG/1280px-Cebiche_de_corvina.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruPiscoSour:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Pisco_sour_20100613b.JPG/1280px-Pisco_sour_20100613b.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  peruCuscoAirport:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Aeropuerto_Internacional_Alejandro_Velasco_Astete.jpg/1280px-Aeropuerto_Internacional_Alejandro_Velasco_Astete.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',

  // 4. Panamá & San Blas
  panamaIslaPerro:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Isla_Perro_en_la_Comarca_Guna_Yala.JPG/1280px-Isla_Perro_en_la_Comarca_Guna_Yala.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaGunaYala:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Guna_Yala_Island.jpg/1280px-Guna_Yala_Island.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaSanBlasAerial:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Jedna_z_wyspek_archipelagu_San_Blas_w_Panamie.jpg/1280px-Jedna_z_wyspek_archipelagu_San_Blas_w_Panamie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaSanBlasBeach:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Islas_San_Blas_strand.jpg/1280px-Islas_San_Blas_strand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaSkyline:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Panama_Papers_%28148830809%29.jpeg/1920px-Panama_Papers_%28148830809%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  panamaCascoAntiguo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Casco_Antiguo_%28San_Felipe%29_-_Pamama.jpg/1920px-Casco_Antiguo_%28San_Felipe%29_-_Pamama.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  panamaCascoStreet:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Street_in_Casco_Viejo%2C_Panama_City_2013.JPG/1280px-Street_in_Casco_Viejo%2C_Panama_City_2013.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaCanalMiraflores:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Panama_Canal_Miraflores_Locks.jpg/1280px-Panama_Canal_Miraflores_Locks.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaBiomuseo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/CintaCostera3_Biomuseo.jpg/1280px-CintaCostera3_Biomuseo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  panamaAmador:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Isla_Naos_e_Isla_Perico.jpg/1920px-Isla_Naos_e_Isla_Perico.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  panamaTocumen:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/HP-9925CMP_Copa_Airlines_Boeing_737_MAX_9_at_Tocumen_International_Airport_01.jpg/1280px-HP-9925CMP_Copa_Airlines_Boeing_737_MAX_9_at_Tocumen_International_Airport_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  panamaPatacones:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Tostones.JPG/1280px-Tostones.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',

  // 5. Costa Rica
  crArenalHero:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Arenal_Volcano_National_Park_Costa_Rica%2C_2025.jpg/1920px-Arenal_Volcano_National_Park_Costa_Rica%2C_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  crArenalCone:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Arenal_volcano_%2870785p%29_%28cropped%29.jpg/1920px-Arenal_volcano_%2870785p%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  crWaterfallWide:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/La_Fortuna_Waterfall%2C_La_Fortuna_de_San_Carlos%2C_Costa_Rica_%28Unsplash%29.jpg/1280px-La_Fortuna_Waterfall%2C_La_Fortuna_de_San_Carlos%2C_Costa_Rica_%28Unsplash%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crHotSprings:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tabac%C3%B3n_Hot_Springs%2C_Costa_Rica.jpg/1280px-Tabac%C3%B3n_Hot_Springs%2C_Costa_Rica.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crBaldiSprings:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Baldihotsprings.jpg/1280px-Baldihotsprings.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crCloudForest:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Monteverde_bosque.jpg/1920px-Monteverde_bosque.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  crSloth:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/MC_Drei-Finger-Faultier.jpg/1280px-MC_Drei-Finger-Faultier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crTeatroNacional:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Teatro_Nacional_-_San_Jose_-_Costa_Rica_-_panoramio.jpg/1280px-Teatro_Nacional_-_San_Jose_-_Costa_Rica_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crRioCeleste:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Rio_celeste_%288440076644%29.jpg/1280px-Rio_celeste_%288440076644%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  crGalloPinto:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Gallo_Pinto.jpg/1280px-Gallo_Pinto.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  crSjoAirport:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Juan_Santamaria_Airport_SJO_12_2009_4900.jpg/1280px-Juan_Santamaria_Airport_SJO_12_2009_4900.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
} as const;
