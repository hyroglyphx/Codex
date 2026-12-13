"""Local-only Genesis asset preparation. Requires an already-installed Pillow.
No artwork included; no network, repo writes, installs, or store action.
Usage: python icon_pipeline.py approved-genesis.png new-output-dir
The source must be an approved 1254x1254 RGB PNG. Exact original bytes retained.
"""
import argparse, hashlib, json, pathlib, shutil
from PIL import Image

def prepare(source, out):
    source, out = pathlib.Path(source), pathlib.Path(out)
    with Image.open(source) as im:
        if im.format != "PNG" or im.size != (1254,1254) or im.mode != "RGB":
            raise ValueError("Expected approved 1254x1254 RGB PNG; do not silently change artwork")
        im.load()
        out.mkdir(parents=True, exist_ok=False)
        original = out / "genesis-icon-original.png"
        shutil.copyfile(source, original)
        for n in (1024,512):
            im.resize((n,n), Image.Resampling.LANCZOS).save(out / f"genesis-icon-{n}.png", format="PNG")
    rows = []
    for n, name in [(1024,"genesis-icon-1024.png"),(512,"genesis-icon-512.png"),(1254,"genesis-icon-original.png")]:
        p = out / name
        with Image.open(p) as im:
            if im.format != "PNG" or im.size != (n,n) or im.mode != "RGB":
                raise ValueError("Icon validation failed: " + name)
        b = p.read_bytes()
        rows.append(dict(file=name,width=n,height=n,mode="RGB",bytes=len(b),sha256=hashlib.sha256(b).hexdigest()))
    (out / "icon-records.json").write_text(json.dumps(rows,indent=2)+"\n",encoding="utf-8")
    return rows

if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("source")
    p.add_argument("output")
    args=p.parse_args()
    print(json.dumps(prepare(args.source,args.output),indent=2))
