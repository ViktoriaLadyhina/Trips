import { useSelector } from "react-redux";
import './Home.scss'
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { getCountries } from "../../api/api.js";
import AdSense from "../../components/adSense/AdSense.jsx";

import EuropeMap from "../../components/maps/europe/Europe.jsx";
import SkeletonRenderer from "../../components/skeleton/SkeletonRenderer.jsx";

const BASE_PHOTO_URL = import.meta.env.VITE_BASE_PHOTO_URL;

const texts = {
  ru: {
    title: "Наши путешествия",
    subtitle_1: "Места, города и объекты, собранные в единую структуру",
    description_1: "Это каталог достопримечательностей и мест, собранный на основе реальных поездок и посещённых объектов. В нём представлены города, районы и локальные места, которые мы изучали и посещали лично. Проект помогает структурировать информацию о местах и удобно ориентироваться между ними.",
    subtitle_2: "Как устроен сайт",
    description_2: "В основе лежит простая географическая структура: страна → регион → район → город → достопримечательность. Благодаря этому можно легко перемещаться от общего уровня к конкретным объектам.",
    description_3: "Внутри каждого города собраны основные и локальные достопримечательности: архитектура, памятники, значимые места и объекты, которые формируют облик территории.",
    description_4: "Особое внимание уделено небольшим городам и менее известным местам – тем, которые часто остаются вне стандартных туристических маршрутов, но имеют свою историю и особенности.",
    description_5: "Каждый объект сопровождается описанием, фотографиями и географическим расположением. Это помогает не просто увидеть место, но и понять, где оно находится в общей структуре.",
    description_6: "Проект также включает карту, которая помогает ориентироваться между регионами и быстро переходить к нужным точкам.",
    description_7: "Это не туристический блог и не подборка маршрутов – это систематизированная база мест, собранная в удобной форме для изучения.",
    description_8: "Цель проекта – сделать информацию о достопримечательностях и местах более структурированной, доступной и понятной.",
    meta: {
      title: "Наши путешествия",
      description: "Структурированный каталог городов и достопримечательностей Европы с описаниями, фото и картой.",
      ogTitle: "Наши путешествия",
      ogDescription: "Города, регионы и локальные места Европы в удобной структуре с описаниями и фото.",
      ogImage: "https://our-travels.info/header.jpg",
    }
  },
  uk: {
    title: "Наші подорожі",
    subtitle_1: "Місця, міста та об’єкти, зібрані в єдину структуру",
    description_1: "Це каталог пам’яток і місць, зібраний на основі реальних поїздок і відвіданих об’єктів. Тут представлені міста, райони та локальні місця, які ми особисто досліджували та відвідували. Проєкт допомагає структурувати інформацію про місця та зручно орієнтуватися між ними.",
    subtitle_2: "Як влаштований сайт",
    description_2: "В основі лежить проста географічна структура: країна → регіон → район → місто → пам’ятка. Завдяки цьому можна легко переходити від загального рівня до конкретних об’єктів.",
    description_3: "У межах кожного міста зібрані основні та локальні пам’ятки: архітектура, пам’ятники, значущі місця та об’єкти, які формують вигляд території.",
    description_4: "Особлива увага приділена невеликим містам і менш відомим місцям – тим, які часто залишаються поза стандартними туристичними маршрутами, але мають власну історію та особливості.",
    description_5: "Кожен об’єкт супроводжується описом, фотографіями та географічним розташуванням. Це допомагає не лише побачити місце, а й зрозуміти його в загальній структурі.",
    description_6: "Проєкт також містить карту, яка допомагає орієнтуватися між регіонами та швидко переходити до потрібних точок.",
    description_7: "Це не туристичний блог і не добірка маршрутів – це систематизована база місць, зібрана у зручному форматі для вивчення.",
    description_8: "Мета проєкту – зробити інформацію про пам’ятки та місця більш структурованою, доступною та зрозумілою.",
    meta: {
      title: "Наші подорожі",
      description: "Структурований каталог міст і пам’яток з описами, фото та картою.",
      ogTitle: "Наші подорожі",
      ogDescription: "Міста, регіони та локальні місця у зручній структурі з описами та фото.",
      ogImage: "https://our-travels.info/header.jpg",
    }
  },
  de: {
    title: "Unsere Reisen",
    subtitle_1: "Orte, Städte und Objekte in einer einheitlichen Struktur",
    description_1: "Dieser Katalog von Sehenswürdigkeiten und Orten basiert auf realen Reisen und besuchten Objekten. Enthalten sind Städte, Regionen und lokale Orte, die wir persönlich untersucht und besucht haben. Das Projekt hilft dabei, Informationen über Orte zu strukturieren und sich darin leicht zu orientieren.",
    subtitle_2: "Wie die Website aufgebaut ist",
    description_2: "Die Grundlage bildet eine einfache geografische Struktur: Land → Region → Bezirk → Stadt → Sehenswürdigkeit. Dadurch kann man sich leicht von der allgemeinen Ebene zu konkreten Objekten bewegen.",
    description_3: "Innerhalb jeder Stadt sind wichtige und lokale Sehenswürdigkeiten gesammelt: Architektur, Denkmäler, bedeutende Orte und Objekte, die das Erscheinungsbild der Region prägen.",
    description_4: "Besonderes Augenmerk liegt auf kleineren Städten und weniger bekannten Orten – solchen, die oft außerhalb klassischer Touristenrouten liegen, aber eine eigene Geschichte und Besonderheiten haben.",
    description_5: "Jedes Objekt wird mit Beschreibung, Fotos und geografischer Lage ergänzt. So lässt sich nicht nur der Ort sehen, sondern auch seine Einordnung im Gesamtzusammenhang verstehen.",
    description_6: "Das Projekt enthält außerdem eine Karte, die bei der Orientierung zwischen Regionen hilft und schnellen Zugriff auf einzelne Punkte ermöglicht.",
    description_7: "Dies ist kein Reiseblog und keine Sammlung von Reiserouten – sondern eine strukturierte Datenbasis von Orten in einem übersichtlichen Format.",
    description_8: "Ziel des Projekts ist es, Informationen über Sehenswürdigkeiten und Orte strukturierter, zugänglicher und verständlicher zu machen.",
    meta: {
      title: "Unsere Reisen",
      description: "Strukturierter Katalog von Städten und Sehenswürdigkeiten mit Beschreibungen, Fotos und Karte.",
      ogTitle: "Unsere Reisen",
      ogDescription: "Städte, Regionen und lokale Orte in einer übersichtlichen Struktur mit Beschreibungen und Fotos.",
      ogImage: "https://our-travels.info/header.jpg",
    }
  }
};

