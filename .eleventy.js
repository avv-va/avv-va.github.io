// Adapted from the Newsprint theme's .eleventy.js
// Newsprint © 2025 Brennan Brown — https://github.com/brennanbrown/newsprint — AGPL-3.0

module.exports = function(eleventyConfig) {
  // Collections (newest first)
  eleventyConfig.addCollection("publications", function(collection) {
    return collection.getFilteredByGlob("src/publications/*.md").sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("gallery", function(collection) {
    return collection.getFilteredByGlob("src/gallery/*.md").sort((a, b) => b.date - a.date);
  });

  // Pass through
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/gallery/images");

  // Date filters. Front-matter dates are UTC midnight, so format in UTC
  // to avoid showing the previous day in American time zones.
  eleventyConfig.addFilter("dateDisplay", function(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' };
    return new Date(date).toLocaleDateString('en-US', options);
  });

  eleventyConfig.addFilter("dateShort", function(date) {
    const options = { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' };
    return new Date(date).toLocaleDateString('en-US', options);
  });

  eleventyConfig.addFilter("dateYear", function(date) {
    if (!date || date === "now") {
      return new Date().getFullYear();
    }
    return new Date(date).getUTCFullYear();
  });

  eleventyConfig.addFilter("dateISO", function(date) {
    return new Date(date).toISOString();
  });

  // Format an author list: each name kept on one line, and the site owner's name marked.
  // Escapes the text itself, so mark the result `safe` in templates.
  eleventyConfig.addFilter("markAuthor", function(authors, name) {
    const escape = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    if (!authors) return "";
    return String(authors).split(/\s*,\s*/).map(author => {
      const cls = author === name ? "author author-me" : "author";
      return `<span class="${cls}">${escape(author)}</span>`;
    }).join(", ");
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
