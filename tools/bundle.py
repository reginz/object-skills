"""Build one optional upload for a host that accepts a single skill ZIP."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
skills = ROOT / 'skills'
studio = skills / 'object-studio'
output = ROOT / 'dist' / 'object-studio.zip'

def build():
    output.parent.mkdir(exist_ok=True)
    files = {
        'SKILL.md': studio / 'SKILL.md',
        'references/short-requests.md': studio / 'references/short-requests.md',
        'assets/playground.mjs': skills / 'object-configurator/assets/playground.mjs',
        'references/playgrounds.md': skills / 'object-configurator/references/playgrounds.md',
        'assets/loft.mjs': skills / 'object-configurator/assets/loft.mjs',
        'scripts/check_stl.py': skills / 'object-preflight/scripts/check_stl.py',
    }
    for source in sorted(skills.glob('object-*/SKILL.md')):
        if source.parent != studio:
            files[f'references/modules/{source.parent.name}.md'] = source
    with ZipFile(output, 'w', compression=ZIP_DEFLATED) as archive:
        for target, source in files.items():
            path = 'object-studio/' + target
            if target == 'references/modules/object-configurator.md':
                text = source.read_text(encoding='utf-8')
                text = text.replace('](assets/', '](../../assets/')
                text = text.replace('](references/', '](../')
                archive.writestr(path, text.encode('utf-8'))
            else:
                archive.write(source, path)
    print(output)

if __name__ == '__main__':
    build()
