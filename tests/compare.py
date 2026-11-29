import sys
from pathlib import Path
from PIL import Image, ImageChops

root = Path(sys.argv[1])
matching, changed, pending = 0, [], 0
for label in sorted(root.glob('*.txt'), key=lambda p: int(p.stem)):
    number = label.stem
    originals = [root / (number + postfix) for postfix in ('-html.png', '-react.png')]
    if not all(p.exists() for p in originals):
        pending += 1
        continue
    with Image.open(originals[0]) as a, Image.open(originals[1]) as b:
        if a.size == b.size and ImageChops.difference(a.convert('RGB'), b.convert('RGB')).getbbox() is None:
            matching += 1
        else:
            changed.append((number, label.read_text(encoding='utf-8')))
print(f'Matching: {matching}; changed: {len(changed)}; pending: {pending}')
for n, name in changed:
    print(n, name)
