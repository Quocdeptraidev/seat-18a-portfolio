(function () {
  var THEME_KEY = 'seat18a:time-of-day';
  var LOCALE_KEY = 'seat18a:locale';
  var DAY = 'day';
  var NIGHT = 'night';
  var DAY_COLOR = '#E8DFCF';
  var NIGHT_COLOR = '#0E141B';

  var theme = DAY;
  var locale = 'vi';

  try {
    var savedTheme = window.localStorage.getItem(THEME_KEY);
    if (savedTheme === DAY || savedTheme === NIGHT) {
      theme = savedTheme;
    }

    var savedLocale = window.localStorage.getItem(LOCALE_KEY);
    if (savedLocale === 'vi' || savedLocale === 'en') {
      locale = savedLocale;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = locale;

  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === NIGHT ? NIGHT_COLOR : DAY_COLOR);
  }
})();
