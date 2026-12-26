const datas =

{

  countries: {
    germany: { id: 1, ru: 'Германия', de: 'Deutschland', uk: 'Німеччина' },
    ukraine: { id: 3, ru: 'Украина', de: 'Ukraine', uk: 'Україна' },
    luxembourg: { id: 2, ru: 'Люксембург', de: 'Luxemburg', uk: 'Люксембург' }
  },

  regions: {

    // Germany
    nrw: { id: 13, ru: 'Северный Рейн-Вестфалия', de: 'Nordrhein-Westfalen', uk: 'Північний Рейн-Вестфалія' },
    rheinland_pfalz: { id: 14, ru: 'Рейнланд-Пфальц', de: 'Rheinland-Pfalz', uk: 'Рейнланд-Пфальц' },

    //luxembourg
    mersch: { id: 28, ru: 'Кантон Мерш', de: 'Kanton Mersch', uk: 'Кантон Мерш' },
    capellen: { id: 20, ru: 'Кантон Капеллен', de: 'Kanton Capellen', uk: 'Кантон Капеллен' },
    luxembourg_canton: { id: 26, ru: 'Кантон Люксембург', de: 'Kanton Luxemburg', uk: 'Кантон Люксембург' },

    //Ukraine
    sumska: { id: 49, ru: 'Сумская область', de: 'Sumska Oblast', uk: 'Сумська область' }

  },

  districts: {
    arnsberg: { id: 60, ru: 'Административный округ Арнсберг', de: 'Regierungsbezirk Arnsberg', uk: 'Адміністративний округ Арнсберг' },
    dusseldorf: { id: 62, ru: 'Административный округ Дюссельдорф', de: 'Regierungsbezirk Düsseldorf', uk: 'Адміністративний округ Дюссельдорф' },
    koln: { id: 63, ru: 'Административный округ Кёльн', de: 'Regierungsbezirk Köln', uk: 'Адміністративний округ Кельн' },
    munster: { id: 64, ru: 'Административный округ Мюнстер', de: 'Regierungsbezirk Münster', uk: 'Адміністративний округ Мюнстер' },
    detmold: { id: 61, ru: 'Административный округ Детмольд', de: 'Regierungsbezirk Detmold', uk: 'Адміністративний округ Детмольд' },

    mayen_koblenz: { id: 114, ru: 'Район Майен‑Кобленц', de: 'Landkreis Mayen-Koblenz', uk: 'Район Маєн-Кобленц' },
    trier_saarburg: { id: 121, ru: 'Район Трир-Саарбург', de: 'Landkreis Trier-Saarburg', uk: 'Район Трір-Саарбург' },

    sumskyi: { id: 132, ru: 'Сумской район', de: 'Landkreis Sumskyi', uk: 'Сумський район' }

  },

  subRegions: {
    merkischer: { id: 161, parent_id: 60, ru: 'Район Меркиш', de: 'Märkischer Kreis', uk: 'Район Меркіш' },
    hochsauerland: { id: 291, parent_id: 60, ru: 'Район Хохзауэрланд', de: 'Hochsauerlandkreis', uk: 'Район Хохзауэрланд' },

    // guetersloh: { id: 1295, parent_id: 61, ru: 'Район Гютерсло', de: 'Kreis Gütersloh', uk: 'Район Гютерсло' },
    // herford: { id: 1309, parent_id: 61, ru: 'Район Херфорд', de: 'Kreis Herford', uk: 'Район Герфорд' },
    // hoexter: { id: 1319, parent_id: 61, ru: 'Район Хёкстер', de: 'Kreis Höxter', uk: 'Район Гьокстер' },
    lippe: { id: 1330, parent_id: 61, ru: 'Район Липпе', de: 'Kreis Lippe', uk: 'Район Ліппе' },
    // minden_luebbecke: { id: 1347, parent_id: 61, ru: 'Район Минден-Люббекке', de: 'Kreis Minden-Lübbecke', uk: 'Район Мінден-Люббекке' },
    paderborn: { id: 1359, parent_id: 61, ru: 'Район Падерборн', de: 'Kreis Paderborn', uk: 'Район Падерборн' },

    mettmann: { id: 372, parent_id: 62, ru: 'Район Меттман', de: 'Kreis Mettmann', uk: 'Район Меттман' },

    rhein_erft: { id: 160, parent_id: 63, ru: 'Район Рейн-Эрфт', de: 'Rhein-Erft-Kreis', uk: 'Район Рейн-Ерфт' },
    aachen: { id: 162, parent_id: 63, ru: 'Район Аахен', de: 'Kreis Aachen', uk: 'Район Аахен' },
    rhein_sieg: { id: 166, parent_id: 63, ru: 'Район Рейн-Зиг', de: 'Rhein-Sieg-Kreis', uk: 'Район Рейн-Зиг' },

    recklinghausen: { id: 808, parent_id: 64, ru: 'Район Реклингхаузен', de: 'Kreis Recklinghausen', uk: 'Район Реклінггаузен' },
    // steinfurt: { id: 819, parent_id: 64, ru: 'Район Штайнфурт', de: 'Kreis Steinfurt', uk: 'Район Штайнфурт' },
    // borken: { id: 844, parent_id: 64, ru: 'Район Боркен', de: 'Kreis Borken', uk: 'Район Боркен' },
    // coesfeld: { id: 862, parent_id: 64, ru: 'Район Косфельд', de: 'Kreis Coesfeld', uk: 'Район Косфельд' },
    // warendorf: { id: 874, parent_id: 64, ru: 'Район Варендорф', de: 'Kreis Warendorf', uk: 'Район Варендорф' },

    saarburg_kell: { id: 552, parent_id: 121, ru: 'Объединённая община Саарбург-Келль', de: 'Verbandsgemeinde Saarburg-Kell', uk: 'Об’єднана громада Саарбург-Келль' },

    sumska_miska: { id: 1251, parent_id: 132, ru: 'Сумская городская территориальная громада', de: 'Sumska miska terytorialna hromada', uk: 'Сумська міська територіальна громада' }
  },

  cities: {
    // Germany
    // Рейнланд-Пфальц
    koblenz: { id: 89, ru: 'Город Кобленц', de: 'Stadt Koblenz', uk: 'Місто Кобленц' },
    trier: { id: 91, ru: 'Город Трир', de: 'Stadt Trier', uk: 'Місто Трір' },

    saarburg_city: { id: 618, ru: 'Город Саарбург', de: 'Stadt Saarburg', uk: 'Місто Саарбург' },

    // Северный Рейн-Вестфалия
    // Арнсберг округ
    dortmund: { id: 72, ru: 'Город Дортмунд', de: 'Stadt Dortmund', uk: 'Місто Дортмунд' },

    sundern: { id: 354, ru: 'Город Зундерн', de: 'Stadt Sundern', uk: 'Місто Зундерн' },
    iserlohn: { id: 296, ru: 'Город Изерлон', de: 'Stadt Iserlohn', uk: 'Місто Ізерлон' },
    luedenscheid: { id: 298, ru: 'Город Люденшайд', de: 'Stadt Lüdenscheid', uk: 'Місто Люденшайд' },
    altena: { id: 293, ru: 'Город Альтена', de: 'Stadt Altena', uk: 'Місто Альтена' },

    // Детмольд округ
    detmold_city: { id: 1335, ru: 'Город Детмольд', de: 'Stadt Detmold', uk: 'Місто Детмольд' },
    horn_bad_meinberg: { id: 1338, ru: 'Город Хорн-Бад-Майнберг', de: 'Stadt Horn-Bad-Meinberg', uk: 'Місто Горн-Бад-Майнберг' },

    paderborn_city: { id: 1367, ru: 'Город Падерборн', de: 'Stadt Paderborn', uk: 'Місто Падерборн' },

    // Дюссельдорф округ
    velbert: { id: 410, ru: 'Город Фельберт', de: 'Stadt Velbert', uk: 'Місто Фельберт' },

    // Мюнстер округ
    dorsten: { id: 811, ru: 'Город Дорстен', de: 'Stadt Dorsten', uk: 'Місто Дорстен' },

    // Кёльн округ
    bonn: { id: 67, ru: 'Город Бонн', de: 'Stadt Bonn', uk: 'Місто Бонн' },
    koln_city: { id: 76, ru: 'Город Кёльн', de: 'Stadt Köln', uk: 'Місто Кельн' },
    essen: { id: 87, ru: 'Город Эссен', de: 'Stadt Essen', uk: 'Місто Ессен' },

    monschau: { id: 185, ru: 'Город Моншау', de: 'Stadt Monschau', uk: 'Місто Моншау' },
    bruhl: { id: 171, ru: 'Город Брюль', de: 'Stadt Brühl', uk: 'Місто Брюль' },
    frechen: { id: 174, ru: 'Город Фрехен', de: 'Stadt Frechen', uk: 'Місто Фрехен' },
    bergheim: { id: 170, ru: 'Город Бергхайм', de: 'Stadt Bergheim', uk: 'Місто Бергхайм' },
    konigswinter: { id: 247, ru: 'Город Кёнигсвинтер', de: 'Stadt Königswinter', uk: 'Місто Кенігсвінтер' },
    lohmar: { id: 248, ru: 'Город Ломар', de: 'Stadt Lohmar', uk: 'Місто Ломар' },

    //luxembourg страна
    luxembourg_city: { id: 146, ru: 'Город Люксембург', de: 'Stadt Luxemburg', uk: 'Місто Люксембург' },
    ansembourg: { id: 159, ru: 'Деревня Ансембург', de: 'Dorf Ansembourg', uk: 'Село Ансембург' },
    koerich: { id: 141, ru: 'Деревня Кёрих', de: 'Dorf Koerich', uk: 'Село Керіх' },
    // mersch_com: { id: 153, is_active: 0, ru: 'Мерш', de: 'Mersch', uk: 'Мерш' },
    // helperknapp: { id: 755, is_active: 0, ru: 'Хелперкенапп', de: 'Helperknapp', uk: 'Хелперкенапп' },
    // habscht: { id: 759, is_active: 0, ru: 'Хабшт', de: 'Habscht', uk: 'Хабшт' },

    //Ukraine страна
    sumy: { id: 125, ru: 'Город Сумы', de: 'Stadt Sumy', uk: 'Місто Суми' }

  },

  cityDistrict: {
    bonn_zentrum: { id: 904, parent: 67, ru: 'округ Бонн, район Бонн-Центр', de: 'Stadtbezirk Bonn, Stadtteil Bonn-Zentrum', uk: 'округ Бонн, район Бонн-Центр' },
    bonn_hochkreuz: { id: 1382, parent: 67, ru: 'Округ Бад-Годесберг, район Хохкройц', de: 'Stadtbezirk Bad Godesberg, Ortsteil Hochkreuz', uk: 'Округ Бад-Годесберг, район Хохкройц' },

    dortmund_innenstadt_nord: { id: 673, parent: 72, ru: 'район Центр-Север', de: 'Stadtbezirk Innenstadt-Nord', uk: 'район Центр-Північ' },
    dortmund_innenstadt_ost: { id: 674, parent: 72, ru: 'район Центр-Восток', de: 'Stadtbezirk Innenstadt-Ost', uk: 'район Центр-Схід' },
    dortmund_innenstadt_west: { id: 675, parent: 72, ru: 'район Центр-Запад', de: 'Stadtbezirk Innenstadt-West', uk: 'район Центр-Захід' },
    dortmund_eving: { id: 676, parent: 72, ru: 'район Эвинг', de: 'Stadtbezirk Eving', uk: 'район Евінг' },
    dortmund_scharnhorst: { id: 677, parent: 72, ru: 'район Шарнхорст', de: 'Stadtbezirk Scharnhorst', uk: 'район Шарнгорст' },
    dortmund_brackel: { id: 678, parent: 72, ru: 'район Бракель', de: 'Stadtbezirk Brackel', uk: 'район Бракель' },
    dortmund_aplerbeck: { id: 679, parent: 72, ru: 'район Аплербек', de: 'Stadtbezirk Aplerbeck', uk: 'район Аплербек' },
    dortmund_hoerde: { id: 680, parent: 72, ru: 'район Хёрде', de: 'Stadtbezirk Hörde', uk: 'район Герде' },
    dortmund_hombruch: { id: 681, parent: 72, ru: 'район Хомбрук', de: 'Stadtbezirk Hombruch', uk: 'район Хомбрух' },
    dortmund_luetgendortmund: { id: 682, parent: 72, ru: 'район Лютгендортмунд', de: 'Stadtbezirk Luetgendortmund', uk: 'район Лютгендортмунд' },
    dortmund_huckarde: { id: 683, parent: 72, ru: 'район Хуккарде', de: 'Stadtbezirk Huckarde', uk: 'район Хуккарде' },
    dortmund_mengede: { id: 684, parent: 72, ru: 'район Менгеде', de: 'Stadtbezirk Mengede', uk: 'район Менгеде' },

    koeln_lindenthal_suelz: { id: 714, parent: 76, ru: 'округ Линденталь, район Зюльц', de: 'Stadtbezirk Lindenthal, Stadtteil Sülz', uk: 'округ Лінденталь, район Зюльц' },
    koeln_innenstadt_altstadt_nord: { id: 716, parent: 76, ru: 'Центральный округ, район Альтштадт-Норд', de: 'Stadtbezirk Innenstadt, Stadtteil Altstadt-Nord', uk: 'Центральный округ, район Альтштадт-Норд' },
    koeln_innenstadt_altstadt_sud: { id: 906, parent: 76, ru: 'Центральный округ, район Альтштадт-Зюд', de: 'Stadtbezirk Innenstadt, Stadtteil Altstadt-Süd', uk: 'Центральный округ, район Альтштадт-Зюд' },
    koeln_innenstadt_neustadt_sud: { id: 1383, parent: 76, ru: 'Центральный округ, район Нойштадт-Зюд', de: 'Stadtbezirk Innenstadt, Stadtteil Neustadt-Süd', uk: 'Центральний округ, район Нойштадт-Зюд' },
    koeln_innenstadt_neustadt_nord: { id: 1441, parent: 76, ru: 'Центральный округ, район Нойштадт-Норд', de: 'Stadtbezirk Innenstadt, Stadtteil Neustadt-Nord', uk: 'Центральний округ, район Нойштадт-Норд' },
    koeln_innenstadt_deutz: { id: 1402, parent: 76, ru: 'Центральный округ, район Дойц', de: 'Stadtbezirk Innenstadt, Stadtteil Deutz', uk: 'Центральний округ, район Дойц' },
    koeln_chorweiler_merkenich: { id: 1396, parent: 76, ru: 'округ Хорвайлер, район Меркениx', de: 'Stadtbezirk Chorweiler, Stadtteil Merkenich', uk: 'округ Хорвайлер, район Меркениx' },
    koeln_muelheim_muelheim: { id: 1398, parent: 76, ru: 'округ Мюльхайм, район Мюльхайм', de: 'Stadtbezirk Mülheim, Stadtteil Mülheim', uk: 'округ Мюльхайм, район Мюльхайм' },
    koeln_nippes_riehl: { id: 1414, parent: 76, ru: 'округ Ниппес, район Риль', de: 'Stadtbezirk Nippes, Stadtteil Riehl', uk: 'округ Ніппес, район Ріль' },
    koeln_rodenkirchen_bayenthal: { id: 1412, parent: 76, ru: 'округ Роденкирхен, район Байенталь', de: 'Stadtbezirk Rodenkirchen, Stadtteil Bayenthal', uk: 'округ Роденкірхен, район Байенталь' },
    koeln_rodenkirchen_rodenkirchen: { id: 1418, parent: 76, ru: 'округ Роденкирхен, район Роденкирхен', de: 'Stadtbezirk Rodenkirchen, Stadtteil Rodenkirchen', uk: 'округ Роденкірхен, район Роденкірхен' },


    essen_kettwig: { id: 1416, parent: 87, ru: 'округ IX Верден / Кеттвиг / Бреденай, район Кеттвиг', de: 'Stadtbezirk IX Werden / Kettwig / Bredeney, Stadtteil Kettwig', uk: 'округ IX Верден / Кеттвіг / Бреденай, район Кеттвіг' },
    essen_bredeney: { id: 1427, parent: 87, ru: 'округ IX Верден / Кеттвиг / Бреденай, район Бреденай', de: 'Stadtbezirk IX Werden / Kettwig / Bredeney, Stadtteil Bredeney', uk: 'округ IX Верден / Кеттвіг / Бреденай, район Бреденай' },

    velbert_langenberg: { id: 738, parent: 410, ru: 'район Лангенберг', de: 'Stadtteil Langenberg', uk: 'район Лангенберг' },

    dorsten_lembeck: { id: 894, parent: 811, ru: 'район Лембек', de: 'Stadtteil Lembeck', uk: 'район Лембек' },

    sundern_sundern: { id: 685, parent: 354, ru: 'район Зундерн', de: 'Stadtteil Sundern', uk: 'район Зундерн' },
    sundern_allendorf: { id: 686, parent: 354, ru: 'район Аллендорф', de: 'Stadtteil Allendorf', uk: 'район Аллендорф' },
    sundern_amecke: { id: 687, parent: 354, ru: 'район Амеке', de: 'Stadtteil Amecke', uk: 'район Амеке' },
    sundern_endorf: { id: 688, parent: 354, ru: 'район Эндорф', de: 'Stadtteil Endorf', uk: 'район Ендорф' },
    sundern_hachen: { id: 689, parent: 354, ru: 'район Хахен', de: 'Stadtteil Hachen', uk: 'район Хахен' },
    sundern_langscheid: { id: 690, parent: 354, ru: 'район Лангшеид', de: 'Stadtteil Langscheid', uk: 'район Лангшайд' },
    sundern_stemel: { id: 691, parent: 354, ru: 'район Штемель', de: 'Stadtteil Stemel', uk: 'район Штемель' },
    sundern_stockum: { id: 692, parent: 354, ru: 'район Штоккум', de: 'Stadtteil Stockum', uk: 'район Штоккум' },
    sundern_westenfeld: { id: 693, parent: 354, ru: 'район Вестенфельд', de: 'Stadtteil Westenfeld', uk: 'район Вестенфельд' },

    iserlohn_iserlohn: { id: 694, parent: 296, ru: 'округ Изерлон', de: 'Stadtbezirk Iserlohn', uk: 'округ Ізерлон' },
    iserlohn_letmathe: { id: 695, parent: 296, ru: 'округ Летмате', de: 'Stadtbezirk Letmathe', uk: 'округ Летмате' },
    iserlohn_hennen: { id: 696, parent: 296, ru: 'округ Хеннен', de: 'Stadtbezirk Hennen', uk: 'округ Хеннен' },
    iserlohn_suemmern: { id: 697, parent: 296, ru: 'округ Зюммерн', de: 'Stadtbezirk Sümmern', uk: 'округ Зюммерн' },
    iserlohn_oestrich: { id: 698, parent: 296, ru: 'округ Эстрих', de: 'Stadtbezirk Oestrich', uk: 'округ Естріх' },

    altena_mitte: { id: 1421, parent: 293, ru: 'центр Альтены', de: 'Stadtmitte Altena', uk: 'центр Альтени' },
    altena_rahmede_altroggenrahmede: { id: 1429, parent: 293, ru: 'район Рамеде, Альтроггенрамеде', de: 'Stadtteil Rahmede, Altroggenrahmede', uk: 'район Рамеде, Альтроггенрамеде' },

    luedenscheid_innenstadt: { id: 699, parent: 298, ru: 'Центр города', de: 'Stadtbezirk Innenstadt / Staberg / Knapp', uk: 'Центр міста' },
    luedenscheid_tinsberg_kluse: { id: 700, parent: 298, ru: 'район Тинсберг / Клузе', de: 'Stadtbezirk Tinsberg / Kluse', uk: 'район Тінсберг / Клузе' },
    luedenscheid_gruenewald: { id: 701, parent: 298, ru: 'район Грюнвальд', de: 'Stadtbezirk Grünewald', uk: 'район Грюневальд' },
    luedenscheid_honsel_eichholz: { id: 702, parent: 298, ru: 'район Хонсель / Айххольц', de: 'Stadtbezirk Honsel / Eichholz', uk: 'район Хонсель / Айхгольц' },
    luedenscheid_oeneking_stuettinghausen: { id: 703, parent: 298, ru: 'район Оенекінг / Штюттингхаузен', de: 'Stadtbezirk Oeneking / Stüttinghausen', uk: 'район Оенекінг / Штюттінггаузен' },
    luedenscheid_buckesfeld_othlinghausen: { id: 704, parent: 298, ru: 'район Буксфельд / Отлингхаузен', de: 'Stadtbezirk Buckesfeld / Othlinghausen', uk: 'район Буксфельд / Отлінггаузен' },
    luedenscheid_wehberg: { id: 705, parent: 298, ru: 'район Вехберг', de: 'Stadtbezirk Wehberg', uk: 'район Вегберг' },
    luedenscheid_kalve_wefelshohl: { id: 706, parent: 298, ru: 'район Кальве / Вефельсхоль', de: 'Stadtbezirk Kalve / Wefelshohl', uk: 'район Кальве / Вефельсголь' },
    luedenscheid_gevelndorf_freisenberg: { id: 707, parent: 298, ru: 'район Гевельндорф / Фрайзенберг', de: 'Stadtbezirk Gevelndorf / Freisenberg', uk: 'район Гевельндорф / Фрайзенберг' },
    luedenscheid_bruegge: { id: 708, parent: 298, ru: 'район Брюгге', de: 'Stadtbezirk Brügge', uk: 'район Брюгге' },
    luedenscheid_ramsberg_hasley_baukloh: { id: 709, parent: 298, ru: 'район Рамсберг / Хасли / Баукло', de: 'Stadtbezirk Ramsberg / Hasley / Baukloh', uk: 'район Рамсберг / Хаслі / Баукло' },
    luedenscheid_vogelberg: { id: 710, parent: 298, ru: 'район Фогельберг', de: 'Stadtbezirk Vogelberg', uk: 'район Фогельберг' },
    luedenscheid_wettringhof: { id: 711, parent: 298, ru: 'район Веттрингоф', de: 'Stadtbezirk Wettringhof', uk: 'район Веттрінггоф' },
    luedenscheid_dickenberg_eggenscheid: { id: 712, parent: 298, ru: 'район Диккенберг / Эггеншайд', de: 'Stadtbezirk Dickenberg / Eggenscheid', uk: 'район Діккенберг / Еггеншайд' },
    luedenscheid_bierbaum_hoeh_hellersen: { id: 1424, parent: 298, ru: 'район Бирбаум / Хё / Хеллерзен',  de: 'Stadtbezirk Bierbaum / Höh / Hellersen', uk: 'район Бірбаум / Хьо / Геллерзен' },
    luedenscheid_brueninghausen_augustenthal: { id: 1426, parent: 298, ru: 'район Брюнингхаузен / Аугустенталь', de: 'Stadtbezirk Brüninghausen / Augustenthal', uk: 'район Брюнінгхаузен / Аугустенталь' },

    detmold_sud: { id: 1371, parent: 1335, ru: 'район Детмольд-Юг', de: 'Stadtbezirk Detmold-Süd', uk: 'район Детмольд-Південь' },
    detmold_nord: { id: 1372, parent: 1335, ru: 'район Детмольд-Север', de: 'Stadtbezirk Detmold-Nord', uk: 'район Детмольд-Північ' },
    detmold_hiddesen: { id: 1389, parent: 1335, ru: 'Район Хиддесен', de: 'Ortsteil Hiddesen', uk: 'Район Гіддесен' },

    holzhausen_externsteine_horn_bad_meinberg: { id: 1386, parent: 1335, ru: 'район Хольцхаузен-Экстернштайне', de: 'Stadtteil Holzhausen-Externsteine', uk: 'район Гольцгаузен-Екстернштайне' },

    paderborn_schloss_neuhaus: { id: 1405, parent: 1367, ru: 'район Нойхаус', de: 'Ortsteil Schloß Neuhaus', uk: 'район Нойхаус' },
    paderborn_sande: { id: 1410, parent: 1367, ru: 'район Занде', de: 'Ortsteil Sande', uk: 'район Занде' },

    monschau_altstadt: { id: 659, parent: 185, ru: 'Исторический центр Моншау', de: 'Stadtteil Altstadt', uk: 'Історичний центр Моншау' },
    monschau_hoefen: { id: 660, parent: 185, ru: 'район Хёфен', de: 'Stadtteil Höfen', uk: 'район Хьофен' },
    monschau_imgenbroich: { id: 661, parent: 185, ru: 'район Имгенбройх', de: 'Stadtteil Imgenbroich', uk: 'район Імгенбройх' },
    monschau_kalterherberg: { id: 662, parent: 185, ru: 'район Кальтерхерберг', de: 'Stadtteil Kalterherberg', uk: 'район Кальтерхерберг' },
    monschau_konzen: { id: 663, parent: 185, ru: 'район Концен', de: 'Stadtteil Konzen', uk: 'район Концен' },
    monschau_muetzenich: { id: 664, parent: 185, ru: 'район Мютцених', de: 'Stadtteil Mützenich', uk: 'район Мютценіх' },
    monschau_rohren: { id: 665, parent: 185, ru: 'район Рорен', de: 'Stadtteil Rohren', uk: 'район Рорен' },

    bergheim_mitte: { id: 1285, parent: 170, ru: 'район Бергхайм-Митте', de: 'Stadtteil Bergheim-Mitte', uk: 'район Бергхайм-Мітте' },
    bergheim_paffendorf: { id: 1287, parent: 170, ru: 'район Пафендорф', de: 'Stadtteil Paffendorf', uk: 'район Пафендорф' },

    bruhl_innenstadt: { id: 788, parent: 171, ru: 'район Инненштадт', de: 'Stadtteil Innenstadt', uk: 'район Інненштадт' },

    frechen_centrum: { id: 666, parent: 174, ru: 'Центральный район Фрехена', de: 'Stadtteil Zentrum', uk: 'Центральний район Фрехена' },
    frechen_bachem: { id: 667, parent: 174, ru: 'район Бахем', de: 'Stadtteil Bachem', uk: 'район Бахем' },
    frechen_buschbell: { id: 668, parent: 174, ru: 'район Бушбель', de: 'Stadtteil Buschbell', uk: 'район Бушбель' },
    frechen_habbelrath: { id: 669, parent: 174, ru: 'район Хаббелрат', de: 'Stadtteil Habbelrath', uk: 'район Хаббелрат' },
    frechen_koenigsdorf: { id: 670, parent: 174, ru: 'район Кёнигсдорф', de: 'Stadtteil Königsdorf', uk: 'район Кьонігсдорф' },
    frechen_grefrath: { id: 671, parent: 174, ru: 'район Грефрат', de: 'Grefrath', uk: 'район Грефрат' },
    frechen_huecheln: { id: 672, parent: 174, ru: 'район Хюхельн', de: 'Hücheln', uk: 'район Хюхельн' },

    koblenz_ehrenbreitstein: { id: 763, parent: 89, ru: 'район Эренбрайтштайн', de: 'Stadtteil Ehrenbreitstein', uk: 'район Еренбрайтштайн' },
    koblenz_altstadt: { id: 778, parent: 89, ru: ' район Старый город', de: 'Stadtteil Altstadt', uk: 'район Старе місто' },
    koblenz_solzenfels: { id: 782, parent: 89, ru: 'район  Штольценфельс', de: 'Stadtteil Stolzenfels', uk: 'район Штольценфельс' },
    koblenz_südliche_vorstadt: { id: 784, parent: 89, ru: 'район  Южный пригород', de: 'Stadtteil Südliche Vorstadt', uk: 'район Південне передмістя' },

    trier_mitte_gartenfeld: { id: 791, parent: 91, ru: 'округ Центр / Гартенфельд', de: 'Ortsbezirk Trier-Mitte/Gartenfeld', uk: 'округ Центр / Гартенфельд' },
    trier_olewig: { id: 805, parent: 91, ru: 'округ Олевиг', de: 'Ortsbezirk Olewig', uk: 'округ Олевіг' },
    trier_sud: { id: 807, parent: 91, ru: 'округ Южный Трир', de: 'Ortsbezirk Trier-Süd', uk: 'округ Південний Трір' },
    trier_nord: { id: 896, parent: 91, ru: 'округ Северный Трир', de: 'Ortsbezirk Trier-Nord', uk: 'округ Північний Трір' },

    saarburg_saarburg: { id: 920, parent: 618, ru: 'Центральная часть Саарбурга', de: 'Zentraler Stadtbereich Saarburg', uk: 'Центральна частина Саарбурга' },

    luxembourg_ville_haute: { id: 898, parent: 146, ru: 'квартал Верхний город Люксембурга', de: 'Stadtteil Ville Haute', uk: 'квартал Верхнє місто Люксембурга' },
    luxembourg_grund: { id: 899, parent: 146, ru: 'квартал Грунд', de: 'Stadtteil Grund', uk: 'квартал Грунд' },
    luxembourg_pfaffenthal: { id: 900, parent: 146, ru: 'квартал Пфаффенталь', de: 'Stadtteil Pfaffenthal', uk: 'квартал Пфаффенталь' },
    luxembourg_kirchberg: { id: 1290, parent: 146, ru: 'квартал Кирхберг', de: 'Stadtviertel Kirchberg', uk: 'квартал Кірхберг' },
    luxembourg_kirchberg: { id: 1377, parent: 146, ru: 'квартал Вокзал (Gare)', de: 'Stadtteil Gare (Bahnhofsviertel)', uk: 'квартал Вокзалу (Gare)' },

    sumy_zarichnyi: { id: 723, parent: 125, ru: 'Заречный район', de: 'Zaritschnyj-Bezirk', uk: 'Зарічний район' },
    sumy_kowpak: { id: 795, parent: 125, ru: 'Ковпаковский район', de: 'Kowpakivskyj-Bezirk', uk: 'Ковпаківський район' },

  },

  attractions: {

    // Бонн
    bonner_muenster_bonn: { id: 903, ru: 'Боннский кафедральный собор', de: 'Bonner Münster', uk: 'Боннський кафедральний собор' },
    denkmal_beethoven_bonn: { id: 908, ru: 'Памятник Бетховену', de: 'Beethoven-Denkmal', uk: 'Пам’ятник Бетховену' },
    altes_rathaus_bonn: { id: 912, ru: 'Старая ратуша Бонна', de: 'Altes Rathaus Bonn', uk: 'Стара ратуша Бонна' },
    namen_jesu_kirche_bonn: { id: 913, ru: 'Церковь Имени Иисуса', de: 'Namen Jesu Kirche', uk: 'Церква Імені Ісуса' },
    minoritenkirche_bonn: { id: 1293, ru: 'Миноритская церковь Святого Ремигия', de: 'St. Remigius', uk: 'Міноритська церква Святого Ремігія' },

    // Dortmund
    westfalenpark: { ru: 'Вестфаленпарк', de: 'Westfalenpark', uk: 'Вестфаленпарк' },

    //Köln-city
    cologne_cathedral: { id: 717, ru: 'Кёльнский собор', de: 'Kölner Dom', uk: 'Кельнський собор' },
    rathaus_koln: { id: 718, ru: 'Кёльнская ратуша', de: 'Kölner Rathaus', uk: 'Кельнська ратуша' },
    roemisch_germanisches_museum: { id: 747, ru: 'Римско-германский музей', de: 'Römisch-Germanisches Museum', uk: 'Римсько-германський музей' },
    farina_duftmuseum: { id: 743, ru: 'Музей духов в доме Фарина', de: 'Duftmuseum im Farina-Haus', uk: 'Музей парфумів у домі Фаріна' },
    museum_ludwig: { id: 735, ru: 'Музей Людвига', de: 'Museum Ludwig', uk: 'Музей Людвіга' },
    schokoladenmuseum: { id: 1294, ru: 'Музей шоколада', de: 'Schokoladenmuseum', uk: 'Музей шоколаду' },
    miqua_koln: { id: 745, ru: 'Музей в археологическом квартале Кёльна – MiQua', de: 'Museum im archäologischen Viertel Köln – MiQua', uk: 'Музей в археологічному кварталі Кельна – MiQua' },
    wallraf_richartz_museum: { id: 736, ru: 'Музей Вальрафа-Рихарца', de: 'Wallraf-Richartz-Museum', uk: 'Музей Вальрафа-Ріхарцa' },
    koln_bridges: { id: 1395, ru: 'Мосты Кёльна через Рейн', de: 'Kölner Rheinbrücken', uk: 'Мости Кельна через Рейн' },
    leverkusener_brucke_koln: { id: 1397, ru: 'Мост Леверкузенер', de: 'Leverkusener Brücke', uk: 'Міст Леверкузенер' },
    mulheimer_brucke_koln: { id: 1399, ru: 'Мюльхаймский мост', de: 'Mülheimer Brücke', uk: 'Міст Мюльгайм' },
    hohenzollernbrucke_koln: { id: 1400, ru: 'Мост Гогенцоллернов', de: 'Hohenzollernbrücke', uk: 'Міст Гогенцоллернів' },
    zoobruecke_koln: { id: 1403, ru: 'Мост Цообрюке', de: 'Zoobrücke', uk: 'Міст Цообрюке' },
    severinsbruecke_koln: { id: 1407, ru: 'Мост Зеверинс', de: 'Severinsbrücke', uk: 'Міст Зеверінс' },
    deutzerbruecke_koln: { id: 1408, ru: 'Мост Дойц', de: 'Deutzer Brücke', uk: 'Міст Дойц' },
    suedbruecke_koln: { id: 1413, ru: 'Южный мост', de: 'Südbrücke', uk: 'Південний міст' },
    rodenkirchenerbrucke_koln: { id: 1419, ru: 'Роденкирхенский мост', de: 'Rodenkirchener Brücke', uk: 'Роденкірхенський міст' },
    forstbotanischer_garten: { ru: 'Ботанический сад и лесопарк', de: 'Forstbotanischer Garten', uk: 'Ботанічний сад і лісопарк' },
    flora_garten_koln: { id: 1431, ru: 'Ботанический сад Флора', de: 'Botanischer Garten Flora', uk: 'Ботанічний сад Флора' },
    rheinpark_koln: { id: 1436, ru: 'Рейнский парк', de: 'Rheinpark', uk: 'Рейнський парк' },
    tanzbrunnen_koln: { id: 1437, ru: 'Танцующий фонтан', de: 'Tanzbrunnen', uk: 'Танцюючий фонтан' },
    koln_seilbahn: { id: 1415, ru: 'Кёльнская канатная дорога', de: 'Kölner Seilbahn', uk: 'Кельнська канатна дорога' },
    divitia_koln: { id: 1438, ru: 'Руины римского форта Дивития в Кёльне', de: 'Ruinen des römischen Forts Divitia in Köln', uk: 'Руїни римського форту Дивітія в Кельні' },
    guerzenich_koln: { id: 719, ru: 'Гюрцених – исторический концертный зал и гильдейский дом в Кёльне', de: 'Gürzenich – historischer Konzertsaal und Zunfthaus in Köln', uk: 'Гюрценіх – історичний концертний зал і гільдійний дім у Кельні' },
    ostasiatische_kunst_koln: { id: 1384, ru: 'Музей восточно‑азиатского искусства', de: 'Museum für Ostasiatische Kunst', uk: 'Музей східноазіатського мистецтва' },
    museum_schnuetgen_koln: { id: 1380, ru: 'Музей Шнютгена', de: 'Museum Schnütgen', uk: 'Музей Шнютгена' },
    zoo_koln: { id: 1420, ru: 'Кёльнский зоопарк', de: 'Kölner Zoo', uk: 'Кельнський зоопарк' },
    dufthaus_4711_koln: { id: 744, ru: 'Дом одеколона 4711', de: 'Duft-Haus 4711', uk: 'Будинок одеколону 4711' },
    skulpturenpark_koln: { ru: 'Парк скульптур в Кёльне', de: 'Skulpturenpark in Köln', uk: 'Парк скульптур у Кельні' },
    rautenstrauch_joest_museum_koln: { id: 1385, ru: 'Музей Раутенштраух-Йост', de: 'Rautenstrauch-Joest-Museum', uk: 'Музей Раутенштраух-Йост' },
    finkens_garten_koln: { ru: 'Экологический сад Финкенсгартен', de: 'Finkens Garten', uk: 'Екологічний сад Фінкенсгартен' },
    makk_museum_koln: { id: 749, ru: 'Музей прикладного искусства', de: 'Museum für angewandte Kunst', uk: 'Музей прикладного мистецтва' },
    stadtmuseum_koln: { id: 748, ru: 'Кельнский городской музей', de: 'Kölnisches Stadtmuseum', uk: 'Кельнський міський музей' },
    sport_olympia_museum_koln: { id: 1419, ru: 'Немецкий музей спорта и Олимпийских игр', de: 'Deutsches Sport & Olympia Museum', uk: 'Німецький музей спорту та Олімпійських ігор' },
    photographische_sammlung_sk_stiftung_kultur_koln: { id: 1440, ru: 'Фотографическая коллекция культурного фонда SK', de: 'Photographische Sammlung des SK Kulturfonds', uk: 'Фотографічна колекція культурного фонду SK' },
    altstadt_koln: { id: 715, ru: 'Старый город Кёльна', de: 'Altstadt Köln', uk: 'Старе місто Кельна' },
    gross_st_martin_koln: { id: 728, ru: 'Большой Святой Мартин', de: 'Groß St. Martin', uk: 'Великий Святий Мартін' },
    st_maria_himmelfahrt_koln: { id: 732, ru: 'Церковь Успения Пресвятой Девы Марии', de: 'St. Mariä Himmelfahrt', uk: 'Церква Успіння Пресвятої Діви Марії' },
    st_maria_im_kapitol_koln: { id: 730, ru: 'Церковь Святой Марии в Капитолии', de: 'Kirche St. Maria im Kapitol', uk: 'Церква Святої Марії у Капітолії' },
    decksteiner_weiher_koln: { id: 713, ru: 'Озеро Декштайнер Вайер', de: 'Decksteiner Weiher', uk: 'Озеро Декштайнер Вайер' },
    romanische_kirchen_altstadt_koln: { id: 727, ru: 'Романские церкви Старого города Кёльна', de: 'Romanische Kirchen der Altstadt von Köln', uk: 'Романські церкви Старого міста Кельна' },
    old_towers_koln: { ru: 'Старые башни и укрепления Старого Кёльна', de: 'Alte Türme und Befestigungen der Altstadt Kölns', uk: 'Старі башти та укріплення Старого Кельна' },
    rumerturm_koln: { ru: 'Римская башня Römerturm', de: 'Römerturm', uk: 'Римська вежа Römerturm' },
    hahnentorburg_koln: { ru: 'Западные ворота (Hahnentorburg)', de: 'Hahnentorburg (Westtor)', uk: 'Західні ворота (Hahnentorburg)' },
    eigelsteintorburg_koln: { ru: 'Северные ворота (Eigelsteintorburg)', de: 'Eigelsteintorburg (Nordtor)', uk: 'Північні ворота (Eigelsteintorburg)' },
    severinstorburg_koln: { ru: 'Южные ворота (Severinstorburg)', de: 'Severinstorburg (Südtor)', uk: 'Південні ворота (Severinstorburg)' },
    ulrepforte_koln: { ru: 'Южные малые ворота (Ulrepforte)', de: 'Ulrepforte (kleines Südtor)', uk: 'Південні малі ворота (Ulrepforte)' },
    bayenturm_koln: { ru: 'Юго-восточная башня у Рейна (Bayenturm)', de: 'Bayenturm (Südostturm am Rhein)', uk: 'Південно-східна вежа біля Рейну (Bayenturm)' },
    fischmarkt_koln: { id: 720, ru: 'Фишмаркт', de: 'Fischmarkt', uk: 'Фішмаркт' },
    st_gereon_koln: { id: 733, ru: 'Церковь Святого Гереона', de: 'St. Gereon Kirche', uk: 'Церква Святого Герєона' },
    prussian_fortress_system_koln: { ru: 'Прусская крепостная система Кёльна', de: 'Preußisches Festungssystem Köln', uk: 'Прусська фортифікаційна система Кельна' },
    fort_I_inner_koln: { ru: 'Форт I (внутреннее крепостное кольцо)', de: 'Fort I (innerer Festungsring)', uk: 'Форт I (внутрішнє фортифікаційне кільце)' },
    fort_II_inner_koln: { ru: 'Форт II (внутреннее крепостное кольцо)', de: 'Fort II (innerer Festungsring)', uk: 'Форт II (внутрішнє фортифікаційне кільце)' },
    fort_III_inner_koln: { ru: 'Форт III (внутреннее крепостное кольцо)', de: 'Fort III (innerer Festungsring)', uk: 'Форт III (внутрішнє фортифікаційне кільце)' },
    fort_V_inner_koln: { ru: 'Форт V (внутреннее крепостное кольцо)', de: 'Fort V (innerer Festungsring)', uk: 'Форт V (внутрішнє фортифікаційне кільце)' },
    fort_VI_inner_koln: { ru: 'Форт VI (внутреннее крепостное кольцо)', de: 'Fort VI (innerer Festungsring)', uk: 'Форт VI (внутрішнє фортифікаційне кільце)' },
    fort_IX_inner_koln: { ru: 'Форт IX (внутреннее крепостное кольцо)', de: 'Fort IX (innerer Festungsring)', uk: 'Форт IX (внутрішнє фортифікаційне кільце)' },
    fort_IV_outer_koln: { ru: 'Форт IV (внешнее крепостное кольцо)', de: 'Fort IV (äußerer Festungsring)', uk: 'Форт IV (зовнішнє фортифікаційне кільце)' },
    fort_V_outer_koln: { ru: 'Форт V (внешнее крепостное кольцо)', de: 'Fort V (äußerer Festungsring)', uk: 'Форт V (зовнішнє фортифікаційне кільце)' },
    fort_VI_outer_koln: { ru: 'Форт VI (внешнее крепостное кольцо)', de: 'Fort VI (äußerer Festungsring)', uk: 'Форт VI (зовнішнє фортифікаційне кільце)' },
    fort_IX_outer_koln: { ru: 'Форт IX (внешнее крепостное кольцо)', de: 'Fort IX (äußerer Festungsring)', uk: 'Форт IX (зовнішнє фортифікаційне кільце)' },
    fort_X_outer_koln: { ru: 'Форт X (внешнее крепостное кольцо)', de: 'Fort X (äußerer Festungsring)', uk: 'Форт X (зовнішнє фортифікаційне кільце)' },
    fort_XI_outer_koln: { ru: 'Форт XI (внешнее крепостное кольцо)', de: 'Fort XI (äußerer Festungsring)', uk: 'Форт XI (зовнішнє фортифікаційне кільце)' },
    st_kunibert_koln: { id: 731, ru: 'Базилика Святого Куниберта', de: 'Basilika St. Kunibert', uk: 'Базиліка Святого Куніберта' },
    st_aposteln_koln: { id: 734, ru: 'Церковь Святого Апостола', de: 'St. Aposteln', uk: 'Церква Святого Апостола' },
    fischweiberbrunnen_koln: { id: 721, ru: 'Фонтан рыбных торговок', de: 'Fischweiberbrunnen', uk: 'Фонтан рибних торговок' },

    // Эссен
    historischer_stadtkern_kettwig: { id: 1417, ru: 'Исторический центр Кеттвига', de: 'Historischer Stadtkern Kettwig', uk: 'Історичний центр Кеттвіга' },
    villa_huegel_essen: { id: 1428, ru: 'Вилла Хюгель', de: 'Villa Hügel', uk: 'Вілла Гюґель' },

    // arnsberg округ
    // Хохзауэрланд Kreis
    // sundern
    sorpesee_sundern: { id: 741, ru: 'Озеро Сорпе', de: 'Sorpesee', uk: 'Озеро Сорпе' },
    ehrenmal_langscheid: { id: 742, ru: 'Мемориал Лангшайд', de: 'Ehrenmal Langscheid', uk: 'Меморіал Лангшайд' },
    burg_amecke: { id: 746, ru: 'Замок Амеке', de: 'Schloss Amecke', uk: 'Замок Амеке' },

    // Märkischer Kreis
    // Iserlohn
    dechenhohle_iserlohn: { ru: 'Пещера Дехенхёле', de: 'Dechenhöhle', uk: 'Печера Дехенхёле' },

    // Lüdenscheid
    altstadt_luedenscheid: { id: 1432, ru: 'Старый город Люденшайда', de: 'Altstadt Lüdenscheid', uk: 'Старе місто Люденшайда' },
    erloeserkirche_luedenscheid: { id: 1433, ru: 'Церковь Спасителя', de: 'Erlöserkirche', uk: 'Церква Спасителя' },
    rathausplatz_luedenscheid: { id: 1442, ru: 'Центральная площадь Люденшайда', de: 'Rathausplatz von Lüdenscheid', uk: 'Центральна площа Люденшайда' },
    brunnen_altstadt_luedenscheid: { id: 1434, ru: 'Фонтан на площади Графа Энгельберта', de: 'Brunnen auf dem Graf-Engelbert-Platz', uk: 'Фонтан на площі Графа Енгельберта' },
    sternplatz_luedenscheid: { id: 1443, ru: 'Площадь Штерн', de: 'Sternplatz', uk: 'Площа Штерн' },
    onkel_willi_denkmal_sternplatz_luedenscheid: { id: 1444, ru: 'Памятник дяде Вилли', de: 'Denkmal von Onkel Willi', uk: 'Пам’ятник дядьку Віллі' },
    fontain_sternplatz_luedenscheid: { ru: 'Фонтан на площади Штернплац', de: 'Brunnen auf dem Sternplatz', uk: 'Фонтан на площі Штернплац' },
    history_museum_luedenscheid: { ru: 'Исторический музей Люденшайда', de: 'Geschichtsmuseum Lüdenscheid', uk: 'Історичний музей Люденшайда' },
    christuskirche_luedenscheid: { ru: 'Псевдоготическая церковь Христа', de: 'Pseudogotische Christuskirche', uk: 'Псевдоготична церква Христа' },
    versetalsperre_luedenscheid: { id: 1425, ru: 'Водохранилище Верзе', de: 'Versetalsperre', uk: 'Водосховище Верзе' },
    st_joseph_medardus: { ru: 'Церковь Святого Йозефа и Медарда', de: 'Kirche St. Joseph und Medardus', uk: 'Церква Святого Йосипа та Медарда' },
    schloss_neuenhof_luedenscheid: { ru: 'Замок Нойенхоф', de: 'Schloss Neuenhof', uk: 'Замок Нойенхоф' },
    schloss_oedenthal_luedenscheid: { ru: 'Усадьба Оеденталь', de: 'Schloss Oedenthal', uk: 'Садиба Оеденталь' },
    bremecker_hammer_luedenscheid: { ru: 'Bremecker Hammer – технико-исторический музей кузнечного дела', de: 'Bremecker Hammer', uk: 'Bremecker Hammer – техніко-історичний музей ковальського ремесла' },
    phaenomenta_luedenscheid: { ru: 'Научный центр ФЕНОМЕНТА', de: 'PHÄNOMENTA', uk: 'Науковий центр ФЕНОМЕНТА' },
    stilleking_luedenscheid: { ru: 'Природный заповедник Стиллекинг', de: 'Naturschutzgebiet Stilleking', uk: 'Природний заповідник Стиллекінг' },
    stadtbücherei_lüdenscheid: { id: 1435, ru: 'Городская библиотека', de: 'Stadtbücherei Lüdenscheid', uk: 'Міська бібліотека' },

    // Altena
    burg_altena: { id: 1422, ru: 'Замок Альтена', de: 'Burg Altena', uk: 'Замок Альтена' },
    drahtmuseum_altena: { id: 1423, ru: 'Немецкий музей проволоки', de: 'Deutsches Drahtmuseum', uk: 'Німецький музей дроту' },
    fuelbecketalsperre_altena: { id: 1430, ru: 'Водохранилище Фюльбекке', de: 'Fuelbecketalsperre', uk: 'Водосховище Фюльбекке' },
    lutherkirche_altena: { ru: 'Евангелическо-лютеранская церковь Лютера', de: 'Lutherkirche Altena', uk: 'Євангелічно-лютеранська церква Лютера' },
    gustav_selve_altena: { ru: 'Памятник Густаву Сельве', de: 'Gustav-Selve-Denkmal', uk: 'Пам’ятник Густаву Сельве' },
    st_matthaeus_church_altena: { ru: 'Приходская церковь Святого Матфея', de: 'Katholische Pfarrkirche St. Matthäus', uk: 'Парафіяльна церква Святого Матвія' },

    // Detmold okrug
    // край lippe 
    // detmold
    altstadt_detmold: { id: 1370, ru: 'Исторический центр Детмольда', de: 'Historischer Stadtkern Detmold', uk: 'Історичний центр Детмольда' },
    castle_detmold: { id: 1373, ru: 'Княжеский резиденц-замок Детмольда', de: 'Fürstliches Residenzschloss Detmold', uk: 'Князівський резиденц-замок Детмольда' },
    hermannsdenkmal_detmold: { id: 1390, ru: 'Памятник Герману', de: 'Hermannsdenkmal', uk: 'Пам’ятник Герману' },

    // Хорн-Бад-Майнберг
    externsteine_horn_bad_meinberg: { id: 1387, ru: 'Экстернштайне', de: 'Externsteine', uk: 'Екстернштайне' },

    // Падеборн
    schloss_neuhaus_paderborn: { id: 1406, ru: 'Замок Нойхаус', de: 'Schloss Neuhaus', uk: 'Замок Нойхаус' },
    lippesee_paderborn: { id: 1411, ru: 'Озеро Липпе', de: 'Lippesee', uk: 'Озеро Ліппе' },

    // Düsseldorf okrug
    // край mettmann 
    // velbert
    langenberg_altstadt_velbert: { id: 737, ru: 'Старый город Лангенберг', de: 'Altstadt Langenberg', uk: 'Старе місто Лангенберг' },
    langenberg_alte_kirche_velbert: { id: 739, ru: 'Старая церковь Лангеберг', de: 'Alte Kirche Langenberg', uk: 'Стара церква Лангенберг' },
    langenberg_burgerhaus_velbert: { id: 740, ru: 'Исторический общественный дом Лангенберга', de: 'Historisches Bürgerhaus Langenberg', uk: 'Історичний громадський будинок Лангенберга' },

    // Münster округ
    // край Recklinghausen
    // Dorsten
    lembeck_dorsten: { id: 893, ru: 'Замок Лембек', de: 'Schloss Lembeck', uk: 'Замок Лембек' },

    // Köln okrug
    // Aachen Kreis
    // Monschau
    historic_center_monschau: { ru: 'Старый город Моншау', de: 'Altstadt Monschau', uk: 'Старе місто Моншау' },
    burg_monschau: { id: 1401, ru: 'Замок Моншау', de: 'Burg Monschau', uk: 'Замок Моншау' },
    rotes_haus_monschau: { ru: 'Красный дом', de: 'Rotes Haus', uk: 'Червоний будинок' },
    senfmuehle_monschau: { id: 916, ru: 'Историческая горчичная мельница', de: 'Historische Senfmühle', uk: 'Історичний гірчичний млин' },
    glashuette_monschau: { id: 918, ru: 'Стеклодувная мастерская', de: 'Glashütte', uk: 'Склодувна майстерня' },
    tuchmacherbrunnen_monschau: { ru: 'Фонтан ткачей в Моншау', de: 'Tuchmacherbrunnen in Monschau', uk: 'Фонтан ткачів у Моншау' },

    // Rhein-Erft-Kreis
    // Bergheim
    aachener_tor_bergheim: { id: 1284, ru: 'Аахенские ворота', de: 'Aachener Tor', uk: 'Аахенські ворота' },
    burg_bergheim: { id: 1286, ru: 'Замок Паффендорф', de: 'Schloss Paffendorf', uk: 'Замок Паффендорф' },
    st_pankratius_paffendorf: { id: 1288, ru: 'Церковь Святого Панкратия', de: 'St. Pankratius', uk: 'Церква Святого Панкратія' },

    // Brühl
    bruhl_palaces: { id: 787, ru: 'Дворцы Брюля: ансамбль Аугустусбург и Фалькенлюст', de: 'Schlösser Brühl: Augustusburg & Falkenlust', uk: 'Палаци Брюля: ансамбль Аугустусбург і Фалькенлюст' },
    bruehl_augustusburg: { id: 789, ru: 'Дворец Аугустусбург', de: 'Schloss Augustusburg', uk: 'Палац Аугустусбург' },
    bruehl_falkenlust: { id: 790, ru: 'Дворец Фалькенлюст', de: 'Schloss Falkenlust', uk: 'Палац Фалькенлюст' },
    max_ernst_museum: { id: 905, ru: 'Музей Макса Эрнста', de: 'Max Ernst Museum', uk: 'Музей Макса Ернста' },
    phantasialand: { ru: 'Парк развлечений Phantasialand', de: 'Phantasialand', uk: 'Парк розваг Phantasialand' },

    // Frechen
    burg_bachem_frechen: { id: 1404, ru: 'Замок Бахем', de: 'Burg Bachem', uk: 'Замок Бахем' },
    keramion_frechen: { id: 1409, ru: 'Керамион – Центр современной и исторической керамики', de: 'KERAMION – Zentrum für moderne und historische Keramik', uk: 'Кераміон – Центр сучасної та історичної кераміки' },
    johann_schmitz_platz_frechen: { id: 1391, ru: 'Площадь Йоханна Шмитца («площадь Ратуши»)', de: 'Johann-Schmitz-Platz in Frechen', uk: 'Площа Йоханна Шміця («площа Ратуші»)' },
    altes_rathaus_frechen: { id: 1392, ru: 'Старая ратуша Фрехена', de: 'Altes Rathaus Frechen', uk: 'Стара ратуша Фрехена' },
    rathausbrunnen_frechen: { id: 1393, ru: 'Фонтан перед ратушей', de: 'Brunnen vor dem Rathaus', uk: 'Фонтан перед ратушею' },
    klüttenbrunnen_frechen: { id: 1394, ru: 'Фонтан Клюттенбрюннен', de: 'Klüttenbrunnen', uk: 'Фонтан Клюттенбрюннен' },
    st_audomar_frechen: { id: 1388, ru: 'Церковь Святого Одомара', de: 'Kirche St. Audomar', uk: 'Церква Святого Одомара' },
    evangelischeKirche_frechen: { ru: 'Евангелическая церковь', de: 'Evangelische Kirche', uk: 'Євангелічна церква' },

    // Rhein-Sieg-Kreis 
    // Königswinter 
    drachenfels: { ru: 'Гора Драхенфельс', de: 'Drachenfels', uk: 'Гора Драхенфельс' },
    drachenfelsbahn: { ru: 'Железная дорога Драхенфельс', de: 'Drachenfelsbahn', uk: 'Залізниця Драхенфельса' },
    schloss_drachenburg: { ru: 'Дворец Драхенбург', de: 'Schloss Drachenburg', uk: 'Палац Драхенбург' },
    drachenfels_ruins: { ru: 'Руины замка Драхенфельс', de: 'Ruinen der Burg Drachenfels', uk: 'Руїни замку Драхенфельс' },
    nibelungenhalle: { ru: 'Зал Нибелунгов', de: 'Nibelungenhalle', uk: 'Зал Нібелунгів' },
    reptile_zoo: { ru: 'Зоопарк рептилий Драхенфельс', de: 'Reptilienzoo Drachenfels', uk: 'Зоопарк рептилій Драхенфельс' },
    heisterbach_konigswinter: { ru: 'Аббатство Хайстербах', de: 'Abtei Heisterbach', uk: 'Абатство Гайстербах' },
    chorruine_heisterbach_konigswinter: { ru: 'Руины хора бывшей монастырской церкви', de: 'Ruinen des Chors der ehemaligen Klosterkirche', uk: 'Руїни хору колишньої монастирської церкви' },
    st_peter_heisterbach_konigswinter: { ru: 'Церковь Святого Петра в Хайстербахе', de: 'Kirche St. Peter in Heisterbach', uk: 'Церковь Святого Петра в Хайстербахе' },

    // Lohmar
    st_johannes_enthauptung_lohmar: { ru: 'Церковь Святого Иоанна Крестителя', de: 'Kirche St. Johannes Enthauptung', uk: 'Церква Святого Іоанна Хрестителя' },

    // rheinland-pfalz
    // Trier
    portaNigra_trier: { id: 793, ru: 'Порта Нигра («Чёрные ворота»)', de: 'Porta Nigra', uk: 'Порта Нігра («Чорні ворота»)' },
    amphitheater_trier: { id: 804, ru: 'Римский амфитеатр', de: 'Römisches Amphitheater', uk: 'Римський амфітеатр' },
    kaiserthermen_trier: { id: 806, ru: 'Римские императорские бани', de: 'Römische Kaiserthermen', uk: 'Римські імператорські терми' },
    basilica_of_constantine_trier: { id: 800, ru: 'Базилика Константина', de: 'Konstantin-Basilika', uk: 'Базиліка Константина' },
    barbarathermen_trier: { id: 892, ru: 'Барбарские термы', de: 'Barbarathermen', uk: 'Барбарські терми' },
    roman_bridge_trier: { id: 799, ru: 'Римский мост', de: 'Römerbrücke', uk: 'Римський міст' },
    cathedral_trier: { id: 797, ru: 'Кафедральний собор', de: 'Trierer Dom', uk: 'Кафедральний собор' },
    basilikaStPaulinus_trier: { id: 895, ru: 'Базилика Святого Паулина', de: 'Basilika St. Paulinus', uk: 'Базиліка Святого Пауліна' },
    liebfrauenkirche_trier: { id: 801, ru: 'Церковь Богоматери', de: 'Liebfrauenkirche', uk: 'Церква Богородиці' },
    altstadt_trier: { id: 792, ru: 'Старый город Трира', de: 'Altstadt Trier', uk: 'Старе місто Тріра' },
    kurfuerstliches_palais_trier: { id: 901, ru: 'Избирательский (курфюрстский) дворец', de: 'Kurfürstliches Palais', uk: 'Виборчий (курфюрстський) палац' },
    hauptmarkt_trier: { id: 798, ru: 'Главная рыночная площадь', de: 'Hauptmarkt', uk: 'Головна ринкова площа' },
    steipe_trier: { id: 802, ru: 'Штайпе', de: 'Steipe', uk: 'Штайпе' },
    petrusbrunnen_trier: { id: 803, ru: 'Фонтан Святого Петра', de: 'Petrusbrunnen', uk: 'Фонтан Святого Петра' },

    //Saarburg 
    altstadt_saarburg: { id: 919, ru: 'Старый город Саарбурга', de: 'Altstadt Saarburg', uk: 'Старе місто Саарбурга' },
    wasserfall_saarburg: { id: 921, ru: 'Водопад Саарбурга', de: 'Wasserfall von Saarburg', uk: 'Водоспад Саарбурга' },
    burg_saarburg: { id: 923, ru: 'Замок Саарбурга', de: 'Burg Saarburg', uk: 'Замок Саарбурга' },
    amuseum_saarburg: { id: 922, ru: 'Амюзеум Саарбург', de: 'Amüseum Saarburg', uk: 'Амюзеум Саарбург' },

    // Koblenz
    ehrenbreitstein_koblenz: { id: 762, ru: 'Крепость Эренбрайтштайн', de: 'Festung Ehrenbreitstein', uk: 'Фортеця Еренбрайтштайн' }, // routes: 'castles_rhine_valley'
    stolzenfels_koblenz: { id: 781, ru: 'Замок Штольценфельс', de: 'Schloss Stolzenfels', uk: 'Замок Штольценфельс' }, // routes: 'castles_rhine_valley'
    deutsches_eck_koblenz: { id: 777, ru: 'Немецкий угол', de: 'Deutsches Eck', uk: 'Німецький кут' }, // routes: 'castles_rhine_valley'
    kurfuerstliches_schloss_koblenz: { id: 785, ru: 'Курфюрстский дворец', de: 'Kurfürstliches Schloss', uk: 'Курфюрстський палац' },
    altstadt_koblenz: { id: 779, ru: 'Старый город Кобленца', de: 'Altstadt Koblenz', uk: 'Старе місто Кобленца' }, // routes: 'castles_rhine_valley'
    citykirche_koblenz: { id: 780, ru: 'Иезуитская церковь Кобленца (Citykirche)', de: 'Jesuitenkirche Koblenz (Citykirche)', uk: 'Єзуїтська церква Кобленца (Citykirche)' },
    schengelbrunnen: { id: 783, ru: 'Фонтан «Шенгель»', de: 'Schängelbrunnen', uk: 'Фонтан «Шенгель»' },
    marktfrau_und_schutzmann_koblenz: { id: 786, ru: 'Скульптура «Торговка и полицейский»', de: 'Die Figurengruppe «Marktfrau und Schutzmann»', uk: 'Скульптурна група «Ринкова торговка та поліцейський»' },
    liebfrauenkirche_koblenz: { id: 910, ru: 'Церковь Либфрауэнкирхе', de: 'Liebfrauenkirche', uk: 'Церква Лібфрауенкірхе' },
    historicalColumn_koblenz: { id: 1283, ru: 'Историческая колонна', de: 'Historische Säule', uk: 'Історична колона' },
    entenbrunnen_koblenz: { id: 1379, ru: 'Утиный фонтан', de: 'Entenbrunnen', uk: 'Качиний фонтан' },

    lahneck: { id: 766, is_active: 0, ru: 'Замок Ланек', de: 'Burg Lahneck', uk: 'Замок Ланек' }, // routes: 'castles_rhine_valley'
    marksburg: { id: 767, is_active: 0, ru: 'Замок Марксбург', de: 'Burg Marksburg', uk: 'Замок Марксбург' }, // routes: 'castles_rhine_valley'
    katz: { id: 768, is_active: 0, ru: 'Замок Кац', de: 'Burg Katz', uk: 'Замок Кац' }, // routes: 'castles_rhine_valley'
    rheinfels: { id: 769, is_active: 0, ru: 'Замок Райнфельс', de: 'Burg Rheinfels', uk: 'Замок Райнфельс' }, // routes: 'castles_rhine_valley'
    loreley: { id: 765, is_active: 0, ru: 'Лореляй', de: 'Loreley', uk: 'Лореляй' }, // routes: 'castles_rhine_valley'
    maus: { id: 770, is_active: 0, ru: 'Замок Маус', de: 'Burg Maus', uk: 'Замок Маус' }, // routes: 'castles_rhine_valley'
    schonburg: { id: 771, is_active: 0, ru: 'Замок Шёнбург', de: 'Burg Schönburg', uk: 'Замок Шенбург' }, // routes: 'castles_rhine_valley'
    pfalzgrafenstein: { id: 772, is_active: 0, ru: 'Замок Пфальцграфенштайн', de: 'Burg Pfalzgrafenstein', uk: 'Замок Пфальцграфенштайн' }, // routes: 'castles_rhine_valley'
    stahleck: { id: 773, is_active: 0, ru: 'Замок Шталек', de: 'Burg Stahleck', uk: 'Замок Шталек' }, // routes: 'castles_rhine_valley'
    sooneck: { id: 774, is_active: 0, ru: 'Замок Зоонек', de: 'Burg Sooneck', uk: 'Замок Зоонек' }, // routes: 'castles_rhine_valley'
    reichenstein: { id: 775, is_active: 0, ru: 'Замок Райхенштайн', de: 'Burg Reichenstein', uk: 'Замок Райхенштайн' }, // routes: 'castles_rhine_valley'
    rheinstein: { id: 776, is_active: 0, ru: 'Замок Райнштайн', de: 'Burg Rheinstein', uk: 'Замок Райнштайн' }, // routes: 'castles_rhine_valley'


    //luxembourg
    ansembourg_castle: { id: 751, ru: 'Новый замок Ансембург', de: 'Schloss Ansembourg', uk: 'Новий замок Ансембурґ' }, // routes: 'seven_castles'
    koerich_castle: { id: 752, ru: 'Замок Керих', de: 'Burg Koerich', uk: 'Замок Керіх' }, // routes: 'seven_castles'
    musee_drai_eechelen_luxembourg: { id: 1289, ru: 'Музей «Три жёлудя»', de: 'Museum „Drei Eicheln“', uk: 'Музей «Три жолуді»' },
    fort_thungen_luxembourg: { id: 1291, ru: 'Форт Тюнген', de: 'Fort Thüngen', uk: 'Форт Тюнген' },
    old_town_luxembourg: { id: 897, ru: 'Старый город Люксембурга', de: 'Altstadt Luxemburg', uk: 'Старе місто Люксембурга' },
    casemates_du_bock_luxembourg: { id: 902, ru: 'Казематы Бок', de: 'Bock-Kasematten', uk: 'Каземати Бок' },
    abbey_neumunster_luxembourg: { id: 911, ru: 'Абатство Неймюнстер', de: 'Abtei Neumünster', uk: 'Абатство Неймюнстер' },
    pont_du_chateau_luxembourg: { id: 1374, ru: 'Мост Понт-дю-Шато', de: 'Pont du Château Brücke', uk: 'Міст Понт-дю-Шато' },
    bridges_luxembourg: { id: 1375, ru: 'Мосты и виадуки Люксембурга', de: 'Brücken und Viadukte von Luxemburg', uk: 'Мости та віадуки Люксембурга' },
    passerelle_luxembourg: { id: 1378, ru: 'Мост Пассерель', de: 'Passerelle-Brücke', uk: 'Міст Пассерель' },
    adolphe_luxembourg: { id: 1376, ru: 'Мост Адольфа', de: 'Adolphe-Brücke', uk: 'Міст Адольфа' },
    notre_dame_cathedral_luxembourg: { id: 907, ru: 'Собор Люксембургской Богоматери', de: 'Kathedrale Notre-Dame Luxemburg', uk: 'Собор Люксембургської Богоматері' },
    grand_ducal_palace_luxembourg: { id: 909, ru: 'Дворец Великих герцогов', de: 'Großherzoglicher Palast', uk: 'Палац Великого герцога' },
    hammelsmarsch_luxembourg: { id: 914, ru: 'Фонтан «Хэммельсмарш»', de: 'Brunnen «Hämmelsmarsch»', uk: 'Фонтан «Хеммельсмарш»' },
    acrobats_luxembourg: { id: 915, ru: 'Скульптурная группа «Акробаты»', de: 'Skulpturengruppe «Akrobaten»', uk: 'Скульптурна група «Акробати»' },

    mersch_castle: { id: 753, is_active: 0, ru: 'Замок Мерш', de: 'Schloss Mersch', uk: 'Замок Мерш' }, // routes: 'seven_castles'
    schoenfels_castle: { id: 754, is_active: 0, ru: 'Замок Шёнфельс', de: 'Schloss Schoenfels', uk: 'Замок Шёнфельс' }, // routes: 'seven_castles'
    hollenfels_castle: { id: 756, is_active: 0, ru: 'Замок Холленфельс', de: 'Schloss Hollenfels', uk: 'Замок Холленфельс' }, // routes: 'seven_castles'
    ansembourg_ruins: { id: 758, is_active: 0, ru: 'Руины старого замка Ансембург', de: 'Ruinen der alten Burg Ansemburg', uk: 'Руїни старого замку Ансембург' }, // routes: 'seven_castles'
    septfontaines_castle: { id: 760, is_active: 0, ru: 'Замок Сетфонтен', de: 'Schloss Septfontaines', uk: 'Замок Сетфонтен' }, // routes: 'seven_castles'

    // Ukraine
    // Sumska oblast
    // Sumy city
    sumy_spaso_preobrazhensky: { id: 726, ru: 'Спасо-Преображенский собор', de: 'Spaso-Preobraschenski-Kathedrale', uk: 'Спасо-Преображенський собор' },
    pokrovska_square_sumy: { id: 722, ru: 'Покровская площадь', de: 'Pokrowska-Platz', uk: 'Покровська площа' },
    sumy_altanka: { id: 724, ru: 'Альтанка', de: 'Der Pavillon', uk: 'Альтанка' },
    onatsky_museum_sumy: { id: 725, ru: 'Сумской областной художественный музей им. Н. Онацкого', de: 'Kunstmuseum der Oblast Sumy N. Onazkyj', uk: 'Сумський обласний художній музей ім. Н. Онацького' },
    sumy_regional_museum: { id: 729, ru: 'Сумской областной краеведческий музей', de: 'Regionalmuseum für Heimatkunde Sumy', uk: 'Сумський обласний краєзнавчий музей' },
    afghan_square_sumy: { id: 794, ru: 'Афганский сквер', de: 'Afghanischer Park', uk: 'Афганський сквер' },
    afghan_memorial_sumy: { id: 796, ru: 'Мемориал погибшим воинам-интернационалистам', de: 'Gedenkstätte für die gefallenen Soldaten-Internationalisten', uk: 'Меморіал загиблим воїнам-інтернаціоналістам' },

    Unesco_Title: { ru: "Достопримечательности ЮНЕСКО", uk: "Пам’ятки ЮНЕСКО", de: "UNESCO-Welterbestätten" }

  },

  events: {
    karneval_koln: { id: 924, ru: "Кельнский карнавал", uk: "Кельнський карнавал", de: "Kölner Karneval" },
    winterleuchten_dortmund: { id: 925, ru: "Сад света в Вестфаленпарке", uk: "Сад світла у Вестфаленпарку", de: "Winterleuchten im Westfalenpark" },
    christmas_market_dortmund: { id: 926, ru: "Рождественская ярмарка и главная рождественская ёлка Дортмунда", uk: "Різдвяний ярмарок і головна різдвяна ялинка Дортмунда", de: "Weihnachtsmarkt und der große Weihnachtsbaum in Dortmund" },
    ballon_fest_bonn: { id: 1381, ru: "Фестиваль воздушных шаров", uk: "Фестиваль повітряних куль", de: "Ballonfestival" },
  },

  routes: {
    mullerthal_trail: { id: 761, ru: "Мюллертальская тропа", uk: "Мюллертальська стежка", de: "Mullerthal Trail" },
    seven_castles: { id: 750, ru: "Долина семи замков", uk: "Долина семи замків", de: "Tal der sieben Schlösser" },
    castles_rhine_valley: { id: 764, ru: "Долина Среднего Рейна", uk: "Долина Середнього Рейну", de: "Mittelrheintal" },
  }
}

export default datas