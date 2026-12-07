export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

/* Вид оплаты заказа. Пустая строка означает, что способ оплаты ещё не выбран. */
export type TPayment = 'card' | 'cash' | '';

/* Товар интернет-магазина. price === null означает, что товар не продаётся. */
export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

/* Данные покупателя, вводимые при оформлении заказа. */
export interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

/* Данные заказа, отправляемые на сервер при оформлении покупки. */
export interface IOrder extends IBuyer {
    total: number;
    items: string[];
}

/* Ответ сервера на оформление заказа. */
export interface IOrderResult {
    id: string;
    total: number;
}

/* Ответ сервера на запрос каталога товаров. */
export interface IProductsResponse {
    total: number;
    items: IProduct[];
}
