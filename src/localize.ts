import type { HomeAssistant } from "custom-card-helpers";
import { capitalize } from "lodash-es";

const dutch = {
  Simple: "Eenvoudig",
  Chart: "Grafiek",
  "Hourly and daily": "Per uur en per dag",
  "Daily only": "Alleen per dag",
  "Hourly only": "Alleen per uur",
  "(no attribute)": "(geen attribuut)",
  "Add entity": "Entiteit toevoegen",
  Remove: "Verwijderen",
  Entity: "Entiteit",
  Name: "Naam",
  Icon: "Pictogram",
  required: "verplicht",
  attribute: "attribuut",
  "Secondary info attribute": "Attribuut voor aanvullende informatie",
  "Forecast types to load": "Op te halen voorspellingstypen",
  "Path to custom icons": "Pad naar aangepaste pictogrammen",
  "Forecast display mode": "Weergave van de voorspelling",
  "Current temperature precision": "Decimalen voor de huidige temperatuur",
  "Forecast temperature precision": "Decimalen voor de voorspelde temperatuur",
  "Scroll to selected forecast": "Scroll naar de geselecteerde voorspelling",
  "Show sunrise and sunset times":
    "Toon tijden van zonsopkomst en zonsondergang",
  "Use color thresholds": "Gebruik kleurgrenzen",
  "Show forecast attribute selector":
    "Toon de attribuutkiezer voor de voorspelling",
  "Default chart forecast attribute": "Standaardattribuut voor de grafiek",
  "Hourly forecast group size": "Aantal uren per groep",
  "Hourly forecast slots": "Aantal uurvoorspellingen",
  "Daily forecast slots": "Aantal dagvoorspellingen",
  "Show condition effects": "Toon weereffecten",
  "Show moon phase": "Toon de maanfase",
  "Optional temperature sensor entity to override the weather entity's temperature.":
    "Gebruik eventueel een temperatuursensor als bron voor de huidige temperatuur.",
  "Select the default forecast type to show when forecasts are enabled. Users can still toggle between hourly and daily forecasts if both are available.":
    "Kies welk voorspellingstype standaard wordt getoond. Als beide typen beschikbaar zijn, kunnen gebruikers wisselen tussen de uur- en dagvoorspelling.",
  "Limit which forecast types the card subscribes to. Loading only the forecast you display reduces websocket load, which can prevent dashboard slowdowns on resource-constrained devices.":
    "Kies welke voorspellingstypen de kaart ophaalt. Alleen de getoonde voorspelling ophalen vermindert het WebSocket-verkeer en kan vertraging op tragere apparaten voorkomen.",
  "Select which weather attributes to display in the current weather section.":
    "Kies welke weerattributen bij het huidige weer worden getoond.",
  "Select a weather attribute to display as secondary information in the current weather section.":
    "Kies welk weerattribuut als aanvullende informatie bij het huidige weer wordt getoond.",
  "Select an extra attribute to display below each forecast.":
    "Kies een extra attribuut om onder elke voorspelling te tonen.",
  "Action to perform when the forecast section is interacted with. Default tap action toggles between hourly and daily forecasts.":
    "Kies een actie voor het voorspellingsgedeelte. Standaard wisselt tikken tussen de uur- en dagvoorspelling.",
  "Action to perform when the non-forecast area of the card is interacted with.":
    "Kies een actie voor het gedeelte van de kaart met het huidige weer.",
  "Path to custom weather condition icons (e.g., /local/img/weather).":
    "Pad naar aangepaste weerpictogrammen, bijvoorbeeld /local/img/weather.",
  "Automatically scrolls to the first hourly forecast of the selected date when switching to hourly view, and returns to the first daily entry when switching back.":
    "Scrolt bij het wisselen naar de uurweergave naar het eerste uur van de gekozen dag en bij terugschakelen naar de eerste dag.",
  "Displays sunrise and sunset times in the hourly forecast, and uses specific icons to visualize clear night conditions.":
    "Toont de tijden van zonsopkomst en zonsondergang in de uurvoorspelling en gebruikt aparte pictogrammen voor heldere nachten.",
  "Replaces solid temperature lines with a gradient based on actual values when using forecast chart mode.":
    "Geeft de temperatuurlijn in de grafiek een kleurverloop op basis van de temperatuurwaarden.",
  "When enabled and using chart mode, shows a selector above the forecast to choose which weather attribute to display.":
    "Toont boven de grafiek een kiezer voor het weergegeven weerattribuut.",
  "The forecast attribute to visualize by default in chart mode.":
    "Het weerattribuut dat de grafiek standaard toont.",
  "Aggregate hourly forecast data into groups to reduce the number of forecast entries shown.":
    "Voeg meerdere uren samen om minder voorspellingen te tonen.",
  "Limit the number of hourly forecast entries to show.":
    "Beperk het aantal getoonde uurvoorspellingen.",
  "Limit the number of daily forecast entries to show.":
    "Beperk het aantal getoonde dagvoorspellingen.",
  "The number of decimal places to show for current temperature values.":
    "Het aantal getoonde decimalen voor de huidige temperatuur.",
  "The number of decimal places to show for forecast temperature values.":
    "Het aantal getoonde decimalen voor de voorspelde temperatuur.",
  "Overrides the friendly name of the entity.":
    "Stelt een andere weergavenaam voor de kaart in.",
  "Select which weather conditions initiate visual effects and animations on the card.":
    "Kies bij welk weer de kaart visuele effecten en animaties toont.",
  "Shades the night-time moon to match the current lunar phase based on your Home Assistant location. Disable to always show a full moon.":
    "Toont de huidige maanfase op basis van je Home Assistant-locatie. Schakel dit uit om altijd een volle maan te tonen.",
  "Override weather attribute values with custom sensor entities.":
    "Gebruik andere sensorentiteiten als bron voor de waarden van weerattributen.",
  "Custom entity attributes": "Aangepaste entiteitsattributen",
  "Display any entity's state as an attribute. Pick an entity and optionally override its label and icon.":
    "Toon de status van een entiteit als attribuut. Kies een entiteit en pas eventueel de naam en het pictogram aan.",
  Rain: "Regen",
  Snow: "Sneeuw",
  Lightning: "Bliksem",
  Sky: "Lucht",
  Moon: "Maan",
  Sun: "Zon",
  Cloud: "Bewolking",
  Default: "Standaard",
  Compact: "Compact",
  "{attribute} label": "Label voor {attribute}",
  "{attribute} icon": "Pictogram voor {attribute}",
  "{attribute} entity": "Entiteit voor {attribute}",
  "Temperature entity": "Temperatuurentiteit",
  "Extra forecast attribute": "Extra attribuut bij de voorspelling",
  "Forecast interactions": "Acties voor de voorspelling",
  "Attribute entities": "Entiteiten voor weerattributen",
  "entity is required": "Een weerentiteit is verplicht",
  "At least one of show_current or show_forecast must be true":
    "Schakel show_current, show_forecast of beide in",
  "daily_slots must be greater than 0": "daily_slots moet groter zijn dan 0",
  "hourly_slots must be greater than 0": "hourly_slots moet groter zijn dan 0",
  "temperature_precision must be 0 or greater and at most {max}":
    "temperature_precision moet tussen 0 en {max} liggen",
  Day: "Dag",
  Night: "Nacht",
  "Wind speed: {speed}, bearing: {bearing} degrees":
    "Windsnelheid: {speed}, windrichting: {bearing} graden",
  "Wind speed: {speed}": "Windsnelheid: {speed}",
} as const;

