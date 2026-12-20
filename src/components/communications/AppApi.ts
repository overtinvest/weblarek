import type { IApi, IOrder, IOrderResult, IProductsResponse } from '../../types';

/**
 * Слой коммуникации: отвечает за обмен данными с сервером.
 * Использует функциональность класса Api через композицию,
 * принимая в параметрах конструктора экземпляр, реализующий IApi.
 */
export class AppApi {
    constructor(private api: IApi) {}

    /**
     * Запрашивает у сервера каталог товаров.
     */
    getProducts(): Promise<IProductsResponse> {
        return this.api.get<IProductsResponse>('/product/');
    }

    /**
     * Отправляет на сервер данные заказа и возвращает подтверждение покупки.
     */
    postOrder(order: IOrder): Promise<IOrderResult> {
        return this.api.post<IOrderResult>('/order/', order);
    }
}
