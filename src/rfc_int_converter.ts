import { InvalidIntegerToConverterError } from './errors';

/**
 * RfcIntConverter is a helper class to convert from an integer to RFC and backwards.
 * It should be used with well known string expressions: upper case and be valid according to RFC rules.
 *
 * The integer value is a 64-bit integer, goes from 0 to 331,482,040,243,199.
 * It can be stored in a PHP integer, mysql big int, sqlite int, etc.
 *
 * The way to transform the string to integer is splitting the contents into 9 parts with different bases:
 * | optional name | 3 x required name | day since 2000 | 2 x homoclave | checksum |
 * | base 29       | base 28           | base    36525  | base 36       | base 11  |
 * Rfc COSC8001137NA will be: [3, 14, 18, 2, 416731392, 33, 23, 10] `=>` 40,270,344,269,627
 * To transform from the integer representation it gets modulus for each base and retrieve the 9 integer parts:
 * 40,270,344,269,627 will be: [3, 14, 18, 2, 416731392, 33, 23, 10], then will convert each part to its strings.
 */
export default class RfcIntConverter {
  public static readonly MIN_INTEGER_VALUE = 0;

  public static readonly MAX_INTEGER_VALUE = 331_482_040_243_200 - 1; // EXP[last] * BASE[last]

  public static readonly FISICA_LOWER_BOUND = 11_430_415_180_800; // EXP[last]

  public static readonly FISICA_UPPER_BOUND = RfcIntConverter.MAX_INTEGER_VALUE; // EXP[last]

  public static readonly MORAL_LOWER_BOUND = RfcIntConverter.MIN_INTEGER_VALUE;

  public static readonly MORAL_UPPER_BOUND = RfcIntConverter.FISICA_LOWER_BOUND - 1; // EXP[last] - 1

  private static readonly EPOCH_2000_UTC = Date.UTC(2000, 0, 1);

  private static readonly MS_PER_DAY = 86_400_000;

  private static readonly BASES = [11, 36, 36, 36_525, 28, 28, 28, 29];

  private static readonly EXP = [
    1,
    11,
    396,
    14_256,
    520_700_400,
    14_579_611_200,
    408_229_113_600,
    11_430_415_180_800,
  ];

  private static readonly CSUM_INT_CHAR = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A'];

  private static readonly CSUM_CHAR_INT: Record<string, number> = {
    '0': 0,
    '1': 1,
    '2': 2,
    '3': 3,
    '4': 4,
    '5': 5,
    '6': 6,
    '7': 7,
    '8': 8,
    '9': 9,
    'A': 10,
  };

  private static readonly HKEY_INT_CHAR = [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ];

  private static readonly HKEY_CHAR_INT: Record<string, number> = {
    '0': 0,
    '1': 1,
    '2': 2,
    '3': 3,
    '4': 4,
    '5': 5,
    '6': 6,
    '7': 7,
    '8': 8,
    '9': 9,
    'A': 10,
    'B': 11,
    'C': 12,
    'D': 13,
    'E': 14,
    'F': 15,
    'G': 16,
    'H': 17,
    'I': 18,
    'J': 19,
    'K': 20,
    'L': 21,
    'M': 22,
    'N': 23,
    'O': 24,
    'P': 25,
    'Q': 26,
    'R': 27,
    'S': 28,
    'T': 29,
    'U': 30,
    'V': 31,
    'W': 32,
    'X': 33,
    'Y': 34,
    'Z': 35,
  };

