
const express = require("express");
const db = require("../db");
const router = express.Router();

const convertDescriptionToHtml = require("../utils/convertDescriptionToHtml");
const validateLanguages = require("../utils/validateLanguages");

//Продолжение добавления достопримечательности (форма 2)
router.post("/", async (req, res) => {
    if (!req.session.isAdmin) {
        return res.status(401).json({
            error: "Unauthorized"
        });
    }

    let connection;
    let transactionStarted = false;

    try {
        const {
            attractionId,
            latitude, longitude,
            item_title_ru, item_title_uk, item_title_de,
            items,
            practical_info_ru, practical_info_uk, practical_info_de,
            interestingFacts_ru, interestingFacts_uk, interestingFacts_de,
            sculptors_ru, sculptors_uk, sculptors_de,
            architects_ru, architects_uk, architects_de,
            founder_ru, founder_uk, founder_de,
            construction_period_ru, construction_period_uk, construction_period_de,

            unesco_year,
            unesco_heritage_type_ru, unesco_heritage_type_uk, unesco_heritage_type_de,
            unesco_criteria,
            unesco_epoch_ru, unesco_epoch_uk, unesco_epoch_de,
            unesco_series_ru, unesco_series_uk, unesco_series_de,

            meta_title_ru, meta_title_uk, meta_title_de,
            meta_description_ru, meta_description_uk, meta_description_de,
            meta_og_title_ru, meta_og_title_uk, meta_og_title_de,
            meta_og_description_ru, meta_og_description_uk, meta_og_description_de,
            meta_og_image,
            meta_keywords_ru, meta_keywords_uk, meta_keywords_de,
        } = req.body;

        const id = Number(attractionId);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "Invalid attraction ID" });
        }

        // проверка заголовка item и сам блок item
        if (
            typeof item_title_ru !== "string" || typeof item_title_uk !== "string" || typeof item_title_de !== "string" ||
            !Array.isArray(items)
        ) {
            return res.status(400).json({ error: "Invalid content fields" });
        }

        const [attraction] = await db.query(
            "SELECT id FROM entities WHERE id = ? AND type = 'attraction'",
            [id]
        );

        if (attraction.length === 0) {
            return res.status(400).json({ error: "Attraction not found" });
        }

        const itemsToSave = [];

        // проверка на заполнение полей заголовка и элементов item на всех языках
        const languages = ["ru", "uk", "de"];

        const titleStatus = validateLanguages({
            ru: item_title_ru, uk: item_title_uk, de: item_title_de
        });

        if (titleStatus === "incomplete") {
            return res.status(400).json({ error: "Item title must be filled in all languages" });
        }

        for (const item of items) {
            if (
                !item ||
                typeof item.item_ru !== "string" || typeof item.item_uk !== "string" || typeof item.item_de !== "string"
            ) {
                return res.status(400).json({ error: "Invalid item fields" });
            }

            const itemStatus = validateLanguages({
                ru: item.item_ru, uk: item.item_uk, de: item.item_de
            });

            if (itemStatus === "incomplete") {
                return res.status(400).json({ error: "Item description must be filled in all languages" });
            }

            if (itemStatus === "empty") {
                continue;
            }

            // фото в блоке item
            if (
                item.image_id != null &&
                item.image_id !== "" &&
                (!Number.isInteger(Number(item.image_id)) ||
                    Number(item.image_id) <= 0)
            ) {
                return res.status(400).json({ error: "Invalid image ID" });
            }

            if (item.image_id != null && item.image_id !== "") {
                const [photo] = await db.query(
                    "SELECT id FROM entity_photos WHERE id = ? AND entity_id = ?",
                    [Number(item.image_id), id]
                );

                if (photo.length === 0) {
                    return res.status(400).json({ error: "Photo not found for this attraction" });
                }
            }
            itemsToSave.push(item);
        }

        const titles = { ru: item_title_ru, uk: item_title_uk, de: item_title_de };
        const practicalInfos = { ru: practical_info_ru, uk: practical_info_uk, de: practical_info_de };

        if (
            Object.values(practicalInfos).some((info) => info != null && typeof info !== "string")
        ) {
            return res.status(400).json({ error: "Invalid practical information fields" });
        }

        const practicalInfoStatus = validateLanguages(practicalInfos);

        if (practicalInfoStatus === "incomplete") {
            return res.status(400).json({ error: "Practical information must be filled in all languages" });
        }

        const interestingFacts = { ru: interestingFacts_ru, uk: interestingFacts_uk, de: interestingFacts_de };

        if (
            Object.values(interestingFacts).some((fact) => fact != null && typeof fact !== "string")
        ) {
            return res.status(400).json({ error: "Invalid interesting facts fields" });
        }

        const interestingFactsStatus = validateLanguages(interestingFacts);

        if (interestingFactsStatus === "incomplete") {
            return res.status(400).json({ error: "Interesting facts must be filled in all languages" });
        }

        const sculptors = { ru: sculptors_ru, uk: sculptors_uk, de: sculptors_de };
        const architects = { ru: architects_ru, uk: architects_uk, de: architects_de };
        const founder = { ru: founder_ru, uk: founder_uk, de: founder_de };
        const constructionPeriod = { ru: construction_period_ru, uk: construction_period_uk, de: construction_period_de };

        if (
            Object.values(sculptors).some((value) => value != null && typeof value !== "string")
        ) {
            return res.status(400).json({ error: "Invalid sculptors fields" });
        }

        if (
            Object.values(architects).some((value) => value != null && typeof value !== "string")
        ) {
            return res.status(400).json({ error: "Invalid architects fields" });
        }

        if (
            Object.values(founder).some((value) => value != null && typeof value !== "string")
        ) {
            return res.status(400).json({ error: "Invalid founder fields" });
        }

        if (
            Object.values(constructionPeriod).some((value) => value != null && typeof value !== "string")
        ) {
            return res.status(400).json({ error: "Invalid construction period fields" });
        }

        const sculptorsStatus = validateLanguages(sculptors);
        const architectsStatus = validateLanguages(architects);
        const founderStatus = validateLanguages(founder);
        const constructionPeriodStatus = validateLanguages(constructionPeriod);

        if (sculptorsStatus === "incomplete") {
            return res.status(400).json({ error: "Sculptors must be filled in all languages" });
        }

        if (architectsStatus === "incomplete") {
            return res.status(400).json({ error: "Architects must be filled in all languages" });
        }

        if (founderStatus === "incomplete") {
            return res.status(400).json({ error: "Founder must be filled in all languages" });
        }

        if (constructionPeriodStatus === "incomplete") {
            return res.status(400).json({ error: "Construction period must be filled in all languages" });
        }

        // Мета данные
        const metaTitle = { ru: meta_title_ru, uk: meta_title_uk, de: meta_title_de };
        const metaDescription = { ru: meta_description_ru, uk: meta_description_uk, de: meta_description_de };
        const metaOgTitle = { ru: meta_og_title_ru, uk: meta_og_title_uk, de: meta_og_title_de };
        const metaOgDescription = { ru: meta_og_description_ru, uk: meta_og_description_uk, de: meta_og_description_de };
        const metaKeywords = { ru: meta_keywords_ru, uk: meta_keywords_uk, de: meta_keywords_de };
        const metaFields = [
            metaTitle,
            metaDescription,
            metaOgTitle,
            metaOgDescription,
            metaKeywords
        ];

        if (
            metaFields.some((fields) =>
                Object.values(fields).some((value) => value != null && typeof value !== "string")
            )
        ) {
            return res.status(400).json({ error: "Invalid metadata fields" });
        }

        const metaTitleStatus = validateLanguages(metaTitle);
        const metaDescriptionStatus = validateLanguages(metaDescription);
        const metaOgTitleStatus = validateLanguages(metaOgTitle);
        const metaOgDescriptionStatus = validateLanguages(metaOgDescription);
        const metaKeywordsStatus = validateLanguages(metaKeywords);

        if (
            metaTitleStatus === "incomplete" ||
            metaDescriptionStatus === "incomplete" ||
            metaOgTitleStatus === "incomplete" ||
            metaOgDescriptionStatus === "incomplete" ||
            metaKeywordsStatus === "incomplete"
        ) {
            return res.status(400).json({ error: "Metadata must be filled in all languages" });
        }

        const normalizeMetaValue = (value) => {
            const trimmedValue = String(value ?? "").trim();
            return trimmedValue === "" ? null : trimmedValue;
        };

        const metaByLanguage = {
            ru: {
                title: normalizeMetaValue(meta_title_ru),
                description: normalizeMetaValue(meta_description_ru),
                og_title: normalizeMetaValue(meta_og_title_ru),
                og_description: normalizeMetaValue(meta_og_description_ru),
                keywords: normalizeMetaValue(meta_keywords_ru),
            },
            uk: {
                title: normalizeMetaValue(meta_title_uk),
                description: normalizeMetaValue(meta_description_uk),
                og_title: normalizeMetaValue(meta_og_title_uk),
                og_description: normalizeMetaValue(meta_og_description_uk),
                keywords: normalizeMetaValue(meta_keywords_uk),
            },
            de: {
                title: normalizeMetaValue(meta_title_de),
                description: normalizeMetaValue(meta_description_de),
                og_title: normalizeMetaValue(meta_og_title_de),
                og_description: normalizeMetaValue(meta_og_description_de),
                keywords: normalizeMetaValue(meta_keywords_de),
            },
        };

        const metaOgImageValue = String(meta_og_image ?? "").trim();

        if (metaOgImageValue !== "") {
            const metaOgImageId = Number(metaOgImageValue);

            if (!Number.isInteger(metaOgImageId) || metaOgImageId <= 0) {
                return res.status(400).json({
                    error: "Invalid Open Graph image ID"
                });
            }

            const [metaOgImageRows] = await db.execute(
                "SELECT id FROM entity_photos WHERE id = ? AND entity_id = ?",
                [metaOgImageId, id]
            );

            if (metaOgImageRows.length === 0) {
                return res.status(400).json({ error: "Open Graph image does not belong to this attraction" });
            }
        }

        // Подготовка данных UNESCO
        const unescoHeritageTypes = { ru: unesco_heritage_type_ru, uk: unesco_heritage_type_uk, de: unesco_heritage_type_de };
        const unescoEpochs = { ru: unesco_epoch_ru, uk: unesco_epoch_uk, de: unesco_epoch_de };
        const unescoSeries = { ru: unesco_series_ru, uk: unesco_series_uk, de: unesco_series_de };

        const unescoHasValue = (value) => value != null && String(value).trim() !== "";

        const hasUnescoData = [
            unesco_year,
            ...Object.values(unescoHeritageTypes),
            unesco_criteria,
            ...Object.values(unescoEpochs),
            ...Object.values(unescoSeries)
        ].some((value) =>
            Array.isArray(value)
                ? value.length > 0
                : unescoHasValue(value)
        );

        // Проверка данных UNESCO, если блок заполнен
        let unescoYear = null;
        let unescoCriteria = null;

        if (hasUnescoData) {
            const yearValue = String(unesco_year ?? "").trim();

            if (
                (typeof unesco_year !== "string" && typeof unesco_year !== "number") ||
                !/^\d{4}$/.test(yearValue)
            ) {
                return res.status(400).json({ error: "Invalid UNESCO year" });
            }

            unescoYear = Number(yearValue);

            const heritageTypeStatus = validateLanguages(unescoHeritageTypes);
            const epochStatus = validateLanguages(unescoEpochs);
            const seriesStatus = validateLanguages(unescoSeries);

            if (heritageTypeStatus !== "valid") {
                return res.status(400).json({ error: "UNESCO heritage type must be filled in all languages" });
            }

            if (epochStatus !== "valid") {
                return res.status(400).json({ error: "UNESCO epoch must be filled in all languages" });
            }

            if (seriesStatus === "incomplete") {
                return res.status(400).json({ error: "UNESCO series must be filled in all languages" });
            }
        }

        const allowedUnescoCriteria = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];

        if (unesco_criteria != null && !Array.isArray(unesco_criteria)) {
            return res.status(400).json({ error: "Invalid UNESCO criteria" });
        }

        const normalizedUnescoCriteria = (unesco_criteria || []).map(
            (criterion) =>
                typeof criterion === "string"
                    ? criterion.trim().toLowerCase()
                    : ""
        );

        if (
            normalizedUnescoCriteria.some(
                (criterion) => !allowedUnescoCriteria.includes(criterion)
            ) ||
            new Set(normalizedUnescoCriteria).size !== normalizedUnescoCriteria.length
        ) {
            return res.status(400).json({ error: "Invalid UNESCO criteria" });
        }

        unescoCriteria = normalizedUnescoCriteria.length > 0 ? normalizedUnescoCriteria.join(", ") : null;


        connection = await db.getConnection();
        await connection.beginTransaction();
        transactionStarted = true;

        const values = [];

        // Сохраняем заголовок только на всех трех языках
        if (titleStatus === "valid") {
            for (const language of languages) {
                values.push(
                    id,
                    "item_title",
                    language,
                    convertDescriptionToHtml(
                        titles[language].trim(),
                        [titles[language].trim()]
                    ),
                    null
                );
            }
        }

        // Сохраняем только полностью заполненные элементы item
        for (const item of itemsToSave) {
            const imageId =
                item.image_id == null || item.image_id === ""
                    ? null
                    : Number(item.image_id);

            for (const language of languages) {
                values.push(
                    id,
                    "item",
                    language,
                    convertDescriptionToHtml(
                        item[`item_${language}`].trim(),
                        []
                    ),
                    imageId
                );
            }
        }

        if (values.length > 0) {
            const placeholders = values
                .map(() => "?")
                .reduce((result, value, index) => {
                    if (index % 5 === 0) {
                        result.push("(?, ?, ?, ?, ?)");
                    }
                    return result;
                }, [])
                .join(", ");

            await connection.query(
                `INSERT INTO content
            (entity_id, block_key, language, content, image_id)
         VALUES ${placeholders}`,
                values
            );
        }

        // Сохранение практической информации
        if (practicalInfoStatus === "valid") {
            const practicalInfoHeadings = { ru: ["Практическая информация"], uk: ["Практична інформація"], de: ["Praktische Informationen"] };

            for (const [language, info] of Object.entries(practicalInfos)) {

                const heading = practicalInfoHeadings[language][0];

                const htmlInfo = convertDescriptionToHtml(
                    `${heading}\n\n${info.trim()}`,
                    practicalInfoHeadings[language]
                );

                await connection.query(
                    `INSERT INTO content (entity_id, block_key, language, content)
             VALUES (?, ?, ?, ?)`,
                    [
                        id,
                        "practical_info",
                        language,
                        htmlInfo
                    ]
                );
            }
        }

        // Сохранение интересных фактов
        if (interestingFactsStatus === "valid") {
            const interestingFactsHeadings = { ru: ["Интересные факты"], uk: ["Цікаві факти"], de: ["Interessante Fakten"] };

            for (const [language, fact] of Object.entries(interestingFacts)) {
                const heading = interestingFactsHeadings[language][0];

                const htmlFacts = convertDescriptionToHtml(
                    `${heading}\n\n${fact.trim()}`,
                    [heading]
                );

                await connection.query(
                    `INSERT INTO content (entity_id, block_key, language, content)
                     VALUES (?, ?, ?, ?)`,
                    [
                        id,
                        "interestingFacts",
                        language,
                        htmlFacts
                    ]
                );
            }
        }

        // Сохранение блоков про скульпторов, архитекторов, основателя и период строительства
        const optionalBlocks = [
            { key: "sculptors", values: sculptors, status: sculptorsStatus },
            { key: "architects", values: architects, status: architectsStatus },
            { key: "founder", values: founder, status: founderStatus },
            { key: "construction_period", values: constructionPeriod, status: constructionPeriodStatus }
        ];

        for (const block of optionalBlocks) {
            if (block.status !== "valid") continue;

            for (const language of languages) {
                const htmlContent = convertDescriptionToHtml(
                    block.values[language].trim(),
                    []
                );

                await connection.query(
                    `INSERT INTO content
                    (entity_id, block_key, language, content)
                    VALUES (?, ?, ?, ?)`,
                    [id, block.key, language, htmlContent]
                );
            }
        }

        // Сохранение данных UNESCO
        if (hasUnescoData) {
            for (const language of languages) {
                const heritageType = unescoHeritageTypes[language].trim();
                const epoch = unescoEpochs[language].trim();
                const series = unescoSeries[language]?.trim() || null;

                await connection.query(
                    `INSERT INTO entity_unesco
            (entity_id, language, year, heritage_type, criteria, epoch, series)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [
                        id,
                        language,
                        unescoYear,
                        heritageType,
                        unescoCriteria,
                        epoch,
                        series
                    ]
                );
            }
        }

        // Сохранение координат
        const latitudeValue = String(latitude ?? "").trim();
        const longitudeValue = String(longitude ?? "").trim();

        const hasLatitude = latitudeValue !== "";
        const hasLongitude = longitudeValue !== "";

        if (hasLatitude !== hasLongitude) {
            return res.status(400).json({ error: "Both coordinates must be provided" });
        }

        if (hasLatitude && hasLongitude) {
            const latitudeNumber = Number(latitudeValue);
            const longitudeNumber = Number(longitudeValue);

            if (
                !Number.isFinite(latitudeNumber) ||
                !Number.isFinite(longitudeNumber) ||
                latitudeNumber < -90 ||
                latitudeNumber > 90 ||
                longitudeNumber < -180 ||
                longitudeNumber > 180
            ) {
                return res.status(400).json({ error: "Invalid coordinates" });
            }

            const [existingCoordinates] = await connection.query(
                "SELECT entity_id FROM entity_coordinates WHERE entity_id = ?",
                [id]
            );

            if (existingCoordinates.length > 0) {
                await connection.query(
                    `UPDATE entity_coordinates
             SET latitude = ?, longitude = ?
             WHERE entity_id = ?`,
                    [latitudeNumber, longitudeNumber, id]
                );
            } else {
                await connection.query(
                    `INSERT INTO entity_coordinates
             (entity_id, latitude, longitude)
             VALUES (?, ?, ?)`,
                    [id, latitudeNumber, longitudeNumber]
                );
            }
        }

        // сохранение меты
        const hasMetadata = Object.values(metaByLanguage).some((fields) =>
            Object.values(fields).some((value) => value !== null)
        );

        if (hasMetadata || metaOgImageValue !== "") {
            const metaOgImage = metaOgImageValue === ""
                ? null
                : String(Number(metaOgImageValue));

            for (const language of ["ru", "uk", "de"]) {
                const fields = metaByLanguage[language];

                const [existingMeta] = await connection.execute(
                    `SELECT id
                     FROM entity_meta
                     WHERE entity_id = ? AND language = ?
                     LIMIT 1`,
                    [id, language]
                );

                if (existingMeta.length > 0) {
                    await connection.execute(
                        `UPDATE entity_meta
                         SET title = ?,
                             description = ?,
                             og_title = ?,
                             og_description = ?,
                             og_image = ?,
                             keywords = ?
                         WHERE id = ?`,
                        [
                            fields.title,
                            fields.description,
                            fields.og_title,
                            fields.og_description,
                            metaOgImage,
                            fields.keywords,
                            existingMeta[0].id,
                        ]
                    );
                } else {
                    await connection.execute(
                        `INSERT INTO entity_meta
                            (entity_id, language, title, description,
                             og_title, og_description, og_image, keywords)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                        [
                            id,
                            language,
                            fields.title,
                            fields.description,
                            fields.og_title,
                            fields.og_description,
                            metaOgImage,
                            fields.keywords,
                        ]
                    );
                }
            }
        }

        await connection.commit();
        transactionStarted = false;

        res.status(201).json({
            message: "Attraction content saved",
            id
        });

    } catch (error) {
        if (connection && transactionStarted) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error("Transaction rollback failed:", rollbackError);
            }
        }

        console.error("Failed to save attraction content:", error);

        res.status(500).json({
            error: "Server error"
        });
    } finally {
        if (connection) {
            connection.release();
        }
    }
});

module.exports = router;