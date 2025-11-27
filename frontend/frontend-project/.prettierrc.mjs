    /** @type {import("prettier").Config} */
    export default {
      plugins: ["prettier-plugin-astro"],
      overrides: [
        {
          files: "*.astro",
          options: {
            parser: "astro",
          },
        },
      ],
    };

    //npx prettier --write "src/**/*.{ts,tsx,js,jsx,astro,css,html}"