  private static readonly NAME_REQ_INT_CHAR = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    '&',
    'Ñ',
  ];

  private static readonly NAME_REQ_CHAR_INT: Record<string, number> = {
    '&': 26,
    'A': 0,
    'B': 1,
    'C': 2,
    'D': 3,
    'E': 4,
    'F': 5,
    'G': 6,
    'H': 7,
    'I': 8,
    'J': 9,
    'K': 10,
    'L': 11,
    'M': 12,
    'N': 13,
    'O': 14,
    'P': 15,
    'Q': 16,
    'R': 17,
    'S': 18,
    'T': 19,
    'U': 20,
    'V': 21,
    'W': 22,
    'X': 23,
    'Y': 24,
    'Z': 25,
    'Ñ': 27,
  };

  private static readonly NAME_OPT_INT_CHAR = [
    '',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    '&',
    'Ñ',
  ];

  private static readonly NAME_OPT_CHAR_INT: Record<string, number> = {
    '&': 27,
    '_': 0,
    'A': 1,
    'B': 2,
    'C': 3,
    'D': 4,
    'E': 5,
    'F': 6,
    'G': 7,
    'H': 8,
    'I': 9,
    'J': 10,
    'K': 11,
    'L': 12,
    'M': 13,
    'N': 14,
    'O': 15,
    'P': 16,
    'Q': 17,
    'R': 18,
    'S': 19,
    'T': 20,
    'U': 21,
    'V': 22,
    'W': 23,
    'X': 24,
    'Y': 25,
    'Z': 26,
    'Ñ': 28,
  };

  /**
   * Convert a valid uppercase RFC string expression to integer,
   *
   * Be aware that if provide malformed RFC will return an integer, but it might not be able to convert it back.
   *
   * @param rfc -
   */
  public stringToInt(rfc: string): number {
    const vString = rfc.padStart(13, '_');

    return (
      RfcIntConverter.EXP[0] * RfcIntConverter.CSUM_CHAR_INT[vString.charAt(12)]
      + RfcIntConverter.EXP[1] * RfcIntConverter.HKEY_CHAR_INT[vString.charAt(11)]
      + RfcIntConverter.EXP[2] * RfcIntConverter.HKEY_CHAR_INT[vString.charAt(10)]
      + RfcIntConverter.EXP[3] * this.strDateToInt(vString.slice(4, 10))
      + RfcIntConverter.EXP[4] * RfcIntConverter.NAME_REQ_CHAR_INT[vString.charAt(3)]
      + RfcIntConverter.EXP[5] * RfcIntConverter.NAME_REQ_CHAR_INT[vString.charAt(2)]
      + RfcIntConverter.EXP[6] * RfcIntConverter.NAME_REQ_CHAR_INT[vString.charAt(1)]
      + RfcIntConverter.EXP[7] * RfcIntConverter.NAME_OPT_CHAR_INT[vString.charAt(0)]
    );
  }

  /**
   * Convert an integer expression to a valid RFC string expression.
   *
   * @param value -
   * @throws InvalidIntegerToConverterError if value is not an integer, lower than zero or greater than maximum value
   */
  public intToString(value: number): string {
    if (!Number.isSafeInteger(value)) {
      throw InvalidIntegerToConverterError.notAnInteger(value);
    }

    if (value < 0) {
      throw InvalidIntegerToConverterError.lowerThanZero(value);
    }

    if (value > RfcIntConverter.MAX_INTEGER_VALUE) {
      throw InvalidIntegerToConverterError.greaterThanMaximum(value);
    }

    const integers: number[] = [];
    let temporaryValue = value;

    for (const base of RfcIntConverter.BASES) {
      const integer = temporaryValue % base;

      temporaryValue = (temporaryValue - integer) / base;
      integers.push(integer);
    }

    return (
      RfcIntConverter.NAME_OPT_INT_CHAR[integers[7]]
      + RfcIntConverter.NAME_REQ_INT_CHAR[integers[6]]
      + RfcIntConverter.NAME_REQ_INT_CHAR[integers[5]]
      + RfcIntConverter.NAME_REQ_INT_CHAR[integers[4]]
      + this.intTostrDate(integers[3])
      + RfcIntConverter.HKEY_INT_CHAR[integers[2]]
      + RfcIntConverter.HKEY_INT_CHAR[integers[1]]
      + RfcIntConverter.CSUM_INT_CHAR[integers[0]]
    );
  }

  protected strDateToInt(value: string): number {
    const year = 2000 + Number(value.slice(0, 2));
    const month = Number(value.slice(2, 4)) - 1;
    const day = Number(value.slice(4, 6));

    return (Date.UTC(year, month, day) - RfcIntConverter.EPOCH_2000_UTC) / RfcIntConverter.MS_PER_DAY;
  }

  protected intTostrDate(value: number): string {
    const date = new Date(RfcIntConverter.EPOCH_2000_UTC + value * RfcIntConverter.MS_PER_DAY);
    const year = String(date.getUTCFullYear() - 2000).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');

    return `${year}${month}${day}`;
  }
}
