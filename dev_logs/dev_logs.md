## [ ] 2026-12-09 19:00 — Миграция на Capacitor 9 (Android и iOS)

Переход с Capacitor 8 на 9 по https://capacitorjs.com/docs/updating/9-0. Заодно закрывает два предупреждения Play Console для релиза v1.2.0: «Оптимизация DEX-кода ниже порога» (обфускация 1 %, лечится R8) и устаревшие API edge-to-edge (`setStatusBarColor` и др. из material и ioncameralib в `@capacitor/camera`). Android проверен: debug и release (R8) собираются, release APK работает на устройстве; миграция закоммичена в ветке `migrate_capacitor_8_to_9`. iOS собран не был (нужен Mac с Xcode 27+), `capacitor-native-settings` остаётся на 8.2.0 (версии 9 нет) и на iOS не проверен.

### Этапы
- [x] Шаг 1: `@capacitor/*` до 9.0.0 / 9.0.2 в `package.json`, тесты и lint зелёные
- [x] Шаг 2: Android-нативка — `variables.gradle` (minSdk 26, SDK 37), AGP 9.4.1, Gradle 9.8.2, R8 (`minifyEnabled true`), убран Cordova-модуль, `EdgeToEdge.enable` в `MainActivity`
- [x] Шаг 3: `SplashScreen.launchFadeOutDuration: 200` в `capacitor.config.json`
- [x] `gradle-wrapper.jar` обновлён через `./gradlew wrapper`
- [x] Сборка debug (`assembleDebug`, Gradle 9.8.2, AGP 9.4.1) проходит, `capacitor-native-settings` собирается под AGP 9
- [x] Сборка `assembleRelease` с R8 проходит без ошибок «Missing class» и предупреждений keep-правил
- [x] Сборка `bundleRelease` (AAB для Play) с подписью: `build:all` для `1.3.0-rc.1` (versionCode 16) проходит, AAB 35 МБ подписан, R8-mapping внутри бандла, в отчёте Gradle только известные предупреждения AGP и `capacitor-native-settings`
- [x] Release с R8 на устройстве: ничего не ломается, keep-правила не понадобились
- [x] Устройство (release APK): шапка и таббар в порядке при SystemBars `native`, сплэш, камера и редактор фото, экспорт и импорт точек, открытие настроек, фон и поворот
- [ ] GPS-навигация (маршрут, пересчёт, прибытие) под `@capacitor/geolocation` 9 не проверена: владелец вне Ташкента; геолокация в целом работает (линейка), риск низкий, не блокирует релиз
- [x] Устаревшие генерируемые папки `android/capacitor-cordova-android-plugins/` и `ios/capacitor-cordova-ios-plugins/` удалены владельцем (обе в `.gitignore`, `cap sync` пересоздаст их при появлении Cordova-плагина)
- [x] Ветка `migrate_capacitor_8_to_9` влита в `features` владельцем
- [x] PR `features` → `master` merge-коммитом после зелёного CI, тег `v1.3.0-rc.1` поставлен
- [ ] Релиз в Play: RC `1.3.0-rc.1` загружен и отправлен на проверку, установлен на устройство; финальный релиз после проверки GPS (правка языка карты готова, в рабочем дереве); предупреждения про DEX и edge-to-edge должны исчезнуть, статистика Play обновляется не сразу
- [x] `@capacitor/*` обновлены до 9.1.1 (релизы просмотрены: ломающих изменений нет); `npx cap sync` перевёл `ios/App/CapApp-SPM/Package.swift` на `symlinks/capacitor-ios` (SPM-идентичность из 9.1.1), папка `ios/App/CapApp-SPM/symlinks/` с относительной ссылкой на `node_modules/@capacitor/ios` отслеживается в git
- [x] iOS, всё что возможно без Xcode: deployment target 16.0, SwiftUI-вход (`App.swift`, `CapacitorView.swift`, `SceneDelegate.swift`, `AppDelegate.swift` как adaptor), `Info.plist` (scene manifest, без `UIMainStoryboardFile` и `CAPACITOR_DEBUG`), удалены `Main.storyboard` и `debug.xcconfig`, `Package.swift` на локальный `capacitor-ios`, `Package.resolved` в `.gitignore`, `npx cap sync ios`
- [ ] iOS-мейнтейнер (Mac, Xcode 27+): `git pull`, `npm ci`, `npm run build`, `npx cap sync ios`, открыть `ios/App/App.xcodeproj`. Нативная часть (`Package.swift`, Swift-файлы, `Info.plist`, pbxproj) уже сгенерирована и закоммичена; `build` и `sync` нужны только чтобы положить веб-ассеты в `ios/App/App/public` и `capacitor.config.json` (оба в `.gitignore`), а не чтобы чинить нативку; `Package.swift` теперь ссылается на `symlinks/capacitor-ios` (Capacitor 9.1.1), ссылку пересоздаёт `cap sync`
- [ ] iOS-мейнтейнер: дождаться разрешения SPM-пакетов (первая сборка дольше, Capacitor собирается из `node_modules`; при ошибке резолва — File → Packages → Reset Package Caches), собрать на симуляторе и на устройстве без ошибок вроде duplicate entry point
- [ ] iOS-мейнтейнер: проверить запуск, карту, сворачивание и возврат из фона, поворот экрана, геолокацию, камеру и фото, share своих точек, открытие настроек (`capacitor-native-settings` собран под Capacitor 8, предупреждение при sync нормально, но на iOS не проверен)
- [ ] iOS-мейнтейнер: Archive и загрузка в App Store Connect; если Xcode предложит обновить настройки проекта до рекомендуемых — принять и сообщить

