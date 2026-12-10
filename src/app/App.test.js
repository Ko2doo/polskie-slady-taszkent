import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import { initBackButtonHandler } from '@/capacitor/backButton';
import { initCustomPointsPersistence } from '@/lib/state/customPointsState.svelte';
import { initFirstLaunch } from '@/store/appStartInitialize';
import { errorToast } from '@/store/ui/errorToast';
import { i18nStub } from '@/test/i18nStub';
import App from '@/app/App.svelte';

// The start-up wiring is under test; the splash and the shell have their own tests and are stand-ins here
const { empty, shellMounted } = vi.hoisted(() => ({
  empty: async () => ({ default: (await import('@/test/EmptyComponent.svelte')).default }),
  shellMounted: vi.fn(),
}));
vi.mock('@/app/AppSplash.svelte', empty);
// A component is a function of (anchor, props): this one only records the props it was mounted with
vi.mock('@/app/AppShell.svelte', () => ({ default: (_anchor, props) => shellMounted(props) }));
vi.mock('@/capacitor/services/i18n', async () => ({
  i18nStores: { i18n: (await import('@/test/i18nStub')).i18nStub },
}));
vi.mock('@/capacitor/backButton', () => ({ initBackButtonHandler: vi.fn() }));
vi.mock('@/store/appStartInitialize', () => ({ initFirstLaunch: vi.fn() }));
vi.mock('@/store/ui/errorToast', () => ({ errorToast: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));

// The storage notices are a reactive list, like in the real state
vi.mock('@/lib/state/customPointsState.svelte', async () => {
  const { reactiveProps } = await import('@/test/reactiveProps.svelte.js');
  const holder = reactiveProps({ notices: [] });
  return {
    initCustomPointsPersistence: vi.fn(),
    customPointsState: {
      holder,
      get notices() {
        return holder.notices;
      },
      takeNotices: () => holder.notices.splice(0, holder.notices.length),
    },
  };
});

import { customPointsState } from '@/lib/state/customPointsState.svelte';

let target;
let component;
let finishFirstLaunch;

const settle = async () => {
  for (let i = 0; i < 3; i += 1) await new Promise((resolve) => setTimeout(resolve, 0));
  flushSync();
};
const isSplashShown = () => target.querySelector('[data-empty-component]') !== null;
const isShellShown = () => shellMounted.mock.calls.length > 0;

beforeEach(() => {
  initFirstLaunch.mockReset().mockImplementation(() => new Promise((resolve) => (finishFirstLaunch = resolve)));
  initBackButtonHandler.mockClear();
  initCustomPointsPersistence.mockClear();
  shellMounted.mockClear();
  Object.values(errorToast).forEach((fn) => fn.mockClear());
  customPointsState.holder.notices.length = 0;
  target = document.createElement('div');
  document.body.append(target);
  component = mount(App, { target, props: { appName: 'Polskie Ślady', version: '1.2.0', appLogo: '/logo.png' } });
  flushSync();
});

afterEach(() => {
  unmount(component);
  target.remove();
});

describe('start', () => {
  // The first-launch flag decides whether the onboarding shows: nothing else starts before it
  it('shows the splash until the first-launch state is read, then starts the app', async () => {
    expect(isSplashShown()).toBe(true);
    expect(isShellShown()).toBe(false);
    expect(initBackButtonHandler).not.toHaveBeenCalled();

    finishFirstLaunch();
    await settle();

    expect(isSplashShown()).toBe(false);
    expect(isShellShown()).toBe(true);
    expect(initBackButtonHandler).toHaveBeenCalledTimes(1);
    expect(initCustomPointsPersistence).toHaveBeenCalledTimes(1);
  });

  // i18n lives at the top level, here: the shell gets it, and the app's name, version and logo, as props
  it('hands i18n, the name, the version and the logo to the shell', async () => {
    finishFirstLaunch();
    await settle();

    const props = shellMounted.mock.calls[0][0];
    expect(props.i18n).toBe(i18nStub);
    expect(props.appName).toBe('Polskie Ślady');
    expect(props.version).toBe('1.2.0');
    expect(props.appLogo).toBe('/logo.png');
  });
});

describe('storage notices', () => {
  beforeEach(async () => {
    finishFirstLaunch();
    await settle();
  });

  it('a problem reading the saved points is a warning', () => {
    customPointsState.holder.notices.push('StoreCorrupted');
    flushSync();

    expect(errorToast.warn).toHaveBeenCalledWith('errors:customPointsStoreCorrupted');
    expect(customPointsState.notices).toHaveLength(0);
  });

  // The user's latest change may be lost: that is more than a warning
  it('a failed save is an error', () => {
    customPointsState.holder.notices.push('StoreSaveFailed');
    flushSync();

    expect(errorToast.error).toHaveBeenCalledWith('errors:customPointsStoreSaveFailed');
  });

  it('every notice is shown once', () => {
    customPointsState.holder.notices.push('StoreUnreadable', 'StoreUnsupported');
    flushSync();
    flushSync();

    expect(errorToast.warn).toHaveBeenCalledTimes(2);
  });
});
