"""Verifica os arquivos reais com ffprobe, independentemente do player JS."""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class TeacherMediaTest(unittest.TestCase):
    def test_final_media(self):
        report = json.loads((ROOT / 'media/video-review.json').read_text())
        self.assertEqual(len(report), 13)
        for entry in report:
            with self.subTest(file=entry['final']):
                probe = json.loads(subprocess.check_output([
                    'ffprobe', '-v', 'error', '-show_streams', '-show_format',
                    '-of', 'json', str(ROOT / entry['final'])
                ]))
                video = next(s for s in probe['streams'] if s['codec_type'] == 'video')
                self.assertEqual(video['codec_name'], 'h264')
                self.assertEqual(video['pix_fmt'], 'yuv420p')
                self.assertLess(abs(float(probe['format']['duration']) - entry['duration']), .15)
                self.assertEqual(len([s for s in probe['streams'] if s['codec_type'] == 'audio']), len(entry['audio']))
                if entry['index'] == 3:
                    self.assertEqual((video['width'], video['height']), (1080, 1920))
                if entry['index'] in [4, 6, 7, 10]:
                    self.assertEqual((video['width'], video['height']), (entry['width'], entry['height']))


if __name__ == '__main__':
    unittest.main()
