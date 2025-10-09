import { ColorScheme, StartScreenPrompt, ThemeOption } from "@openai/chatkit";

export const WORKFLOW_ID =
  process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID?.trim() ?? "";

export const CREATE_SESSION_ENDPOINT = "/api/create-session";

export const STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "How many trailing zeros are in 100!",
    prompt: "How many trailing zeros are in 100!",
    icon: "circle-question",
  },

  {
    label: "Find n such that sum of its digits is n/57",
    prompt: "Find n such that sum of its digits is n/57",
    icon: "circle-question",
  },
];

export const PLACEHOLDER_INPUT = "Ask any math question...";

export const GREETING = "I can help you with any math problem!";

export const getThemeConfig = (theme: ColorScheme): ThemeOption => ({
  color: {
    grayscale: {
      hue: 220,
      tint: 6,
      shade: theme === "dark" ? -1 : -4,
    },
    accent: {
      primary: theme === "dark" ? "#f1f5f9" : "#0f172a",
      level: 1,
    },
  },
  radius: "round",
  // Add other theme options here
  // chatkit.studio/playground to explore config options
});
