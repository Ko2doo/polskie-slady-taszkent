import { describe, it, expect } from 'vitest';
import { articlesMeta, isOnMap } from './articles';

describe('isOnMap', () => {
  it('is true for an article with coordinates', () => {
    expect(isOnMap({ coords: [41.3, 69.2] })).toBe(true);
  });

  it('is false for an article without coordinates', () => {
    expect(isOnMap({})).toBe(false);
  });

  it('is false for an article marked onMap: false, coordinates or not', () => {
    expect(isOnMap({ coords: [41.3, 69.2], onMap: false })).toBe(false);
  });
});

describe('articlesMeta', () => {
  it('keeps every burial off the map and every other article on it', () => {
    for (const meta of articlesMeta) {
      expect(isOnMap(meta), meta.id).toBe(meta.category !== 'burials');
    }
  });
});
