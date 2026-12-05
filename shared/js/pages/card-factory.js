import CardWithDynamicObj from "../components/CardWithDynamicObj";
import DynamicRenderer from "../components/DynamicRenderer";

export function createCardWithDynObj({
    config: {
        cardTemplateSelector,
        cardSelector,
        configFields,
        ...otherConfig
    },
    cardObj,
    handleCardClick = () => {}, // ← значение по умолчанию
    additionalObj = {}
}) {
    const dynamicRenderer = new DynamicRenderer(configFields);
    /// тут не поможет эта тема с объявлением экзмепляра dynamicRenderer так как все равно 1 экз = 1 карточка
    const card = new CardWithDynamicObj({
        cardTemplateSelector,
        cardSelector,
        configFields,
        handleCardClick,
        cardObj: {
            ...cardObj,
            ...additionalObj
        },
        ...otherConfig
    }, dynamicRenderer);

    return card.generateCard();
}