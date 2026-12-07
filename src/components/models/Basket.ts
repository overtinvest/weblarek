import type { IProduct } from '../../types';

/**
 * Модель корзины: хранит товары, выбранные покупателем для покупки.
 * Отвечает только за хранение данных.
 */
export class Basket {
    private items: IProduct[] = [];

    /**
     * Возвращает массив товаров, находящихся в корзине.
     */
    getItems(): IProduct[] {
        return this.items;
    }

    /**
     * Добавляет товар в корзину.
     */
    add(product: IProduct): void {
        this.items.push(product);
    }

    /**
     * Удаляет товар из корзины по id товара.
     */
    remove(id: string): void {
        this.items = this.items.filter((item) => item.id !== id);
    }

    /**
     * Очищает корзину.
     */
    clear(): void {
        this.items = [];
    }

    /**
     * Возвращает суммарную стоимость товаров в корзине.
     */
    getTotal(): number {
        return this.items.reduce((total, item) => total + (item.price ?? 0), 0);
    }

    /**
     * Возвращает количество товаров в корзине.
     */
    getCount(): number {
        return this.items.length;
    }

    /**
     * Проверяет наличие товара в корзине по id товара.
     */
    has(id: string): boolean {
        return this.items.some((item) => item.id === id);
    }
}
