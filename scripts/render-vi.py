"""Create Vietnamese speech locally from public exercises only. No speech API."""
import json
import re
import subprocess
import sys
from pathlib import Path
from piper import PiperVoice, SynthesisConfig

voice = PiperVoice.load('vi_VN-vais1000-medium.onnx')
options = SynthesisConfig(length_scale=1.10, noise_scale=0.5, noise_w_scale=0.55)
out = Path('guidance')
out.mkdir(exist_ok=True)
cues = json.load(sys.stdin)
for n, (path, raw) in enumerate(cues.items()):
    assert re.fullmatch(r'vi-[a-f0-9]{8}\.mp3', path)
    text = re.sub('[“”‘’]', '', raw).replace('…', '.').strip()
    if text[-1] not in '.!?':
        text += '.'
    parts = [p.audio_int16_bytes for p in voice.synthesize(text, syn_config=options)]
    data = bytes(4400) + bytes(15436).join(parts) + bytes(8820)
    assert parts and len(data) > 18000, path
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', '22050',
                    '-ac', '1', '-i', 'pipe:0', '-af', 'volume=-2dB',
                    '-codec:a', 'libmp3lame', '-b:a', '48k', str(out/path)],
                   input=data, check=True)
    if n%40 == 0:
        print(n, 'of', len(cues), flush=True)
print(len(cues), 'clips ready')
