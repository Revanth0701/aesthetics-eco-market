# Project rules

- Keep product listings in the existing catalog array so shop filters, product pages, and cart share the same data.
- Store new catalog media as asset pointers and reference their URL field so binary photos stay outside the repository.
- Run catalog regression tests with `node --test src/data/products.test.mjs` when changing the collection size.