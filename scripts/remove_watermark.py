from pathlib import Path

import cv2
import numpy as np
from PIL import Image

SRC = Path(
    r"C:\Users\s4449\.cursor\projects\c-Users-s4449-OneDrive-Desktop-protfolio\assets"
    r"\c__Users_s4449_AppData_Roaming_Cursor_User_workspaceStorage_8c6544ca9a040686"
    r"dd905486d5847752_images_image-d5316edb-6e50-4dc0-98f8-0759a53ab2f0.png"
)
OUT = Path(__file__).resolve().parents[1] / "public" / "profile.png"


def remove_gemini_watermark(src: Path, out: Path) -> None:
    image = np.array(Image.open(src).convert("RGB"))
    height, width = image.shape[:2]

    # Gemini star watermark bounding box for this asset (1024x770).
    x1, y1, x2, y2 = 888, 634, 956, 704

    background = image[y1:y2, x1 - 90 : x1 - 10]
    dark_pixels = background[background.mean(axis=2) < 35]
    fill = np.median(dark_pixels, axis=0).astype(np.uint8) if len(dark_pixels) else np.array([8, 6, 10])

    noise = np.random.normal(0, 2.0, (y2 - y1, x2 - x1, 3))
    patch = np.clip(np.ones((y2 - y1, x2 - x1, 3)) * fill + noise, 0, 255).astype(np.uint8)

    cleaned = image.copy()
    cleaned[y1:y2, x1:x2] = patch

    mask = np.zeros((height, width), dtype=np.uint8)
    mask[y1 - 4 : y2 + 4, x1 - 4 : x2 + 4] = 255

    bgr = cv2.cvtColor(cleaned, cv2.COLOR_RGB2BGR)
    inpainted = cv2.inpaint(bgr, mask, inpaintRadius=8, flags=cv2.INPAINT_TELEA)

    Image.fromarray(cv2.cvtColor(inpainted, cv2.COLOR_BGR2RGB)).save(out, quality=95)
    print(f"Saved cleaned image to {out}")


if __name__ == "__main__":
    remove_gemini_watermark(SRC, OUT)
