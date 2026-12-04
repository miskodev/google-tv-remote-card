import { CARD_VERSION, GoogleTvRemoteCard } from "./google-tv-remote-card";
import { GoogleTvRemoteCardEditor } from "./editor";

/**
 * Development-only entry point. It registers different custom element names so
 * this build can be loaded next to the installed card without ever taking over
 * `google-tv-remote-card`.
 */
const CARD_TAG = "google-tv-remote-card-dev";
const EDITOR_TAG = "google-tv-remote-card-editor-dev";
const DEV_BUILD = "gesture-ok-2";

console.info(
  `%c GOOGLE-TV-REMOTE-CARD DEV %c v${CARD_VERSION}-dev.${DEV_BUILD} `,
  "color: white; background: #34a853; font-weight: 700;",
  "color: #34a853; background: white; font-weight: 700;",
);

if (customElements.get(EDITOR_TAG)) {
  console.warn(`${DEV_BUILD}: ${EDITOR_TAG} is already registered. Remove old dev resources and reload.`);
} else {
  customElements.define(EDITOR_TAG, GoogleTvRemoteCardEditor);
}

class GoogleTvRemoteCardDev extends GoogleTvRemoteCard {
  public static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TAG);
  }
}

if (customElements.get(CARD_TAG)) {
  console.warn(`${DEV_BUILD}: ${CARD_TAG} is already registered. Remove old dev resources and reload.`);
} else {
  customElements.define(CARD_TAG, GoogleTvRemoteCardDev);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: "Google TV Remote Card (dev)",
    description: `Development build with the gesture pad (${DEV_BUILD})`,
    preview: true,
  });
}

declare global {
  interface HTMLElementTagNameMap {
    "google-tv-remote-card-dev": GoogleTvRemoteCardDev;
  }
}
