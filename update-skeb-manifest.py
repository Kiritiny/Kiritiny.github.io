from pathlib import Path
import json


project_dir = Path(__file__).resolve().parent
image_dir = project_dir / "illust_homepage"
manifest_file = project_dir / "skeb-manifest.js"
image_extensions = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif"}

image_paths = sorted(
    (
        f"illust_homepage/{image.name}"
        for image in image_dir.iterdir()
        if image.is_file() and image.suffix.lower() in image_extensions
    ),
    key=str.casefold,
)

manifest_file.write_text(
    "window.skebIllustrations = "
    + json.dumps(image_paths, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)

print(f"{len(image_paths)}枚の画像を一覧に登録しました: {manifest_file.name}")
