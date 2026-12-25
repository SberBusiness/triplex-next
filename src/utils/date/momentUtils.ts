import Moment from "moment";
import { EDateTimeUnit } from "./enums";
import { IDateMutationDelta } from "./models";

/**
 * Вспомогательные (утилитарные) функции, позволяющие безопасно работать с датами используя под капотом библиотеку MomentJS.
 * В модуле собраны полезные константы и перечисления, которые помогут в работе с функциями moment.
 * Так же имеются вспомогательные функции: преобразования форматов, сравнения и изменения значений даты.
 */
export class MomentUtils {
    /** Формат даты и времени, приходящий с сервера. */
    public static serverFormatWithTime = "YYYYMMDDHHmmss";

    /** Формат даты, приходящий с сервера. */
    public static serverFormat = "YYYYMMDD";

    /** Формат даты, отображаемый на клиентской части. */
    public static frontendFormat = "DD.MM.YYYY";

    /** Формат даты и времени, отображаемый на клиентской части. */
    public static frontendFormatWithTime = "DD.MM.YYYY, HH:mm:ss";

    /** Массив ключей для месяцев. */
    public static readonly monthKeyArray = [
        "january",
        "february",
        "march",
        "april",
        "may",
        "june",
        "july",
        "august",
        "september",
        "october",
        "november",
        "december",
    ] as const;

    /** Прокси-функция для реализации moment.duration */
    public static readonly duration = Moment.duration;

    /**
     * Функция возвращает ключ для перевода месяца по его номеру.
     * @param monthNumber Номер месяца.
     */
    public static getMonthKey(monthNumber: number) {
        return this.monthKeyArray[monthNumber - 1];
    }

    /**
     * Функция возвращает текущую дату без учета часов, минут и секунд.
     */
    public static getToday(): Moment.Moment {
        return Moment().startOf("day");
    }

    /**
     * Переводит переданную серверную дату (время) в js Date.
     *
     * @param dateString Дата.
     * @param [format] формат даты времени передаваемый с сервера по умолчанию "YYYYMMDD"
     */
    public static strToDate(dateString: string, format?: string | null): Moment.Moment {
        if (!format) {
            format = this.serverFormat;
        }
        return Moment(dateString, format);
    }

    /**
     * Отнимает от даты указанный интервал и возвращает отформатированной строкой.
     *
     * @param fromDate Исходная дата (при отсутствии параметра используется текущая дата).
     * @param subtr Интервал, который необходимо отнять.
     */
    public static subtract(fromDate: string | Moment.Moment | null, subtr: IDateMutationDelta): Moment.Moment {
        let convertedFromDate: Moment.Moment;

        if (fromDate) {
            if (Moment.isMoment(fromDate)) {
                convertedFromDate = fromDate;
            } else {
                convertedFromDate = this.strToDate(fromDate);
            }
        } else {
            convertedFromDate = this.getToday();
        }

        return convertedFromDate.subtract(subtr.count, subtr.format);
    }

    /**
     * Добавляет к дате указанный интервал и возвращает отформатированной строкой.
     *
     * @param fromDate Исходная дата (при отсутствии параметра используется текущая дата).
     * @param addition Интервал, который необходимо добавить.
     */
    public static add(fromDate: string | Moment.Moment, addition: IDateMutationDelta): Moment.Moment {
        let convertedFromDate: Moment.Moment;

        if (fromDate) {
            if (Moment.isMoment(fromDate)) {
                convertedFromDate = fromDate;
            } else {
                convertedFromDate = this.strToDate(fromDate);
            }
        } else {
            convertedFromDate = this.getToday();
        }

        return convertedFromDate.add(addition.count, addition.format);
    }

    /**
     * Если передать dateString, то отформатирует дату, иначе вернет сегодняшний момент отформатировым.
     *
     * @param [dateString] Дата в заданном формате.
     * @param [inputFormat] Формат передаваемой даты.
     */
    public static format(dateString: Moment.MomentInput, inputFormat: string = this.serverFormat): string {
        if (dateString) {
            return Moment(dateString, inputFormat).format(this.frontendFormat);
        }
        return Moment().format(this.frontendFormat);
    }

