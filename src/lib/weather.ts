export type WeatherCondition =
  | 'clear'
  | 'mainlyClear'
  | 'partlyCloudy'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'lightRain'
  | 'moderateRain'
  | 'heavyRain'
  | 'rainShowers'
  | 'snowShowers'
  | 'snow'
  | 'thunderstorm';

export const forecastUrl = "https://www.knmi.nl/nederland-nu/weer/verwachtingen";

export const forecastCopy = {
  "nl": {
    "link": "KNMI-weersverwachting voor Nederland",
    "intro": "Bekijk vóór uw bezoek de officiële weersverwachting en eventuele waarschuwingen.",
    "privacy": "Deze website haalt geen weergegevens automatisch op. Voor de externe link geldt het privacybeleid van de bestemmingswebsite."
  },
  "en": {
    "link": "KNMI weather forecast for the Netherlands",
    "intro": "Check the national forecast and any warnings before visiting the park.",
    "privacy": "This site does not automatically request weather data. The destination’s privacy policy applies if you follow the external link."
  },
  "de": {
    "link": "KNMI-Wettervorhersage für die Niederlande",
    "intro": "Prüfen Sie vor dem Parkbesuch die offizielle Vorhersage und eventuelle Warnungen.",
    "privacy": "Diese Website ruft Wetterdaten nicht automatisch ab. Beim Öffnen des externen Links gilt die Datenschutzerklärung der Zielwebsite."
  },
  "zh": {
    "link": "荷兰皇家气象研究所：全国天气预报",
    "intro": "前往公园前，请查看官方天气预报及相关预警。",
    "privacy": "本站不会自动请求天气数据。打开外部链接后，适用目标网站的隐私政策。"
  }
};
