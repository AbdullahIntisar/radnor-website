/**
 * Settings for `npm run catalogue`. Edit this file when the client's Excel arrives;
 * the import script itself should not need changes.
 */
const catalogueConfig = {
  /** The Excel file to read (put it in the catalogue/ folder). */
  excelFile: "catalogue/radnor-catalogue.xlsx",

  /** Sheet names to read. Empty = every sheet in the file. */
  sheets: [],

  /**
   * Which Excel column feeds which field. Header names are matched case-insensitively,
   * ignoring spaces, dots, dashes and underscores. Add the client's exact header to a list.
   */
  columns: {
    code: ["item code", "code", "item no", "item number", "sku", "article no", "ref"],
    category: ["category", "main category"],
    subcategory: ["sub-category", "subcategory", "sub category"],
    name: ["product name", "name", "item name", "title"],
    description: ["description", "desc", "details", "size", "specification"],
    // What the instrument is used for; shown in the "Uses" section of the product page.
    uses: ["uses", "use", "usage", "application", "applications", "indication"],
    // Optional: rows with the same value here share one picture / product page.
    group: ["group", "image", "image code", "picture", "photo"],
  },

  /**
   * When there is no group column, rows with the same category + sub-category + name
   * become one product with several item codes.
   */
  groupBySameName: true,

  /**
   * Columns that are read by people but not shown on the website.
   * "Catalogue Page" stays in the sheet to match product photos to pages later.
   */
  ignoreColumns: ["catalogue page", "section no", "page"],

  /** Excel spelling → website category name, when they differ. */
  categoryAliases: {
    // "Diagnostics": "Diagnostic Instruments",
  },

  /** Local copy of the product photos, named by item code (e.g. 01-101.webp, 01-101-2.webp). */
  imagesFolder: "catalogue/images",
  /** Same folder structure is uploaded to ImageKit under this path. */
  imagekitRoot: "/catalogue",

  /** Keep categories that end up with no products (false = hide them from the site). */
  keepEmptyCategories: false,
};

export default catalogueConfig;
