import CheckSum from './check_sum';
import RfcIntConverter from './rfc_int_converter';
import RfcParser from './rfc_parser';

/**
 * Value object representation of an RFC.
 */
export default class Rfc {
  /**
  Generic representation of an RFC (some use cases include to invoice without RFC)
   */
  public static readonly RFC_GENERIC = 'XAXX010101000';

  /**
  Foreign representation of RFC (used on foreign parties that does not have mexican RFC)
   */
  public static readonly RFC_FOREIGN = 'XEXX010101000';

  public static readonly DISALLOW_GENERIC = 1;

  public static readonly DISALLOW_FOREIGN = 2;

  private static readonly checkSum = new CheckSum();

  private static readonly converter = new RfcIntConverter();

  private readonly rfc: string;

  private readonly length: number;

  /**
  Contains calculated checksum
   */
  private checksum: string | undefined;

  /**
  Contains calculated integer representation
   */
  private serial: number | undefined;

  private constructor(rfc: string, serial?: number) {
    this.rfc = rfc;
    this.length = this.rfc.length;
    this.serial = serial;
  }

  /**
   * Return the rfc content, remember that it is a multibyte string
   */
  public getRfc(): string {
    return this.rfc;
  }

  /**
   * Return true if the RFC corresponds to a "Persona Física"
   */
  public isFisica(): boolean {
    return this.length === 13;
  }

  /**
   * Return true if the RFC corresponds to a "Persona Moral"
   */
  public isMoral(): boolean {
    return this.length === 12;
  }

  /**
   * Return true if the RFC corresponds to a generic local RFC
   */
  public isGeneric(): boolean {
    return Rfc.RFC_GENERIC === this.rfc;
  }

  /**
   * Return true if the RFC corresponds to a generic foreign RFC
   */
  public isForeign(): boolean {
    return Rfc.RFC_FOREIGN === this.rfc;
  }

  /**
   * Calculates the checksum of the RFC.
   * Be aware that there are some valid RFC with invalid checksum.
   */
  public calculateChecksum(): string {
    this.checksum ??= Rfc.checkSum.calculate(this.rfc);

    return this.checksum;
  }

  /**
   * Return true if the last character of the RFC is the same as the calculated checksum.
   * Be aware that there are some valid RFC with invalid checksum.
   */
  public doesCheckSumMatch(): boolean {
    return this.calculateChecksum() === this.rfc.charAt(this.length - 1);
  }

  /**
   * Calculates the serial number (integer representation) of the RFC
   */
  public calculateSerial(): number {
    this.serial ??= Rfc.converter.stringToInt(this.rfc);

    return this.serial;
  }

  public toString(): string {
    return this.rfc;
  }

  public toLocaleString(): string {
    return this.rfc;
  }

  public toJSON(): string {
    return this.rfc;
  }

  /**
   * Parse a string and return a new Rfc instance, otherwise will throw an exception.
   *
   * @param rfc -
   * @throws InvalidExpressionToParseError
   */
  public static parse(rfc: string): Rfc {
    RfcParser.parse(rfc);

    return new Rfc(rfc.toUpperCase());
  }

  /**
   * Parse a string, if unable to parse will return NULL.
   *
   * @param rfc -
   */
  public static parseOrNull(rfc: string): Rfc | null {
    try {
      return this.parse(rfc);
    } catch {
      return null;
    }
  }

  /**
   * Method to create the object if and only you already trust the contents.
   *
   * @param rfc -
   */
  public static unparsed(rfc: string): Rfc {
    return new Rfc(rfc);
  }

  /**
   * Create a Rfc object based on its numeric representation.
   *
   * @param serial -
   * @throws InvalidIntegerToConverterError
   */
  public static fromSerial(serial: number): Rfc {
    return new Rfc(this.converter.intToString(serial), serial);
  }

  public static newGeneric(): Rfc {
    return new Rfc(this.RFC_GENERIC);
  }

  public static newForeign(): Rfc {
    return new Rfc(this.RFC_FOREIGN);
  }

  public static isValid(value: string, flags = 0): boolean {
    try {
      this.checkIsValid(value, flags);

      return true;
    } catch {
      return false;
    }
  }

  public static checkIsValid(value: string, flags = 0): void {
    const rfc = this.parse(value);

    if ((flags & this.DISALLOW_GENERIC) !== 0 && rfc.isGeneric()) {
      throw new Error('No se permite el RFC genérico para público en general');
    }

    if ((flags & this.DISALLOW_FOREIGN) !== 0 && rfc.isForeign()) {
      throw new Error('No se permite el RFC genérico para operaciones con extranjeros');
    }
  }

  public static obtainDate(rfc: string): number {
    try {
      const parts = RfcParser.parse(rfc);

      return parts.getDate().toMillis();
    } catch {
      return 0;
    }
  }
}