### Инструкция для iOS-мейнтейнера
Мигрировали на Capacitor 9, iOS-часть в репозитории уже готова, нужна только сборка и загрузка. Нужен Mac с Xcode 27+.
1. `git pull`, затем `npm ci`, `npm run build`, `npx cap sync ios`. Нативные файлы iOS в репозитории уже готовы, эти команды только кладут в проект собранный веб-код (он не хранится в git); `git status` после них должен остаться чистым.
2. Открыть `ios/App/App.xcodeproj`. Первая сборка дольше обычного: Capacitor теперь собирается из `node_modules`. Если Xcode не может разрешить пакеты — File → Packages → Reset Package Caches.
3. Собрать на симуляторе и на устройстве. Если Xcode предложит обновить настройки проекта до рекомендуемых — принять и написать об этом.
4. Быстро проверить: запуск, карта, сворачивание и возврат из фона, поворот, геолокация, камера и фото, экспорт своих точек (share sheet), кнопка открытия настроек.
5. Archive и загрузка в App Store Connect.
Если что-то упадёт — прислать текст ошибки сборки целиком.

## [ ] 2026-12-03 19:51 — Чистка Android-сборки после миграции на Capacitor 9

Необязательные мелочи, всплывшие при миграции; не блокируют релиз и не часть самой миграции. Делать отдельными шагами, после стабильного релиза.

### Этапы
- [x] Убран устаревший `armeabi` из `abiFilters` в `android/app/build.gradle` (Gradle предупреждает «no .so files for armeabi»)
- [x] Источник предупреждений Gradle найден через `--warning-mode all`; наш `signingConfig signingConfigs.release` исправлен на `signingConfig = signingConfigs.release`, предупреждение ушло (проверено `assembleRelease`)
- [x] `build:all` в конце вызывает `gradle:daemon:stop` (`./gradlew --stop`): демон Gradle больше не висит в памяти (~2 ГБ) после сборки
- [ ] Остались два чужих предупреждения: `capacitor-native-settings` (неявный lookup свойств родителя, упадёт в Gradle 10 — ждать новую версию плагина, на Capacitor 9 её пока нет) и `Configuration.setVisible` из AGP (Gradle 11, уйдёт с обновлением AGP)
- [ ] Позже: поднять AGP выше 9.4.1 (Android Studio предлагает) и принять миграцию на Gradle Daemon toolchain отдельным шагом с проверкой `assembleDebug`, `assembleRelease` (R8) и `bundleRelease`. Пины AGP 9.4.1 в `build.gradle` плагинов Capacitor не жёсткий предел (`capacitor-native-settings` с пином 8.13.0 собирается под 9.4.1); отложено, чтобы не смешивать с миграцией на Capacitor 9

