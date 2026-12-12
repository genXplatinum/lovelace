from pathlib import Path
from PIL import Image

ART = Path("public/projects")
for source in sorted(ART.glob("tile-*.webp")):
    if source.stem.endswith(("-thumb", "-medium", "-compact")):
        continue
    with Image.open(source) as image:
        for key, width, quality in (("compact", 256, 78), ("medium", 512, 80)):
            height = round(image.height * width / image.width)
            output = ART / f"{source.stem}-{key}.webp"
            image.resize((width, height), Image.Resampling.LANCZOS).save(
                output, "WEBP", quality=quality, method=6
            )
for source in sorted(ART.glob("cover-*.webp")):
    if source.stem.endswith(("-small", "-compact")):
        continue
    with Image.open(source) as image:
        output = ART / f"{source.stem}-compact.webp"
        image.resize((420, 294), Image.Resampling.LANCZOS).save(
            output, "WEBP", quality=79, method=6
        )
