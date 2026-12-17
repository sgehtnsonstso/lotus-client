/**
 * Bit-level stream matching Blizzard's `ExportUtil.lua`
 * (Interface/AddOns/Blizzard_SharedXMLBase/ExportUtil.lua).
 *
 * Values are packed least-significant-bit first into 6-bit characters using
 * Blizzard's own alphabet (A-Z a-z 0-9 + /). This is NOT standard base64:
 * there is no byte grouping and no padding, and bit order is reversed
 * relative to RFC 4648, so a generic base64 library will not produce
 * strings the game accepts.
 */

const BITS_PER_CHAR = 6;

const ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "abcdefghijklmnopqrstuvwxyz" + "0123456789" + "+/";

const CHAR_TO_VALUE: Record<string, number> = Object.fromEntries(
  [...ALPHABET].map((c, i) => [c, i]),
);

export class ExportStream {
  private readonly entries: { bitWidth: number; value: number }[] = [];

  addValue(bitWidth: number, value: number): this {
    if (!Number.isInteger(value) || value < 0) {
      throw new RangeError(`Value must be a non-negative integer, got ${value}`);
    }
    if (bitWidth < 1 || bitWidth > 31) {
      throw new RangeError(`bitWidth must be 1..31, got ${bitWidth}`);
    }
    if (value >= 2 ** bitWidth) {
      throw new RangeError(
        `Data entry has higher value than storable in bitWidth. (${value} in ${bitWidth} bits)`,
      );
    }
    this.entries.push({ bitWidth, value });
    return this;
  }

  /** Mirrors `ExportUtil.ConvertToBase64`. */
  toString(): string {
    let out = "";
    let currentValue = 0;
    let currentReservedBits = 0;

    for (const { bitWidth, value } of this.entries) {
      let remainingValue = value;
      let remainingRequiredBits = bitWidth;

      while (remainingRequiredBits > 0) {
        const spaceInCurrentValue = BITS_PER_CHAR - currentReservedBits;
        const maxStorableValue = 1 << spaceInCurrentValue;
        const remainder = remainingValue % maxStorableValue;
        remainingValue = remainingValue >>> spaceInCurrentValue;
        currentValue += remainder << currentReservedBits;

        if (spaceInCurrentValue > remainingRequiredBits) {
          currentReservedBits = (currentReservedBits + remainingRequiredBits) % BITS_PER_CHAR;
          remainingRequiredBits = 0;
        } else {
          out += ALPHABET[currentValue];
          currentValue = 0;
          currentReservedBits = 0;
          remainingRequiredBits -= spaceInCurrentValue;
        }
      }
    }

    if (currentReservedBits > 0) {
      out += ALPHABET[currentValue];
    }
    return out;
  }
}

export class ImportStream {
  private readonly values: number[];
  private index = 0;
  private extractedBits = 0;
  private remainingValue: number;

  constructor(exportString: string) {
    this.values = [...exportString].map((c) => {
      const v = CHAR_TO_VALUE[c];
      if (v === undefined) throw new Error(`Invalid character in export string: ${JSON.stringify(c)}`);
      return v;
    });
    this.remainingValue = this.values[0] ?? 0;
  }

  get totalBits(): number {
    return BITS_PER_CHAR * this.values.length;
  }

  /** Bits consumed so far (useful for asserting a decoder consumed the whole payload). */
  get position(): number {
    return this.index * BITS_PER_CHAR + this.extractedBits;
  }

  /** Mirrors `ImportDataStreamMixin:ExtractValue`. Returns `undefined` past the end. */
  extractValue(bitWidth: number): number | undefined {
    if (this.index >= this.values.length) return undefined;

    let value = 0;
    let bitsNeeded = bitWidth;
    let extractedBits = 0;

    while (bitsNeeded > 0) {
      const remainingBits = BITS_PER_CHAR - this.extractedBits;
      const bitsToExtract = Math.min(remainingBits, bitsNeeded);
      this.extractedBits += bitsToExtract;
      const maxStorableValue = 1 << bitsToExtract;
      const remainder = this.remainingValue % maxStorableValue;
      this.remainingValue = this.remainingValue >>> bitsToExtract;
      value += remainder << extractedBits;
      extractedBits += bitsToExtract;
      bitsNeeded -= bitsToExtract;

      if (bitsToExtract < remainingBits) {
        break;
      }
      this.index += 1;
      this.extractedBits = 0;
      this.remainingValue = this.values[this.index] ?? 0;
    }
    return value;
  }
}
