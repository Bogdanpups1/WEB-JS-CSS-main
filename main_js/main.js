let users = [
    {
        acer: 'https://content.rozetka.com.ua/goods/images/big_tile/576000500.jpg',
        name: 'Ноутбук Acer Nitro Lite NL16-71G-56P7 (NH.DAAEU.001) Shale Black / 16” IPS WUXGA 165 Гц / Intel Core i5-13420H / RAM 16 ГБ / SSD 512 ГБ / nVidia GeForce RTX 3050, 6 ГБ', //
        stars: '',
        price: '31 999',
        buy: ''
    },
];

let template = document.querySelector("#userCardTemplate").innerHTML;
users.forEach(user => {
    let renderedHtml = Mustache.render(template, user);
    document.body.innerHTML += renderedHtml;
});