/**
 * Meta from articles (id, coords, category and etc.)
 *
 * [latitude, longitude] coordinates style.
 * `onMap: false` keeps an article that has coordinates off the map (the burials outside Tashkent):
 * it is only in the handbook, and its coordinates are shown in the article for copying.
 */

export const articlesMeta = [
  {
    id: 'l01',
    photos: [''],
    coords: [41.337688173216435, 69.29593098211146],
    category: 'places',
  },
  {
    id: 'l02',
    photos: ['previews/l02.webp'],
    coords: [41.287680264418455, 69.25409610446309],
    category: 'places',
  },
  {
    id: 'l03',
    photos: ['previews/l03.webp'],
    coords: [41.31168808711693, 69.26940147147272],
    category: 'heroes',
  },
  {
    id: 'l04',
    photos: ['previews/l04.webp'],
    coords: [41.326143501539164, 69.24361174301087],
    category: 'heroes',
  },
  {
    id: 'l05',
    photos: ['previews/l05.webp'],
    coords: [41.31224225740169, 69.28147571838144],
    category: 'heroes',
  },
  {
    id: 'l06',
    photos: [''],
    coords: [41.31040573145722, 69.27749825527822],
    category: 'heroes',
  },
  {
    id: 'l07',
    photos: ['previews/l07.webp'],
    coords: [41.3096473510466, 69.27983234020903],
    category: 'places',
  },
  {
    id: 'l08',
    photos: ['previews/l08.webp'],
    coords: [41.29088247702061, 69.27883659437352],
    category: 'heroes',
  },
  {
    id: 'l09',
    photos: ['previews/l09.webp'],
    coords: [41.30116295079216, 69.28228518613987],
    category: 'heroes',
  },
  {
    id: 'l10',
    photos: ['previews/l10.webp'],
    coords: [41.316817396668355, 69.29972958713174],
    category: 'heroes',
  },
  {
    id: 'l11',
    photos: ['previews/l11.webp'],
    coords: [41.31505221042553, 69.29487368907037],
    category: 'heroes',
  },
  {
    id: 'l12',
    photos: ['previews/l12.webp'],
    coords: [41.30665688256564, 69.29648497998542],
    category: 'places',
  },
  {
    id: 'l13',
    photos: ['previews/l13.webp'],
    coords: [41.305767279165686, 69.29594175328087],
    category: 'places',
  },
  {
    id: 'b01',
    photos: [''],
    coords: [41.121301360675986, 69.0612474703782],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b02',
    photos: [''],
    coords: [40.97418466456624, 68.84090419318376],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b03',
    photos: [''],
    coords: [40.96437348317967, 68.84647293248744],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b04',
    photos: [''],
    coords: [38.81666664441201, 65.64995708411526],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b05',
    photos: [''],
    coords: [39.03656538491398, 66.57843658144093],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b06',
    photos: [''],
    coords: [38.189289596288845, 66.44199508149124],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b07',
    photos: [''],
    coords: [38.60158261050672, 66.28217035556024],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b08',
    photos: [''],
    coords: [38.81577909866934, 65.77418505956932],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b09',
    photos: [''],
    coords: [39.115046098806516, 66.86297919065413],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b10',
    photos: [''],
    coords: [39.0669798277721, 66.8348150212767],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b11',
    photos: [''],
    coords: [38.97750436945025, 66.68616466622845],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b12',
    photos: [''],
    coords: [40.12926846265176, 65.36599936873885],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b13',
    photos: [''],
    coords: [40.074319373986675, 65.3859001766038],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b14',
    photos: [''],
    coords: [40.28644553321974, 65.13502612292329],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b15',
    photos: [''],
    coords: [40.07565474051284, 65.42340826017754],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b16',
    photos: [''],
    coords: [40.462649016376055, 71.72241930782124],
    category: 'burials',
    onMap: false,
  },
  {
    id: 'b17',
    photos: [''],
    coords: [40.47714133004898, 71.76352770784098],
    category: 'burials',
    onMap: false,
  },
];

/**
 * Whether an article is shown on the map: it has coordinates and is not marked `onMap: false`.
 * @param {{ coords?: number[], onMap?: boolean }} meta - an entry of `articlesMeta`
 * @returns {boolean} true when the article gets a marker and a "show on map" button
 */
export function isOnMap(meta) {
  return Boolean(meta.coords) && meta.onMap !== false;
}
