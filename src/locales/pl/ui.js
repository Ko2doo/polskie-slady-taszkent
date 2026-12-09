// UI locales collection

export default {
  sidePanel: {
    handbook: {
      title: 'Filtry',
      filters: {
        layoutTitle: 'Styl wyświetlania',
        layoutGrid: 'Kafelki',
        layoutRows: 'Lista',
        categoryTitle: 'Kategorie',
        category: {
          all: 'Wszystkie',
          places: 'Miejsca',
          heroes: 'Bohaterowie',
          burials: 'Pochówki',
        },
      },
    },
    map: {
      title: 'Filtry',
      filters: {
        markersTitle: 'Znaczniki na mapie',
        all: 'Wszystkie',
        custom: 'Własne',
        historical: 'Historyczne',
      },
    },
  },
  navbar: {
    home: {
      title: 'Strona główna',
    },
    handbook: {
      title: 'Informator',
    },
    map: {
      title: 'Mapa',
      editMode: 'Tryb edycji mapy',
    },
    about: {
      title: 'O projekcie',
    },
    technicalInfo: {
      title: 'Informacje techniczne',
    },
    more: {
      title: 'Więcej...',
    },
    settings: {
      title: 'Ustawienia',
    },
  },
  searchbar: {
    cancel: 'Anuluj',
    placeholder: 'Szukaj',
  },
  buttons: {
    back: 'Powrót',
    skip: 'Pomiń',
    continue: 'Kontynuuj',
    enableNav: 'Włącz nawigację',
    allow: 'Zezwól',
    waiting: 'Oczekiwanie...',
    readMore: 'Szczegóły',
    langSwitcher: 'Język',
    toMaps: 'Pokaż na mapie',
    popupGetOtherMaps: 'Otwórz w Mapach Google',
    openSettings: 'Otwórz ustawienia',
  },
  hints: {
    enableGPSManually: 'Otwórz ustawienia urządzenia > Aplikacje > Polskie Slady > Uprawnienia > Lokalizacja',
    copyCoordinates: 'Dotknij, aby skopiować współrzędne',
  },
  toasts: {
    exitApp: 'Naciśnij „Wstecz” jeszcze raz, aby wyjść',
    errorScope: 'Moduł: {{scope}}',
    errorCode: 'Kod: {{code}}',
    coordinatesCopied: 'Współrzędne skopiowane',
  },
  dialogue: {
    hello: 'Halo, Świat!',
  },
  modalSheet: {
    nav: {
      title: 'Wybierz tryb nawigacji',
    },
  },
  dialog: {
    nav: {
      title: 'Zakończyć nawigację?',
      yes: 'Tak',
      no: 'Nie',
    },
    map: {
      newRoute: {
        title: 'Wyznaczyć nową trasę?',
        yes: 'Tak',
        no: 'Nie',
      },
    },
    onboarding: {
      step1Title: 'Witamy',
      step2Title: 'Dostęp do lokalizacji',
      welcomeDialog:
        'Odkryj polskie dziedzictwo w Uzbekistanie: biografie, miejsca pamięci oraz wygodną nawigację offline po Taszkencie.',
      welcomeDialogSubtitle: 'Wybierz preferowany język i motyw aplikacji.',
      step1Locales: 'Język interfejsu',
      step1Appearance: 'Wygląd',
      step2Info: 'Włącz nawigację',
      step2Msg: 'Aby wyznaczać trasy do miejsc historycznych, aplikacja potrzebuje dostępu do Twojej lokalizacji.',
      step2Warning: 'Twoje dane lokalizacyjne są używane wyłącznie do nawigacji i nie są udostępniane osobom trzecim.',
      step2Alert: 'Uprawnienie zostało odrzucone. Możesz włączyć je później w ustawieniach aplikacji.',
      step: 'Krok',
      stepOf: 'z',
      logoAlt: 'Logo aplikacji',
    },
  },
  map: {
    nav: {
      pointToPoint: 'Linijka',
      navigate: 'Nawigacja',
      loading: 'Ładowanie...',
      cancel: 'Anuluj',
      exit: 'Wyjście',
    },
    gps: {
      navigate: 'Nawigacja GPS',
      instruction: 'Dotknij mapy, aby wybrać cel',
      routing: 'Trasa z bieżącej lokalizacji',
      arrived: 'Dotarłeś!',
      newRoute: 'Nowa trasa',
      backInBounds: '✅ Wróciłeś do obszaru mapy. Nawigacja dostępna.',
    },
    infoPanel: {
      setRoutePoints: 'Ustaw punkty trasy',
      startProg: 'Pierwsze dotknięcie - punkt startowy',
      endProg: 'Drugie dotknięcie - cel',
      info: 'Informacje o trasie',
      calc: 'Obliczanie trasy...',
      routeCalculated: 'Czas obliczania trasy:',
      distance: 'km',
      walk: 'min pieszo',
      waypoints: 'punktów',
      iterations: 'iteracji',
      time: 'ms',
      clear: 'Wyczyść',
      footerInfo: 'Dotknij ponownie, aby utworzyć nową trasę',
    },
    userCustomPoints: {
      message: 'Witamy w trybie edycji mapy!',
      instruction: 'W tym trybie możesz dodawać własne znaczniki na mapie. Aby dodać znacznik, wystarczy kliknąć mapę.',
      dialogButton: 'Rozumiem',
    },
    mapEditor: {
      coords: 'Współrzędne: {{coords}}',
      modalTitleCreate: 'Tworzenie znacznika',
      modalTitleUpdates: 'Aktualizacja danych',
      title: 'Nazwa miejsca',
      titlePlaceholder: 'Wpisz nazwę miejsca',
      preview: 'Zdjęcie miejsca (otworzy się aparat)',
      description: 'Rozszerzony opis',
      descriptionPlaceholder: 'Wpisz opis',
      charCount: 'Znaków: {{count}} z {{max}}',
      photosTitle: 'Zdjęcia',
      photosHint: 'Do {{max}} zdjęć. Pierwsze zdjęcie zostanie okładką znacznika.',
      photosCount: 'Zdjęć: {{count}} z {{max}}',
      photosAdd: 'Dodaj zdjęcie',
      photosTake: 'Zrób zdjęcie',
      photosChoose: 'Wybierz z galerii',
      photosCover: 'Okładka',
      photosSetCover: 'Ustaw jako okładkę',
      photosRemove: 'Usuń zdjęcie',
      save: 'Zapisz',
      cancel: 'Anuluj',
      update: 'Zaktualizuj',
      deleteTitle: 'Usunąć znacznik?',
      deleteMessage: 'Znacznik i jego opis zostaną trwale usunięte.',
      delete: 'Usuń',
    },
  },
  photoViewer: {
    close: 'Zamknij podgląd zdjęcia',
  },
  settings: {
    translations: {
      title: 'Tłumaczenia',
      hint: 'Wybierz preferowany język. To ustawienie zostanie zapisane.',
    },
    appearance: {
      title: 'Wygląd',
      hint: 'Dostosuj wygląd aplikacji. Tryb automatyczny podąża za motywem systemowym.',
      darkMode: 'Ciemny motyw',
      followSystem: 'Zgodnie z systemem',
    },
    customPoints: {
      title: 'Moje znaczniki',
      hint: 'Zapisz swoje znaczniki do pliku lub przenieś je z innego urządzenia. Zdjęcia zostają na tym urządzeniu i nie trafiają do pliku.',
      export: 'Eksport',
      import: 'Import',
      shareTitle: 'Moje znaczniki — Polskie Ślady',
      shareDialogTitle: 'Zapisz lub wyślij plik znaczników',
      nothingToExport: 'Nie ma jeszcze znaczników do eksportu.',
      progress: {
        exporting: 'Przygotowujemy plik znaczników…',
        checking: 'Sprawdzamy plik…',
        importing: 'Importujemy znaczniki…',
      },
      importDialog: {
        title: 'Import znaczników',
        willAdd: 'Zostanie dodanych: {{count}}',
        willUpdate: 'Zostanie zaktualizowanych: {{count}}',
        unchanged: 'Bez zmian: {{count}}',
        photosKept: 'Zdjęcia i okładki zaktualizowanych znaczników zostaną zachowane.',
        confirm: 'Importuj',
        cancel: 'Anuluj',
      },
      nothingNew: 'W pliku nie ma nowych ani zaktualizowanych znaczników.',
      importDone: 'Import zakończony: dodano {{added}}, zaktualizowano {{updated}}, bez zmian {{unchanged}}.',
      importSkipped: 'Pominięto uszkodzone wpisy: {{skipped}}.',
    },
    permissions: {
      title: 'Uprawnienia',
      hint: 'Otwiera ustawienia uprawnień przyznanych aplikacji.',
    },
  },
  splash: {
    version: 'Wersja: {{version}}',
    logoAlt: 'Logo aplikacji',
  },
  more: {
    appVersion: 'Wersja aplikacji: {{version}}',
    poweredBy: 'Zrobione w',
    logoAlt: 'Logo projektu',
    menuListItem: {
      settingsTitle: 'Ustawienia',
      aboutTitle: 'O projekcie',
      technicalInfoTitle: 'Informacje techniczne',
    },
  },
};
