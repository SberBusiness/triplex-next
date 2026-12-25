/**
 * Вспомогательные (утилитарные) функции, позволяющие форматировать номера р/сч согласно стандарту Triplex.
 */
export class AccountUtils {
    /** Неразрывный пробел. */
    public static NBSP = "\u00a0";

    /**
     * Удаление лишних символов из номера счёта, оставляя только цифры и заглавные буквы латинского алфавита.
     *
     * @param accountNumber Номер счёта.
     */
    public static clean(accountNumber: string): string {
        return JSON.stringify(accountNumber).replace(/[^A-Z0-9]/g, "");
    }

    /**
     * Форматирование номера счёта в формате XXXXX XXX X XXXX XXXXXXX, с неразрывными пробелами.
     * @param accountNumber Номер счёта для форматирования.
     * @param errorMessage Сообщение для вывода в случае пустого номера счёта.
     * @return Если передать в accountNumber не полное количество цифр, то в результате они же и вернутся, только с неразрывными пробелами.
     */
    public static decorate(accountNumber: string | undefined, errorMessage: string = ""): string {
        if (accountNumber === undefined || accountNumber.length < 1) {
            return errorMessage;
        }

        const cleanedAccountNumber = this.clean(accountNumber);
        return cleanedAccountNumber.replace(/(\d{0,5})?(\d{0,3})?(\d)?(\d{4})?(\d{7})?/, (_match, g1, g2, g3, g4, g5) =>
            [g1, g2, g3, g4, g5].filter(Boolean).join(this.NBSP),
        );
    }
}
