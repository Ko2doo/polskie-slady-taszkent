<script>
  // Svelte
  import { onMount } from "svelte";

  // Screens of the app lifecycle: the splash while it starts, the shell once it is ready
  import AppSplash from "@/app/AppSplash.svelte";
  import AppShell from "@/app/AppShell.svelte";

  // Capacitor
  import { initBackButtonHandler } from "@/capacitor/backButton";
  import { errorToast } from "@/store/ui/errorToast";

  // i18Next
  import { i18nStores } from "@/capacitor/services/i18n";
  const { i18n } = i18nStores;

  // Store imports
  import { initFirstLaunch } from "@/store/appStartInitialize";

  // States import
  import { customPointsState, initCustomPointsPersistence } from "@/lib/state/customPointsState.svelte";

  // App ready state
  let APP_READY = $state(false);
  let { appName = "", version = "", appLogo } = $props();

  // Problems of the custom points storage (newer data, unreadable or damaged files, failed saves)
  $effect(() => {
    if (customPointsState.notices.length === 0) return;

    customPointsState.takeNotices().forEach((code) => {
      const message = $i18n.t(`errors:customPoints${code}`);

      if (code === "StoreSaveFailed") errorToast.error(message);
      else errorToast.warn(message);
    });
  });

  // On mount svelte initialization
  onMount(async () => {
    await initFirstLaunch(); // waiting Capacitor Preferences
    initBackButtonHandler();
    initCustomPointsPersistence();
    APP_READY = true;
  });
</script>

{#if !APP_READY}
  <AppSplash {i18n} {appName} {version} {appLogo} />
{:else}
  <AppShell {i18n} {appName} {version} {appLogo} />
{/if}
