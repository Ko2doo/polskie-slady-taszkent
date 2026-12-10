<script>
  import { App, Page, Navbar, Panel, Link } from "konsta/svelte";

  // Svelte
  import { setContext } from "svelte";

  // router
  import { Router } from "@mateothegreat/svelte5-router";
  import { routes } from "@/app/Routes";
  // from route-friendly back button logic hook
  import { navigationHistoryPostHook } from "@/services/navigationHistoryHook";

  // Components
  import BottomTabbarNav from "@/components/BottomTabbarNav.svelte";
  import ErrorHandlerToast from "@/components/Toasts/ErrorHandlerToast.svelte";
  import ExitToast from "@/components/Toasts/ExitToast.svelte";
  import Article from "@/components/Article.svelte";
  import OnboardingWizard from "@/views/OnboardingWizard/OnboardingWizard.svelte";

  // Icons
  import Close from "@/lib/icons/Close.svelte";

  // Store imports
  import { APP_FIRST_LAUNCH_STORAGE_VAL, markFirstLaunchCompleted } from "@/store/appStartInitialize";

  // States import
  import { navbarState } from "@/lib/state/navbar.svelte";
  import { panelState, closePanel } from "@/lib/state/panel.svelte";

  /**
   * Everything the ready app renders: the Konsta shell (navbar, router outlet, side panel,
   * onboarding, article popup, toasts, bottom tab bar) and the scroll position of the content,
   * shared with the screens through the `appScroll` context. `App.svelte` mounts it once its
   * init is done, so nothing here waits for anything.
   *
   * `i18n` comes from `App.svelte`, the top level, and goes on to every child that translates.
   *
   * @example
   * <AppShell {i18n} appName="Polskie Ślady" version="1.3.0" appLogo={logoUrl} />
   */
  let { i18n, appName = "", version = "", appLogo } = $props();

  function createScrollState() {
    let y = $state(0);

    return {
      get y() {
        return y;
      },
      set y(val) {
        y = val;
      },
    };
  }

  const scrollState = createScrollState();
  setContext("appScroll", scrollState);

  function handleScroll(e) {
    scrollState.y = e.currentTarget.scrollTop;
  }
</script>

<App safeAreas theme="ios">
  <Page class="flex flex-col">
    <div class="app-wrapper" onscroll={handleScroll}>
      <!--
        Two Navbars on purpose: a snippet prop can't be passed to one Navbar conditionally, so the
        variant with the subnavbar snippet and the plain one are separate branches. Don't merge them.
      -->
      {#if navbarState.subnavSnippet}
        <Navbar title={navbarState.title ?? ""}>
          <!-- Left content -->
          {#snippet left()}
            {#if navbarState.leftSnippet}
              {@render navbarState.leftSnippet()}
            {/if}
          {/snippet}

          <!-- Right content -->
          {#snippet right()}
            {#if navbarState.rightSnippet}
              {@render navbarState.rightSnippet()}
            {/if}
          {/snippet}

          <!-- Subnav -->
          {#snippet subnavbar()}
            {@render navbarState.subnavSnippet()}
          {/snippet}
        </Navbar>
      {:else}
        <Navbar title={navbarState.title ?? ""} class="pb-2 rounded-b-2xl">
          <!-- Left content -->
          {#snippet left()}
            {#if navbarState.leftSnippet}
              {@render navbarState.leftSnippet()}
            {/if}
          {/snippet}

          <!-- Right content -->
          {#snippet right()}
            {#if navbarState.rightSnippet}
              {@render navbarState.rightSnippet()}
            {/if}
          {/snippet}
        </Navbar>
      {/if}

      <!-- Centered content -->
      <main class="flex-1">
        <Router
          {routes}
          hooks={{
            post: navigationHistoryPostHook,
          }}
          {i18n}
          {appLogo}
          {appName}
          {version}
        />
      </main>

      <!-- Panel -->
      <Panel
        side={panelState.side}
        floating={panelState.floating}
        backdrop={panelState.backdrop}
        opened={panelState.isOpen}
        onBackdropClick={() => closePanel()}
        class="overflow-y-auto"
      >
        <Navbar title={panelState.title}>
          {#snippet right()}
            <Link iconOnly onClick={() => closePanel()}>
              <Close />
            </Link>
          {/snippet}
        </Navbar>

        <!-- Dynamical content -->
        {#if panelState.contentSnippet}
          {@render panelState.contentSnippet()}
        {/if}
      </Panel>

      <!-- prettier-ignore -->
      <OnboardingWizard
        {i18n}
        {appLogo}
        appState={APP_FIRST_LAUNCH_STORAGE_VAL}
        makeCompleted={markFirstLaunchCompleted}
      />

      <!-- Articles Popup -->
      <Article {i18n} />

      <ExitToast {i18n} />

      <!-- Error toast init -->
      <ErrorHandlerToast {i18n} />

      <!-- Fixed bottom navigation -->
      <BottomTabbarNav {i18n} />
    </div>
  </Page>
</App>

<style>
  .app-wrapper {
    display: flex;
    flex-direction: column;

    height: 100dvh;

    overflow-y: auto;
  }
</style>
