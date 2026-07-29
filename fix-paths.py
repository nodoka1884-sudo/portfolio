import re
import pathlib

target_dir = pathlib.Path("src")
pattern = re.compile(r'(href|src)="\/([^"]*)"')

def replacer(match):
    attr = match.group(1)
    path = match.group(2)
    if path == "":
        return f'{attr}={{import.meta.env.BASE_URL}}'
    else:
        return f'{attr}={{`${{import.meta.env.BASE_URL}}{path}`}}'

changed_files = []

for file in target_dir.rglob("*.astro"):
    text = file.read_text(encoding="utf-8")
    new_text = pattern.sub(replacer, text)
    if new_text != text:
        file.write_text(new_text, encoding="utf-8")
        changed_files.append(str(file))

print(f"{len(changed_files)} files updated:")
for f in changed_files:
    print(" -", f)