    /**
     * Конвертирует дату для фронденда в формат для бэка.
     *
     * @param [dateString] Дата в UI-формате, если не задано - берем текущую дату.
     * @param [outputFormat] Возвращаемый формат даты.
     */
    public static formatForServer(
        dateString: Moment.MomentInput = "",
        outputFormat: string = this.serverFormat,
    ): string {
        if (dateString) {
            return Moment(dateString, this.frontendFormat).format(outputFormat);
        }
        return Moment().format(outputFormat);
    }

    /**
     * Форматирует дату, учитывая только фиксированную таймзону переданной даты,
     * без пересчета в таймзону локального времени клиента.
     *
     * @param dateString Дата в заданном формате.
     * @param [inputFormat] Формат передаваемой даты.
     */
    public static formatFixedTimezone(dateString: string, inputFormat?: string): string {
        const date = Moment.parseZone(dateString, inputFormat);
        return date.isValid() ? date.format(this.frontendFormat) : "";
    }

    /**
     * Возвращает текущую дату типа Moment.
     *
     * @param [date] Дата.
     */
    public static getMomentDate(date?: Moment.MomentInput): Moment.Moment {
        return Moment(date);
    }

    /**
     * Функция возвращает завтрашнюю дату без учета часов, минут и секунд.
     */
    public static getTomorrow(): Moment.Moment {
        return Moment().add(1, "days").startOf("day");
    }

    /**
     * Функция проверяет, находится ли дата в заданном интервале.
     *
     * @param value Исходная дата.
     * @param from Дата начала интервала.
     * @param to Дата окончания периода.
     * @param [format] Формат даты.
     */
    public static inPeriod(
        value: Moment.MomentInput,
        from: Moment.MomentInput,
        to: Moment.MomentInput,
        format?: string,
    ): boolean {
        let valueMoment: Moment.Moment;
        let fromMoment: Moment.Moment;
        let toMoment: Moment.Moment;

        const dateFormat = format || this.serverFormat;

        if (!format && Moment(value).isValid()) {
            valueMoment = Moment(value);
        } else {
            valueMoment = Moment(value, dateFormat);
        }

        if (!format && Moment(from).isValid()) {
            fromMoment = Moment(from);
        } else {
            fromMoment = Moment(from, dateFormat);
        }

        if (!format && Moment(to).isValid()) {
            toMoment = Moment(to);
        } else {
            toMoment = Moment(to, dateFormat);
        }

        return valueMoment.diff(fromMoment) >= 0 && toMoment.diff(valueMoment) >= 0;
    }

    /**
     * Возвращает true если первая дата раньше второй.
     *
     * @param firstDate Первая дата.
     * @param [lastDate] Вторая дата.
     * @param [precision] Точность сравнения.
     */
    public static isBefore(
        firstDate: Moment.MomentInput,
        lastDate?: string | number | Date | Moment.Moment,
        precision?: EDateTimeUnit,
    ): boolean {
        return Moment(firstDate).isBefore(lastDate, precision);
    }

    /**
     * Функция проверяет, является ли исходная дата позднее текущей.
     *
     * @param value Исходная дата.
     */
    public static isDateAfterToday(value: Moment.MomentInput): boolean {
        return this.getMomentFormatDate(value, this.serverFormat).isAfter(this.getToday(), "day");
    }

    /**
     * Функция проверяет, является ли исходная дата более или равной второй дате.
     * Если второй даты нет, то берется сегодняшняя дата.
     *
     * @param firstDate Первая дата.
     * @param [secondDate] Вторая дата.
     */
    public static isSameOrAfter(firstDate: Moment.MomentInput, secondDate?: Moment.MomentInput): boolean {
        const firstMoment = this.getMomentDate(firstDate);
        const secondMoment = secondDate ? this.getMomentDate(secondDate) : this.getToday();

        return firstMoment.isValid() ? firstMoment.isSameOrAfter(secondMoment, "day") : false;
    }

    /**
     * Возвращает разницу в днях между указанной датой и базовой датой.
     * Если базовая дата не указана, используется текущая дата.
     *
     * @param date Переданная дата в формате Moment Date или строка.
     * @param [format] Формат времени, если первый параметр строка с датой от сервера.
     * @param [fromDate] Базовая дата для сравнения. Если не указана, используется текущая дата.
     */
    public static getDiffDay(
        date: string | Moment.Moment,
        format: string | null = null,
        fromDate: Moment.MomentInput | null = null,
    ): number {
        const dateFormat = format || this.serverFormat;
        const baseDate = fromDate ? this.getMomentFormatDate(fromDate, dateFormat) : this.getToday();
        const targetDate = typeof date === "string" ? this.strToDate(date, format) : this.getMomentDate(date);

        return Math.floor(targetDate.diff(baseDate, "days", true));
    }

