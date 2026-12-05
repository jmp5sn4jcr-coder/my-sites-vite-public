# СИБТЕХМАШ — лендинг

HTML + обычный CSS (без `@apply`), методология БЭМ.
Один небольшой скрипт — слайдер каталога `src/blocks/catalog/catalog.js`.
Сборка выполняется через общий Vite-монорепозиторий (Tailwind 4 используется для сброса стилей preflight, склейки `@import` и минификации).

## Сборка (из корня монорепозитория)
```bash
npm run dev:sibtehmash      # dev-сервер (порт 8082)
npm run build:sibtehmash    # продакшен-сборка в dist/sibtehmash
npm run preview:sibtehmash  # предпросмотр собранного сайта
```
Эквивалентно через скрипт-раннер:
```bash
node scripts/site.mjs dev sibtehmash
node scripts/site.mjs build sibtehmash
node scripts/site.mjs preview sibtehmash
```

## Нотация
- `блок__элемент_модификатор` — булев модификатор: `tag_rounded`, `tabs__item_active`, `capabilities__col_shifted`
- `блок__элемент_модификатор_значение` — модификатор «ключ — значение»: `heading_theme_light`, `button_wide_mobile`, `catalog__list_type_products`, `footer__cell_type_map`, `capabilities__card_order_1`

## Файловая структура
```
vite.sibtehmash.config.js           конфиг сайта для Vite-монорепозитория
src/
  index.html                        шаблон главной страницы
  input.css                         точка входа стилей
  pages/index.js                    точка входа (импортирует input.css и catalog.js)
  icons/, img/                      графика и иконки
  blocks/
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
Каждый CSS-файл подключается в `src/input.css` в порядке «блок → элементы → модификаторы»
(после `@import "../../../tailwind/sibtehmash.css"`). Новый файл нужно добавить туда же через `@import`.
Пути к картинкам/иконкам в `url(...)` пишутся относительно самого CSS-файла (например `../../img/hero.jpg`, `../../icons/mark-tl.svg`).

Медиазапросы пишутся обычным `@media (max-width: …)` с брейкпоинтами из `tailwind/sibtehmash.css`:
bpc 1921 · pc 1537 · mvpc 1441 · olpc 1241 · laptop 1025 · laptopcl 768 · mobile 639 · mobilesm 345.

## Слайдер
Кнопки со стрелками помечены `data-slider="prev"` / `data-slider="next"` внутри `.catalog`.
Клик листает `.catalog__list` на одну карточку (ширина карточки + gap).
Если листать некуда, кнопка получает `disabled`.
