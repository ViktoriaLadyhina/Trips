import { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { Link, useParams } from 'react-router';
import { Helmet } from "react-helmet-async";

import BtnAttr from "../../components/btn-attr/BtnAttr.jsx";
import BreadCrumbs from '../../components/breadCrumbs/BreadCrumbs.jsx';
import './Regions.scss'
import CountryMap from '../../components/maps/CountryMap.jsx';
import datas from '../../datas/minimalIndex.js'
import { toFullUrl } from "../../utils/photo.js";
import { getRegion } from "../../api/api.js";
import { prepareEntityBlocks } from '../../utils/entityHelpers.js';
import { TextBlock } from '../../components/renders/TextBlock.jsx';
import { PhotoBlock } from '../../components/renders/PhotoBlock.jsx';
import { MapBlock } from '../../components/renders/MapBlock.jsx';
import SkeletonRenderer from '../../components/skeleton/SkeletonRenderer.jsx';
import AdSense from "../../components/adSense/AdSense.jsx";

const BASE_PHOTO_URL = import.meta.env.VITE_BASE_PHOTO_URL;
const regionTitlesByType = {
    district: { ru: "Административные округа", uk: "Адміністративні округи", de: "Regierungsbezirke" },
    city: { ru: "Свободные города", uk: "Вільні міста", de: "Kreisfreie Städte" },
    commune: { ru: "Коммуны и населённые пункты", uk: "Громади та населені пункти", de: "Gemeinden und Ortschaften" }
};

const SkeletonList = [
    { type: "sidebar", props: { items: 10 } },
    {
        type: "content", props: {
            blocks: [
                { type: "title" },
                { type: "map" },
                {
                    type: "text", props: {
                        hasTitle: false,
                        lines: 8,
                        hasPhoto: true,
                        photoPosition: "right",
                    }
                },
                {
                    type: "text", props: {
                        hasTitle: true,
                        lines: 6,
                        hasPhoto: true,
                        photoPosition: "left",
                    }
                },
                { type: "text", props: { hasTitle: true, lines: 6 } }
            ]
        }
    }
];

const Regions = () => {
    const { countryPath, regionPath } = useParams();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { lang } = useSelector((state) => state.language);

    const [region, setRegion] = useState(null);
    const [error, setError] = useState(null);

    const meta = region?.meta;

    const { blocks, langData } = prepareEntityBlocks(region?.blocks);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!regionPath) return;

        let active = true;

        setLoading(true);
        setRegion(null);
        setError(null);

        getRegion(regionPath, lang)
            .then(data => {
                if (active) {
                    setRegion(data);
                    setLoading(false);
                }
            })
            .catch(err => {
                if (active) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };

    }, [regionPath, lang]);

    if (error) return <p>{error}</p>;

    if (loading || !region) {
        return (
            <SkeletonRenderer blocks={SkeletonList} layout="sidebar" />
        );
    }

    const photo = region?.mainPhoto;

    const context = {
        lang,
        langData,
        countryPath, regionPath,
        mapRegions: region,
        photo,
        path: `/${countryPath}/${regionPath}/attractions`,
        className: "regions__photo",
        classPrefix: "regions",
    };

    const blockRegistry = {
        name: TextBlock,
        capital: TextBlock,
        geography: TextBlock,
        area: TextBlock,
        population: TextBlock,
        historyName: TextBlock,
        economy: TextBlock,
        tourism: TextBlock,
        interestingFacts: TextBlock,
        briefHistory: TextBlock,
        symbols: TextBlock,

        photo: PhotoBlock,

        map: MapBlock
    };

    const renderBlock = (block) => {
        const Renderer = blockRegistry[block.block_key];

        if (!Renderer) return null;

        return <Renderer block={block} {...context} />;
    };

    // BreadCrumbs
    const crumbs = [
        { label: lang === 'ru' ? 'Главная' : lang === 'de' ? 'Startseite' : 'Головна', path: '/' },
        { label: datas.countries[countryPath][lang], path: `/${countryPath}` },
        { label: datas.regions[regionPath][lang] }
    ];


    return (
        <div className='regions'>
            <AdSense />

            {meta && (
                <Helmet>
                    <title>{meta.title || datas.regions[regionPath][lang]}</title>
                    <meta name="title" content={meta.title} />
                    <meta name="description" content={meta.description} />
                    <meta property="og:title" content={meta.og_title} />
                    <meta property="og:description" content={meta.og_description} />
                    <meta property="og:image" content={toFullUrl(meta.og_image)} />
                </Helmet>
            )}

            <aside className={`regions__sidebar ${sidebarOpen ? "mobile-open" : ""}`}>
                <div className="regions__sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>
                {/* Административные округа */}
                {region.discriptRegions?.length > 0 && (
                    <div>
                        <h2 className="regions__sidebar-title">{regionTitlesByType["district"]?.[lang]}</h2>
                        <ul className={`regions__sidebar-list ${sidebarOpen ? "active" : ""}`}>
                            {region.discriptRegions?.map((district) => (
                                <li key={district.id} className="regions__sidebar-item">
                                    {district.is_active ? (
                                        <Link
                                            to={`/${countryPath}/${regionPath}/${district.path}`}
                                            className="regions__sidebar-link"
                                        >
                                            {district.name}
                                        </Link>
                                    ) : (
                                        <span className="regions__sidebar-link regions__sidebar-link--disabled">
                                            {district.name}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Свободные города */}
                {region.cities?.length > 0 && (
                    <div>
                        <h2 className="regions__sidebar-title">{regionTitlesByType["city"]?.[lang]}</h2>
                        <ul className="regions__sidebar-list">
                            {region.cities?.map((city) => (
                                <li key={city.id} className="regions__sidebar-item">
                                    {city.is_active ? (
                                        <Link
                                            to={`/${countryPath}/${regionPath}/city/${city.path}`}
                                            className="regions__sidebar-link"
                                        >
                                            {city.name}
                                        </Link>
                                    ) : (
                                        <span className="regions__sidebar-link regions__sidebar-link--disabled">
                                            {city.name}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <AdSense />
                
            </aside>

            <section className="regions__content">
                <BreadCrumbs crumbs={crumbs} />

                {blocks?.length > 0 && blocks.map(block => (
                    <div key={block.block_key}>
                        {renderBlock(block)}
                    </div>
                ))}
            </section>
            <AdSense />
        </div>
    )
}

export default Regions