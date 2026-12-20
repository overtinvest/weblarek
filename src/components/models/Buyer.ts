import type { IBuyer, TBuyerErrors, TPayment } from '../../types';

/* Тексты ошибок валидации данных покупателя. */
const PAYMENT_ERROR = 'Не выбран вид оплаты';
const EMAIL_ERROR = 'Укажите емэйл';
const PHONE_ERROR = 'Укажите телефон';
const ADDRESS_ERROR = 'Укажите адрес доставки';

/**
 * Модель покупателя: хранит данные, которые покупатель указывает при
 * оформлении заказа. Отвечает только за хранение данных.
 */
export class Buyer {
    /* null — способ оплаты ещё не выбран; проверяется методом validate(). */
    private payment: TPayment | null = null;
    private email: string = '';
    private phone: string = '';
    private address: string = '';

    /**
     * Сохраняет переданные данные покупателя. Можно передать как все поля,
     * так и одно из них — остальные сохранят прежние значения.
     */
    save(data: Partial<IBuyer>): void {
        if (data.payment !== undefined) {
            this.payment = data.payment;
        }
        if (data.email !== undefined) {
            this.email = data.email;
        }
        if (data.phone !== undefined) {
            this.phone = data.phone;
        }
        if (data.address !== undefined) {
            this.address = data.address;
        }
    }

    /**
     * Возвращает все данные покупателя. Если способ оплаты ещё не выбран,
     * payment содержит null — до оформления заказа это состояние
     * перехватывается методом validate().
     */
    getData(): IBuyer {
        return {
            payment: this.payment,
            email: this.email,
            phone: this.phone,
            address: this.address,
        };
    }

    /**
     * Очищает данные покупателя.
     */
    clear(): void {
        this.payment = null;
        this.email = '';
        this.phone = '';
        this.address = '';
    }

    /**
     * Валидирует данные покупателя: поле валидно, если оно не пустое
     * (строка из одних пробелов считается пустой). Возвращает объект,
     * в котором ключ — имя невалидного поля, значение — текст ошибки.
     * Валидные поля в объект не попадают.
     */
    validate(): TBuyerErrors {
        const errors: TBuyerErrors = {};
        if (!this.payment) {
            errors.payment = PAYMENT_ERROR;
        }
        if (!this.email.trim()) {
            errors.email = EMAIL_ERROR;
        }
        if (!this.phone.trim()) {
            errors.phone = PHONE_ERROR;
        }
        if (!this.address.trim()) {
            errors.address = ADDRESS_ERROR;
        }
        return errors;
    }
}
