# СИБТЕХМАШ — лендинг

HTML + обычный CSS (без `@apply`), методология БЭМ.
Один небольшой скрипт — слайдер каталога `src/blocks/catalog/catalog.js`.
Tailwind 3.4.1 используется только для сборки: сброс стилей (preflight), склейка `@import` и минификация.

## Сборка
```
npm install
npm run build   # src/input.css -> src/output.css
npm run watch   # пересборка при изменениях
```
Открыть `src/index.html`.

## Страницы
- `src/index.html` — лендинг
- `src/hatch.html` — Люк-лаз
- `src/vpu.html` — Установки ВПУ
- `src/contacts.html` — Контакты
- `src/about.html` — О компании

Скрипт слайдера подключён только на лендинге, внутренние страницы — чистые HTML + CSS.

## Нотация
- `блок__элемент_модификатор` — булев модификатор: `tag_rounded`, `tabs__item_active`, `capabilities__col_shifted`
- `блок__элемент_модификатор_значение` — модификатор «ключ — значение»: `heading_theme_light`, `button_wide_mobile`, `catalog__list_type_products`, `footer__cell_type_map`, `capabilities__card_order_1`

## Файловая структура
```
src/blocks/
  footer/
    footer.css                      блок
    __cell/
      footer__cell.css              элемент
      _type/
        footer__cell_type_logo.css  модификатор элемента
        footer__cell_type_map.css
  heading/
    heading.css
    __title/heading__title.css
    _theme/heading_theme_light.css  модификатор блока
```
Каждый файл подключается в `src/input.css` в порядке «блок → элементы → модификаторы»
(между `tailwindcss/components` и `tailwindcss/utilities`). Новый файл нужно добавить туда же через `@import`.

Медиазапросы пишутся обычным `@media (max-width: …)` с брейкпоинтами из `tailwind.config.js`:
bpc 1921 · pc 1537 · mvpc 1441 · olpc 1241 · laptop 1025 · laptopcl 768 · mobile 639 · mobilesm 345.

## Слайдер
Кнопки со стрелками помечены `data-slider="prev"` / `data-slider="next"` внутри `.catalog`.
Клик листает `.catalog__list` на одну карточку (ширина карточки + gap).
Если листать некуда, кнопка получает `disabled`.

## Внутренние страницы
Общие блоки: `title` (`title_size_xl`, `title_size_l`, `title_theme_light`), `lead`, `breadcrumbs`, `specs`, `stats`, `info-card`.
Блоки страниц: `hatch`, `vpu`, `contacts`, `about`.

Модификаторы существующих блоков:
- `header_type_inner` — шапка внутренних страниц (с нижней границей), `header_theme_dark` — тёмная шапка (ВПУ)
- `mobile-menu_type_inner` — меню под шапку внутренних страниц
- `button_type_outline`, `button_wide_laptop`
- `footer_type_compact` — короткий подвал в одну строку

Приёмы:
- Перестановка частей на мобильном: у обёртки (`hatch__info`, `vpu__info`) ставится `display: contents`, а порядок детей задаётся через `order`.
- Ширины колонок заданы в процентах от макета через `flex-basis` (например, `hatch__specs` — 47.0238%), чтобы пропорции сохранялись на любой ширине.
- Правила `@media (max-width: 345px)` в макете не нарисованы — добавлены, чтобы на 320px ничего не вылезало за экран.
