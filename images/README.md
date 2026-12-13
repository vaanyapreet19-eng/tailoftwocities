# Images

The original page references these image assets from Google-hosted thumbnail URLs in `../css/styles.css`.

| CSS variable | Intended use |
|---|---|
| `--img-hero` | Main hero / Peterborough waterfront |
| `--img-pb` | Peterborough city image |
| `--img-pb1` | Peterborough rivers and lakes |
| `--img-pb2` | Peterborough regional connections |
| `--img-pb3` | Peterborough economy |
| `--img-cal` | Calgary city image |
| `--img-cal4` | Calgary city overview |
| `--img-cal1` | Calgary rivers and landscape |
| `--img-cal2` | Calgary transportation and connections |
| `--img-cal3` | Calgary economy |

The original image URLs are preserved to avoid changing the look of the existing page. The source environment did not allow downloading these external image files. Add image files here when you have the originals or licensed replacements, then update the CSS variables to use local paths, for example:

```css
--img-hero: url("../images/peterborough-hero.jpg");
```
