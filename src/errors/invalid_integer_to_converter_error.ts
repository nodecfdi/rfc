export default class InvalidIntegerToConverterError extends Error {
  private readonly value: number;

  private constructor(message: string, value: number) {
    super(message);
    this.name = 'InvalidIntegerToConverterError';
    this.value = value;
  }

  public getValue(): number {
    return this.value;
  }

  public static lowerThanZero(value: number): InvalidIntegerToConverterError {
    return new InvalidIntegerToConverterError(
      'The integer serial number is lower than zero',
      value,
    );
  }

  public static greaterThanMaximum(value: number): InvalidIntegerToConverterError {
    return new InvalidIntegerToConverterError(
      'The integer serial number is greater than maximum value',
      value,
    );
  }

  public static notAnInteger(value: number): InvalidIntegerToConverterError {
    return new InvalidIntegerToConverterError(
      'The serial number is not a valid integer',
      value,
    );
  }
}
