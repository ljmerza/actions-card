import "./actions-card";
import "./actions-card-editor";

console.info(
  `%c ACTIONS-CARD %c 1.0.0 `,
  "color: white; background: #039be5; font-weight: 700;",
  "color: #039be5; background: white; font-weight: 700;"
);

// Register the card
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "actions-card",
  name: "Actions Card",
  description: "A card for executing Home Assistant services with dynamic forms",
  preview: false,
  documentationURL: "https://github.com/yourusername/actions-card",
});
