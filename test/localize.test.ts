import { fixture } from "@open-wc/testing";
import { html } from "lit";
import { expect, it } from "vitest";
import type { WeatherForecastCardEditor } from "../src/editor/weather-forecast-card-editor";
import "../src/editor/weather-forecast-card-editor";
import type { ExtendedHomeAssistant } from "../src/types";

it("updates editor labels and options when the Home Assistant profile language changes", async () => {
  const hass = {
    language: "en",
    locale: { language: "nl-BE" },
    states: {},
    localize: () => "",
  } as unknown as ExtendedHomeAssistant;
  const editor = await fixture<WeatherForecastCardEditor>(html`
    <weather-forecast-card-editor .hass=${hass}></weather-forecast-card-editor>
  `);
  editor.setConfig({
    type: "custom:weather-forecast-card",
    entity: "weather.home",
  });
  await editor.updateComplete;

  const form = editor.shadowRoot!.querySelector("ha-form") as HTMLElement & {
    schema: { name: string; selector?: { select?: { options: unknown[] } } }[];
    computeLabel: (schema: { name: string }) => string;
  };
  const displayModes = () =>
    form.schema.find(({ name }) => name === "forecast.mode")?.selector?.select
      ?.options;

  expect(form.computeLabel({ name: "forecast.mode" })).toBe(
    "Weergave van de voorspelling"
  );
  expect(form.computeLabel({ name: "current.attribute_icon_humidity" })).toBe(
    "Pictogram voor Luchtvochtigheid"
  );
  expect(displayModes()).toContainEqual({ value: "chart", label: "Grafiek" });

  editor.hass = { ...hass, locale: { ...hass.locale, language: "fr" } };
  await editor.updateComplete;

  expect(form.computeLabel({ name: "forecast.mode" })).toBe(
    "Forecast display mode"
  );
  expect(displayModes()).toContainEqual({ value: "chart", label: "Chart" });
});
