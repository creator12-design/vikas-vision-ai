import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from ai_engine.story import local_qwen
from backend.core import MODELS
from backend.schema import Project
from backend.worker import execute


class Setup(unittest.TestCase):
    def test_no_planning_before_device_check(self):
        with (
            patch.dict("os.environ", WORKER_URL=""),
            patch("ai_engine.wan.check_device", side_effect=RuntimeError("no GPU")),
            patch("ai_engine.story.story") as planner,
        ):
            with self.assertRaisesRegex(RuntimeError, "no GPU"):
                execute("generate", Project(prompt="Sky", enhance=True), None, print)
            planner.assert_not_called()

    def test_partial_qwen_install(self):
        with tempfile.TemporaryDirectory() as path, patch.dict(MODELS, qwen=path):
            folder = Path(path)
            for name in ("config.json", "tokenizer.json", "tokenizer_config.json"):
                (folder / name).write_text("{}")
            (folder / "model.safetensors.index.json").write_text(
                '{"weight_map":{"layer":"shard.safetensors"}}'
            )
            with self.assertRaisesRegex(RuntimeError, "not fully installed"):
                local_qwen()
