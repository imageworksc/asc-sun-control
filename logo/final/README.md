# ASC logo: final (Option 3B)

The logo the client chose: the Horizon sun with "Atlantic / Sun Control" in Figtree 600, capital first letters.

Compared with the first version of Option 3B, the name is set at 92% and base aligned: the baseline of "Sun Control" sits just above the bottom of the sun (2.5% of its height) instead of the name being centred on it, with a little more room between the sun and the name.

`option-3b-final/` has the logo and symbol in svg, pdf and png, light and dark, and the animations (`-animated` loops, `-animated-once` plays once for the site header). `construction/` has the spacing drawing.

The site uses copies of these files in `assets/brand/`. The downloadable kit is `downloads/asc-logo-3b-kit.zip`.

Rebuild with the scripts in `../tools`:

```sh
.venv/bin/python build.py ../final option-3b-final
.venv/bin/python animate.py ../final option-3b-final
.venv/bin/python animate.py ../final --once option-3b-final
```
