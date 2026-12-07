import type { IProduct } from '../../types';

/**
 * Модель каталога товаров: хранит все товары приложения и товар,
 * выбранный для подробного отображения. Отвечает только за хранение данных.
 */
export class Products {
    private items: IProduct[] = [];
    private selected: IProduct | null = null;

    /**
     * Сохраняет массив товаров, полученный с сервера.
     */
    setItems(items: IProduct[]): void {
        this.items = items;
    }

    /**
     * Возвращает массив всех товаров каталога.
     */
    getItems(): IProduct[] {
        return this.items;
    }

    /**
     * Возвращает товар каталога по его id или undefined, если товара нет.
     */
    getProduct(id: string): IProduct | undefined {
        return this.items.find((item) => item.id === id);
    }

    /**
     * Сохраняет товар, выбранный для подробного отображения.
     */
    setSelected(product: IProduct): void {
        this.selected = product;
    }

    /**
     * Возвращает товар, выбранный для подробного отображения.
     */
    getSelected(): IProduct | null {
        return this.selected;
    }
}
