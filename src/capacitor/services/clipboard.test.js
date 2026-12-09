import { describe, it, expect, vi, beforeEach } from 'vitest';
import { copyText } from './clipboard';

const deps = vi.hoisted(() => ({}));

vi.mock('@capacitor/clipboard', () => ({
  Clipboard: { write: (...args) => deps.write(...args) },
}));

beforeEach(() => {
  deps.write = vi.fn(async () => {});
});

describe('copyText', () => {
  it('writes the text as a string', async () => {
    await copyText('41.121301, 69.061247');

    expect(deps.write).toHaveBeenCalledExactlyOnceWith({ string: '41.121301, 69.061247' });
  });

  it('throws when the platform refuses the write', async () => {
    deps.write.mockRejectedValueOnce(new Error('denied'));

    await expect(copyText('x')).rejects.toThrow('denied');
  });
});
