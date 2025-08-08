import React from "react";

export default function ThemeSelector({
  themeName,
  setThemeName,
  customThemes,
  useCustom,
  setUseCustom,
  customColors,
  setCustomColors,
  customName,
  setCustomName,
  handleSaveCustomTheme,
  handleResetTheme,
}) {
  const defaultThemes = {
    dark: ["#3E8CFF", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"],
    pastel: ["#A8DADC", "#FBC4AB", "#BDE0FE", "#FFDAC1", "#CDB4DB"],
    neon: ["#39FF14", "#FF073A", "#00FFFF", "#F5FF00", "#FF61F6"],
  };

  return (
    <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
      <select
        className="w-full shadow bg-lightcream text-deepgreen p-2 rounded border border-grey"
        value={themeName}
        onChange={(e) => setThemeName(e.target.value)}
        disabled={useCustom}
      >
        <optgroup label="Default Themes">
          {Object.keys(defaultThemes).map((theme) => (
            <option key={theme} value={theme}>
              {theme.charAt(0).toUpperCase() + theme.slice(1)} Theme
            </option>
          ))}
        </optgroup>

        {Object.keys(customThemes).length > 0 && (
          <optgroup label="Custom Themes">
            {Object.keys(customThemes).map((theme) => (
              <option key={theme} value={theme}>
                {theme}
              </option>
            ))}
          </optgroup>
        )}
      </select>

      <label className="flex items-center gap-2 text-sm text-pastelgreen">
        <input
          type="checkbox"
          checked={useCustom}
          onChange={() => setUseCustom((prev) => !prev)}
        />
        Use Custom Colors
      </label>

      {useCustom && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {customColors.map((color, index) => (
              <input
                key={index}
                type="color"
                value={color}
                onChange={(e) => {
                  const updated = [...customColors];
                  updated[index] = e.target.value;
                  setCustomColors(updated);
                }}
                className="w-full h-10 rounded"
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              className="bg-deepgreen text-olive p-2 rounded border border-grey w-full sm:w-auto"
              placeholder="Theme name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
            />
            <button
              onClick={handleSaveCustomTheme}
              className="bg-deepgreen px-4 py-1 rounded text-olive"
            >
              Save Theme
            </button>
            <button
              onClick={handleResetTheme}
              className="bg-red px-4 py-1 rounded text-grey"
            >
              Reset to Default
            </button>
          </div>
        </>
      )}
    </div>
  );
}