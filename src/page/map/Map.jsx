import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './Map.scss';
import BreadCrumbs from '../../components/breadCrumbs/BreadCrumbs.jsx';
import datas from '../../datas/minimalIndex.js'
import { Helmet } from 'react-helmet-async';

const sitemap = { ru: "Карта сайта", uk: "Мапа сайту", de: "Sitemap" };
const t = datas
const routes = { ru: "Маршруты", de: "Routen", uk: "Маршрути" };
const events = { ru: "Мероприятия/События", de: "Veranstaltungen", uk: "Заходи" };
const attractions = { ru: "Достопримечательности", de: "Sehenswürdigkeiten", uk: "Пам'ятки" };
import AdSense from "../../components/adSense/AdSense.jsx";

const Map = () => {
  const { lang } = useSelector((state) => state.language);

  // BreadCrumbs
  const crumbs = [
    {
      label: lang === 'ru' ? 'Главная' : lang === 'de' ? 'Startseite' : 'Головна',
      path: '/'
    },
    { label: sitemap[lang] }
  ];

  return (
    <div className='map'>

      <Helmet>
        <title>{sitemap[lang]}</title>
      </Helmet>

      <AdSense />

       <aside className="map__sidebar">
          <AdSense />
        </aside>

      <BreadCrumbs crumbs={crumbs} />

      <div className='map__pages'>
        <ul>
          {/* Германия */}
          <li>
            <Link to="/germany"><strong>{t.countries.germany[lang]}</strong></Link>
            <ul>
              <li><span>{routes[lang]}</span>
                <ul>
                  <li><Link to="/germany/routes/castles_rhine_valley">{t.routes.castles_rhine_valley[lang]}</Link></li>
                </ul>
              </li>

              {/* Рейнланд-Пфальц */}<br></br>
              <li><Link to="/germany/rheinland_pfalz">{t.regions.rheinland_pfalz[lang]}</Link>
                <ul>

                  {/* Район Майен‑Кобленц */}
                  <li><Link to="/germany/rheinland_pfalz/mayen_koblenz">{t.districts.mayen_koblenz[lang]}</Link></li>

                  {/* Район Трир-Саарбург */}
                  <li><Link to="/germany/rheinland_pfalz/trier_saarburg">{t.districts.trier_saarburg[lang]}</Link>
                    <ul>
                      <li><span>{t.subRegions.saarburg_kell[lang]}</span>
                        <ul>
                          {/* Саарбург - город */}
                          <li><Link to="/germany/rheinland_pfalz/trier_saarburg/saarburg_city">{t.cities.saarburg_city[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/rheinland_pfalz/trier_saarburg/saarburg_city/attractions/altstadt_saarburg">{t.attractions.altstadt_saarburg[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/rheinland_pfalz/trier_saarburg/saarburg_city/attractions/wasserfall_saarburg">{t.attractions.wasserfall_saarburg[lang]}</Link></li>
                                  <li><Link to="/germany/rheinland_pfalz/trier_saarburg/saarburg_city/attractions/amuseum_saarburg">{t.attractions.amuseum_saarburg[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/rheinland_pfalz/trier_saarburg/saarburg_city/attractions/burg_saarburg">{t.attractions.burg_saarburg[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>

                    </ul>
                  </li>

                  {/* Трир - город */}
                  <li><Link to="/germany/rheinland_pfalz/city/trier">{t.cities.trier[lang]}</Link>
                    <ul>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/altstadt_trier">{t.attractions.altstadt_trier[lang]}</Link>
                        <ul>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/hauptmarkt_trier">{t.attractions.hauptmarkt_trier[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/steipe_trier">{t.attractions.steipe_trier[lang]}</Link></li>
                              <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/petrusbrunnen_trier">{t.attractions.petrusbrunnen_trier[lang]}</Link></li>
                            </ul>
                          </li>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/portaNigra_trier">{t.attractions.portaNigra_trier[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/cathedral_trier">{t.attractions.cathedral_trier[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/liebfrauenkirche_trier">{t.attractions.liebfrauenkirche_trier[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/basilica_of_constantine_trier">{t.attractions.basilica_of_constantine_trier[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/kurfuerstliches_palais_trier">{t.attractions.kurfuerstliches_palais_trier[lang]}</Link></li>
                        </ul>
                      </li>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/kaiserthermen_trier">{t.attractions.kaiserthermen_trier[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/amphitheater_trier">{t.attractions.amphitheater_trier[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/barbarathermen_trier">{t.attractions.barbarathermen_trier[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/roman_bridge_trier">{t.attractions.roman_bridge_trier[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/trier/attractions/basilikaStPaulinus_trier">{t.attractions.basilikaStPaulinus_trier[lang]}</Link></li>
                    </ul>
                  </li>

                  {/* Кобленц - город */}
                  <li><Link to="/germany/rheinland_pfalz/city/koblenz">{t.cities.koblenz[lang]}</Link>
                    <ul>
                      <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/ehrenbreitstein_koblenz">{t.attractions.ehrenbreitstein_koblenz[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/stolzenfels_koblenz">{t.attractions.stolzenfels_koblenz[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/kurfuerstliches_schloss_koblenz">{t.attractions.kurfuerstliches_schloss_koblenz[lang]}</Link></li>
                      <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/altstadt_koblenz">{t.attractions.altstadt_koblenz[lang]}</Link>
                        <ul>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/deutsches_eck_koblenz">{t.attractions.deutsches_eck_koblenz[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/citykirche_koblenz">{t.attractions.citykirche_koblenz[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/liebfrauenkirche_koblenz">{t.attractions.liebfrauenkirche_koblenz[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/schengelbrunnen">{t.attractions.schengelbrunnen[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/marktfrau_und_schutzmann_koblenz">{t.attractions.marktfrau_und_schutzmann_koblenz[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/historicalColumn_koblenz">{t.attractions.historicalColumn_koblenz[lang]}</Link></li>
                          <li><Link to="/germany/rheinland_pfalz/city/koblenz/attractions/entenbrunnen_koblenz">{t.attractions.entenbrunnen_koblenz[lang]}</Link></li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

              {/* НРВ */}<br></br>
              <li><Link to="/germany/nrw">{t.regions.nrw[lang]}</Link>
                <ul>

                  {/* Bonn город */}
                  <li><Link to="/germany/nrw/city/bonn">{t.cities.bonn[lang]}</Link>
                    <ul>
                      <li><span>{events[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/city/bonn/events/ballon_fest_bonn">{t.events.ballon_fest_bonn[lang]}</Link> </li>
                        </ul>
                      </li>
                    </ul>
                    <ul>
                      <li><span>{attractions[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/city/bonn/attractions/bonner_muenster_bonn">{t.attractions.bonner_muenster_bonn[lang]}</Link></li>
                          <li><Link to="/germany/nrw/city/bonn/attractions/denkmal_beethoven_bonn">{t.attractions.denkmal_beethoven_bonn[lang]}</Link></li>
                          <li><Link to="/germany/nrw/city/bonn/attractions/altes_rathaus_bonn">{t.attractions.altes_rathaus_bonn[lang]}</Link></li>
                          <li><Link to="/germany/nrw/city/bonn/attractions/namen_jesu_kirche_bonn">{t.attractions.namen_jesu_kirche_bonn[lang]}</Link></li>
                          <li><Link to="/germany/nrw/city/bonn/attractions/minoritenkirche_bonn">{t.attractions.minoritenkirche_bonn[lang]}</Link></li>
                        </ul>
                      </li>
                    </ul>

                  </li>

                  {/* Dortmund город */}
                  <li><Link to="/germany/nrw/city/dortmund">{t.cities.dortmund[lang]}</Link>
                    <ul>
                      <li><span>{events[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/city/dortmund/events/christmas_market_dortmund">{t.events.christmas_market_dortmund[lang]}</Link> </li>
                          <li><Link to="/germany/nrw/city/dortmund/events/winterleuchten_dortmund">{t.events.winterleuchten_dortmund[lang]}</Link> </li>
                        </ul>
                      </li>
                    </ul>
                    <ul>
                      <li><span>{attractions[lang]}</span></li>
                      <ul>
                        <li><Link to="/germany/nrw/city/dortmund/attractions/westfalenpark">{t.attractions.westfalenpark[lang]}</Link></li>
                      </ul>
                    </ul>
                  </li>

                  {/* Köln город */}
                  <li><Link to="/germany/nrw/city/koln_city">{t.cities.koln_city[lang]}</Link>
                    <ul>
                      <li><span>{events[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/city/koln_city/events/karneval_koln">{t.events.karneval_koln[lang]}</Link></li>
                        </ul>
                      </li>
                    </ul>
                    <ul>
                      <li><span>{attractions[lang]}</span></li>
                      <ul>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/altstadt_koln">{t.attractions.altstadt_koln[lang]}</Link>
                          <ul>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/cologne_cathedral">{t.attractions.cologne_cathedral[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fischmarkt_koln">{t.attractions.fischmarkt_koln[lang]}</Link>
                              <ul>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/fischweiberbrunnen_koln">{t.attractions.fischweiberbrunnen_koln[lang]}</Link></li>
                              </ul>
                            </li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/rathaus_koln">{t.attractions.rathaus_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/st_maria_himmelfahrt_koln">{t.attractions.st_maria_himmelfahrt_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/guerzenich_koln">{t.attractions.guerzenich_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/miqua_koln">{t.attractions.miqua_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/roemisch_germanisches_museum">{t.attractions.roemisch_germanisches_museum[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/farina_duftmuseum">{t.attractions.farina_duftmuseum[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/dufthaus_4711_koln">{t.attractions.dufthaus_4711_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/wallraf_richartz_museum">{t.attractions.wallraf_richartz_museum[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/museum_ludwig">{t.attractions.museum_ludwig[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/stadtmuseum_koln">{t.attractions.stadtmuseum_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/old_towers_koln">{t.attractions.old_towers_koln[lang]}</Link>
                              <ul>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/rumerturm_koln">{t.attractions.rumerturm_koln[lang]}</Link></li>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/hahnentorburg_koln">{t.attractions.hahnentorburg_koln[lang]}</Link></li>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/eigelsteintorburg_koln">{t.attractions.eigelsteintorburg_koln[lang]}</Link></li>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/severinstorburg_koln">{t.attractions.severinstorburg_koln[lang]}</Link></li>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/ulrepforte_koln">{t.attractions.ulrepforte_koln[lang]}</Link></li>
                                <li><Link to="/germany/nrw/city/koln_city/attractions/bayenturm_koln">{t.attractions.bayenturm_koln[lang]}</Link></li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/romanische_kirchen_altstadt_koln">{t.attractions.romanische_kirchen_altstadt_koln[lang]}:</Link>
                          <ul>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/gross_st_martin_koln">{t.attractions.gross_st_martin_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/st_maria_im_kapitol_koln">{t.attractions.st_maria_im_kapitol_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/st_gereon_koln">{t.attractions.st_gereon_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/st_aposteln_koln">{t.attractions.st_aposteln_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/st_kunibert_koln">{t.attractions.st_kunibert_koln[lang]}</Link></li>
                          </ul>
                        </li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/schokoladenmuseum">{t.attractions.schokoladenmuseum[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/ostasiatische_kunst_koln">{t.attractions.ostasiatische_kunst_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/makk_museum_koln">{t.attractions.makk_museum_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/museum_schnuetgen_koln">{t.attractions.museum_schnuetgen_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/rautenstrauch_joest_museum_koln">{t.attractions.rautenstrauch_joest_museum_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/sport_olympia_museum_koln">{t.attractions.sport_olympia_museum_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/photographische_sammlung_sk_stiftung_kultur_koln">{t.attractions.photographische_sammlung_sk_stiftung_kultur_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/koln_seilbahn">{t.attractions.koln_seilbahn[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/koln_bridges">{t.attractions.koln_bridges[lang]}</Link>
                          <ul>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/leverkusener_brucke_koln">{t.attractions.leverkusener_brucke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/mulheimer_brucke_koln">{t.attractions.mulheimer_brucke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/hohenzollernbrucke_koln">{t.attractions.hohenzollernbrucke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/zoobruecke_koln">{t.attractions.zoobruecke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/severinsbruecke_koln">{t.attractions.severinsbruecke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/deutzerbruecke_koln">{t.attractions.deutzerbruecke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/suedbruecke_koln">{t.attractions.suedbruecke_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/rodenkirchenerbrucke_koln">{t.attractions.rodenkirchenerbrucke_koln[lang]}</Link></li>
                          </ul>                        
                        </li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/skulpturenpark_koln">{t.attractions.skulpturenpark_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/zoo_koln">{t.attractions.zoo_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/forstbotanischer_garten">{t.attractions.forstbotanischer_garten[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/flora_garten_koln">{t.attractions.flora_garten_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/rheinpark_koln">{t.attractions.rheinpark_koln[lang]}</Link>
                          <ul>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/tanzbrunnen">{t.attractions.tanzbrunnen[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/divitia_koln">{t.attractions.divitia_koln[lang]}</Link></li>
                          </ul>
                        </li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/finkens_garten_koln">{t.attractions.finkens_garten_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/decksteiner_weiher_koln">{t.attractions.decksteiner_weiher_koln[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/koln_city/attractions/prussian_fortress_system_koln">{t.attractions.prussian_fortress_system_koln[lang]}</Link>
                          <ul>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_I_inner_koln">{t.attractions.fort_I_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_II_inner_koln">{t.attractions.fort_II_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_III_inner_koln">{t.attractions.fort_III_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_V_inner_koln">{t.attractions.fort_V_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_VI_inner_koln">{t.attractions.fort_VI_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_IX_inner_koln">{t.attractions.fort_IX_inner_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_IV_outer_koln">{t.attractions.fort_IV_outer_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_V_outer_koln">{t.attractions.fort_V_outer_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_VI_outer_koln">{t.attractions.fort_VI_outer_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_IX_outer_koln">{t.attractions.fort_IX_outer_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_X_outer_koln">{t.attractions.fort_X_outer_koln[lang]}</Link></li>
                            <li><Link to="/germany/nrw/city/koln_city/attractions/fort_XI_outer_koln">{t.attractions.fort_XI_outer_koln[lang]}</Link></li>
                          </ul>
                        </li>
                      </ul>
                    </ul>
                  </li>

                  {/* Эссен город */}
                  <li><Link to="/germany/nrw/city/essen">{t.cities.essen[lang]}</Link>
                    <ul>
                      <li><span>{attractions[lang]}</span></li>
                      <ul>
                        <li><Link to="/germany/nrw/city/essen/attractions/historischer_stadtkern_kettwig">{t.attractions.historischer_stadtkern_kettwig[lang]}</Link></li>
                        <li><Link to="/germany/nrw/city/essen/attractions/villa_huegel_essen">{t.attractions.villa_huegel_essen[lang]}</Link></li>
                      </ul>
                    </ul>
                  </li>

                  {/* округ Arnsberg */}
                  <li><Link to="/germany/nrw/arnsberg">{t.districts.arnsberg[lang]}</Link>
                    <ul>
                      {/* Край Hochsauerland */}
                      <li><span>{t.subRegions.hochsauerland[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/arnsberg/sundern">{t.cities.sundern[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/arnsberg/sundern/attractions/sorpesee_sundern">{t.attractions.sorpesee_sundern[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/sundern/attractions/ehrenmal_langscheid">{t.attractions.ehrenmal_langscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/sundern/attractions/burg_amecke">{t.attractions.burg_amecke[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      {/* Край Merkischer */}
                      <li><span>{t.subRegions.merkischer[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/arnsberg/iserlohn">{t.cities.iserlohn[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/arnsberg/iserlohn/attractions/dechenhohle_iserlohn">{t.attractions.dechenhohle_iserlohn[lang]}</Link></li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/arnsberg/luedenscheid">{t.cities.luedenscheid[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/altstadt_luedenscheid">{t.attractions.altstadt_luedenscheid[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/erloeserkirche_luedenscheid">{t.attractions.erloeserkirche_luedenscheid[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/brunnen_altstadt_luedenscheid">{t.attractions.brunnen_altstadt_luedenscheid[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/stadtbücherei_lüdenscheid">{t.attractions.stadtbücherei_lüdenscheid[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/rathausplatz_luedenscheid">{t.attractions.rathausplatz_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/sternplatz">{t.attractions.sternplatz[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/onkel_willi_denkmal_sternplatz_luedenscheid">{t.attractions.onkel_willi_denkmal_sternplatz_luedenscheid[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/fontain_sternplatz_luedenscheid">{t.attractions.fontain_sternplatz_luedenscheid[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/history_museum_luedenscheid">{t.attractions.history_museum_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/christuskirche_luedenscheid">{t.attractions.christuskirche_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/st_joseph_medardus">{t.attractions.st_joseph_medardus[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/phaenomenta_luedenscheid">{t.attractions.phaenomenta_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/bremecker_hammer_luedenscheid">{t.attractions.bremecker_hammer_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/schloss_neuenhof_luedenscheid">{t.attractions.schloss_neuenhof_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/schloss_oedenthal_luedenscheid">{t.attractions.schloss_oedenthal_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/versetalsperre_luedenscheid">{t.attractions.versetalsperre_luedenscheid[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/luedenscheid/attractions/stilleking_luedenscheid">{t.attractions.stilleking_luedenscheid[lang]}</Link></li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/arnsberg/altena">{t.cities.altena[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/burg_altena">{t.attractions.burg_altena[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/drahtmuseum_altena">{t.attractions.drahtmuseum_altena[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/lutherkirche_altena">{t.attractions.lutherkirche_altena[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/st_matthaeus_church_altena">{t.attractions.st_matthaeus_church_altena[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/gustav_selve_altena">{t.attractions.gustav_selve_altena[lang]}</Link></li>
                              <li><Link to="/germany/nrw/arnsberg/altena/attractions/fuelbecketalsperre_altena">{t.attractions.fuelbecketalsperre_altena[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>

                  {/* Округ Detmold */}
                  <li><Link to="/germany/nrw/detmold">{t.districts.detmold[lang]}</Link>
                    <ul>
                      {/* Край Lippe */}
                      <li><span>{t.subRegions.lippe[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/detmold/detmold_city">{t.cities.detmold_city[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/detmold/detmold_city/attractions/altstadt_detmold">{t.attractions.altstadt_detmold[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/detmold/detmold_city/attractions/castle_detmold">{t.attractions.castle_detmold[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/detmold/detmold_city/attractions/hermannsdenkmal_detmold">{t.attractions.hermannsdenkmal_detmold[lang]}</Link></li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/detmold/horn_bad_meinberg">{t.cities.horn_bad_meinberg[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/detmold/horn_bad_meinberg/attractions/externsteine_horn_bad_meinberg">{t.attractions.externsteine_horn_bad_meinberg[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      {/* Край Paderborn */}
                      <li><span>{t.subRegions.paderborn[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/detmold/paderborn_city">{t.cities.paderborn_city[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/detmold/paderborn_city/attractions/schloss_neuhaus_paderborn">{t.attractions.schloss_neuhaus_paderborn[lang]}</Link></li>
                              <li><Link to="/germany/nrw/detmold/paderborn_city/attractions/lippesee_paderborn">{t.attractions.lippesee_paderborn[lang]}</Link></li>
                            </ul>                          
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>

                  {/* Округ Düsseldorf */}
                  <li><Link to="/germany/nrw/dusseldorf">{t.districts.dusseldorf[lang]}</Link>
                    <ul>
                      {/* Край Mettmann */}
                      <li><span>{t.subRegions.mettmann[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/dusseldorf/velbert">{t.cities.velbert[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/dusseldorf/velbert/attractions/langenberg_altstadt_velbert">{t.attractions.langenberg_altstadt_velbert[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/dusseldorf/velbert/attractions/langenberg_alte_kirche_velbert">{t.attractions.langenberg_alte_kirche_velbert[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/dusseldorf/velbert/attractions/langenberg_burgerhaus_velbert">{t.attractions.langenberg_burgerhaus_velbert[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>

                  {/* Округ Münster */}
                  <li><Link to="/germany/nrw/munster">{t.districts.munster[lang]}</Link>
                    <ul>
                      {/* Край Recklinghausen */}
                      <li><span>{t.subRegions.recklinghausen[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/munster/dorsten">{t.cities.dorsten[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/munster/dorsten/attractions/lembeck_dorsten">{t.attractions.lembeck_dorsten[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>

                  {/* Округ Köln */}
                  <li><Link to="/germany/nrw/koln">{t.districts.koln[lang]}</Link>
                    <ul>

                      {/* Край aachen */}
                      <li><span>{t.subRegions.aachen[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/koln/monschau">{t.cities.monschau[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/koln/monschau/attractions/historic_center_monschau">{t.attractions.historic_center_monschau[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/koln/monschau/attractions/rotes_haus_monschau">{t.attractions.rotes_haus_monschau[lang]}</Link></li>

                                  <li><Link to="/germany/nrw/koln/monschau/attractions/tuchmacherbrunnen_monschau">{t.attractions.tuchmacherbrunnen_monschau[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/koln/monschau/attractions/burg_monschau">{t.attractions.burg_monschau[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/monschau/attractions/senfmuehle_monschau">{t.attractions.senfmuehle_monschau[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/monschau/attractions/glashuette_monschau">{t.attractions.glashuette_monschau[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>

                      {/* Край Rhein-Sieg */}
                      <li><span>{t.subRegions.rhein_sieg[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/koln/konigswinter"> {t.cities.konigswinter[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/koln/konigswinter/attractions/drachenfels">{t.attractions.drachenfels[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/drachenfelsbahn">{t.attractions.drachenfelsbahn[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/schloss_drachenburg">{t.attractions.schloss_drachenburg[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/drachenfels_ruins">{t.attractions.drachenfels_ruins[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/nibelungenhalle">{t.attractions.nibelungenhalle[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/reptile_zoo">{t.attractions.reptile_zoo[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/koln/konigswinter/attractions/heisterbach_konigswinter">{t.attractions.heisterbach_konigswinter[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/chorruine_heisterbach_konigswinter">{t.attractions.chorruine_heisterbach_konigswinter[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/konigswinter/attractions/st_peter_heisterbach_konigswinter">{t.attractions.st_peter_heisterbach_konigswinter[lang]}</Link></li>
                                </ul>
                              </li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/koln/lohmar"> {t.cities.lohmar[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/koln/lohmar/attractions/st_johannes_enthauptung_lohmar">{t.attractions.st_johannes_enthauptung_lohmar[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>

                      {/* Край Rhein-Erft */}
                      <li><span>{t.subRegions.rhein_erft[lang]}</span>
                        <ul>
                          <li><Link to="/germany/nrw/koln/bergheim">{t.cities.bergheim[lang]}</Link>
                            <ul>
                              <li><span>{attractions[lang]}</span>
                                <ul>
                                  <li><Link to="/germany/nrw/koln/bergheim/attractions/aachener_tor_bergheim">{t.attractions.aachener_tor_bergheim[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/bergheim/attractions/burg_bergheim">{t.attractions.burg_bergheim[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/bergheim/attractions/st_pankratius_paffendorf">{t.attractions.st_pankratius_paffendorf[lang]}</Link></li>
                                </ul>
                              </li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/koln/bruhl">{t.cities.bruhl[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/koln/bruhl/attractions/bruhl_palaces">{t.attractions.bruhl_palaces[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/bruhl/attractions/max_ernst_museum">{t.attractions.max_ernst_museum[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/bruhl/attractions/phantasialand">{t.attractions.phantasialand[lang]}</Link></li>
                            </ul>
                          </li>
                          <li><Link to="/germany/nrw/koln/frechen">{t.cities.frechen[lang]}</Link>
                            <ul>
                              <li><Link to="/germany/nrw/koln/frechen/attractions/johann_schmitz_platz_frechen">{t.attractions.johann_schmitz_platz_frechen[lang]}</Link>
                                <ul>
                                  <li><Link to="/germany/nrw/koln/frechen/attractions/altes_rathaus_frechen">{t.attractions.altes_rathaus_frechen[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/frechen/attractions/rathausbrunnen_frechen">{t.attractions.rathausbrunnen_frechen[lang]}</Link></li>
                                  <li><Link to="/germany/nrw/koln/frechen/attractions/klüttenbrunnen_frechen">{t.attractions.klüttenbrunnen_frechen[lang]}</Link></li>
                                </ul>
                              </li>
                              <li><Link to="/germany/nrw/koln/frechen/attractions/burg_bachem_frechen">{t.attractions.burg_bachem_frechen[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/frechen/attractions/keramion_frechen">{t.attractions.keramion_frechen[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/frechen/attractions/st_audomar_frechen">{t.attractions.st_audomar_frechen[lang]}</Link></li>
                              <li><Link to="/germany/nrw/koln/frechen/attractions/evangelischeKirche_frechen">{t.attractions.evangelischeKirche_frechen[lang]}</Link></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </li>

          {/* Люксембург */}<br></br><br></br>
          <li><Link to="/luxembourg"><strong>{t.countries.luxembourg[lang]}</strong></Link>
            <ul>
              <li><span>{routes[lang]}</span>
                <ul>
                  <li><Link to="/luxembourg/routes/mullerthal_trail">{t.routes.mullerthal_trail[lang]}</Link></li>
                  <li><Link to="/luxembourg/routes/seven_castles">{t.routes.seven_castles[lang]}</Link></li>
                </ul>
              </li>
              <li><Link to="/luxembourg/mersch">{t.regions.mersch[lang]}</Link>
                <ul>
                  <li><Link to="/luxembourg/mersch/city/ansembourg">{t.cities.ansembourg[lang]}</Link>
                    <ul>
                      <li><Link to="/luxembourg/mersch/city/ansembourg/attractions/ansembourg_castle">{t.attractions.ansembourg_castle[lang]}</Link></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li><Link to="/luxembourg/capellen">{t.regions.capellen[lang]}</Link>
                <ul>
                  <li><Link to="/luxembourg/capellen/city/koerich">{t.cities.koerich[lang]}</Link>
                    <ul>
                      <li><Link to="/luxembourg/capellen/city/koerich/attractions/koerich_castle">{t.attractions.koerich_castle[lang]}</Link></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li><Link to="/luxembourg/luxembourg_canton">{t.regions.luxembourg_canton[lang]}</Link>
                <ul>
                  <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city"> {t.cities.luxembourg_city[lang]}</Link>
                    <ul>
                      <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/old_town_luxembourg">{t.attractions.old_town_luxembourg[lang]}</Link>
                        <ul>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/casemates_du_bock_luxembourg">{t.attractions.casemates_du_bock_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/notre_dame_cathedral_luxembourg">{t.attractions.notre_dame_cathedral_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/grand_ducal_palace_luxembourg">{t.attractions.grand_ducal_palace_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/abbey_neumunster_luxembourg">{t.attractions.abbey_neumunster_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/hammelsmarsch_luxembourg">{t.attractions.hammelsmarsch_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/acrobats_luxembourg">{t.attractions.acrobats_luxembourg[lang]}</Link></li>
                        </ul>
                      </li>
                      <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/fort_thungen_luxembourg">{t.attractions.fort_thungen_luxembourg[lang]}</Link>
                        <ul>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/musee_drai_eechelen_luxembourg">{t.attractions.musee_drai_eechelen_luxembourg[lang]}</Link></li>
                        </ul>
                      </li>
                      <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/bridges_luxembourg">{t.attractions.bridges_luxembourg[lang]}</Link>
                        <ul>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/adolphe_luxembourg">{t.attractions.adolphe_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/passerelle_luxembourg">{t.attractions.passerelle_luxembourg[lang]}</Link></li>
                          <li><Link to="/luxembourg/luxembourg_canton/city/luxembourg_city/attractions/pont_du_chateau_luxembourg">{t.attractions.pont_du_chateau_luxembourg[lang]}</Link></li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </li>

          {/* Украина */}<br></br><br></br>
          <li><Link to="/ukraine"><strong>{t.countries.ukraine[lang]}</strong></Link>
            <ul>
              <li><Link to="/ukraine/sumska">{t.regions.sumska[lang]}</Link>
                <ul>
                  <li><Link to="/ukraine/sumska/sumskyi">{t.districts.sumskyi[lang]}</Link>
                    <ul>
                      <li><span>{t.subRegions.sumska_miska[lang]}</span></li>
                      <ul>
                        <li><Link to="/ukraine/sumska/city/sumy">{t.cities.sumy[lang]}</Link>
                          <ul>
                            <li><span>{attractions[lang]}</span>
                              <ul>
                                <li><Link to="/ukraine/sumska/city/sumy/attractions/sumy_spaso_preobrazhensky">{t.attractions.sumy_spaso_preobrazhensky[lang]}</Link></li>
                                <li><Link to="/ukraine/sumska/city/sumy/attractions/pokrovska_square_sumy">{t.attractions.pokrovska_square_sumy[lang]}</Link>
                                  <ul>
                                    <li><Link to="/ukraine/sumska/city/sumy/attractions/sumy_altanka">{t.attractions.sumy_altanka[lang]}</Link></li>
                                    <li><Link to="/ukraine/sumska/city/sumy/attractions/onatsky_museum_sumy">{t.attractions.onatsky_museum_sumy[lang]}</Link></li>
                                    <li><Link to="/ukraine/sumska/city/sumy/attractions/sumy_regional_museum">{t.attractions.sumy_regional_museum[lang]}</Link></li>
                                  </ul>
                                </li>
                                <li><Link to="/ukraine/sumska/city/sumy/attractions/afghan_square_sumy">{t.attractions.afghan_square_sumy[lang]}</Link>
                                  <ul>
                                    <li><Link to="/ukraine/sumska/city/sumy/attractions/afghan_memorial_sumy">{t.attractions.afghan_memorial_sumy[lang]}</Link></li>
                                  </ul>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </ul>
                  </li>
                </ul>

              </li>
            </ul>
          </li>

          {/* Юнеско */}<br></br><br></br>
          <li><Link to="/unesco">{t.attractions.Unesco_Title[lang]}</Link></li>
        </ul>
      </div>

      <AdSense />
    </div>
  );
}

export default Map;