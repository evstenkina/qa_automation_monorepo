# Аудит локаторів і DOM Tasteorama

## Крок 2. Пріоритет атрибутів: форма входу

| Елемент | Доступні атрибути | Пріоритет за шкалою | Обраний локатор |

| email | id="email" | 1 | page.locator('#email') | унікальний
| email | name="email" | 2 | page.locator('input[name="email"]') | рідко, але може змінитись
| email | type="email"| 3 | page.locator('input[type="email"]') | для усіх полів такого типу

| password | id="password" | 1 | page.locator('#password') | унікальний
| password | name="password" | 2 | page.locator('input[name="password"]')  | рідко, але може змінитись
| password | type="password" | 3 | page.locator('input[type="password"]') | для усіх полів такого типу
 
| login button | name Login | 1 | page.getByRole('button', { name: 'Login', exact: true }) | на сторінці логіну тільки одне таке поле
| login button | type="submit" | 2 | page.locator('button[type="submit"]') | для усіх полів такого типу
| Кнопка пошуку | class="DocSearch-Button", aria-label="Search" | 3 — aria-label | button[aria-label="Search"] |
|  |  |  |  |

## Крок 3. DOM-дерево карток рецептів: три питання і комбінатор

ЧЕКЛІСТ ЧИТАННЯ ДЕРЕВА
======================
Елемент або блок: кнопка збереження
Сторінка: main

1. Скільки однакових сусідів має елемент?               11
2. Найближчий унікальний предок:                        class RecipeList-module_container_fPdlM
3. Пряма дитина предка чи глибший нащадок?              пряма дитина
4. Форма дерева (список / форма / картка / динамічний): список+картка
5. Потрібне звуження через фільтр за змістом?
   [x] так  [ ] ні

Висновок — комбінатор або патерн: class Main Page -> class RecipeList -> список карток

| Пара | Комбінатор | Перевірка в Console | Результат |
| --- | --- | --- | --- |
| .card → заголовок | пробіл (нащадок), не > | document.querySelectorAll('[class^="RecipeCard-module_title"]').length | 12 |
| .card → кнопка збереження | пробіл (нащадок), не > | document.querySelectorAll('button[data-testid="Save recipe button"]').length | 12 |
|  |  |  |  |

## Крок 4. DevTools-діагностика: сценарій «неправильний пароль»

ЧЕКЛІСТ DEVTOOLS ПЕРЕД ТЕСТОМ
=============================
Сценарій: сторінка логіну, вхід з неправильним паролем

1. Сценарій відтворено вручну до потрібного стану    [x]
2. Стан у Elements: з'являється в DOM після сабміту
3. Console: немає записів застосунку                 [x]
4. Унікальність: $$(...).length = 1                  [x]
5. Network: статус 401, час ~101,84 мс
6. Умова появи: лише після відповіді 401             [x]

Висновок: [x] готово для тесту  [ ] баг застосунку
          [ ] потрібен інший локатор

## Крок 5. CSS-селектори реєстрації: атрибути, комбінатори, псевдокласи

1. $$('input[type="password"]').length | 2
$$('input[id="password"]').length | 1

2. $$('label[for="terms"] > input[id="terms"]')
<input id="terms" class="RegisterPage-module_checkbox_y9-z2" type="checkbox" value="false" name="agreed">

3.$$('input#terms + span')
<span class="RegisterPage-module_customCheckbox_OLxtg"><svg class="RegisterPage-module_checkIcon_SntSr"><use href="/src/assets/icon/sprite.svg#icon-check-white"></use></svg></span>

4. checkbox unchecked $$('#terms:checked') - 0 results
   checkbox checked $$('#terms:checked') - 1 result - input#terms.RegisterPage-module_checkbox_y9-z2

$$('button:disabled').length - 1 (на даний момент кнопка Reset filters завжди активна)
$$('[aria-label="previous page"]') - повертає тільки неактивну кнопку пагинації

## Підсумкова таблиця

| Елемент | Сторінка | Обраний CSS-селектор | Чому саме він |
| email | login page | id="email" | унікальний |
| password login page | login page | id="password" | унікальний |
| login button | login page | name Login | на сторінці тільки одна кнопка з такою назвою |
| Кнопка пошуку | main page | data-testid="Search button" | додається спеціально для тестів, але треба враховувати картку, на якій будемо шукати |
| кнопка збереження | main page | data-testid="Save recipe button" | додається спеціально для тестів |
| попап невалідного логіну | login page | BadRequestError | на сторінці буде тільки один попап з такою назвою |
| password registration page | registration page | id="password" | унікальний |
| checkbox | registration page | id="terms" | унікальний, але треба враховувати стан чекбокса |
|  |  |  |  |
