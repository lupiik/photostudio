let card = document.querySelector('.cardStudio'); 
let cont = document.querySelector('.stodioContainer'); 
let prevBtn = document.getElementById('prevBtn');
let nextBtn = document.getElementById('nextBtn');
let titleRoom = document.getElementById('title');
let feutureRoom = document.getElementById('feuture');
let priceRoom;

let listStudio = [
    {
        img: 'img/Stodio/1.png',
        title: 'ЗАЛ #1 — 65м²',
        features: 'Скандинавский минимализм<br>Пастельные светлые тона<br>Действующий декоративный камин<br>Библиотека с открытыми полками<br>Много естественного света',
        price: '1800 руб/час'
    },
    {
        img: 'img/Stodio/2.png',
        title: 'ЗАЛ #2 — 90м²',
        features: 'Фактурные кирпичные стены<br>Огромные арочные окна<br>Обилие сухоцветов и цветочных композиций<br>Ретро-гирлянды и высокие потолки',
        price: '2200 руб/час'
    },
    {
        img: 'img/Stodio/3.png',
        title: 'ЗАЛ #3 — 120м²',
        features: 'Минималистичный индустриальный зал<br>Угловое панорамное остекление<br>Темно-серая кирпичная кладка<br>Лаконичный серый диван',
        price: '2800 руб/час'
    },
    {
        img: 'img/Stodio/4.png',
        title: 'ЗАЛ #4 — 100м²',
        features: 'Белоснежный кабинетный рояль<br>Воздушный текстиль и панорамные окна<br>Хрустальные люстры и многоярусный свет<br>Идеально подходит для контент-съемок',
        price: '2600 руб/час'
    },
    {
        img: 'img/Stodio/5.png',
        title: 'ЗАЛ #5 — 85м²',
        features: 'Отдельно стоящая ванна в интерьере<br>Средиземноморский стиль и арочные ниши<br>Натуральное дерево и плетеный декор<br>Зона с раковиной и большим зеркалом<br>Светлый пол и уютный текстиль',
        price: '2300 руб/час'
    },
    {
        img: 'img/Stodio/6.png',
        title: 'ЗАЛ #6 — 80м²',
        features: 'Стиль лофт с аутентичной кирпичной кладкой<br>Изумрудный велюровый диван<br>Кожаные кресла и круглый обеденный стол<br>Стеллажи с винтажными книгами',
        price: '2000 руб/час'
    },
    {
        img: 'img/Stodio/7.png',
        title: 'ЗАЛ #7 — 95м²',
        features: 'Классическая светлая гостиная с лепниной<br>Изящный белый каминный портал<br>Хрустальная многоярусная люстра<br>Дизайнерская мягкая мебель<br>Высокие окна с легким тюлем',
        price: '2100 руб/час'
    },
    {
        img: 'img/Stodio/8.jpeg',
        title: 'ЗАЛ #8 — 115м²',
        features: 'Просторный зал с колонной и лепниной<br>Светлый паркет «французская елочка»<br>Минималистичный модульный диван<br>Дизайнерские торшеры и лаконичный свет<br>Три больших окна с глубокими откосами',
        price: '2700 руб/час'
    }
];



let currentIndex = 0;

function update(){
    let Room = listStudio[currentIndex];

    card.src = Room.img;
    titleRoom.innerHTML = Room.title;
    feutureRoom.innerHTML = Room.features;
    priceRoom.innerHTML = Room.price;

}

prevBtn.addEventListener('click', function() {
    currentIndex = currentIndex - 1; 

    if (currentIndex < 0) {
        currentIndex = listStudio.length - 1; 
    };
    update();

});

nextBtn.addEventListener('click', function(){
    currentIndex = currentIndex + 1;
    
    if (currentIndex >= listStudio.length) {
        currentIndex = 0;
    };
    
    update();
});