
const rss = require("@11ty/eleventy-plugin-rss");
const dayjs = require('dayjs')
const modern = require('eleventy-plugin-modern')
const toc = require('markdown-it-toc-done-right')
module.exports = config => {
  config.addPlugin(modern({
    markdownIt(md) {
      md.use(toc)
      // Keep the original image references in Markdown for future recovery.
      const image = md.renderer.rules.image
      md.renderer.rules.image = (tokens, i, ...args) => {
        if (tokens[i].attrGet("src").startsWith("http://7u2eqw.com1.z0.glb.clouddn.com/")) {
          return '<small>原图暂缺（' + md.utils.escapeHtml(tokens[i].content) + '）</small>'
        }
        return image(tokens, i, ...args)
      }
    }
  }))
  config.addPlugin(rss)
  config.addCollection("posts", collection => collection.getFilteredByGlob("./blog/**/*.md"));
  config.addPassthroughCopy("favicon.ico");
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy({ "node_modules/prismjs/themes/prism.min.css": "styles/prism.min.css" });

  config.addShortcode("date", (content) => {
    return dayjs(content).format('YYYY/MM/DD')
  })
  return {
    markdownTemplateEngine: false
  };
}
