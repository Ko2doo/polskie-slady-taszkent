import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import { goto } from '@mateothegreat/svelte5-router';
import { articlePopupState } from '@/lib/state/article.svelte';
import { articlesMeta } from '@/data/articles';
import { overlayState } from '@/store/ui/overlayController';
import { i18nStub } from '@/test/i18nStub';
import { errorToast } from '@/store/ui/errorToast';
import { copyText } from '@/capacitor/services/clipboard';
import Article from '@/components/Article.svelte';

vi.mock('@/capacitor/services/clipboard', () => ({ copyText: vi.fn(async () => {}) }));
vi.mock('@mateothegreat/svelte5-router', () => ({ goto: vi.fn() }));
// Custom points come from a fixed list (customPointsState.test.js covers the real state)
const customPoints = vi.hoisted(() => new Map());
vi.mock('@/lib/state/customPointsState.svelte', () => ({
  customPointsState: { getById: (id) => customPoints.get(id) ?? null },
}));
vi.mock('@/components/CustomPoints/Photos/swiperAction', () => ({ swiperInstance: vi.fn(() => ({ destroy() {} })) }));
vi.mock('@/services/customPointsPhotos', () => ({
  getPhotoUrl: vi.fn(async (path) => `blob:${path}`),
  releasePhotoUrl: vi.fn(),
}));

const CUSTOM_ID = '11111111-1111-4111-8111-111111111111';
const HOSTILE = '<img src=x onerror="alert(1)">\nline two';

let target;
let component;

function open(id) {
  articlePopupState.open(id);
  flushSync();
}

const heading = () => document.body.querySelector('h1');
const text = () => heading()?.nextElementSibling;
const toMapButton = () =>
  [...document.body.querySelectorAll('button')].find((button) => button.textContent.includes('ui:buttons:toMaps'));

beforeEach(() => {
  goto.mockClear();
  customPoints.clear();
  customPoints.set(CUSTOM_ID, {
    id: CUSTOM_ID,
    title: 'Mój dom',
    description: HOSTILE,
    photos: [],
    coords: { lng: 69.25, lat: 41.31 },
  });
  overlayState.set({ stack: [] });
  articlePopupState.close();

  target = document.createElement('div');
  document.body.append(target);
  component = mount(Article, { target, props: { i18n: i18nStub } });
  flushSync();
});

afterEach(() => {
  articlePopupState.close();
  unmount(component);
  target.remove();
});

describe('Article', () => {
  it('shows nothing until an article is opened', () => {
    expect(heading()).toBeNull();
  });

  it('a historical place: translated title and description, its preview photos', () => {
    const place = articlesMeta.find((meta) => meta.photos.some(Boolean));
    open(place.id);

    expect(heading().textContent.trim()).toBe(`articles:${place.id}:title`);
    expect(text().textContent.trim()).toBe(`articles:${place.id}:description`);
    expect(document.body.querySelector(`img[src="${place.photos[0]}"]`)).not.toBeNull();
  });

  it('a place without a photo shows no slider', () => {
    const place = articlesMeta.find((meta) => !meta.photos.some(Boolean));
    open(place.id);

    expect(document.body.querySelectorAll('.swiper-slide, img')).toHaveLength(0);
    expect(document.body.querySelector('button.block')).toBeNull();
  });

  // The user's own text: shown as typed, line breaks kept, never parsed as HTML
  it('a custom point: its own title and text, as plain text', () => {
    open(CUSTOM_ID);

    expect(heading().textContent.trim()).toBe('Mój dom');
    expect(text().textContent.trim()).toBe(HOSTILE);
    expect(text().querySelector('img')).toBeNull();
    expect(text().classList.contains('whitespace-pre-line')).toBe(true);
  });

  it('an unknown id shows nothing', () => {
    open('nope');

    expect(heading()).toBeNull();
  });

  it('"to the map" closes the popup and opens the map at the place', () => {
    open(CUSTOM_ID);

    toMapButton().click();
    flushSync();

    expect(articlePopupState.isOpen).toBe(false);
    expect(goto).toHaveBeenCalledWith('/?lon=69.25&lat=41.31');
  });

  it('a historical place opens the map at its [lat, lon]', () => {
    const [place] = articlesMeta;
    open(place.id);

    toMapButton().click();

    const [lat, lon] = place.coords;
    expect(goto).toHaveBeenCalledWith(`/?lon=${lon}&lat=${lat}`);
  });

  describe('a burial (not on the map)', () => {
    const burial = articlesMeta.find((meta) => meta.category === 'burials');
    const coordsButton = () =>
      [...document.body.querySelectorAll('button')].find((button) => button.textContent.includes(', '));
    let toasts;
    let unsubscribe;

    beforeEach(() => {
      copyText.mockClear();
      errorToast.hide();
      unsubscribe = errorToast.subscribe((state) => (toasts = state));
    });

    afterEach(() => unsubscribe());

    it('shows the coordinates and the copy hint, and no "to the map" button', () => {
      open(burial.id);

      expect(coordsButton().textContent.trim()).toBe(burial.coords.join(', '));
      expect(document.body.textContent).toContain('ui:hints:copyCoordinates');
      expect(toMapButton()).toBeUndefined();
    });

    it('keeps every digit of the coordinates, nothing rounded', () => {
      const chirakchi = articlesMeta.find((meta) => meta.id === 'b05');
      open(chirakchi.id);

      expect(coordsButton().textContent.trim()).toBe('39.03656538491398, 66.57843658144093');
    });

    it('a tap on the coordinates copies them and tells so', async () => {
      open(burial.id);

      coordsButton().click();
      await vi.waitFor(() => expect(toasts.content).toContain('ui:toasts:coordinatesCopied'));

      expect(copyText).toHaveBeenCalledExactlyOnceWith(burial.coords.join(', '));
      expect(toasts.kind).toBe('info');
    });

    it('a refused copy shows an error', async () => {
      copyText.mockRejectedValueOnce(new Error('denied'));
      open(burial.id);

      coordsButton().click();
      await vi.waitFor(() => expect(toasts.content).toContain('errors:coordinatesCopyFailed'));

      expect(toasts.kind).toBe('error');
    });
  });

  it('other articles and custom points show no coordinates block', () => {
    const place = articlesMeta.find((meta) => meta.category !== 'burials');

    open(place.id);
    expect(document.body.textContent).not.toContain('ui:hints:copyCoordinates');

    open(CUSTOM_ID);
    expect(document.body.textContent).not.toContain('ui:hints:copyCoordinates');
  });

  it('the back link closes the popup', () => {
    open(CUSTOM_ID);

    document.body.querySelector('.navbar a, a').click();
    flushSync();

    expect(articlePopupState.isOpen).toBe(false);
  });

  it('the back link has an accessible name', () => {
    open(CUSTOM_ID);

    // An icon-only link: without an aria-label a screen reader announces nothing
    expect(document.body.querySelector('.navbar a, a').getAttribute('aria-label')).toBe('ui:buttons:back');
  });
});
