import CardWithDynamicObj from "../components/CardWithDynamicObj";
import DynamicRenderer from "../components/DynamicRenderer";
import PopupWithDynamicObj from "../components/PopupWithDynamicObj";
import Section from "../components/Section";
import SectionPaginator from "../components/SectionPaginator";
import SectionWithSlider from "../components/SectionWithSlider";

export function createSectionWithPopup(config) {
    
    const {
        popupConfig, //может распаковаться как null, тогда ниже просто не создаем попап
        cardConfig, // конфиг карточки для ДинамикРендерера
        initialData, // массив карточек (он может быть извествен сразу при объявлении секции)
        dataTransformCallback, // коллбэк которым трансформируются объекты с БД
        addStylesFunc, //модификация элемента классами (может быть null)
        sectionSelector, 
        paginatorConfig,
        type, // 'base', 'slider', 'paginator'
        isPrepend, //порядок вставки
        handleItemClick,
    } = config;

    //DynamicRenderer для попапа создается внутри модалки, так как
    let popup = null;
    if (popupConfig) {
        popup = new PopupWithDynamicObj(popupConfig, popupConfig.popupSelector, popupConfig.additional); //добавили новый пакетик аддитиональ
        popup.setEventListeners(popupConfig.additional?.listeners);
    }

    const dynamicRendererCard = new DynamicRenderer(cardConfig.configFields);

    // const moreButton = document.querySelector(moreButtonSelector);

    const createCardEl = (item) => {
        let finalItem = item;
        if (dataTransformCallback) {
            finalItem = dataTransformCallback(item);
        }

        const config = item.cardConfig || cardConfig;

        const card = new CardWithDynamicObj({
            cardTemplateSelector: config.cardTemplateSelector,
            cardSelector: config.cardSelector,
            cardObj: finalItem,
            configFields: config.configFields,
            handleCardClick: (cardObj, elem) => {
                handleItemClick?.(cardObj, elem); // тут может быть задан _temporaryCloseHandler
                popup?.open(cardObj);
               
            }
        }, item.cardConfig ? null : dynamicRendererCard);
  
        const cardElement = card.generateCard()
        return cardElement;
    }

    // вот здесь надо сделать разветвление на базе sectionClass (твоя функция config)
    const commonParams = {
        data: initialData || [],
        renderer: (item, isIndividualRenderPrepend=false) => {
            const cardElement = createCardEl(item);
            //console.log(`Вот я в рендерере и isPrepend=${isPrepend} и мы рендерим ${JSON.stringify(item)}` )
            // вот здесь надо проводить дополнительную стилизацию
            if (addStylesFunc) {
                addStylesFunc(cardElement, dynamicRendererCard, item)
            }
            
            if (isPrepend || isIndividualRenderPrepend) {
                section.setItem(cardElement); //prepend
            } else {
                section.appendItem(cardElement);
            }
        }
    };
    
    // давай сделаем здесь свитч просто да и все
    let section;
    switch(type) {
        case 'paginator':
            section = new SectionPaginator({ ...commonParams, ...paginatorConfig }, sectionSelector);
            break;
        case 'slider':
            section = new SectionWithSlider({ ...commonParams}, sectionSelector);
            break;
        case 'base':
            section = new Section(commonParams, sectionSelector);
            break;
        default:
            section = new Section(commonParams, sectionSelector);
    }

    return {
        section,
        ...(popup && { popup })
    };
}

