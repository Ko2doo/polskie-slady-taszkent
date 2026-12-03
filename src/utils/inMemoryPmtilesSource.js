/**
 * InMemoryPmtilesSource
 *
 * A minimal implementation of the pmtiles `Source` interface that
 * keeps the whole .pmtiles archive in memory (ArrayBuffer) and
 * serves byte ranges from it.
 *
 * This lets pmtiles work without HTTP Range support: we fetch the
 * file once, store it in RAM, and answer all tile requests from
 * that in-memory buffer.
 */
export class InMemoryPMTilesSource {
  /**
   * @param {string} key
   *   Unique identifier for this archive. Must match the string
   *   used in the style URL, e.g. "pmtiles://tashkent-local".
   *
   * @param {ArrayBuffer | Uint8Array} data
   *   Raw contents of the .pmtiles file.
   */
  constructor(key, data) {
    this._key = key;

    // Internally always a byte view, never a copy (the archive is megabytes, kept in RAM): a
    // Uint8Array is used as is — with its own byteOffset/byteLength, it may be a view into a
    // larger buffer — and an ArrayBuffer gets a view over the whole of it
    if (data instanceof ArrayBuffer) {
      this._bytes = new Uint8Array(data);
    } else if (data instanceof Uint8Array) {
      this._bytes = data;
    } else {
      throw new Error('InMemoryPmtilesSource: data must be ArrayBuffer or Uint8Array');
    }
  }

  /**
   * Called by pmtiles to identify this source.
   * The returned key must match the part after "pmtiles://"
   * in your style JSON ("pmtiles://tashkent-local").
   *
   * @returns {string} The source key
   */
  getKey() {
    return this._key;
  }

  /**
   * Called by pmtiles every time it needs a byte range from the archive.
   *
   * @param {number} offset
   *   Start position (in bytes) inside the .pmtiles file.
   * @param {number} length
   *   Number of bytes to read.
   *
   * @returns {Promise<{ data: ArrayBuffer }>}
   *   An object containing the requested byte range as an ArrayBuffer.
   */
  async getBytes(offset, length) {
    // Copies only the requested range, relative to the view (not to its underlying buffer)
    const slice = this._bytes.slice(offset, offset + length).buffer;

    return {
      data: slice,
    };
  }
}
