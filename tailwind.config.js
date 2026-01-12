/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: NativeWind v4 uses the 'content' array to determine which files contain class names
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
