from pathlib import Path
import tempfile
from backend.worker import execute
from backend.schema import Project
from backend.core import OUT
import shutil
import sys
from cartoon.plan import plan
p=Project(model='cartoon',seconds=8,ratio="16:9",native=480,resolution=720,fps=24,consent=True,genre='comedy',
 prompt='''0-2 seconds: Tara walks in a sunny village wearing a yellow shirt. Tara: "चाय तैयार है!"
2-4 seconds: Ravi in blue looks surprised. Ravi: "मेरे लिए?"
4-6 seconds: Tara dances happily. Tara: "नहीं, पौधों के लिए!"
6-8 seconds: Ravi falls in surprise and Tara laughs. Ravi: "मुझे पानी दे दो!"''')
plan(p)
for scene,source in zip(p.scenes,sys.argv[1:]):
    scene.source=source
p=Project.model_validate(p.model_dump())
with tempfile.TemporaryDirectory(dir=OUT) as tmp:
    result=execute("generate",p,Path(tmp),lambda *a:print(*a,flush=True))
    shutil.copyfile(OUT/result["file"],OUT/"Tea-Break.mp4")
    print(result["file"])