    /**
     * Возвращает true, если переданная дата является сегодняшней.
     *
     * @param date Переданная дата в формате Moment Date или строка.
     * @param format Формат времени, если первый параметр строка с датой от сервера.
     */
    public static isToday(date: string | Moment.Moment, format: string | null = null): boolean {
        return this.getDiffDay(date, format) === 0;
    }

    /**
     * Конвертирует дату для фронтенда в формат YYYYMMDDHHmmss.
     *
     * @param dateString Строка с датой.
     * @param format Выходной формат даты.
     */
    public static formatWithTime(dateString: Moment.MomentInput, format = "DD.MM.YYYY, HH:mm"): string {
        if (!dateString) {
            return "";
        }
        return Moment(dateString, this.serverFormatWithTime).format(format);
    }

    /**
     * Форматирует дату в произвольном задаваемом формате.
     *
     * @param date Строка с датой либо объект moment.
     * @param inputFormat Формат входной строки, имеет смысл только в случае если передается строка первым аргументом.
     * @param outputFormat Формат результата.
     */
    public static arbitraryFormatDate(
        date: Moment.MomentInput,
        inputFormat = this.serverFormat,
        outputFormat = this.frontendFormat,
    ): string {
        if (date) {
            return Moment(date, inputFormat).format(outputFormat);
        }
        return Moment().format(outputFormat);
    }

    /**
     * Проверяет, находится ли дата в прошлом (для проверок истечения всего).
     *
     * @param date Дата в формате времени, передаваемом с сервера по умолчанию "YYYYMMDD".
     */
    public static isDateBeforeNow(date: string): boolean {
        return this.isBefore(this.strToDate(date, this.serverFormatWithTime), Moment(), EDateTimeUnit.SECONDS);
    }

    /**
     * Возвращает дату типа Moment в требуемом формате.
     *
     * @param date Дата.
     * @param format Формат.
     */
    public static getMomentFormatDate(date: Moment.MomentInput, format: string): Moment.Moment {
        return Moment(date, format);
    }

    /**
     * Возвращает true, если первая дата равна или раньше второй.
     *
     * @param firstDate Первая дата.
     * @param lastDate Вторая дата.
     */
    public static isSameOrBefore(firstDate: Moment.MomentInput, lastDate: Moment.MomentInput) {
        return Moment(firstDate).isSameOrBefore(lastDate);
    }

    /**
     * Сравнивает дату с текущей датой с указанной точностью.
     *
     * @param date Дата для сравнения.
     * @param unit Точность сравнения (по умолчанию 'day').
     */
    public static isSame(date: Moment.MomentInput, unit: Moment.unitOfTime.StartOf = "day"): boolean {
        return Moment(date).isSame(Moment(), unit);
    }

    /**
     * Конвертирует дату в формат MM/YYYY. В основном используется для отображения на кредитных картах.
     * @param dateString Дата.
     */
    public static formatForCards(dateString: Moment.MomentInput) {
        return Moment(dateString, "YYYYMMDD").format("MM/YYYY");
    }

    /**
     * Конвертирует дату в формат HH:mm.
     *
     * @param dateString Дата.
     */
    public static formatHours(dateString: Moment.MomentInput): string {
        return Moment(dateString, this.serverFormatWithTime).format("HH:mm");
    }

    /**
     * Конвертирует дату в формат для вывода в виджете последних операций.
     *
     * @param date Дата или дата и время в формате YYYYMMDDHHmm.
     */
    public static getDateAndTime(date: Moment.MomentInput): { date: string; time: string } {
        const momentDate = Moment(date, this.serverFormatWithTime);

        return {
            date: momentDate.format("DD.MM.YYYY"),
            time: momentDate.format("HH:mm"),
        };
    }

    /**
     * Возвращает true, если переданная дата является вчерашней.
     *
     * @param date Переданная дата в формате Moment Date или строка.
     * @param format Формат времени, если первый параметр строка с датой от сервера.
     */
    public static isYesterday(date: string | Moment.Moment, format: string | null = null): boolean {
        const yesterday = this.getToday().subtract(1, "days");
        const targetDate = typeof date === "string" ? this.strToDate(date, format) : this.getMomentDate(date);

        return targetDate.startOf("day").isSame(yesterday, "day");
    }

