let users = [
    {
        acer: 'https://content.rozetka.com.ua/goods/images/big_tile/576000500.jpg',
        name: 'Ноутбук Acer Nitro Lite NL16-71G-56P7 (NH.DAAEU.001) Shale Black / 16” IPS WUXGA 165 Гц / Intel Core i5-13420H / RAM 16 ГБ / SSD 512 ГБ / nVidia GeForce RTX 3050, 6 ГБ',
        stars: '★★★★☆ 10 відгуків',
        price: '31 999',
        buy: './img/buy.png'
    },
    {
        acer: 'https://content2.rozetka.com.ua/goods/images/big_tile/513922443.jpg',
        name: 'Ноутбук ASSUS VivoBook S 14 OLED SSS543906SA-QD032341W (90NB15R3-M00190) Neutrall Blackk / 14" OLED WUXGA / Intel Core Ultra 5 226V / RAM 16 ГБ / SSD 512 ГБ',
        stars: '★★★★★ 7 відгуків',
        price: '34 999',
        buy: './img/buy.png'
    },
    {
        acer: 'https://content2.rozetka.com.ua/goods/images/big_tile/578469064.jpg',
        name: 'Ноутбук Lenovo IdeaPad Slim 3 15IAH8 (83ER00MGRA) Arctic Grey / 15.6" IPS Full HD / Intel Core i5-12450H / RAM 16 ГБ / SSD 512 ГБ / Intel Iris Xe Graphics',
        stars: '★★★★★ 6 відгуків',
        price: '20 999',
        buy: './img/buy.png'
    },
    {
        acer: 'https://content.rozetka.com.ua/goods/images/big_tile/550714287.jpg',
        name: 'Ноутбук HP OmniBook 5 Laptop 16-ba1000ua (BF1L3EA) Glacier Silver / 16" IPS WUXGA / Intel Core i5-1334U / RAM 16 ГБ / SSD 1 ТБ / Підсвітка клавіатури ',
        stars: '★★★★★ 11 відгуків',
        price: '28 999',
        buy: './img/buy.png'
    },
    {
        acer: 'https://content2.rozetka.com.ua/goods/images/big_tile/596102604.jpg',
        name: 'Ноутбук ASUS TUF Gaming F16 (2025) FX608JMR-RV024 (90NR0NB1-M007F0) Jaeger Gray / IPS WUXGA 165 Гц / Intel Core i7-14650HX / RAM 16 ГБ / SSD 1 ТБ',
        stars: '★★★★★ 3 відгуків',
        price: '64 999',
        buy: './img/buy.png'
    },

    
];

let template = document.querySelector("#userCardTemplate").innerHTML;
users.forEach(user => {
    let renderedHtml = Mustache.render(template, user);
    document.body.innerHTML += renderedHtml;
});