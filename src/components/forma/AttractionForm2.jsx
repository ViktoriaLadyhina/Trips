import { useEffect, useRef, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { getAttractionPhotos, addAttraction2 } from "../../api/api";
import './AttractionForm.scss';

const getTrimmedLanguages = (values) =>
    values.map((value) => typeof value === "string" ? value.trim() : "");

function AttractionForm2({ attractionId }) {
    const [photos, setPhotos] = useState([]);
    const [unescoCriteriaOpen, setUnescoCriteriaOpen] = useState(false);

    const { register, handleSubmit, control, watch, setValue } = useForm({
        defaultValues: {
            item_title_ru: "", item_title_uk: "", item_title_de: "",
            items: [
                {
                    item_ru: "", item_uk: "", item_de: "",
                    image_id: null
                }
            ],
            practical_info_ru: "", practical_info_uk: "", practical_info_de: "",
            interestingFacts_ru: "", interestingFacts_uk: "", interestingFacts_de: "",
            sculptors_ru: "", sculptors_uk: "", sculptors_de: "",
            architects_ru: "", architects_uk: "", architects_de: "",
            founder_ru: "", founder_uk: "", founder_de: "",
            construction_period_ru: "", construction_period_uk: "", construction_period_de: "",
            latitude: "", longitude: "",

            //юнеско
            unesco_year: "",
            unesco_heritage_type_ru: "", unesco_heritage_type_uk: "", unesco_heritage_type_de: "",
            unesco_criteria: [],
            unesco_epoch_ru: "", unesco_epoch_uk: "", unesco_epoch_de: "",
            unesco_series_ru: "", unesco_series_uk: "", unesco_series_de: "",

            // Метаданные
            meta_title_ru: "", meta_title_uk: "", meta_title_de: "",
            meta_description_ru: "", meta_description_uk: "", meta_description_de: "",
            meta_og_title_ru: "", meta_og_title_uk: "", meta_og_title_de: "",
            meta_og_description_ru: "", meta_og_description_uk: "", meta_og_description_de: "",
            meta_og_image: "",
            meta_keywords_ru: "", meta_keywords_uk: "", meta_keywords_de: "",
        }
    });

    const unescoCriteriaRef = useRef(null);
    const selectedUnescoCriteria = watch("unesco_criteria") || [];

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });

    const onSubmit = async (data) => {
        try {

            const allItems = data.items || [];

            for (const item of allItems) {
                const itemLanguages = getTrimmedLanguages([item.item_ru, item.item_uk, item.item_de]);

                const hasItemContent = itemLanguages.some(Boolean);

                if (hasItemContent && !itemLanguages.every(Boolean)) {
                    alert("Заполните описание элемента на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                    return;
                }
            }

            const filledItems = allItems.filter((item) =>
                [item.item_ru, item.item_uk, item.item_de].some(
                    (value) => typeof value === "string" && value.trim() !== ""
                )
            );

            const titleLanguages = getTrimmedLanguages([data.item_title_ru, data.item_title_uk, data.item_title_de]);
            const practicalInfoLanguages = getTrimmedLanguages([data.practical_info_ru, data.practical_info_uk, data.practical_info_de]);
            const interestingFactsLanguages = getTrimmedLanguages([data.interestingFacts_ru, data.interestingFacts_uk, data.interestingFacts_de]);
            const sculptorsLanguages = getTrimmedLanguages([data.sculptors_ru, data.sculptors_uk, data.sculptors_de]);
            const architectsLanguages = getTrimmedLanguages([data.architects_ru, data.architects_uk, data.architects_de]);
            const founderLanguages = getTrimmedLanguages([data.founder_ru, data.founder_uk, data.founder_de]);
            const constructionPeriodLanguages = getTrimmedLanguages([data.construction_period_ru, data.construction_period_uk, data.construction_period_de]);
            const unescoHeritageTypeLanguages = getTrimmedLanguages([data.unesco_heritage_type_ru, data.unesco_heritage_type_uk, data.unesco_heritage_type_de]);
            const unescoEpochLanguages = getTrimmedLanguages([data.unesco_epoch_ru, data.unesco_epoch_uk, data.unesco_epoch_de]);
            const unescoSeriesLanguages = getTrimmedLanguages([data.unesco_series_ru, data.unesco_series_uk, data.unesco_series_de]);
            const metaTitleLanguages = getTrimmedLanguages([data.meta_title_ru, data.meta_title_uk, data.meta_title_de]);
            const metaDescriptionLanguages = getTrimmedLanguages([data.meta_description_ru, data.meta_description_uk, data.meta_description_de]);
            const metaOgTitleLanguages = getTrimmedLanguages([data.meta_og_title_ru, data.meta_og_title_uk, data.meta_og_title_de]);
            const metaOgDescriptionLanguages = getTrimmedLanguages([data.meta_og_description_ru, data.meta_og_description_uk, data.meta_og_description_de]);
            const metaKeywordsLanguages = getTrimmedLanguages([data.meta_keywords_ru, data.meta_keywords_uk, data.meta_keywords_de]);

            const hasUnescoYear = String(data.unesco_year ?? "").trim() !== "";
            const hasUnescoHeritageType = unescoHeritageTypeLanguages.some(Boolean);
            const hasUnescoEpoch = unescoEpochLanguages.some(Boolean);
            const hasUnescoSeries = unescoSeriesLanguages.some(Boolean);
            const hasUnescoCriteria = Array.isArray(data.unesco_criteria) && data.unesco_criteria.length > 0;

            const hasItemTitle = titleLanguages.some(Boolean);
            const hasPracticalInfo = practicalInfoLanguages.some(Boolean);
            const hasInterestingFacts = interestingFactsLanguages.some(Boolean);
            const hasSculptors = sculptorsLanguages.some(Boolean);
            const hasArchitects = architectsLanguages.some(Boolean);
            const hasFounder = founderLanguages.some(Boolean);
            const hasConstructionPeriod = constructionPeriodLanguages.some(Boolean);

            const hasMetaTitle = metaTitleLanguages.some(Boolean);
            const hasMetaDescription = metaDescriptionLanguages.some(Boolean);
            const hasMetaOgTitle = metaOgTitleLanguages.some(Boolean);
            const hasMetaOgDescription = metaOgDescriptionLanguages.some(Boolean);
            const hasMetaKeywords = metaKeywordsLanguages.some(Boolean);

            const latitudeValue = String(data.latitude ?? "").trim();
            const longitudeValue = String(data.longitude ?? "").trim();

            const hasCoordinates = latitudeValue !== "" || longitudeValue !== "";

            if (hasCoordinates) {
                const latitude = Number(latitudeValue);
                const longitude = Number(longitudeValue);

                if (
                    latitudeValue === "" ||
                    longitudeValue === "" ||
                    !Number.isFinite(latitude) ||
                    !Number.isFinite(longitude) ||
                    latitude < -90 ||
                    latitude > 90 ||
                    longitude < -180 ||
                    longitude > 180
                ) {
                    alert("Укажите корректные широту и долготу либо оставьте оба поля пустыми.");
                    return;
                }
            }

            if (hasItemTitle && !titleLanguages.every(Boolean)) {
                alert("Заполните заголовок блока на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasPracticalInfo && !practicalInfoLanguages.every(Boolean)) {
                alert("Заполните практическую информацию на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasInterestingFacts && !interestingFactsLanguages.every(Boolean)) {
                alert("Заполните интересные факты на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasSculptors && !sculptorsLanguages.every(Boolean)) {
                alert("Заполните сведения о скульпторе на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasArchitects && !architectsLanguages.every(Boolean)) {
                alert("Заполните сведения об архитекторах на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasFounder && !founderLanguages.every(Boolean)) {
                alert("Заполните сведения об основателе на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }
            if (hasConstructionPeriod && !constructionPeriodLanguages.every(Boolean)) {
                alert("Заполните период основания на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            if (hasMetaTitle && !metaTitleLanguages.every(Boolean)) {
                alert("Заполните SEO-заголовок на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            if (hasMetaDescription && !metaDescriptionLanguages.every(Boolean)) {
                alert("Заполните SEO-описание на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            if (hasMetaOgTitle && !metaOgTitleLanguages.every(Boolean)) {
                alert("Заполните заголовок Заголовок для публикации в соцсетях на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            if (hasMetaOgDescription && !metaOgDescriptionLanguages.every(Boolean)) {
                alert("Заполните описание Описание для публикации в соцсетях на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            if (hasMetaKeywords && !metaKeywordsLanguages.every(Boolean)) {
                alert("Заполните ключевые слова на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                return;
            }

            const hasUnescoData = hasUnescoYear || hasUnescoHeritageType || hasUnescoEpoch || hasUnescoSeries || hasUnescoCriteria;

            if (hasUnescoData) {
                if (!hasUnescoYear || !/^\d{4}$/.test(String(data.unesco_year).trim())) {
                    alert("Укажите год включения в список ЮНЕСКО четырьмя цифрами.");
                    return;
                }

                if (!unescoHeritageTypeLanguages.every(Boolean)) {
                    alert("Заполните тип объекта ЮНЕСКО на русском, украинском и немецком языках.");
                    return;
                }

                if (!unescoEpochLanguages.every(Boolean)) {
                    alert("Заполните историческую эпоху на русском, украинском и немецком языках.");
                    return;
                }

                if (hasUnescoSeries && !unescoSeriesLanguages.every(Boolean)) {
                    alert("Заполните название серии на русском, украинском и немецком языках либо оставьте все три поля пустыми.");
                    return;
                }
            }

            await addAttraction2({
                ...data,
                attractionId,
                items: filledItems,
            });

            alert("Данные блока сохранены");

        } catch (error) {
            console.error("Failed to save attraction content:", error);

            if (!error.status) {
                alert("Не удалось связаться с сервером. Проверьте подключение к интернету и попробуйте ещё раз.");
            } else if (error.status === 401) {
                alert("Ваша сессия завершилась. Войдите в систему заново.");
            } else if (error.status === 400) {
                const validationMessages = {
                    "Invalid attraction ID": "Некорректный ID достопримечательности.",
                    "Invalid content fields": "Проверьте поля заголовка и описания блока.",
                    "Attraction not found": "Достопримечательность не найдена в базе данных.",
                    "Item title must be filled in all languages": "Заполните заголовок блока на русском, украинском и немецком языках.",
                    "Invalid item fields": "Проверьте поля описания элемента.",
                    "Item description must be filled in all languages": "Заполните описание элемента на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid image ID": "Выбрана некорректная фотография.",
                    "Photo not found for this attraction": "Выбранная фотография не принадлежит этой достопримечательности.",
                    "Invalid practical information fields": "Проверьте поля практической информации.",
                    "Practical information must be filled in all languages": "Заполните практическую информацию на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid interesting facts fields": "Проверьте поля интересных фактов.",
                    "Interesting facts must be filled in all languages": "Заполните интересные факты на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid sculptors fields": "Проверьте поля сведений о скульпторах.",
                    "Sculptors must be filled in all languages": "Заполните сведения о скульпторах на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid architects fields": "Проверьте поля сведений об архитекторах.",
                    "Architects must be filled in all languages": "Заполните сведения об архитекторах на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid founder fields": "Проверьте поле сведений об основателе.",
                    "Founder must be filled in all languages": "Заполните сведения об основателе на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid construction period fields": "Проверьте поля периода строительства.",
                    "Construction period must be filled in all languages": "Заполните период строительства на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Both coordinates must be provided": "Укажите и широту, и долготу.",
                    "Invalid coordinates": "Укажите корректные координаты: широта от −90 до 90, долгота от −180 до 180.",
                    "Invalid UNESCO year": "Укажите год включения в список ЮНЕСКО четырьмя цифрами.",
                    "UNESCO heritage type must be filled in all languages": "Заполните тип объекта ЮНЕСКО на русском, украинском и немецком языках.",
                    "UNESCO epoch must be filled in all languages": "Заполните историческую эпоху на русском, украинском и немецком языках.",
                    "UNESCO series must be filled in all languages": "Заполните название серии на русском, украинском и немецком языках либо оставьте все три поля пустыми.",
                    "Invalid UNESCO criteria": "Выберите корректные критерии ЮНЕСКО."
                };

                alert(
                    validationMessages[error.message] ||
                    "Проверьте введённые данные и попробуйте ещё раз."
                );
            } else if (error.status === 500) {
                alert("Произошла ошибка на сервере. Данные не удалось сохранить.");
            } else {
                alert("Не удалось сохранить данные блока. Попробуйте ещё раз.");
            }
        }

    };

    useEffect(() => {
        const loadPhotos = async () => {
            try {
                const photoData = await getAttractionPhotos(attractionId);
                const loadedPhotos = photoData.photos ?? [];

                setPhotos(loadedPhotos);

                const defaultPhoto = loadedPhotos.find(
                    (photo) => Number(photo.sort_order) === 1
                );

                if (defaultPhoto && !watch("meta_og_image")) {
                    setValue("meta_og_image", String(defaultPhoto.id));
                }
            } catch (error) {
                console.error("Failed to load attraction photos:", error);
            }
        };

        if (attractionId) {
            loadPhotos();
        }
    }, [attractionId]);


    // Закрытие выпадающего списка UNESCO при клике вне него
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                unescoCriteriaRef.current &&
                !unescoCriteriaRef.current.contains(event.target)
            ) {
                setUnescoCriteriaOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        <form className='forma' onSubmit={handleSubmit(onSubmit)}>
            <p>ID достопримечательности: {attractionId}</p>

            <h3>Заголовок блока</h3>
            <div className="field">
                <label> Заголовок (RU): <input type="text" {...register("item_title_ru")} /> </label>
                <label> Заголовок (UK): <input type="text" {...register("item_title_uk")} /> </label>
                <label> Заголовок (DE): <input type="text" {...register("item_title_de")} /> </label>
            </div>

            <h3>Описание блока</h3>
            <div className="field">
                {fields.map((field, index) => (
                    <div key={field.id}>
                        <h4>Элемент {index + 1}</h4>
                        <label> Описание (RU): <textarea rows={4} {...register(`items.${index}.item_ru`)} placeholder={"**Временные выставки (Sonderausstellungen)**\nВ замке регулярно ..."} /> </label>
                        <label> Опис (UK): <textarea rows={4} {...register(`items.${index}.item_uk`)} placeholder={"**Тимчасові виставки (Sonderausstellungen)**\nУ замку регулярно ..."} /> </label>
                        <label> Beschreibung (DE): <textarea rows={4} {...register(`items.${index}.item_de`)} placeholder={"**Sonderausstellungen**\nIm Schloss finden regelmäßig ..."} /> </label>

                        <label> Выбрать фотографию:
                            <select
                                {...register(`items.${index}.image_id`, {
                                    setValueAs: (value) =>
                                        value == null || value === "" ? null : Number(value)
                                })}
                            >
                                <option value="">Без фотографии</option>
                                {photos.map((photo) => (
                                    <option key={photo.id} value={photo.id}>
                                        {`${photo.sort_order} – ${photo.title?.ru || photo.path}`}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {fields.length > 1 && (
                            <button type="button" onClick={() => remove(index)} > Удалить элемент</button>
                        )}
                    </div>
                ))}

                <button type="button"
                    onClick={() =>
                        append({
                            item_ru: "", item_uk: "", item_de: "",
                            image_id: null
                        })
                    }
                >
                    Добавить ещё
                </button>
            </div>

            <h3>Практическая информация</h3>
            <div className="field">
                <label> Практическая информация (RU): <textarea rows={10} {...register("practical_info_ru")} placeholder={"**Адрес:** 5, Park Dräi Eechelen, L-1499 Luxembourg, Luxembourg\n\n**Часы работы:**\n- Вторник – воскресенье: 10:00–18:00.\n- Среда: 10:00–20:00.\n- Понедельник: выходной.\n\n**Стоимость:**\n- Стандартный билет — 7 €.\n- Комбинированный билет — 12 €.\n\n**Доступность:** описание доступности объекта."} /> </label>
                <label> Практична інформація (UK): <textarea rows={10} {...register("practical_info_uk")} placeholder={"**Адреса:** 5, Park Dräi Eechelen, L-1499 Luxembourg, Luxembourg\n\n**Години роботи:**\n- Вівторок – неділя: 10:00–18:00.\n- Середа: 10:00–20:00.\n- Понеділок: вихідний.\n\n**Вартість:**\n- Стандартний квиток — 7 €.\n- Комбінований квиток — 12 €.\n\n**Доступність:** опис доступності об'єкта."} /> </label>
                <label> Praktische Informationen (DE): <textarea rows={10} {...register("practical_info_de")} placeholder={"**Adresse:** 5, Park Dräi Eechelen, L-1499 Luxembourg, Luxembourg\n\n**Öffnungszeiten:**\n- Dienstag–Sonntag: 10:00–18:00.\n- Mittwoch: 10:00–20:00.\n- Montag: geschlossen.\n\n**Eintrittspreise:**\n- Standardticket — 7 €.\n- Kombiticket — 12 €.\n\n**Barrierefreiheit:** Beschreibung der Zugänglichkeit."} /> </label>
            </div>

            <h3>Интересные факты</h3>
            <div className="field">
                <label> Интересные факты (RU): <textarea rows={4} {...register("interestingFacts_ru")} placeholder={"- Первый интересный факт.\n- Второй интересный факт."} /> </label>
                <label> Цікаві факти (UK): <textarea rows={4} {...register("interestingFacts_uk")} placeholder={"- Перший цікавий факт.\n- Другий цікавий факт."} /> </label>
                <label> Interessante Fakten (DE): <textarea rows={4} {...register("interestingFacts_de")} placeholder={"- Erste interessante Tatsache.\n- Zweite interessante Tatsache."} /> </label>
            </div>


            <h3>Скульптор</h3>
            <div className="field">
                <label> Скульптор (RU): <textarea rows={1} {...register("sculptors_ru")} placeholder="**Скульпторы:** Имя и фамилия скульптора." /> </label>
                <label> Скульптор (UK): <textarea rows={1} {...register("sculptors_uk")} placeholder="**Скульптори:** Ім'я та прізвище скульптора." /> </label>
                <label> Bildhauer (DE): <textarea rows={1} {...register("sculptors_de")} placeholder="**Bildhauer:** Vor- und Nachname des Bildhauers." /> </label>
            </div>

            <h3>Архитекторы</h3>
            <div className="field">
                <label> Архитекторы (RU): <textarea rows={1} {...register("architects_ru")} placeholder="**Архитекторы:** Имена и фамилии архитекторов." /> </label>
                <label> Архітектори (UK): <textarea rows={1} {...register("architects_uk")} placeholder="**Архітектори:** Імена та прізвища архітекторів." /> </label>
                <label> Architekten (DE): <textarea rows={1} {...register("architects_de")} placeholder="**Architekten:** Namen der Architekten." /> </label>
            </div>

            <h3>Основатель</h3>
            <div className="field">
                <label> Основатель (RU): <textarea rows={1} {...register("founder_ru")} placeholder="**Основатель:** Зигфрид Люксембургский" /> </label>
                <label> Засновник (UK): <textarea rows={1} {...register("founder_uk")} placeholder="**Засновник:** Ім'я та прізвище засновника." /> </label>
                <label> Gründer (DE): <textarea rows={1} {...register("founder_de")} placeholder="**Gründers:** Vor- und Nachname des Gründers." /> </label>
            </div>

            <h3>Период основания</h3>
            <div className="field">
                <label> Период основания (RU): <textarea rows={2} {...register("construction_period_ru")} placeholder="**Период формирования:** с 963 года, основные укрепления создавались и расширялись в XII–XIX веках" /> </label>
                <label> Період заснування (UK): <textarea rows={2} {...register("construction_period_uk")} placeholder="**Період формування:** з 963 року, основні укріплення створювалися та розширювалися у XII–XIX століттях." /> </label>
                <label> Gründungszeitraum (DE): <textarea rows={2} {...register("construction_period_de")} placeholder="**Entstehungszeitraum:** seit 963, die wichtigsten Befestigungsanlagen wurden im 12.–19. Jahrhundert errichtet und erweitert." /> </label>
            </div>


            {/* UNESCO */}
            <h3>UNESCO</h3>
            <div className="field">

                <div>
                    <label htmlFor="unesco_year"> Год включения в список UNESCO </label>
                    <input id="unesco_year" type="number" min="1978" {...register("unesco_year")} />
                </div>

                <div><label htmlFor="unesco_heritage_type_ru"> Тип наследия (RU) </label>
                    <input id="unesco_heritage_type_ru" {...register("unesco_heritage_type_ru")} placeholder="Культурное наследие" />
                </div>

                <div>
                    <label htmlFor="unesco_heritage_type_uk"> Тип спадщини (UK) </label>
                    <input id="unesco_heritage_type_uk" {...register("unesco_heritage_type_uk")} placeholder="Культурна спадщина" />
                </div>

                <div>
                    <label htmlFor="unesco_heritage_type_de"> Art des Erbes (DE) </label>
                    <input id="unesco_heritage_type_de" {...register("unesco_heritage_type_de")} placeholder="Kulturerbe" />
                </div>

                {/* Выбор критериев UNESCO */}
                <div className="district-field">
                    <label>Критерии UNESCO:</label>
                    <div className="district-select" ref={unescoCriteriaRef}>
                        <div
                            className="district-select__control"
                            onClick={() => setUnescoCriteriaOpen(prev => !prev)}
                        >
                            <span> {selectedUnescoCriteria.length ? `Выбрано критериев: ${selectedUnescoCriteria.length}` : "Выберите критерии UNESCO"} </span>
                            <span className={`district-select__arrow ${unescoCriteriaOpen ? "open" : ""}`} />
                        </div>

                        {unescoCriteriaOpen && (
                            <div className="district-select__dropdown">
                                {["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"].map(
                                    (criterion) => (
                                        <label key={criterion} className="district-select__option">
                                            <input
                                                type="checkbox"
                                                checked={selectedUnescoCriteria.includes(criterion)}
                                                onChange={(event) => {
                                                    const updatedCriteria = event.target.checked
                                                        ? [...selectedUnescoCriteria, criterion]
                                                        : selectedUnescoCriteria.filter(
                                                            (item) => item !== criterion
                                                        );
                                                    setValue("unesco_criteria", updatedCriteria, {
                                                        shouldDirty: true,
                                                    });
                                                }}
                                            />
                                            {criterion.toUpperCase()}
                                        </label>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="unesco_epoch_ru"> Историческая эпоха (RU) </label>
                    <input id="unesco_epoch_ru" {...register("unesco_epoch_ru")} placeholder="Средневековье" />
                </div>

                <div>
                    <label htmlFor="unesco_epoch_uk"> Історична епоха (UK) </label>
                    <input id="unesco_epoch_uk" {...register("unesco_epoch_uk")} placeholder="Середньовіччя" />
                </div>

                <div>
                    <label htmlFor="unesco_epoch_de"> Historische Epoche (DE) </label>
                    <input id="unesco_epoch_de" {...register("unesco_epoch_de")} placeholder="Mittelalter" />
                </div>

                <div>
                    <label htmlFor="unesco_series_ru"> Серийный объект (RU) </label>
                    <input id="unesco_series_ru" {...register("unesco_series_ru")} placeholder="Старый город Люксембурга и его укрепления" />
                </div>

                <div>
                    <label htmlFor="unesco_series_uk"> Серійний об'єкт (UK) </label>
                    <input id="unesco_series_uk" {...register("unesco_series_uk")} placeholder="Старе місто Люксембурга та його укріплення" />
                </div>

                <div> <label htmlFor="unesco_series_de"> Serienobjekt (DE) </label>
                    <input id="unesco_series_de" {...register("unesco_series_de")} placeholder="Altstadt von Luxemburg und ihre Festungsanlagen" />
                </div>
            </div>

            <h3>Координаты</h3>
            <div className="district-field">
                <label> Широта (latitude):
                    <input type="number" step="any" {...register("latitude")} placeholder="50.93204" />
                </label>

                <label>
                    Долгота (longitude):
                    <input type="number" step="any" {...register("longitude")} placeholder="6.96444" />
                </label>
            </div>


            <h3>Мета-данные</h3>

            <div className="field">
                <label>Title (RU):
                    <input {...register("meta_title_ru")} placeholder="Заголовок страницы на русском" />
                </label>
                <label>Title (UK):
                    <input {...register("meta_title_uk")} placeholder="Заголовок сторінки українською" />
                </label>
                <label>Title (DE):
                    <input {...register("meta_title_de")} placeholder="Seitentitel auf Deutsch" />
                </label>
            </div>

            <div className="field">
                <label>Description (RU):
                    <textarea rows={3} {...register("meta_description_ru")} placeholder="Описание страницы на русском" />
                </label>
                <label>Description (UK):
                    <textarea rows={3} {...register("meta_description_uk")} placeholder="Опис сторінки українською" />
                </label>
                <label>Description (DE):
                    <textarea rows={3} {...register("meta_description_de")} placeholder="Seitenbeschreibung auf Deutsch" />
                </label>
            </div>

            <div className="field">
                <label>OG Title (RU):
                    <input {...register("meta_og_title_ru")} placeholder="Заголовок для социальных сетей на русском" />
                </label>
                <label>OG Title (UK):
                    <input {...register("meta_og_title_uk")} placeholder="Заголовок для соцмереж українською" />
                </label>
                <label>OG Title (DE):
                    <input {...register("meta_og_title_de")} placeholder="Titel für soziale Netzwerke auf Deutsch" />
                </label>
            </div>

            <div className="field">
                <label>OG Description (RU):
                    <textarea rows={3} {...register("meta_og_description_ru")} placeholder="Описание для социальных сетей на русском" />
                </label>
                <label>OG Description (UK):
                    <textarea rows={3} {...register("meta_og_description_uk")} placeholder="Опис для соцмереж українською" />
                </label>
                <label>OG Description (DE):
                    <textarea rows={3} {...register("meta_og_description_de")} placeholder="Beschreibung für soziale Netzwerke auf Deutsch" />
                </label>
            </div>

            <div className="field">
                <label>Keywords (RU):
                    <textarea rows={3} {...register("meta_keywords_ru")} placeholder="Ключевые слова через запятую" />
                </label>
                <label>Keywords (UK):
                    <textarea rows={3} {...register("meta_keywords_uk")} placeholder="Ключові слова через кому" />
                </label>
                <label>Keywords (DE):
                    <textarea rows={3} {...register("meta_keywords_de")} placeholder="Schlüsselwörter durch Kommas getrennt" />
                </label>
            </div>

            <div className="field">
                <label htmlFor="meta_og_image">
                    Фотография для метаданных (OG):
                    <select
                        id="meta_og_image"
                        {...register("meta_og_image", {
                            setValueAs: (value) => value === "" ? null : Number(value)
                        })}
                    >
                        {photos.map((photo) => (
                            <option key={photo.id} value={photo.id}>
                                {`${photo.sort_order} – ${photo.title?.ru || photo.path}`}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <button type="submit">Сохранить данные в БД</button>
        </form>
    );
}

export default AttractionForm2;
