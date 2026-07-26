// =====================================
// YANDEX GAMES SDK — интеграция
// =====================================
// Здесь и только здесь мы трогаем ysdk,
// чтобы остальной код игры не зависел
// от того, запущена игра на Яндекс Играх
// или открыта просто как локальный файл.

window.ysdk = null;
window.ysdkReady = false;

function initYandexSDK() {
    // Если SDK не подгрузился (например, тестируем локально
    // без интернета к Яндексу) — просто работаем без рекламы.
    if (typeof YaGames === "undefined") {
        console.warn("Yandex SDK не найден — работаем в офлайн/локальном режиме.");
        return;
    }

    YaGames.init().then((ysdk) => {
        window.ysdk = ysdk;
        window.ysdkReady = true;

        // Обязательно сообщаем платформе, что игра прогрузилась —
        // иначе Яндекс будет бесконечно держать экран загрузки
        // и это портит статистику игры.
        if (ysdk.features && ysdk.features.LoadingAPI) {
            ysdk.features.LoadingAPI.ready();
        }

        console.info("Yandex SDK инициализирован.");

        showStickyBanner();
    }).catch((err) => {
        console.error("Ошибка инициализации Yandex SDK:", err);
    });
}

// -------------------------------------
// Липкий баннер (sticky banner)
// Показывается платформой сама по себе,
// игра только просит его показать/скрыть.
// По умолчанию он и так появляется сам
// при старте игры — но если в консоли
// включена опция "Использовать API для
// показа sticky-баннера", без этого вызова
// он не появится, поэтому вызываем явно.
// -------------------------------------
function showStickyBanner() {
    if (!window.ysdk || !window.ysdk.adv) return;

    window.ysdk.adv.getBannerAdvStatus().then(({ stickyAdvIsShowing, reason }) => {
        if (stickyAdvIsShowing) return; // уже показан — ничего не делаем

        if (reason === "ADV_IS_NOT_CONNECTED") {
            // Sticky-баннеры не включены в консоли разработчика —
            // это не ошибка, просто нужно включить их в настройках игры.
            console.warn("Sticky-баннер не подключен в консоли разработчика.");
            return;
        }

        window.ysdk.adv.showBannerAdv();
    }).catch((err) => {
        console.error("Ошибка получения статуса sticky-баннера:", err);
    });
}
// -------------------------------------
// Реклама с вознаграждением (rewarded)
// Используем её там, где игрок сам жмёт
// кнопку и ЖДЁТ награду — это честная
// и самая доходная реклама в Яндекс Играх.
//
// onReward вызывается ТОЛЬКО если ролик
// реально досмотрен до конца.
// -------------------------------------
function showRewardedAd(onReward, onSkippedOrError) {
    if (!window.ysdkReady || !window.ysdk.adv) {
        // SDK недоступен (локальный тест) — не блокируем игрока,
        // просто выдаём награду сразу, чтобы можно было тестировать.
        console.warn("Rewarded ad недоступна локально — выдаём награду напрямую.");
        onReward();
        return;
    }

    window.ysdk.adv.showRewardedVideo({
        callbacks: {
            onOpen: () => {
                // На этом моменте обязательно приглушаем звук/музыку игры
                const music = document.getElementById("music");
                if (music) music.dataset.wasPlaying = !music.paused;
                if (music) music.pause();
            },
            onRewarded: () => {
                onReward();
            },
            onClose: () => {
                const music = document.getElementById("music");
                if (music && music.dataset.wasPlaying === "true") music.play();
            },
            onError: (error) => {
                console.error("Ошибка показа rewarded-рекламы:", error);
                if (onSkippedOrError) onSkippedOrError();
            }
        }
    });
}

// -------------------------------------
// Полноэкранная реклама (interstitial)
// Показываем ТОЛЬКО в естественных паузах
// геймплея (например, между боссами),
// а не во время активного тапанья по боссу —
// иначе Яндекс считает это рекламным фродом
// и снижает доход.
// -------------------------------------
let interstitialCounter = 0;
const INTERSTITIAL_EVERY_N_BOSSES = 3; // каждый 3-й побеждённый босс

function maybeShowInterstitialAd() {
    interstitialCounter++;

    if (interstitialCounter < INTERSTITIAL_EVERY_N_BOSSES) return;
    interstitialCounter = 0;

    if (!window.ysdkReady || !window.ysdk.adv) return;

    window.ysdk.adv.showFullscreenAdv({
        callbacks: {
            onClose: () => {},
            onError: (error) => console.error("Ошибка показа fullscreen-рекламы:", error)
        }
    });
}

document.addEventListener("DOMContentLoaded", initYandexSDK);

// Отключаем контекстное меню браузера (правый клик / долгий тап) —
// иначе на мобильных долгий тап по боссу открывает системное меню
// "Сохранить изображение" вместо нанесения урона, а на десктопе
// правый клик по игровому полю выглядит как баг.
document.addEventListener("contextmenu", (e) => e.preventDefault());