    /**
     * Функция возвращает номер месяца (нумерация начинается с 1).
     *
     * @param date Дата в серверном формате.
     */
    public static getMonthNumber(date: Moment.MomentInput): number {
        return this.getMomentFormatDate(date, this.serverFormat).month() + 1;
    }

    /**
     * Функция возвращает день месяца.
     *
     * @param date Дата в серверном формате.
     */
    public static getDateNumber(date: Moment.MomentInput): number {
        return this.getMomentFormatDate(date, this.serverFormat).date();
    }

    /**
     * Возвращает строку таймзоны на основании времени клиента.
     *
     */
    public static getLocalTimezone(): string {
        const utcOffset = Moment().parseZone().utcOffset();
        return `GMT${utcOffset < 0 ? "-" : "+"}${utcOffset / 60}`;
    }

    /**
     * Сравнивает две даты и возвращает true, если первая дата позже второй.
     * Иначе возвращает false.
     *
     * @param firstDate Первая дата.
     * @param secondDate Вторая дата.
     */
    public static isAfter(firstDate: Moment.MomentInput, secondDate: Moment.MomentInput): boolean {
        return Moment(firstDate).isAfter(secondDate);
    }

    /**
     * Сравнивает две даты и возвращает true, если первая дата позже второй.
     * Иначе возвращает false. Если формат не передан, используется серверный формат.
     *
     * @param firstDate Первая дата.
     * @param secondDate Вторая дата.
     * @param format Формат даты.
     */
    public static isAfterWithFormat(
        firstDate: Moment.MomentInput,
        secondDate: Moment.MomentInput,
        format: string | null,
    ): boolean {
        const dateFormat = format || this.serverFormat;
        return Moment(firstDate, dateFormat).isAfter(Moment(secondDate, dateFormat));
    }

    /**
     * Функция для получения Unix timestamp из даты, заданной в произвольном формате.
     *
     * @param date Дата, которую нужно преобразовать. Может быть строкой или объектом moment.
     * @param format Формат, в котором задана входная дата. По умолчанию - серверный формат. Если первый аргумент не строка, формат не учитывается.
     */
    public static getUnixTimestamp(date: string, format = this.serverFormat): number {
        const moment = this.strToDate(date, format);
        return moment.unix();
    }

    /**
     * Получить название месяца.
     *
     * @param date Дата.
     * @param [inputFormat] Формат входной даты.
     * @param [shouldIncline] Нужно ли склонять название месяца.
     */
    public static getMonthName(
        date: Moment.MomentInput,
        inputFormat = this.serverFormat,
        shouldIncline = false,
    ): string {
        let monthName: string;
        const moment = Moment(date, inputFormat);

        if (shouldIncline) {
            const formattedDate = moment.format("D MMMM");
            monthName = formattedDate.split(" ").pop()!;
        } else {
            monthName = moment.format("MMMM");
        }

        return monthName;
    }

    /**
     * Получить день месяца из даты.
     *
     * @param date Дата.
     * @param [inputFormat] Формат входной даты.
     * @param [withLeadingZero] Нужен ли ведущий ноль.
     */
    public static getMonthDay(
        date: Moment.MomentInput,
        inputFormat = this.serverFormat,
        withLeadingZero = false,
    ): string {
        const moment = Moment(date, inputFormat);
        const outputFormat = withLeadingZero ? "DD" : "D";

        return moment.format(outputFormat);
    }

    /**
     * Получение названия дня недели.
     *
     * @param date Дата в серверном формате 'YYYYMMDD'.
     */
    public static getWeekDay(date: Moment.MomentInput): string {
        if (!date) return "";
        return this.getMomentFormatDate(date, this.serverFormat).format("dddd");
    }

    /**
     * Устанавливает день даты в последний день месяца.
     *
     * @param date Дата в серверном формате 'YYYYMMDD'.
     */
    public static toLastDayOfMonth(date: Moment.MomentInput): string {
        const momentDate = this.getMomentFormatDate(date, this.serverFormat);
        return this.formatForServer(momentDate.date(momentDate.daysInMonth()));
    }

