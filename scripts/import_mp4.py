"""Attach a finished MP4 to the saved prompt as an imported project."""
import argparse
import json
import shutil
from pathlib import Path

import cv2

from backend.core import OUT, db, uid
from backend.schema import Project


def attach(path: Path):
    rows = db("SELECT data FROM drafts WHERE id='current'")
    if not rows:
        raise ValueError("Save the matching prompt first")
    project = Project.model_validate_json(rows[0]["data"])
    if not project.prompt.strip() or not project.consent:
        raise ValueError("A prompt and media consent are required")
    cap = cv2.VideoCapture(str(path))
    try:
        width, height = map(float, project.ratio.split(":"))
        if path.suffix.lower() != ".mp4" or not cap.read()[0] or not cap.get(5):
            raise ValueError("Expected a readable MP4")
        if abs(cap.get(7) / cap.get(5) - project.seconds) > .1 or abs(
            cap.get(3) / cap.get(4) - width / height
        ) > .005:
            raise ValueError("Duration or aspect ratio differs from the draft")
    finally:
        cap.release()
    project.title = path.stem
    name = uid() + ".mp4"
    shutil.copyfile(path, OUT / name)
    db(
        "INSERT INTO jobs(id,kind,request,state,progress,message,result) "
        "VALUES(?, 'import', ?, 'done', 100, 'Imported MP4', ?)",
        uid(), project.model_dump_json(), json.dumps({"file": name}),
    )
    return name


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    print(attach(parser.parse_args().file))
