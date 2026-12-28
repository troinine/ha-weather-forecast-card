import { translate } from "../localize";
import { LitElement, html, css, TemplateResult, nothing, svg } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ExtendedHomeAssistant } from "../types";
import {
  ForecastAttribute,
  getNormalizedWindBearing,
  getNormalizedWindSpeed,
  WeatherEntity,
} from "../data/weather";

@customElement("wfc-wind-indicator")
export class WfcWindIndicator extends LitElement {
  @property({ attribute: false }) hass!: ExtendedHomeAssistant;
  @property({ attribute: false }) weatherEntity!: WeatherEntity;
  @property({ attribute: false }) forecast!: ForecastAttribute;
  @property({ attribute: false }) size = 35;
  @property({ attribute: false }) radius = 20;
  @property({ attribute: false }) type: "bearing" | "direction" = "bearing";

  static styles = css`
    :host {
      display: inline-block;
    }
    text {
      font-size: calc(var(--ha-font-size-l, 16px) * 1.4);
      fill: var(--primary-text-color);
      font-weight: 600;
      text-anchor: middle;
      dominant-baseline: middle;
    }
  `;

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this.forecast || !this.weatherEntity) {
      return nothing;
    }

    const windSpeed = this.forecast.wind_speed || 0;
    const windBearing = getNormalizedWindBearing(this.forecast);

    const R = this.radius;
    const strokeWidth = 4;
    const padding = 10;
    const cx = R + padding;
    const cy = R + padding;
    const boxSize = 2 * (R + padding);

    const speed = Math.round(windSpeed);
    const lineColor = this.computeLineColor();

    let bearing = windBearing;
    if (bearing !== undefined && this.type === "direction") {
      bearing = (bearing + 180) % 360;
    }

    const hasBearing = Number.isFinite(bearing);

    const baseY = cy - R;
    const tipOffset = R * 0.55;
    const tipY = baseY - tipOffset;
    const spreadX = R * 0.45;

    return html`
      <svg
        width="${this.size}"
        height="${this.size}"
        viewBox="0 0 ${boxSize} ${boxSize}"
        role="img"
        aria-label="${hasBearing
          ? translate(
              this.hass,
              "Wind speed: {speed}, bearing: {bearing} degrees",
              { speed, bearing: String(bearing) }
            )
          : translate(this.hass, "Wind speed: {speed}", { speed })}"
      >
        <circle
          cx="${cx}"
          cy="${cy}"
          r="${R}"
          stroke="${lineColor}"
          stroke-width="${strokeWidth}"
          fill="none"
        />
        ${hasBearing
          ? svg` <g transform="rotate(${bearing} ${cx} ${cy})">
              <polygon
                points="${cx - spreadX},${baseY} ${cx + spreadX},${baseY} ${cx},${tipY}"
                fill="${lineColor}"
              />
            </g>`
          : nothing}
        <text x="${cx}" y="${cy}" dy="0.1em">${speed}</text>
      </svg>
    `;
  }

  private computeLineColor(): string {
    const speedMS = getNormalizedWindSpeed(
      this.hass,
      this.weatherEntity,
      this.forecast
    );

    if (!speedMS || speedMS <= 3) {
      return "var(--wfc-wind-low)";
    }
    if (speedMS <= 8) {
      return "var(--wfc-wind-medium)";
    }

    return "var(--wfc-wind-high)";
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "wfc-wind-indicator": WfcWindIndicator;
  }
}
