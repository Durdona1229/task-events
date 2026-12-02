/*
   1. Создайте функцию createButton(). Необходимо, чтобы эта функция осуществила вставку в body тег button с текстом: "Удали меня".
      При клике по button удалить этот button.
*/
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

/*
   2. Создайте функцию createArrList(arr), в которую передается 1 параметр: arr - массив строк.
      Функция выводит этот массив в виде маркированного списка внутри тега body.
      При наведении курсора мыши на элемент списка у этого элемента создается атрибут title, в котором записан его текст.
*/
export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;

        // Событие наведения мыши (mouseover)
        li.addEventListener('mouseover', () => {
            li.setAttribute('title', li.textContent);
        });

        ul.append(li);
    });

    document.body.append(ul);
}

/*
   3. Создайте функцию createLink(), которая сгенерирует следующую разметку и вставит ее в body:

      <a href="https://tensor.ru/">tensor</a>

      При первом клике по ссылке в конец ее текста через пробел дописывается ее href.
      При следующем клике происходит действие по умолчанию (переход по ссылке в текущей вкладке).
*/
export function createLink() {
    const a = document.createElement('a');
    a.href = 'https://tensor.ru/';
    a.textContent = 'tensor';

    a.addEventListener('click', function handler(e) {
        // Если текст уже содержит href, значит это второй клик - даем перейти по ссылке
        if (a.textContent.includes(a.href)) {
            return; // действие по умолчанию (переход по ссылке)
        }

        // Первый клик: отменяем переход и дописываем href
        e.preventDefault();
        a.textContent += ` ${a.href}`;

        // Удаляем текущий обработчик, чтобы при следующем клике сработало действие по умолчанию
        a.removeEventListener('click', handler);
    });

    document.body.append(a);
}

/*
   4. Создайте функцию createList(), которая сгенерирует следующую разметку и вставит ее в body:

      <ul>
         <li>Пункт</li>
      </ul>
      <button>Добавить пункт</button>

      При клике по элементу li ему в конец текста добавляется восклицательный знак.
      При клике по button в конец списка добавляется новый элемент li с текстом: "Пункт".
      Клик по новому li также добавляет восклицательный знак в конец текста.
*/
export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    li.textContent = 'Пункт';

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    // Функция для обработки клика по li
    const handleLiClick = (e) => {
        // Если кликнули именно по li (или добавили новый)
        const targetLi = e.target.closest('li');
        if (targetLi) {
            targetLi.textContent += '!';
        }
    };

    // Делегирование события на ul (чтобы работало и для новых li)
    ul.addEventListener('click', handleLiClick);

    ul.append(li);

    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.append(newLi);
    });

    document.body.append(ul, button);
}
