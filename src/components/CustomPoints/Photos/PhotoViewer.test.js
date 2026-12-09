import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import { Pagination, Zoom } from 'swiper/modules';
import { swiperInstance } from './swiperAction';
import { reactiveProps } from '@/test/reactiveProps.svelte.js';
import { i18nStub } from '@/test/i18nStub';
import PhotoViewer from './PhotoViewer.svelte';

// Swiper needs real layout: the action is a recorder of the options the viewer creates it with.
// The photo urls are not the point here (PhotoThumb.test.js covers them).
vi.mock('./swiperAction', () => ({ swiperInstance: vi.fn(() => ({ destroy() {} })) }));
vi.mock('@/services/customPointsPhotos', () => ({
  getPhotoUrl: vi.fn(async (path) => `blob:${path}`),
  releasePhotoUrl: vi.fn(),
}));

const PHOTOS = ['photos/a/1.jpg', 'photos/a/2.jpg', 'photos/a/3.jpg'];

let target;
let component;

function render(props) {
  if (!props.i18n) props.i18n = i18nStub;
  component = mount(PhotoViewer, { target, props });
  flushSync();
}

// The viewer is portaled to <body>, outside the target
const viewer = () => document.body.querySelector('[role="dialog"]');
const closeButton = () => viewer().querySelector('button[aria-label="ui:photoViewer:close"]');
const swiperOptions = () => swiperInstance.mock.calls.map(([, options]) => options);

beforeEach(() => {
  swiperInstance.mockClear();
  target = document.createElement('div');
  document.body.append(target);
});

afterEach(() => {
  if (component) unmount(component);
  component = null;
  target.remove();
});

describe('PhotoViewer', () => {
  it('closed: renders nothing and creates no slider', () => {
    render({ photos: PHOTOS, opened: false });

    expect(viewer()).toBeNull();
    expect(swiperInstance).not.toHaveBeenCalled();
  });

  it('opened: a modal dialog on <body> with one zoomable slide per photo', () => {
    render({ photos: PHOTOS, opened: true });

    expect(viewer().getAttribute('aria-modal')).toBe('true');
    expect(viewer().parentElement).toBe(document.body);
    expect(viewer().querySelectorAll('.swiper-slide')).toHaveLength(3);
    expect(viewer().querySelectorAll('.swiper-zoom-container')).toHaveLength(3);
  });

  it('creates the slider with zoom, the dots and the photo to start at', () => {
    render({ photos: PHOTOS, opened: true, initialIndex: 2 });

    expect(swiperOptions()).toHaveLength(1);
    expect(swiperOptions()[0]).toMatchObject({ zoom: true, initialSlide: 2 });
    expect(swiperOptions()[0].modules).toEqual([Zoom, Pagination]);
  });

  it('starts at the first photo by default', () => {
    render({ photos: PHOTOS, opened: true });

    expect(swiperOptions()[0].initialSlide).toBe(0);
  });

  it('several photos: a dots container for the pagination', () => {
    render({ photos: PHOTOS, opened: true });

    const { pagination } = swiperOptions()[0];

    expect(pagination.clickable).toBe(true);
    expect(pagination.el).toBeInstanceOf(HTMLElement);
    expect(viewer().contains(pagination.el)).toBe(true);
  });

  it('one photo: no dots', () => {
    render({ photos: ['photos/a/1.jpg'], opened: true });

    expect(swiperOptions()[0].pagination).toBe(false);
    expect(viewer().querySelectorAll('.swiper-slide')).toHaveLength(1);
  });

  it('the close button asks the caller to close', () => {
    const onClose = vi.fn();
    render({ photos: PHOTOS, opened: true, onClose });

    closeButton().click();

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  // An error in a click handler does not come out of click(): jsdom reports it as a window error
  it('the close button does nothing harmful without a caller to ask', () => {
    const errors = [];
    const collect = (event) => errors.push(event.error ?? event.message);
    window.addEventListener('error', collect);
    render({ photos: PHOTOS, opened: true });

    closeButton().click();
    window.removeEventListener('error', collect);

    expect(errors).toEqual([]);
  });

  // Purely presentational: the caller owns the open state
  it('follows `opened`: closes and opens again with the caller', () => {
    const props = reactiveProps({ photos: PHOTOS, opened: true });
    render(props);

    props.opened = false;
    flushSync();
    expect(viewer()).toBeNull();

    props.opened = true;
    flushSync();
    expect(viewer()).not.toBeNull();
  });

  it('unmounted while open, it takes its portaled dialog away from <body>', () => {
    render({ photos: PHOTOS, opened: true });

    unmount(component);
    component = null;

    expect(viewer()).toBeNull();
  });
});
