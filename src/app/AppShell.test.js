import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import { bottomTabbarState, resetTabbar } from '@/lib/state/bottomTabbarNav.svelte.js';
import { openPanel, panelState, resetPanel } from '@/lib/state/panel.svelte.js';
import { resetNavbar } from '@/lib/state/navbar.svelte.js';
import { captured } from '@/test/ContextProbe.svelte';
import { i18nStub } from '@/test/i18nStub';
import AppShell from '@/app/AppShell.svelte';

// The shell's own wiring is under test; every heavy child has its own tests and is a stand-in here
const { empty } = vi.hoisted(() => ({
  empty: async () => ({ default: (await import('@/test/EmptyComponent.svelte')).default }),
}));
vi.mock('@/components/BottomTabbarNav.svelte', empty);
vi.mock('@/components/Toasts/ErrorHandlerToast.svelte', empty);
vi.mock('@/components/Toasts/ExitToast.svelte', empty);
vi.mock('@/components/Article.svelte', empty);
vi.mock('@/views/OnboardingWizard/OnboardingWizard.svelte', empty);
// The router stand-in reads the scroll context the shell provides to every screen
vi.mock('@mateothegreat/svelte5-router', async () => ({
  Router: (await import('@/test/ContextProbe.svelte')).default,
}));
vi.mock('@/app/Routes', () => ({ routes: [] }));
vi.mock('@/store/appStartInitialize', async () => ({
  markFirstLaunchCompleted: vi.fn(),
  APP_FIRST_LAUNCH_STORAGE_VAL: (await import('svelte/store')).writable(null),
}));

let target;
let component;

beforeEach(() => {
  resetTabbar();
  resetPanel();
  resetNavbar();
  target = document.createElement('div');
  document.body.append(target);
  component = mount(AppShell, {
    target,
    props: { i18n: i18nStub, appName: 'Polskie Ślady', version: '1.2.0', appLogo: '/logo.png' },
  });
  flushSync();
});

afterEach(() => {
  unmount(component);
  target.remove();
});

describe('shell', () => {
  // The splash holds the tab bar hidden (AppSplash.test.js); the shell itself never does, so
  // nothing is left holding it once the app is ready
  it('leaves the tabbar visible', () => {
    expect(bottomTabbarState.isVisible).toBe(true);
  });

  // Handbook.test.js covers how a screen uses it; here: the shell keeps it in sync
  it('shares the scroll position of the content with the screens', () => {
    const wrapper = target.querySelector('.app-wrapper');

    wrapper.scrollTop = 120;
    wrapper.dispatchEvent(new Event('scroll'));
    flushSync();

    expect(captured.value.y).toBe(120);
  });

  it('the side panel close button closes it', () => {
    openPanel({ title: 'Filters' });
    flushSync();

    document.body.querySelector('.panel a, [class*="panel"] a').click();
    flushSync();

    expect(panelState.isOpen).toBe(false);
  });
});
