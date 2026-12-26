import RfcIntConverter from './rfc_int_converter';

/**
 * This class creates a random but syntactically valid Rfc string.
 *
 * Uses `Math.random()` and is intended for testing/mocking only (not cryptographic use).
 */
export default class RfcFaker {
  private static readonly converter = new RfcIntConverter();

  /**
   * Return an RFC for Persona Moral (12 multibyte chars length) or Persona Fisica (13 multibyte chars length)
   *
   * @example COSC8001137NA, EKU9003173C9
   */
  public mexicanRfc(): string {
    // From moral to fisica, moral is lower than fisica
    return this.privateMakeRfc(
      RfcIntConverter.MORAL_LOWER_BOUND,
      RfcIntConverter.FISICA_UPPER_BOUND,
    );
  }

  /**
   * Return an RFC for Persona Moral (12 multibyte chars length)
   *
   * @example EKU9003173C9
   */
  public mexicanRfcMoral(): string {
    return this.privateMakeRfc(
      RfcIntConverter.MORAL_LOWER_BOUND,
      RfcIntConverter.MORAL_UPPER_BOUND,
    );
  }

  /**
   * Return an RFC for Persona Fisica (13 multibyte chars length)
   *
   * @example COSC8001137NA
   */
  public mexicanRfcFisica(): string {
    return this.privateMakeRfc(
      RfcIntConverter.FISICA_LOWER_BOUND,
      RfcIntConverter.FISICA_UPPER_BOUND,
    );
  }

  protected privateMakeRfc(lowerBound: number, upperBound: number): string {
    const random = lowerBound + Math.floor(Math.random() * (upperBound - lowerBound + 1));

    return RfcFaker.converter.intToString(random);
  }
}
