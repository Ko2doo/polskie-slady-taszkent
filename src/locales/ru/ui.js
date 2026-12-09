// UI locales collection

export default {
  sidePanel: {
    handbook: {
      title: 'Фильтры',
      filters: {
        layoutTitle: 'Стиль отображения',
        layoutGrid: 'Плиткой',
        layoutRows: 'Списком',
        categoryTitle: 'Категории',
        category: {
          all: 'Все',
          places: 'Места',
          heroes: 'Герои',
          burials: 'Захоронения',
        },
      },
    },
    map: {
      title: 'Фильтры',
      filters: {
        markersTitle: 'Метки на карте',
        all: 'Все',
        custom: 'Пользовательские',
        historical: 'Исторические',
      },
    },
  },
  navbar: {
    home: {
      title: 'Главная',
    },
    handbook: {
      title: 'Справочник',
    },
    map: {
      title: 'Карта',
      editMode: 'Режим редактирования карты',
    },
    about: {
      title: 'О проекте',
    },
    technicalInfo: {
      title: 'Техническая информация',
    },
    more: {
      title: 'Ещё...',
    },
    settings: {
      title: 'Настройки',
    },
  },
  searchbar: {
    cancel: 'Отмена',
    placeholder: 'Поиск',
  },
  buttons: {
    back: 'Назад',
    skip: 'Пропустить',
    continue: 'Продолжить',
    enableNav: 'Включить навигацию',
    allow: 'Разрешить',
    waiting: 'Ожидание...',
    readMore: 'Подробнее',
    langSwitcher: 'Язык',
    toMaps: 'Показать на карте',
    popupGetOtherMaps: 'Открыть в Google Maps',
    openSettings: 'Открыть настройки',
  },
  hints: {
    enableGPSManually: 'Откройте настройки устройства > Приложения > Polskie Slady > Разрешения > Местоположение',
    copyCoordinates: 'Нажмите, чтобы скопировать координаты',
  },
  toasts: {
    exitApp: 'Нажмите назад ещё раз чтобы выйти',
    errorScope: 'Модуль: {{scope}}',
    errorCode: 'Код: {{code}}',
    coordinatesCopied: 'Координаты скопированы',
  },
  dialogue: {
    hello: 'Привет, Мир!',
  },
  modalSheet: {
    nav: {
      title: 'Выберите режим навигации',
    },
  },
  dialog: {
    nav: {
      title: 'Завершить навигацию?',
      yes: 'Да',
      no: 'Нет',
    },
    map: {
      newRoute: {
        title: 'Построить новый маршрут?',
        yes: 'Да',
        no: 'Нет',
      },
    },
    onboarding: {
      step1Title: 'Добро пожаловать',
      step2Title: 'Доступ к местоположению',
      welcomeDialog:
        'Откройте польское наследие в Узбекистане: биографии, памятные места и удобная оффлайн-навигация по Ташкенту.',
      welcomeDialogSubtitle: 'Выберите удобный язык и тему оформления.',
      step1Locales: 'Язык интерфейса',
      step1Appearance: 'Оформление',
      step2Info: 'Включите навигацию',
      step2Msg: 'Для построения маршрутов к историческим местам приложению необходим доступ к вашему местоположению.',
      step2Warning: 'Ваши геоданные используются только для навигации и не передаются третьим лицам.',
      step2Alert: 'Разрешение отклонено. Вы можете включить его позже в настройках приложения.',
      step: 'Шаг',
      stepOf: 'из',
      logoAlt: 'Логотип приложения',
    },
  },
  map: {
    nav: {
      pointToPoint: 'Линейка',
      navigate: 'Навигация',
      loading: 'Загрузка...',
      cancel: 'Отмена',
      exit: 'Выйти',
    },
    gps: {
      navigate: 'Навигация с GPS',
      instruction: 'Нажмите на карту, чтобы выбрать пункт назначения',
      routing: 'Маршрут от текущего местоположения',
      arrived: 'Вы прибыли!',
      newRoute: 'Новый маршрут',
      backInBounds: '✅ Вы снова в зоне карты. Навигация доступна.',
    },
    infoPanel: {
      setRoutePoints: 'Установите точки маршрута',
      startProg: 'Первый клик - начальная точка',
      endProg: 'Второй клик - конечная точка',
      info: 'Информация о маршруте',
      calc: 'Расчёт маршрута...',
      routeCalculated: 'Маршрут рассчитан за:',
      distance: 'км',
      walk: 'мин пешком',
      waypoints: 'точек',
      iterations: 'итераций',
      time: 'мс',
      clear: 'Очистить',
      footerInfo: 'Нажмите снова, чтобы построить новый маршрут',
    },
    userCustomPoints: {
      message: 'Добро пожаловать в режим редактирования карты!',
      instruction:
        'В этом режиме вы можете создавать собственные метки на карте. Чтобы добавить метку просто кликните на карту.',
      dialogButton: 'Понятно',
    },
    mapEditor: {
      coords: 'Координаты: {{coords}}',
      modalTitleCreate: 'Создание метки',
      modalTitleUpdates: 'Обновить данные',
      title: 'Название локации',
      titlePlaceholder: 'Введите название локации',
      preview: 'Фото локации (откроется камера)',
      description: 'Расширенное описание',
      descriptionPlaceholder: 'Введите описание',
      charCount: 'Символов: {{count}} из {{max}}',
      photosTitle: 'Фотографии',
      photosHint: 'До {{max}} фото. Первое фото станет обложкой метки.',
      photosCount: 'Фото: {{count}} из {{max}}',
      photosAdd: 'Добавить фото',
      photosTake: 'Сделать фото',
      photosChoose: 'Выбрать из галереи',
      photosCover: 'Обложка',
      photosSetCover: 'Сделать обложкой',
      photosRemove: 'Удалить фото',
      save: 'Сохранить',
      cancel: 'Отмена',
      update: 'Обновить',
      deleteTitle: 'Удалить метку?',
      deleteMessage: 'Метка и её описание будут удалены без возможности восстановления.',
      delete: 'Удалить',
    },
  },
  photoViewer: {
    close: 'Закрыть просмотр фото',
  },
  settings: {
    translations: {
      title: 'Переводы',
      hint: 'Выберите предпочитаемый язык. Этот параметр будет сохранён.',
    },
    appearance: {
      title: 'Внешний вид',
      hint: 'Настройте внешний вид приложения. Автоматический режим следует за системной темой.',
      darkMode: 'Тёмная тема',
      followSystem: 'Следовать системе',
    },
    customPoints: {
      title: 'Мои метки',
      hint: 'Сохраните свои метки в файл или перенесите их с другого устройства. Фото остаются на этом устройстве и в файл не попадают.',
      export: 'Экспорт',
      import: 'Импорт',
      shareTitle: 'Мои метки — Polskie Ślady',
      shareDialogTitle: 'Сохранить или отправить файл меток',
      nothingToExport: 'Пока нет меток для экспорта.',
      progress: {
        exporting: 'Готовим файл меток…',
        checking: 'Проверяем файл…',
        importing: 'Импортируем метки…',
      },
      importDialog: {
        title: 'Импорт меток',
        willAdd: 'Будет добавлено: {{count}}',
        willUpdate: 'Будет обновлено: {{count}}',
        unchanged: 'Без изменений: {{count}}',
        photosKept: 'Фото и обложки обновлённых меток сохранятся.',
        confirm: 'Импортировать',
        cancel: 'Отмена',
      },
      nothingNew: 'В файле нет новых или обновлённых меток.',
      importDone: 'Импорт завершён: добавлено {{added}}, обновлено {{updated}}, без изменений {{unchanged}}.',
      importSkipped: 'Пропущено повреждённых записей: {{skipped}}.',
    },
    permissions: {
      title: 'Разрешения',
      hint: 'Открывает настройки разрешений выданных приложению.',
    },
  },
  splash: {
    version: 'Версия: {{version}}',
    logoAlt: 'Логотип приложения',
  },
  more: {
    appVersion: 'Версия приложения: {{version}}',
    poweredBy: 'Сделано на',
    logoAlt: 'Логотип проекта',
    menuListItem: {
      settingsTitle: 'Настройки',
      aboutTitle: 'О проекте',
      technicalInfoTitle: 'Техническая информация',
    },
  },
};
