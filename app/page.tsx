"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAppStore } from "./store";

export default function Home() {
  const {
    markdown,
    isEditing,
    setIsEditing,
    setMarkdown,
    isSettingsOpen,
    setIsSettingsOpen,
    themeMode,
    setThemeMode,
    font,
    textSize,
    textColorDark,
    textColorLight,
    backgroundColorDark,
    backgroundColorLight,
    setFont,
    setTextSize,
    setTextColorDark,
    setTextColorLight,
    setBackgroundColorDark,
    setBackgroundColorLight,
  } = useAppStore();
  const [browserDarkMode, setBrowserDarkMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Detect browser's color scheme preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setBrowserDarkMode(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setBrowserDarkMode(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Determine actual dark mode based on theme mode
  useEffect(() => {
    if (themeMode === "auto") {
      setIsDarkMode(browserDarkMode);
    } else if (themeMode === "dark") {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
  }, [themeMode, browserDarkMode]);

  // Get current text color based on mode
  const currentTextColor = isDarkMode
    ? textColorDark || "#ffffff"
    : textColorLight || "#000000";

  // Get current background color based on mode
  const currentBackgroundColor = isDarkMode
    ? backgroundColorDark || "#000000"
    : backgroundColorLight || "#ffffff";

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const sizeOptions = [
    { value: "12px", label: "12px" },
    { value: "14px", label: "14px" },
    { value: "16px", label: "16px" },
    { value: "18px", label: "18px" },
    { value: "20px", label: "20px" },
    { value: "24px", label: "24px" },
  ];

  const themeOptions = [
    { value: "auto", label: "Auto" },
    { value: "dark", label: "Dark" },
    { value: "light", label: "Light" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: currentBackgroundColor,
        color: currentTextColor,
      }}
    >
      <div className="container mx-auto max-w-4xl px-6 py-8">
        {/* Header with Theme selector, Settings, and Edit buttons */}
        <div className="mb-6 flex justify-end gap-4">
          {!isEditing && (
            <>
              <select
                value={themeMode}
                onChange={(e) =>
                  setThemeMode(e.target.value as "auto" | "dark" | "light")
                }
                className={`px-4 py-2 border ${
                  isDarkMode
                    ? "bg-black text-white border-white hover:bg-white hover:text-black"
                    : "bg-white text-black border-black hover:bg-black hover:text-white"
                } transition-colors cursor-pointer focus:outline-none focus:ring-2 ${
                  isDarkMode ? "focus:ring-white" : "focus:ring-black"
                }`}
              >
                {themeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className={`px-4 py-2 border ${
                  isDarkMode
                    ? "border-white text-white hover:bg-white hover:text-black"
                    : "border-black text-black hover:bg-black hover:text-white"
                } transition-colors`}
              >
                Settings
              </button>
              <button
                onClick={handleEdit}
                className={`px-4 py-2 border ${
                  isDarkMode
                    ? "border-white text-white hover:bg-white hover:text-black"
                    : "border-black text-black hover:bg-black hover:text-white"
                } transition-colors`}
              >
                Edit
              </button>
            </>
          )}
        </div>

        {/* Settings Modal */}
        {isSettingsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
          >
            <div
              className={`w-full max-w-md rounded-lg border p-6 ${
                isDarkMode ? "bg-black border-white" : "bg-white border-black"
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Settings</h2>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className={`px-3 py-1 border ${
                    isDarkMode
                      ? "border-white text-white hover:bg-white hover:text-black"
                      : "border-black text-black hover:bg-black hover:text-white"
                  } transition-colors`}
                >
                  ×
                </button>
              </div>

              <div className="space-y-8">
                {/* Common Settings Section */}
                <div>
                  <h3
                    className={`mb-4 text-lg font-semibold ${
                      isDarkMode ? "text-white" : "text-black"
                    }`}
                  >
                    Common Settings
                  </h3>
                  <div className="space-y-4">
                    {/* Font Setting */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Font
                      </label>
                      <input
                        type="text"
                        value={font}
                        onChange={(e) => setFont(e.target.value)}
                        className={`w-full p-2 border ${
                          isDarkMode
                            ? "bg-black text-white border-white"
                            : "bg-white text-black border-black"
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? "focus:ring-white" : "focus:ring-black"
                        }`}
                        style={{ fontFamily: font }}
                        placeholder="e.g., Menlo, Monaco, Courier New"
                      />
                    </div>

                    {/* Text Size Setting */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Text Size
                      </label>
                      <select
                        value={textSize}
                        onChange={(e) => setTextSize(e.target.value)}
                        className={`w-full p-2 border ${
                          isDarkMode
                            ? "bg-black text-white border-white"
                            : "bg-white text-black border-black"
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? "focus:ring-white" : "focus:ring-black"
                        }`}
                      >
                        {sizeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Color Mode Settings Section */}
                <div>
                  <h3
                    className={`mb-4 text-lg font-semibold ${
                      isDarkMode ? "text-white" : "text-black"
                    }`}
                  >
                    Color Mode Settings
                  </h3>
                  <div className="space-y-4">
                    {/* Dark Mode Text Color */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Text Color (Dark Mode)
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="color"
                          value={textColorDark || "#ffffff"}
                          onChange={(e) => setTextColorDark(e.target.value)}
                          className="h-10 w-20 cursor-pointer border"
                        />
                        <input
                          type="text"
                          value={textColorDark}
                          onChange={(e) => setTextColorDark(e.target.value)}
                          className={`flex-1 p-2 border ${
                            isDarkMode
                              ? "bg-black text-white border-white"
                              : "bg-white text-black border-black"
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? "focus:ring-white" : "focus:ring-black"
                          }`}
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>

                    {/* Light Mode Text Color */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Text Color (Light Mode)
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="color"
                          value={textColorLight || "#000000"}
                          onChange={(e) => setTextColorLight(e.target.value)}
                          className="h-10 w-20 cursor-pointer border"
                        />
                        <input
                          type="text"
                          value={textColorLight}
                          onChange={(e) => setTextColorLight(e.target.value)}
                          className={`flex-1 p-2 border ${
                            isDarkMode
                              ? "bg-black text-white border-white"
                              : "bg-white text-black border-black"
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? "focus:ring-white" : "focus:ring-black"
                          }`}
                          placeholder="#000000"
                        />
                      </div>
                    </div>

                    {/* Dark Mode Background Color */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Background Color (Dark Mode)
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="color"
                          value={backgroundColorDark || "#000000"}
                          onChange={(e) =>
                            setBackgroundColorDark(e.target.value)
                          }
                          className="h-10 w-20 cursor-pointer border"
                        />
                        <input
                          type="text"
                          value={backgroundColorDark}
                          onChange={(e) =>
                            setBackgroundColorDark(e.target.value)
                          }
                          className={`flex-1 p-2 border ${
                            isDarkMode
                              ? "bg-black text-white border-white"
                              : "bg-white text-black border-black"
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? "focus:ring-white" : "focus:ring-black"
                          }`}
                          placeholder="#000000"
                        />
                      </div>
                    </div>

                    {/* Light Mode Background Color */}
                    <div>
                      <label
                        className={`mb-2 block text-sm ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        Background Color (Light Mode)
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="color"
                          value={backgroundColorLight || "#ffffff"}
                          onChange={(e) =>
                            setBackgroundColorLight(e.target.value)
                          }
                          className="h-10 w-20 cursor-pointer border"
                        />
                        <input
                          type="text"
                          value={backgroundColorLight}
                          onChange={(e) =>
                            setBackgroundColorLight(e.target.value)
                          }
                          className={`flex-1 p-2 border ${
                            isDarkMode
                              ? "bg-black text-white border-white"
                              : "bg-white text-black border-black"
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? "focus:ring-white" : "focus:ring-black"
                          }`}
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className={`px-6 py-2 border ${
                    isDarkMode
                      ? "border-white text-white hover:bg-white hover:text-black"
                      : "border-black text-black hover:bg-black hover:text-white"
                  } transition-colors`}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Content area */}
        <div className="min-h-[60vh]">
          <div
            className={`prose max-w-none font-mono ${
              isDarkMode ? "prose-invert" : ""
            }`}
            style={{
              fontFamily: `'${font}', 'Monaco', 'Courier New', monospace`,
              fontSize: textSize,
              color: currentTextColor,
            }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {markdown}
            </ReactMarkdown>
          </div>
        </div>

        {/* Edit Mode Overlay */}
        {isEditing && (
          <div
            className="fixed inset-0 z-50 flex flex-col"
            style={{ backgroundColor: currentBackgroundColor }}
          >
            <div className="container mx-auto max-w-4xl flex-1 flex flex-col px-6 py-8">
              {/* Header with Save button */}
              <div className="mb-4 flex justify-end">
                <button
                  onClick={handleSave}
                  className={`px-6 py-2 border ${
                    isDarkMode
                      ? "border-white text-white hover:bg-white hover:text-black"
                      : "border-black text-black hover:bg-black hover:text-white"
                  } transition-colors`}
                >
                  Save
                </button>
              </div>

              {/* Textarea covering the content area */}
              <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className={`flex-1 w-full p-4 text-sm border resize-none focus:outline-none focus:ring-2 font-mono ${
                  isDarkMode
                    ? "border-white focus:ring-white"
                    : "border-black focus:ring-black"
                }`}
                style={{
                  fontFamily: `'${font}', 'Monaco', 'Courier New', monospace`,
                  fontSize: textSize,
                  color: currentTextColor,
                  backgroundColor: currentBackgroundColor,
                }}
                autoFocus
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
