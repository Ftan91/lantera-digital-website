// Applies to every post in src/blog/. Each post lives in its own folder
// (src/blog/<slug>/index.md, with an images/ folder beside it) and is
// published at /blog/<slug>/.
module.exports = {
  layout: "layouts/post.njk",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
  eleventyComputed: {
    // The post's summary doubles as its search engine description.
    description: (data) => data.summary,
  },
};
