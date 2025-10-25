module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF", // your single primary color
      },
      backgroundColor:{
        primary: "rgb(8 85 129);",
        secondary:"rgb(8 85 129 / 28%)",

      }
    },
  },
  plugins: [],
}
