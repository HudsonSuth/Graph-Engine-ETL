Put your own SVG or raster icons/pictures here, one folder per set: `explore/icons-custom/<set>/<icon-name>.<ext>` (lower-case names; svg, png, jpg, jpeg, webp, gif, avif). The same folders can live next to your data: `<data dir>/icons/<set>/`.
Declare each set with its licence in the style file (`symbols.iconSets.<set>.license`); undeclared or unlicensed sets are refused.
Use `currentColor` in an SVG if you want the glyph tinted to contrast with the status fill. PNG/JPG/WebP pictures are drawn as-is.
New npm icon packages need no code change: install the package and add a descriptor to `explore/icon-sets.json` (`package`, `dir`, `suffix`/`suffixes`, `license`), then reference the set id in a style.
