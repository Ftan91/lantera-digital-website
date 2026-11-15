const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  // Content lives in src/_data/*.yaml; Eleventy only reads JSON/JS data out of the box.
  eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));

  // Copied as is: src/css -> _site/css, and so on.
  for (const path of ["css", "assets", "js", "CNAME"]) {
    eleventyConfig.addPassthroughCopy(`src/${path}`);
  }

  // Every post in src/blog/<slug>/index.md, oldest first.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*/index.md").sort((a, b) => a.date - b.date)
  );

  // Blog post images sit next to each post; copy them to the same place in _site.
  eleventyConfig.addPassthroughCopy("src/blog/**/images");

  // "16 November 2026"
  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );

  return { dir: { input: "src", output: "_site" } };
};
