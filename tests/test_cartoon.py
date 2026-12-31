import unittest
from backend.schema import Scene, Line, Project
from cartoon.plan import plan
from cartoon.audio import schedule


class Cartoon(unittest.TestCase):
    def test_photo_matches_script_row_after_scene_splits(self):
        from cartoon.timing import set_timing

        photo = "c" * 32 + ".png"
        p = Project(
            model="cartoon",
            prompt="Tara walks. Then Tara sits.\n\nTara: Welcome!\nRavi runs.",
            photos={"2": photo},
        )
        plan(p)
        self.assertEqual([s.source for s in p.scenes], [None, None, photo, None])
        self.assertTrue(p.scenes[2].animate_photo)
        self.assertEqual(p.scenes[2].seconds, 3)
        set_timing(p, {(2, 0): 7.2})
        self.assertEqual(p.scenes[2].seconds, 8)
        self.assertIn((photo, "png"), p.assets())

    def test_cast(self):
        p = Project(
            model="cartoon",
            seconds=6,
            prompt='0-2 seconds: Mina walks in a forest. Mina: "Hello!"\n2-4 seconds: Ravi runs. Ravi: "कहाँ?"\n4-6 seconds: Mina dances.',
        )
        self.assertEqual(plan(p), ["Mina", "Ravi"])
        self.assertEqual([s.action for s in p.scenes], ["walk", "run", "dance"])
        self.assertEqual(p.scenes[-1].environment, "forest")
        self.assertEqual(p.scenes[1].dialogue[0].voice, "hi-m")

    def test_timing(self):
        s = Scene(seconds=2, dialogue=[Line(text="hello"), Line(text="how are you?")])
        a, b = list(schedule(s, [1.1, 1.2]))
        self.assertLess(a[0] + a[1], b[0])
        self.assertLessEqual(sum(b), 2)
        with self.assertRaises(ValueError):
            list(schedule(s, [3, 4]))

    def test_script_without_duration(self):
        p = Project(
            model="cartoon",
            prompt="0-2 seconds: Tara: नमस्ते! फिर कैसे हो?\nRavi: “First this. Then that!”\nTara dances.",
        )
        self.assertEqual(plan(p), ["Tara", "Ravi"])
        self.assertEqual(len(p.scenes), 3)
        self.assertEqual(p.scenes[0].dialogue[0].text, "नमस्ते! फिर कैसे हो?")
        self.assertEqual(p.scenes[1].dialogue[0].text, "First this. Then that!")
        self.assertGreater(p.seconds, 5)
        self.assertEqual(p.seconds, sum(s.seconds for s in p.scenes))

    def test_actual_speech_replaces_estimate(self):
        from cartoon.timing import set_timing

        p = Project(
            model="cartoon",
            auto_timing=True,
            seconds=1,
            prompt='Tara: "Ready?" Ravi: "Almost."',
        )
        plan(p)
        set_timing(p, {(0, 0): 3.41, (0, 1): 4.82})
        self.assertEqual(p.seconds, 9)
        line = p.scenes[0].dialogue[1]
        self.assertGreater(line.start, 3.41)
        self.assertLess(line.start + 4.82, p.seconds)
        set_timing(p, {(0, 0): 0.65, (0, 1): 0.7})
        self.assertEqual(p.seconds, 2)

    def test_script_limits(self):
        with self.assertRaisesRegex(ValueError, "60 scenes"):
            plan(Project(model="cartoon", prompt="Tara dances.\n" * 61))
        with self.assertRaisesRegex(ValueError, "five minutes"):
            plan(
                Project(
                    model="cartoon",
                    scenes=[
                        Scene(source="b" * 32 + ".mp4", seconds=60) for _ in range(6)
                    ],
                )
            )
