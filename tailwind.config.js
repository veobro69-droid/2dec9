/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B66FF",
        secondary: "#FF6B6B",
        dark: "#0A0A0A",
        muted: "#6B7280",
        bg: "#F7FAFC",
        surface: "#FFFFFF"
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "24px"
      },
      transitionTimingFunction: {
        "default-ease": "cubic-bezier(0.22,1,0.36,1)"
      },
      spacing: {
        1: "8px",
        2: "16px",
        3: "24px",
        4: "32px",
        5: "40px",
        6: "48px"
      },
      maxWidth: {
        "screen-2xl": "1440px"
      }
    }
  },
  plugins: []
};


