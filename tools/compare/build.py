#!/usr/bin/env python3
"""Before/after page for the owner. usage: build.py spec.json outdir
spec: {"title","intro","items":[{"name","before","after","did","left","ask"}]}  before/after: png, jpg or mp4 paths, relative to the spec.
Writes outdir/index.html + the media; publish the folder as one artifact. Clips are re-made to match: same height, 30 fps, no sound."""
import json, sys, shutil, subprocess, pathlib, html
spec=pathlib.Path(sys.argv[1]); out=pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
s=json.loads(spec.read_text()); here=pathlib.Path(__file__).parent; items=[]
for i,x in enumerate(s["items"]):
    row={k:x.get(k,"") for k in("name","did","left","ask")}
    for side in("before","after"):
        src=(spec.parent/x[side]).resolve(); ext=src.suffix.lower().replace(".jpeg",".jpg"); name=f"{i}_{side}{ext}"
        if ext==".mp4": subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-an","-vf","fps=30,scale=-2:'min(1080,ih)'","-c:v","libx264","-crf","21","-g","10","-pix_fmt","yuv420p","-movflags","+faststart",out/name],check=True)
        else: shutil.copy(src,out/name)
        row[side]=name
    items.append(row)
page=(here/"page.html").read_text()
for k,v in{"TITLE_HERE":html.escape(s["title"]),"INTRO_HERE":html.escape(s.get("intro","")),"SEARCH_HERE":html.escape("Before and after of a Moonshot Mayhem change: drag the handle, or play both clips together in slow motion. "+s["title"]),"ITEMS_HERE":json.dumps(items).replace("<","\\u003c")}.items(): page=page.replace(k,v)
(out/"index.html").write_text(page); print(out/"index.html", sum(f.stat().st_size for f in out.iterdir())//1024,"KB")
