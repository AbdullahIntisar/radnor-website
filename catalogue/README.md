# Catalogue import

Turns the client's Excel file into `src/data/products.json` and `src/data/categories.json`.

## Steps

1. Save the client's Excel as `catalogue/radnor-catalogue.xlsx`.
2. Put the product photos in `catalogue/images/`, one folder per category, each file named by item code:
   `catalogue/images/scissors/06-201.webp`, a second photo `06-201-2.webp`.
   Upload the **same folders** to ImageKit under `/products/` (e.g. `/products/scissors/06-201.webp`).
3. Check first without changing anything: `npm run catalogue -- --dry-run`
4. Read `catalogue/import-report.md` (skipped rows, duplicate codes, missing photos, new categories).
5. Import for real: `npm run catalogue` (old JSON files are backed up to `catalogue/backup/`).
6. Restart `npm run dev` and check the site.

## How rows become pages

- Rows with the same category + sub-category + name become **one product page** with an
  "item code" table (one picture, several sizes/patterns). Each code is quoted separately.
- If the Excel has a "Group" or "Image" column, rows with the same value there are grouped instead.
- Blank category / sub-category cells take the value from the row above.
- ALL-CAPS names are tidied ("TROEMNER" → "Troemner").
- Extra columns (Finish, Material, Pattern…) become specifications automatically.
- Text you add by hand in products.json (description, features, featured) is kept on re-import.

## Different column names?

Edit `scripts/catalogue.config.mjs`: add the client's header to the matching list,
or map a category spelling in `categoryAliases`.

`radnor-catalogue-template.xlsx` shows the expected layout and can be sent to the client.
