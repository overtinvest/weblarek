import './scss/styles.scss';

import { apiProducts } from './utils/data';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';
import { Products } from './components/models/Products';
import { Basket } from './components/models/Basket';
import { Buyer } from './components/models/Buyer';
import { AppApi } from './components/communications/AppApi';

// Тестовые данные покупателя для проверки модели
const testEmail = 'test@test.ru';
const testPhone = '+71234567890';
const testAddress = 'Москва, Тверская 1';

// Товары для проверок моделей (порядок задан в apiProducts)
const [hourProduct, hexProduct, timerProduct, frameworkProduct] = apiProducts.items;

/* Экземпляры моделей и классов работы с сервером */

const productsModel = new Products();
const basket = new Basket();
const buyer = new Buyer();
const api = new Api(API_URL);
const larekApi = new AppApi(api);

/* Проверка модели каталога товаров */

productsModel.setItems(apiProducts.items);
console.log('Модель каталога: массив товаров:', productsModel.getItems());

console.log(
    'Модель каталога: поиск товара по id:',
    productsModel.getProduct(hourProduct.id)
);

productsModel.setSelected(hourProduct);
console.log('Модель каталога: выбранный товар:', productsModel.getSelected());

/* Проверка модели корзины */

basket.add(hourProduct);
basket.add(hexProduct);
console.log('Модель корзины: товары после добавления:', basket.getItems());

console.log('Модель корзины: количество товаров:', basket.getCount());
console.log('Модель корзины: суммарная стоимость:', basket.getTotal());
console.log(
    'Модель корзины: наличие добавленного товара:',
    basket.has(hourProduct.id)
);
console.log(
    'Модель корзины: наличие товара, которого нет в корзине:',
    basket.has(frameworkProduct.id)
);

basket.add(timerProduct); // товар без цены (price: null)
console.log(
    'Модель корзины: суммарная стоимость с товаром без цены:',
    basket.getTotal()
);

basket.remove(hourProduct.id);
console.log('Модель корзины: товары после удаления:', basket.getItems());

basket.clear();
console.log('Модель корзины: товары после очистки:', basket.getItems());

/* Проверка модели покупателя */

buyer.save({ payment: 'card', address: testAddress });
console.log(
    'Модель покупателя: данные после частичного сохранения:',
    buyer.getData()
);

buyer.save({ email: testEmail, phone: testPhone });
console.log('Модель покупателя: все данные:', buyer.getData());
console.log(
    'Модель покупателя: ошибки валидации заполненных данных:',
    buyer.validate()
);

buyer.clear();
console.log('Модель покупателя: данные после очистки:', buyer.getData());
console.log(
    'Модель покупателя: ошибки валидации пустых данных:',
    buyer.validate()
);

/* Подключение к серверу: получение каталога и сохранение в модель */

larekApi
    .getProducts()
    .then((response) => {
        productsModel.setItems(response.items);
        console.log('Сервер: каталог сохранён в модель:', productsModel.getItems());
    })
    .catch((error) => {
        console.error('Сервер: ошибка получения каталога:', error);
    });
