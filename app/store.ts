import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeMode = "auto" | "dark" | "light";

interface AppState {
  markdown: string;
  isEditing: boolean;
  isSettingsOpen: boolean;
  themeMode: ThemeMode;
  // Common settings (apply to both modes)
  font: string;
  textSize: string;
  // Color mode settings (separate for dark/light)
  textColorDark: string;
  textColorLight: string;
  backgroundColorDark: string;
  backgroundColorLight: string;
  setMarkdown: (markdown: string) => void;
  setIsEditing: (isEditing: boolean) => void;
  setIsSettingsOpen: (isOpen: boolean) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setFont: (font: string) => void;
  setTextSize: (size: string) => void;
  setTextColorDark: (color: string) => void;
  setTextColorLight: (color: string) => void;
  setBackgroundColorDark: (color: string) => void;
  setBackgroundColorLight: (color: string) => void;
}

const defaultMarkdown = `# Welcome

This is your markdown editor. Click the **Edit** button in the top right to start editing.

## Features

- Markdown rendering
- Persistent storage
- Dark mode support
- Clean black and white design

## Getting Started

Edit this content to get started!`;

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      markdown: defaultMarkdown,
      isEditing: false,
      isSettingsOpen: false,
      themeMode: "auto",
      font: "Menlo",
      textSize: "16px",
      textColorDark: "",
      textColorLight: "",
      backgroundColorDark: "",
      backgroundColorLight: "",
      setMarkdown: (markdown) => set({ markdown }),
      setIsEditing: (isEditing) => set({ isEditing }),
      setIsSettingsOpen: (isOpen) => set({ isSettingsOpen: isOpen }),
      setThemeMode: (mode) => set({ themeMode: mode }),
      setFont: (font) => set({ font }),
      setTextSize: (size) => set({ textSize: size }),
      setTextColorDark: (color) => set({ textColorDark: color }),
      setTextColorLight: (color) => set({ textColorLight: color }),
      setBackgroundColorDark: (color) => set({ backgroundColorDark: color }),
      setBackgroundColorLight: (color) => set({ backgroundColorLight: color }),
    }),
    {
      name: "homepage-md-storage",
    }
  )
);
