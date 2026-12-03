## [ ] 2026-12-03 17:12 — Миграция на Capacitor 9 (Android и iOS)

Переход с Capacitor 8 на 9 по https://capacitorjs.com/docs/updating/9-0. Заодно закрывает два предупреждения Play Console для релиза v1.2.0: «Оптимизация DEX-кода ниже порога» (обфускация 1 %, лечится R8) и устаревшие API edge-to-edge (`setStatusBarColor` и др. из material и ioncameralib в `@capacitor/camera`). Код и конфиг Android и iOS готовы, но ни одна нативная сборка пока не запускалась (в SDK нет `android-37`, на Linux нет Xcode); `capacitor-native-settings` остаётся на 8.2.0 (версии 9 нет), его совместимость с AGP 9 и SPM проверит только сборка.

### Этапы
- [x] Шаг 1: `@capacitor/*` до 9.0.0 / 9.0.2 в `package.json`, тесты и lint зелёные
- [x] Шаг 2: Android-нативка — `variables.gradle` (minSdk 26, SDK 37), AGP 9.4.1, Gradle 9.8.2, R8 (`minifyEnabled true`), убран Cordova-модуль, `EdgeToEdge.enable` в `MainActivity`
- [x] Шаг 3: `SplashScreen.launchFadeOutDuration: 200` в `capacitor.config.json`
- [x] `gradle-wrapper.jar` обновлён через `./gradlew wrapper`
- [x] Сборка debug (`assembleDebug`, Gradle 9.8.2, AGP 9.4.1) проходит, `capacitor-native-settings` собирается под AGP 9
- [x] Сборка `assembleRelease` с R8 проходит без ошибок «Missing class» и предупреждений keep-правил
- [ ] Сборка `bundleRelease` (AAB для Play) с подписью
- [x] Release с R8 на устройстве: ничего не ломается, keep-правила не понадобились
- [x] Устройство (release APK): шапка и таббар в порядке при SystemBars `native`, сплэш, камера и редактор фото, экспорт и импорт точек, открытие настроек, фон и поворот
- [ ] GPS-навигация (маршрут, пересчёт, прибытие) под `@capacitor/geolocation` 9 не проверена: владелец вне Ташкента; геолокация в целом работает (линейка), риск низкий, не блокирует релиз
- [ ] Play Console: посмотреть в каталоге устройств, сколько пользователей теряет `minSdk` 26 (Android 7.0 и 7.1 больше не поддерживаются)
- [x] Устаревшие генерируемые папки `android/capacitor-cordova-android-plugins/` и `ios/capacitor-cordova-ios-plugins/` удалены владельцем (обе в `.gitignore`, `cap sync` пересоздаст их при появлении Cordova-плагина)
- [ ] Новый релиз в Play (версию и тег выпускает владелец через `scripts/release.mjs`): предупреждения про DEX-оптимизацию и edge-to-edge исчезли, статистика Play обновляется не сразу
- [x] iOS, всё что возможно без Xcode: deployment target 16.0, SwiftUI-вход (`App.swift`, `CapacitorView.swift`, `SceneDelegate.swift`, `AppDelegate.swift` как adaptor), `Info.plist` (scene manifest, без `UIMainStoryboardFile` и `CAPACITOR_DEBUG`), удалены `Main.storyboard` и `debug.xcconfig`, `Package.swift` на локальный `capacitor-ios`, `Package.resolved` в `.gitignore`, `npx cap sync ios`
- [ ] iOS-мейнтейнер (Mac, Xcode 27+): `git pull`, `npm ci`, `npm run build`, `npx cap sync ios`, открыть `ios/App/App.xcodeproj`. Нативная часть (`Package.swift`, Swift-файлы, `Info.plist`, pbxproj) уже сгенерирована и закоммичена; `build` и `sync` нужны только чтобы положить веб-ассеты в `ios/App/App/public` и `capacitor.config.json` (оба в `.gitignore`), а не чтобы чинить нативку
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
