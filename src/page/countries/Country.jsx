import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from 'react';

import BreadCrumbs from '../../components/breadCrumbs/BreadCrumbs.jsx';
import { toFullUrl } from "../../utils/photo.js";
import { getCountry } from "../../api/api.js";

import './Country.scss'
import { PhotoBlock } from '../../components/renders/PhotoBlock.jsx';
import { TextBlock } from '../../components/renders/TextBlock.jsx';
import { MapBlock } from '../../components/renders/MapBlock.jsx';
import { RoutesBlock } from '../../components/renders/RoutesBlock.jsx';
import { getEntityName, prepareEntityBlocks } from '../../utils/entityHelpers.js';
import SkeletonRenderer from '../../components/skeleton/SkeletonRenderer.jsx';
import AdSense from "../../components/adSense/AdSense.jsx";

const BASE_PHOTO_URL = import.meta.env.VITE_BASE_PHOTO_URL;

const regionTitlesByType = {
    land: { ru: "Земли", uk: "Землі", de: "Bundesländer" },
    canton: { ru: "Кантоны", uk: "Кантони", de: "Kantone" },
    oblast: { ru: "Области", uk: "Області", de: "Regionen" }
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

const Country = () => {
    const { countryPath } = useParams();
    const { lang } = useSelector((state) => state.language);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [country, setCountry] = useState(null);
    const [error, setError] = useState(null);
    const { blocks, langData } = prepareEntityBlocks(country?.blocks);
    const [loading, setLoading] = useState(true);


    // фетч запрос
useEffect(() => {

    if (!countryPath) return;

    setLoading(true);
    setCountry(null);
    setError(null);

    getCountry(countryPath, lang)
        .then(data => {
            setCountry(data);
            setLoading(false);
        })
        .catch(err => {
            setError(err.message);
            setLoading(false);
        });

}, [countryPath, lang]);

    if (error) return <p>{error}</p>;

    if (loading || !country) {
        return (
            <SkeletonRenderer blocks={SkeletonList} layout="sidebar" />
        );
    }

    const mapRegions = (country?.regions || []).map(region => ({
        id: region.id,
        path: region.path,
        hasInfo: Boolean(region.is_active),
        name: region?.name || ""
    }));

    const getPhoto = (index) =>
        country.photos?.find(p => p.sort_order === index);

    const context = {
        lang,
        langData,
        countryPath,
        mapRegions,
        routes: country.routes || [],
        path: `/${countryPath}/attractions`,
        classPrefix: "country",
        photos: {
            photo: getPhoto(1),
            photo2: getPhoto(2),
            photo3: getPhoto(3),
        },
        photoClasses: {
            photo: "country__photo",
            photo2: "country__photo country__photo--left",
            photo3: "country__photo"
        }
    };

    const blockRegistry = {
        name: TextBlock,
        capital: TextBlock,
        geography: TextBlock,
        population: TextBlock,
        language: TextBlock,
        administrative: TextBlock,
        government: TextBlock,
        currency: TextBlock,
        transport: TextBlock,
        climate: TextBlock,
        tourism: TextBlock,
        briefHistory: TextBlock,
        symbols: TextBlock,

        photo: PhotoBlock,
        photo2: PhotoBlock,
        photo3: PhotoBlock,

        map: MapBlock,
        rout: RoutesBlock,
    };


    const renderBlock = (block) => {
        const Renderer = blockRegistry[block.block_key];

        if (!Renderer) return null;

        if (block.block_key.startsWith("photo")) {
            const index = Number(block.block_key.replace("photo", "")) || 1;

            const photo = getPhoto(index);

            return (
                <PhotoBlock
                    photo={photo}
                    lang={context.lang}
                    className={context.photoClasses[block.block_key]}
                />
            );
        }

        return <Renderer block={block} {...context} />;
    };

    // BreadCrumbs
    const countryName = getEntityName(country);

    const crumbs = [
        {
            label: lang === 'ru' ? 'Главная' : lang === 'de' ? 'Startseite' : 'Головна',
            path: '/'
        },
        {
            label: countryName || ''
        }
    ];

    return (
        <div className="country">
            <AdSense />

            {country?.meta && (
                <Helmet>
                    <title>{country.meta.title}</title>
                    <meta name="title" content={country.meta.title} />
                    <meta name="description" content={country.meta.description} />
                    <meta property="og:title" content={country.meta.og_title} />
                    <meta property="og:description" content={country.meta.og_description} />
                    <meta property="og:image" content={toFullUrl(country.meta.og_image)} />
                </Helmet>
            )}

            {/* Сайдбар */}
            <aside className={`country__sidebar ${sidebarOpen ? "mobile-open" : ""}`}>
                {/* Кнопка-гамбургер на мобильных */}
                <div className="country__sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>

                {/* Заголовок и список */}
                <h2 className="country__sidebar-title">{regionTitlesByType[country?.regions?.[0]?.type]?.[lang] || "Regions"}</h2>
                <ul className="country__sidebar-list">
                    {country?.regions?.map((region) => {
                        const name = region?.name;

                        return (
                            <li key={region.id} className="country__sidebar-item">
                                {region.is_active ? (
                                    <Link
                                        to={`/${countryPath}/${region.path}`}
                                        className="country__sidebar-link"
                                    >
                                        {name}
                                    </Link>
                                ) : (
                                    <span className="country__sidebar-link country__sidebar-link--disabled">
                                        {name}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ul>
                <AdSense />
            </aside>

            {/* Основной контент */}
            <section className="country__content">
                <div className="country__breadcrumbs">
                    <BreadCrumbs crumbs={crumbs} /></div>
                <div>
                    {blocks.length > 0 && blocks
                        .map(block => (
                            <div key={`${block.block_key}-${block.sort_order}`}>
                                {renderBlock(block)}
                            </div>
                        ))
                    }
                </div>
            </section>

            <AdSense />
        </div>
    )
}

export default Country