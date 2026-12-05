import CardWithDynamicObj from "./CardWithDynamicObj.js";
import Section from "./Section.js";

export default class DynamicRenderer {
  constructor(configFields, options = {}) {
    this._configFields = configFields;
    this._elementsMap = new Map();
    this._sectionsMap = new Map();
    this._defaultClickHandler = options.defaultClickHandler || null;
    this._sectionHandlers = options.sectionHandlers || {};

    const configBySelector = {};
    configFields.forEach(config => {
        if (!configBySelector[config.selector]) {
            configBySelector[config.selector] = [];
        }
        configBySelector[config.selector].push(config);
    });

    this._configBySelector = configBySelector;
  }

  _configElementsMap(elementNode) {
    /*if (!this._element) {
      console.warn('Элемент для которого конфигурируем карту не найден')
    }*/
    // Находим элементы и создаем приватные переменные
    Object.keys(this._configBySelector).forEach(selector => {
        let element;
        
        if (selector === ':self' || selector === 'this' || selector === '$self') {
          element = elementNode;
        } else {
            element = elementNode.querySelector(selector);
        }

        if (element) {
            const configs = this._configBySelector[selector];

            configs.forEach(config => {
                // Создаем приватную переменную с нужным именем
                this[config.privateVarname] = element;
                if (config.whatChange !== 'array') {
                  // Сохраняем конфиг в карту для быстрого доступа
                  this._elementsMap.set(config.privateVarname, {
                      element: element,
                      whatChange: config.whatChange,
                      keyInData: config.key_in_dataobj,
                      formatter: config.formatter || false,
                      type: 'property'
                  });
                } else {
                  this._elementsMap.set(config.privateVarname, {
                    element: element,
                    whatChange: config.whatChange,
                    keyInData: config.key_in_dataobj,
                    type: 'array' // тип - array
                  });
                   const innerConfig = config.configForInnerSection;
                  // Создаем и сохраняем экземпляр Section
                  const section = new Section({
                      items: [], // пустой массив, заполним при open()
                      el: elementNode,
                      renderer: (item) => {
                          const handler = this._sectionHandlers[config.privateVarname] || this._defaultClickHandler;
                          const card = new CardWithDynamicObj({
                            cardTemplateSelector: innerConfig.cardTemplateSelector,
                            cardSelector: innerConfig.cardSelector,
                            configFields: innerConfig.configFields,
                            cardObj: item,
                            handleCardClick: handler
                          });
                          const cardElement = card.generateCard();
                          section.appendItem(cardElement);
                          return card;
                      }
                  }, selector); // ← передаем селектор как второй параметр

                  this._sectionsMap.set(config.privateVarname, section);
                }
            });
        } else {
            console.warn(`Элемент с селектором ${selector} не найден в карточке`);
        }
    });
  }
  _loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error (`Не удалось загрузить по ${src}`));
        img.src = src;
    });
}
  async _setProperty(config, data) {
    const element = config.element;
    const property = config.whatChange;
    const dataKey = config.keyInData;
    const formatter = config.formatter || false;
    console.log(data);
    if (data[dataKey]===null) {
      if (element.closest('.parent-sect')) {
        element.closest('.parent-sect').style.display = 'none'; // КОСТЫЛЬЕЗЕ
      }
      console.log("element.closest('.parent-sect')", element.closest('.parent-sect'));
    }
    if (element && data[dataKey] !== undefined && data[dataKey] !== null) {
        const value = formatter ? formatter(data[dataKey]) : data[dataKey];
          
        // Обработка dataset
        if (property === 'dataset') {
            // Вариант: устанавливаем data-атрибуты из объекта
            if (typeof value === 'object') {
                Object.keys(value).forEach(key => {
                    element.dataset[key] = value[key];
                });
            } else {
                // Или устанавливаем одно значение
                element.dataset[dataKey] = value;
            }
        } else if (property === 'textContent') {
            element.textContent = value;
        } else if (property === 'innerHTML') {
            element.innerHTML = value;
        } else if (property === 'src') {
            element.src = value;
        } else if (property === 'srcAsync') {
          console.log('Картинка начала грузиться')
          await this._loadImage(value)
          console.log('Картинка загрузилась')
          element.src = value;
        } else if (property === 'alt') {
            element.alt = value;
        } else if (property in element) {
            element[property] = value;
        }

    }
  }


  _renderArray(config, privateVarname, data) {
    const dataKey = config.keyInData;
    const section = this._sectionsMap.get(privateVarname);
    console.log('Пытаемся отрендерить массивчик тегов data[dataKey]=',data[dataKey], Array.isArray(data[dataKey]))
    console.log(this._sectionsMap)
    console.log('config.', config);
    if (section && Array.isArray(data[dataKey])) {
      if (section._container.closest('.parent-sect') && !data[dataKey].length) {
        console.log('YOOOO section._container.closest')
        section._container.closest('.parent-sect').style.display = 'none'; // КОСТЫЛЬЕЗЕ
      }
      console.log("element.closest('.parent-sect')", section);
        // Очищаем контейнер
        config.element.innerHTML = '';
        // Рендерим элементы
        section.setItems(data[dataKey]);

        section.renderItems();
    }
  }

  _renderObj(data) {
    // Проходим по всем сохраненным конфигурациям
    this._elementsMap.forEach((config, privateVarname) => {
      if (config.type === 'property') {
          this._setProperty(config, data);
      }
    });
     // Затем рендерим массивы (секции)
     this._elementsMap.forEach((config, privateVarname) => {
      if (config.type === 'array') {
          this._renderArray(config, privateVarname, data);
      }
    });
  }

  _clearObj() {

    // Очищаем секции при закрытии
    this._sectionsMap.forEach((section, privateVarname) => {
     const config = this._elementsMap.get(privateVarname);
     if (config && config.element) {
         config.element.innerHTML = ''; // 
         console.log('Очистка секции', config, config.element);
         //config.clear(); // может вылететь ошибка
     }
   });

    // Очистка данных при закрытии (опционально)
    this._elementsMap.forEach((config, privateVarname) => {
        const element = config.element;
        const property = config.whatChange;

        if (element) {
              if (property === 'dataset') {
                // Удаляем все data-атрибуты
                const datasetKeys = Object.keys(element.dataset);
                datasetKeys.forEach(key => {
                    delete element.dataset[key];
                });
            } else if (property === 'textContent' || property === 'innerHTML') {
                element[property] = '';
            } else if (property === 'src' || property === 'srcAsync') {
                element.src = '';
            } else if (property === 'alt') {
                element.alt = '';
            } else if (property === 'value') {
                element.value = '';
            }
        }
    });
 }

   // Дополнительный метод для обновления только определенных полей
   updateField(fieldName, value) {
    const config = this._elementsMap.get(fieldName);
    if (config && config.element) {
        config.element[config.whatChange] = value;
    }
}


}