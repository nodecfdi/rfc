import { DateTime } from 'luxon';
import { InvalidExpressionToParseError } from './errors';

export default class RfcParser {
  /**
   * Explicación de la expresión regular:
   * - desde el inicio
   *      /^
   * - letras para el nombre (3 para morales, 4 para físicas)
   *      (?<name>[A-ZÑ&]{3,4})
   * - año mes y día, la validez de la fecha se comprueba después
   *      (?<year>\d{2})(?<month>\d{2})(?<day>\d{2})
   * - homoclave (letra o dígito 2 veces + A o dígito 1 vez)
   *      (?<hkey>[A-Z\d]{2})(?<checksum>[A\d])
   * - hasta el final
   *      $/
   * - tratamiento unicode
   *      u
   */
  private static readonly RFC_REGEX
    = /^(?<name>[A-ZÑ&]{3,4})(?<year>\d{2})(?<month>\d{2})(?<day>\d{2})(?<hkey>[A-Z\d]{2})(?<checksum>[A\d])$/u;

  private constructor(
    /**
    "siglas" part ____000101AAA
     */
    private readonly _name: string,
    /**
    "año" part AAAA__0101AAA
     */
    private readonly _year: number,
    /**
    "mes" part AAAA00__01AAA
     */
    private readonly _month: number,
    /**
    "día" part AAAA0001__AAA
     */
    private readonly _day: number,
    /**
    "homoclave" part AAAA000101__A
     */
    private readonly _hKey: string,
    /**
    "dígito verificador" part AAAA000101AA_
     */
    private readonly _checksum: string,
    /**
    Converter datetime of current rfc
     */
    private readonly _date: DateTime,
  ) {}

  public getName(): string {
    return this._name;
  }

  public getYear(): number {
    return this._year;
  }

  public getMonth(): number {
    return this._month;
  }

  public getDay(): number {
    return this._day;
  }

  public getHKey(): string {
    return this._hKey;
  }

  public getChecksum(): string {
    return this._checksum;
  }

  public getDate(): DateTime {
    return this._date;
  }

  /**
   * @param rfc -
   * @throws InvalidExpressionToParseError
   *
   */
  public static parse(rfc: string): RfcParser {
    if (rfc.length !== 12 && rfc.length !== 13) {
      throw InvalidExpressionToParseError.invalidParts(rfc);
    }

    const matches = this.RFC_REGEX.exec(rfc.toUpperCase());

    if (!matches?.groups) {
      throw InvalidExpressionToParseError.invalidParts(rfc);
    }

    const date = DateTime.fromISO(
      `20${matches.groups.year}-${matches.groups.month}-${matches.groups.day}`,
    );

    if (!date.isValid) {
      throw InvalidExpressionToParseError.invalidDate(rfc);
    }

    return new RfcParser(
      matches.groups.name,
      Number(matches.groups.year),
      Number(matches.groups.month),
      Number(matches.groups.day),
      matches.groups.hkey,
      matches.groups.checksum,
      date,
    );
  }
}