## [ ] 2026-12-09 19:00 — Проверка на устройстве после обновления зависимостей

Обновления (maplibre-gl 6.21, konsta 5.6, svelte 5.60.2, i18next 27.2.11, vite 8.4.2, @capacitor/* 9.1.1) прошли тесты, lint и сборку, но на реальном устройстве не проверены. Отдельно открыто решение по `npm audit` (4 уязвимости в транзитивных `cross-spawn`, `glob`, `minimatch`, только dev-тулинг) — `npm audit fix` не запускался.

### Этапы
- [ ] Android: карта — клики по точкам, границы `setMaxBounds`, вращение и инерция (maplibre 6.18–6.20 поменял `setMaxBounds` и инерцию вращения)
- [ ] Android: смена языка (фикс языка карты в онбординге подтверждён владельцем), экраны «О приложении» и «Технические сведения» (`returnObjects`), плюрали (i18next 27)
- [ ] Android: DOM кнопок и ссылок Konsta 5.6 (a11y-правка `role`/`tabindex`)
- [x] Размер бандла: JS вырос на ~20 КБ (gzip ~11 КБ) после партии B — владелец счёл приемлемым
- [ ] iOS-мейнтейнеру: фиксы maplibre для iOS (клики после `preventDefault`, iOS 15)
- [ ] Решить про `npm audit fix` (отдельным шагом, после проверки)

## [ ] 2026-12-03 20:07 — Обвязка (harness): правки по аудиту (низкий приоритет)

Неточности и избыточность документации, найденные аудитом. Делать после кодовых правок и тестов.

### Этапы
- [ ] `CLAUDE.md` (Quick orientation) говорит про `it.fails` и `BUGS.md`, хотя их сейчас нет: переформулировать
- [ ] `repository-layout.md`, «Key scripts»: добавить `build:sync:ios` и `build:copy:ios`
- [ ] `swiperAction` вынесен из `utils/` в `components/CustomPoints/Photos/`: проверить, нужно ли ещё уточнять правило про `utils/` («dependency-free»)
- [ ] Зафиксировать в `performance.md`, что экраны импортируются статически намеренно (причина: кнопка «назад» на Android и подсветка активной ссылки)
- [ ] Убрать избыточное дублирование запрета commit/push/release (`CLAUDE.md` правило 2, `git-workflow.md`, `CONTRIBUTING.md`): оставить один дом и ссылки
- [ ] Сократить контекст, грузимый на старте (~900 строк): вынести процедуру Bug log из `testing.md` и раздел про release/tag messages из `git-workflow.md` в path-scoped файлы
- [ ] У билдеров в шапке блок «Usage» вместо тега `@example`: привести правило и код к одному виду

## [ ] 2026-12-09 19:00 — Кнопка закрытия в PhotoViewer плохо нажимается на телефоне

Тап по краям кнопки не срабатывал, работало только по иконке. Вероятная причина: верх кнопки попадал в зону статус-бара при edge-to-edge (`z-index` ни при чём: `.swiper` имеет `z-index: 1`, кнопка `z-10`). Владелец правит вёрстку в `PhotoViewer.svelte` (сейчас `top-safe-6`, `size-12`).

### Этапы
- [x] Диагностика по вёрстке, причина — отступ от статус-бара
- [ ] Проверить на устройстве, что кнопка нажимается по всей площади
- [ ] Просмотреть другие оверлеи на жёсткие отступы сверху без `top-safe-*` (edge-to-edge)