const dutchAttributes: Readonly<Record<string, string>> = {
  humidity: "Luchtvochtigheid",
  pressure: "Luchtdruk",
  wind_speed: "Windsnelheid",
  wind_gust_speed: "Windstoten",
  visibility: "Zicht",
  ozone: "Ozon",
  uv_index: "UV-index",
  dew_point: "Dauwpunt",
  apparent_temperature: "Gevoelstemperatuur",
  cloud_coverage: "Bewolkingsgraad",
  temperature: "Temperatuur",
  precipitation: "Neerslag",
  wind_bearing: "Windrichting in graden",
  wind_direction: "Windrichting",
  precipitation_probability: "Neerslagkans",
};

export function getProfileLanguage(
  hass: HomeAssistant | undefined
): string | undefined {
  return hass?.locale?.language || hass?.language;
}

function isDutch(hass: HomeAssistant | undefined): boolean {
  return getProfileLanguage(hass)?.toLowerCase().split(/[-_]/)[0] === "nl";
}

export function translate(
  hass: HomeAssistant | undefined,
  message: keyof typeof dutch,
  values: Readonly<Record<string, string | number>> = {}
): string {
  const text = isDutch(hass) ? dutch[message] : message;
  return text.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key)
      ? String(values[key])
      : placeholder
  );
}

export function weatherAttributeLabel(
  hass: HomeAssistant,
  attribute: string,
  localize: (key: string) => string
): string {
  const label = localize(`ui.card.weather.attributes.${attribute}`);
  const fallback = capitalize(attribute).replace(/_/g, " ");
  if (isDutch(hass) && (!label || label === attribute || label === fallback)) {
    return dutchAttributes[attribute] || fallback;
  }
  return label || fallback;
}
