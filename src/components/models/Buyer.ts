import type { IBuyer, TPayment } from '../../types';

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
    /* '' — способ оплаты ещё не выбран; проверяется методом validate(). */
    private payment: TPayment | '' = '';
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
     * payment содержит '' — до оформления заказа это состояние
     * перехватывается методом validate().
     */
    getData(): IBuyer {
        return {
            payment: this.payment as TPayment,
            email: this.email,
            phone: this.phone,
            address: this.address,
        };
    }

    /**
     * Очищает данные покупателя.
     */
    clear(): void {
        this.payment = '';
        this.email = '';
        this.phone = '';
        this.address = '';
    }

    /**
     * Валидирует данные покупателя: поле валидно, если оно не пустое.
     * Возвращает объект, в котором ключ — имя невалидного поля,
     * значение — текст ошибки. Валидные поля в объект не попадают.
     */
    validate(): Partial<Record<keyof IBuyer, string>> {
        const errors: Partial<Record<keyof IBuyer, string>> = {};
        if (!this.payment) {
            errors.payment = PAYMENT_ERROR;
        }
        if (!this.email) {
            errors.email = EMAIL_ERROR;
        }
        if (!this.phone) {
            errors.phone = PHONE_ERROR;
        }
        if (!this.address) {
            errors.address = ADDRESS_ERROR;
        }
        return errors;
    }
}
