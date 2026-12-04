import { CARD_VERSION, GoogleTvRemoteCard } from "./google-tv-remote-card";
import { GoogleTvRemoteCardEditor } from "./editor";

console.info(
  `%c GOOGLE-TV-REMOTE-CARD %c v${CARD_VERSION} `,
  "color: white; background: #4285f4; font-weight: 700;",
  "color: #4285f4; background: white; font-weight: 700;",
);

// Define the elements only once. The file can be loaded twice, for example when
// an old manual resource and the HACS resource both point at a copy, and a
// second define() would throw and make Home Assistant report the load as failed.
if (!customElements.get("google-tv-remote-card-editor")) {
  customElements.define("google-tv-remote-card-editor", GoogleTvRemoteCardEditor);
}
if (!customElements.get("google-tv-remote-card")) {
  customElements.define("google-tv-remote-card", GoogleTvRemoteCard);
}
// Keep dashboards made with the card's earlier name (custom:tcl-remote-card) working.
if (!customElements.get("tcl-remote-card")) {
  customElements.define("tcl-remote-card", class extends GoogleTvRemoteCard {});
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "google-tv-remote-card")) {
  window.customCards.push({
    type: "google-tv-remote-card",
    name: "Google TV Remote Card",
    description: "An iOS-style remote for Google TV and Android TV devices (TCL, Shield, Google TV Streamer, ...)",
    preview: true,
    documentationURL: "https://github.com/YounesN/google-tv-remote-card",
  });
}
