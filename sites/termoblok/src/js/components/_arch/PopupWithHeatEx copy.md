```javascript
import Popup from './Popup.js';

export default class PopupWithDynamicObj extends Popup {
    constructor({/* тут достаю селекторы из конфига*/}, popupSelector) {
        super(popupSelector)
        //this._<название приватной переменной> = this._modal.querySelector(<селектор из конфига>);
        //... и так для всех селекторов
    }


    open(data) {
      if (this._popupToName) {
        this._popupToName.textContent = data.name;
      }
        // тут присваиваю приватным элементам значение из объекта data
        super.open();
    }

    close() {
      // пока не трогаем
      super.close();
    }
}
```

Но я создал табличку в БД где хочу хранить

```sql
CREATE TABLE `popups/config-fields`
(
    `selector` Utf8, -- тут будут лежать селекторы
    `whatChange` Utf8, -- тут будет либо "textContent", "src", "alt"...
    `privateVarname` Utf8, -- а здесь будут лежать названия переменных
    `key_in_dataobj` Utf8, -- и какие данные из объекта дата (ключ) будут отрендерены в элемент найденный по селектору, записанный privateVarname, и изменим то что whatChange
    PRIMARY KEY (`id`)
)
```

На входе в PopupWithDynamicObj у меня будет массив объектов с полями  из config-fields
Мы пробежимся по всем селекторам (уникальным, там могут быть повторы к примеру ('.img', 'alt', '_imgEl', 'title') и ('.img', 'src', '_imgEl', 'href_img'))
А в open(data) сведем все по ключикам и если все не пустое пробежимся и проставим значения из data по нашим приватным переменным и whatChange


```javascript

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      const popupElement = doc.body.firstElementChild;

      if (popupElement) {
          // Добавляем data-атрибут для идентификации
          popupElement.setAttribute('data-dynamic-loaded', 'true');
          document.body.appendChild(popupElement);
          return popupElement;  // Мы можем использовать popupElement в другом куске кода  как альтернативу  const modalElement = document.querySelector('.test-dyn-popup'); ??
      }

```

Мы можем использовать popupElement в другом куске кода  как альтернативу  const modalElement = document.querySelector('.test-dyn-popup'); ??



this._popupToName.textContent = data.name;
this._popupImage.src = data.img;
this._popupImage.alt = data.name
this._popupImageDesc.textContent = data.desc;
this._link3d.href = data.link3d;
this._link3d.textContent = data.link3d;
this._baseurl.href = data.baseUrl;
