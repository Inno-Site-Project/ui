import type { Preview } from "@storybook/react-vite";
import * as React from "react";
import { ToastProvider, TooltipProvider } from "../src";
import "./storybook.css";

const preview: Preview = {
  parameters: { layout: "padded", controls: { expanded: true } },
  globalTypes: {
    theme: { description: "Тема", toolbar: { title: "Тема", icon: "mirror", items: [{ value: "light", title: "Светлая" }, { value: "dark", title: "Тёмная" }], dynamicTitle: true } },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, ctx) => {
      React.useEffect(() => {
        document.documentElement.classList.toggle("dark", ctx.globals.theme === "dark");
      }, [ctx.globals.theme]);
      return (
        <TooltipProvider>
          <ToastProvider>
            <Story />
          </ToastProvider>
        </TooltipProvider>
      );
    },
  ],
};
export default preview;