const SkeletonList = [
  { type: "title" },
  { type: "text", props: { hasTitle: true, lines: 2 } },
  { type: "map" },
  { type: "countries", props: { count: 3 } },
  { type: "text", props: { hasTitle: true, lines: 6 } },
];

const Home = () => {
  const { lang } = useSelector((state) => state.language);
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getCountries(lang)
      .then(data => {
        setCountries(data);
      })
      .catch(error => {
        console.error("Countries fetch error:", error);
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [lang]);

  if (loading) {
    return (<SkeletonRenderer blocks={SkeletonList} />);
  }

  if (error) {
    return <div>{error}</div>;
  }

  const homeData = texts[lang];
  if (error) return <p>{error}</p>;

  return (
    <div className="home">

      {homeData?.meta && (
        <Helmet>
          <title>{homeData.meta.title}</title>

          <meta name="description" content={homeData.meta.description} />

          <meta property="og:title" content={homeData.meta.ogTitle} />
          <meta property="og:description" content={homeData.meta.ogDescription} />
          <meta property="og:image" content={homeData.meta.ogImage} />
        </Helmet>
      )}

      <h1 className="home__title">{homeData?.title}</h1>
      <AdSense />

      <aside className="home__sidebar">
        <AdSense />
      </aside>

      <h2 className="home__subtitle">{homeData?.subtitle_1}</h2>

      <p className="home__desc">{homeData?.description_1}</p>

      <div className="home__section-map">
        <EuropeMap />
      </div>

      <ul className="home__countries">
        {countries?.map((c) => {

          return (
            <li key={c.id}>
              <Link to={`/${c.path}`} className="home__countries-btn">
                <div className="home__countries-btn-image">
                  {c.photos?.find(p => p.is_main)?.path && (
                    <img
                      src={`${BASE_PHOTO_URL}${c.photos.find(p => p.is_main).path}`}
                      alt={c.name}
                    />
                  )}
                </div>

                <span className="home__countries-btn-title">
                  {c.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <h3 className="home__section">{homeData?.subtitle_2}</h3>
      <p className="home__desc">{homeData?.description_2}</p>
      <p className="home__desc">{homeData?.description_3}</p>
      <p className="home__desc">{homeData?.description_4}</p>
      <p className="home__desc">{homeData?.description_5}</p>
      <p className="home__desc">{homeData?.description_6}</p>
      <p className="home__desc">{homeData?.description_7}</p>
      <p className="home__desc2">{homeData?.description_8}</p>

      <AdSense />
    </div>
  )
}

export default Home