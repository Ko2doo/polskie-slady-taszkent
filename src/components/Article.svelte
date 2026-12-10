<script>
  /**
   * A component with a dynamic router based on the article ID that opens a new screen.
   */
  import { Popup, Page, Navbar, NavbarBackLink, Block, Button } from "konsta/svelte";

  import { articlesMeta, isOnMap } from "@/data/articles";
  import { articlePopupState } from "@/lib/state/article.svelte";
  import { customPointsState } from "@/lib/state/customPointsState.svelte";
  import { errorToast } from "@/store/ui/errorToast";
  import { copyText } from "@/capacitor/services/clipboard";
  import { createLogger, IS_DEBUG } from "@/utils/debugMode";

  // Router
  import { goto } from "@mateothegreat/svelte5-router";

  import ArrowRightIcon from "@/lib/icons/ArrowRightIcon.svelte";
  import PhotoSlider from "@/components/CustomPoints/Photos/PhotoSlider.svelte";

  const articleLogger = createLogger("Article");

  let { i18n } = $props();

  /**
   * Normalized article for the popup.
   * Two sources: user-created points (customPointsState) and built-in articles (articlesMeta + translations).
   *
   * isHtml: built-in descriptions are trusted HTML from translations, user text is plain text
   * and must never be rendered as raw HTML.
   */
  const article = $derived.by(() => {
    const id = articlePopupState.id;

    if (!id) return null;

    const customPoint = customPointsState.getById(id);

    if (customPoint) {
      return {
        photos: customPoint.photos,
        photoSource: "custom",
        title: customPoint.title,
        text: customPoint.description,
        isHtml: false,
        coords: [customPoint.coords.lat, customPoint.coords.lng], // [lat, lon] like in articlesMeta
        isOnMap: true,
        showCoords: false,
      };
    }

    const meta = articlesMeta.find((a) => a.id === id);

    if (!meta) return null;

    return {
      // Empty entries (no photo yet for this place) are dropped, same shape for both sources
      photos: meta.photos.filter(Boolean),
      photoSource: "asset",
      title: $i18n.t(`articles:${meta.id}:title`),
      text: $i18n.t(`articles:${meta.id}:description`),
      isHtml: true,
      coords: meta.coords,
      isOnMap: isOnMap(meta),
      // Only burials: they are not on the map, so the coordinates are how a visitor finds the place
      showCoords: meta.category === "burials" && Boolean(meta.coords),
    };
  });

  /** "lat, lon" with every digit of the source data: never rounded, the burial coordinates are sensitive */
  const coordsText = $derived(article?.showCoords ? article.coords.join(", ") : "");

  async function copyCoords() {
    try {
      await copyText(coordsText);
      errorToast.info($i18n.t("ui:toasts:coordinatesCopied"));
    } catch (error) {
      IS_DEBUG && articleLogger.error("Copying the coordinates failed", error);
      errorToast.error($i18n.t("errors:coordinatesCopyFailed"), { scope: "Article" });
    }
  }

  function getToMap(coords) {
    const [lat, lon] = coords;
    const search = new URLSearchParams({
      lon: String(lon),
      lat: String(lat),
    });

    goto(`/?${search.toString()}`);
  }
</script>

<Popup opened={articlePopupState.isOpen}>
  <Page>
    <Navbar>
      {#snippet left()}
        <NavbarBackLink onClick={articlePopupState.close} aria-label={$i18n.t("ui:buttons:back")} />
      {/snippet}
    </Navbar>

    {#if article}
      <Block class="pb-safe-4 text-base leading-relaxed">
        {#if article.photos.length > 0}
          <!-- Keyed by the article id: PhotoSlider/PhotoViewer keep their own open/zoom state
               internally, and it must not survive a switch to a different article -->
          {#key articlePopupState.id}
            <PhotoSlider
              {i18n}
              photos={article.photos}
              source={article.photoSource}
              alt={article.title}
              class="h-60 w-full rounded-2xl object-cover"
            />
          {/key}
        {/if}

        <h1 class="mb-4 mt-6 text-bold text-2xl text-neutral-800 dark:text-neutral-300">
          {article.title}
        </h1>

        <p class="text-neutral-800 dark:text-neutral-300" class:whitespace-pre-line={!article.isHtml}>
          {#if article.isHtml}
            <!-- eslint-disable-next-line svelte/no-at-html-tags -- isHtml: our own translation markup, never user text -->
            {@html article.text}
          {:else}
            {article.text}
          {/if}
        </p>

        {#if article.showCoords}
          <button
            type="button"
            class="mt-6 block w-full rounded-xl bg-neutral-100 px-4 py-3 text-center text-[0.940rem] font-medium text-neutral-800 active:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:active:bg-neutral-700"
            onclick={copyCoords}
          >
            {coordsText}
          </button>
          <p class="mt-1 text-center text-sm text-neutral-500">{$i18n.t("ui:hints:copyCoordinates")}</p>
        {/if}

        {#if article.isOnMap}
          <Button
            small
            raised
            rounded
            class="k-color-brand-blue mt-4 ml-auto w-auto justify-between text-md"
            onClick={() => {
              articlePopupState.close();
              getToMap(article.coords);
            }}
          >
            <span> {$i18n.t("ui:buttons:toMaps")} </span>

            <ArrowRightIcon className="size-5" />
          </Button>
        {/if}
      </Block>
    {/if}
  </Page>
</Popup>