    /**
     * Проверяет, является ли дата выходным днём.
     *
     * @param date Дата в серверном формате 'YYYYMMDD'.
     */
    public static isWeekend(date: Moment.MomentInput): boolean {
        const momentDate = this.getMomentFormatDate(date, this.serverFormat);
        const dayNumber = momentDate.day();
        return dayNumber === 0 || dayNumber === 6;
    }

    /**
     * Возвращает ближайший рабочий день, начиная с завтра.
     *
     * @param [date] Дата в серверном формате 'YYYYMMDD'. Если не указана, используется текущая дата.
     */
    public static getNextWorkingDate(date?: Moment.MomentInput): string {
        const momentDate = date ? this.getMomentFormatDate(date, this.serverFormat) : Moment();
        const dayNumber = momentDate.day();
        const momentResult = dayNumber >= 5 ? momentDate.day(1).add(1, "weeks") : momentDate.add(1, "days");
        return this.formatForServer(momentResult);
    }

    /**
     * Получить разницу между двумя датами.
     *
     * @param dateA Первая дата (объект Moment или строка в серверном формате).
     * @param dateB Вторая дата (объект Moment или строка в серверном формате).
     * @param [unit] Единица измерения времени, в которой нужно получить разницу.
     * @param [format] Формат даты.
     */
    public static diff(
        dateA: string | Moment.Moment,
        dateB: string | Moment.Moment,
        unit?: EDateTimeUnit,
        format?: string,
    ): number {
        const convertedDateA = Moment.isMoment(dateA)
            ? (dateA as Moment.Moment)
            : this.strToDate(dateA as string, format);
        const convertedDateB = Moment.isMoment(dateB)
            ? (dateB as Moment.Moment)
            : this.strToDate(dateB as string, format);
        return convertedDateA.diff(convertedDateB, unit);
    }

    /** Текущие дата/время в серверном формате строки */
    public static now(): string {
        return Moment().format(this.serverFormatWithTime);
    }

    /**
     * Получение массива требуемого количества последних финансовых кварталов.
     * Если количество не указано, возвращается массив с текущим кварталом.
     *
     * @param [lastQuartersCount] Требуемое количество последних кварталов.
     * @param [format] Формат вывода значений.
     */
    public static getLastQuarters(lastQuartersCount?: number, format?: string): string[] {
        const count = lastQuartersCount || 1;
        let currentQuarter = Moment().startOf("quarter");
        const quarters: string[] = [];

        for (let i = 0; i < count; i++) {
            if (quarters.length) {
                currentQuarter = currentQuarter.subtract(1, "quarter");
            }

            quarters.push(currentQuarter.format(format || this.serverFormat));
        }

        return quarters;
    }

    /**
     * Добавляет ведущий ноль к значению времени.
     *
     * @param time Значение времени (секунды, минуты, часы).
     */
    public static prependTimeWithZero(time: number): string {
        return (time < 10 ? "0" : "") + time;
    }

    /**
     * Форматирует количество секунд в виде [hh]:mm:ss.
     *
     * @param seconds Количество секунд.
     * @param [showZeroHours] Признак, указывающий, нужно ли отображать часы, если общее время меньше одного часа.
     */
    public static mapSecondsToHhMmSS(seconds: number, showZeroHours?: boolean): string {
        const secondsLeft = seconds % 60;
        const secondsStr = this.prependTimeWithZero(secondsLeft);
        const minutesLeft = Math.floor(seconds / 60) % 60;
        const minutesStr = this.prependTimeWithZero(minutesLeft);
        const hoursLeft = Math.floor(seconds / (60 * 60)) % 24;
        const hoursStr = this.prependTimeWithZero(hoursLeft);

        let timeChunks = [minutesStr, secondsStr];
        if (hoursLeft > 0 || showZeroHours) {
            timeChunks = [hoursStr, ...timeChunks];
        }
        return timeChunks.join(":");
    }

    /**
     * Возвращает текущую временную зону клиента.
     *
     */
    public static getClientTimezone(): number {
        const timezoneOffsetMinutes = new Date().getTimezoneOffset();

        // Преобразуем минуты в часы и возвращаем с отрицательным знаком
        // так как getTimezoneOffset() возвращает смещение относительно UTC в противоположную сторону
        return -timezoneOffsetMinutes / 60;
    }
}
