// Класс для генерации отдельных полей
export default class FieldGenerator {
  constructor() {
    this.templates = {
      radio: document.getElementById('radio-template'),
      text: document.getElementById('text-template'),
      info: document.getElementById('info-template'),
      checkbox: document.getElementById('checkbox-template'),
      radioItem: document.getElementById('radio-item-template')
    };
  }

  generateField(fieldData) {
    const field = this._generateFieldElement(fieldData);

    /*if (fieldData.title && field) {
      const heading = document.createElement('h4');
      heading.className = 'field-heading';
      heading.textContent = fieldData.title;
      field.prepend(heading);
    }*/

    return field;
  }

  _generateTitle(title) {
    const heading = document.createElement('h3');
    heading.className = 'quiz__step-title';
    heading.textContent = title;
    return heading;
  }
  
  createStepContainer(stepData) {
    const stepContainer = document.createElement('fieldset');
    stepContainer.className = `quiz__step-container step-content quiz-transition-all quiz-duration-500 ease-in-out`;
    stepContainer.dataset.stepId = stepData.textId || '';
  
    if (stepData.title) {
      const titleEl = this._generateTitle(stepData.title);
      stepContainer.appendChild(titleEl);
    }
  
    return stepContainer;
  }

  _generateFieldElement(fieldData) {
    switch (fieldData.type) {
      case 'radio': return this._generateRadioField(fieldData);
      case 'text': return this._generateTextField(fieldData);
      case 'info': return this._generateInfoField(fieldData);
      case 'checkbox': return this._generateRadioField(fieldData);
      //case 'checkbox': return this._generateCheckboxGroup(fieldData);
      default: console.warn(`Unknown field type: ${fieldData.type}`); return null;
    }
  }

  _generateRadioField({ name, options, type }) {
    const template = this.templates.radio.content.cloneNode(true);
    const container = template.querySelector('.field-group');
    const itemTemplate = this.templates.radioItem.content;
    console.log('itemTemplate',itemTemplate);
    options.forEach(option => {
          // Клонируем шаблон для каждого варианта
          const labelClone = itemTemplate.cloneNode(true);
          const input = labelClone.querySelector('input');
          const imgEl = labelClone.querySelector('.radio-image');
          const titleEl = labelClone.querySelector('.radio-item-title');
          const descEl = labelClone.querySelector('.radio-item-desc');

          const imgSrc = option.image;
          const text_value = typeof option === 'object' ? option.title : option;
          const desc_value = typeof option === 'object' ? option.desc : null;
          input.name = name;
          input.value = option.value || text_value;
          input.type = type;

          //if (isObject && option.checked) input.checked = true;
          // if (isObject && option.disabled) input.disabled = true;

          titleEl.textContent = text_value;

          if (desc_value) {
            descEl.textContent = desc_value;
          } else {
            descEl.remove();
          }

          if (imgSrc) {
            imgEl.src = `https://www.utermo.ru${imgSrc}`;
          } else {
            imgEl.remove();
          }

          container.appendChild(labelClone);

    });
    return template;
  }

  _generateTextField({ name, placeholder, condition ,title }) {
    const template = this.templates.text.content.cloneNode(true);
    const input = template.querySelector('.text-field-input');
    const titleEl = template.querySelector('.text-field-title');
    if (title) {
      titleEl.textContent = title;
    } else titleEl.style.display = 'none';

    Object.assign(input, { name, placeholder: placeholder || '' });
    if (condition) {
      input.dataset.condition = condition;
    }
    return template;
  }

  _generateInfoField({ text }) {
    const template = this.templates.info.content.cloneNode(true);
    template.querySelector('.info-text').textContent = text;
    return template;
  }

  _generateCheckboxGroup({ name, options }) {
    const template = this.templates.checkbox.content.cloneNode(true);
    const container = template.querySelector('.checkbox-group');
    options.forEach(option => {
      const label = document.createElement('label');
      const imgSrc = option.image;
      const text_value = typeof option === 'object' ? option.title : option;
      label.append(
        Object.assign(document.createElement('input'), {
          type: 'checkbox',
          name,
          value: text_value
        }),
        document.createTextNode(text_value)
      );
      if (imgSrc) {
        const img = document.createElement('img');
        img.src = `https://www.utermo.ru${imgSrc}`;
        img.className = 'w-6 h-6';
        label.append(img);
      }
      container.appendChild(label);
    });
    return template;
  }



  // Вставка в DOM
  appendField(containerId, fieldData) {
    const container = document.getElementById(containerId);
    const field = this.generateField(fieldData);
    container.appendChild(field);
  }
}