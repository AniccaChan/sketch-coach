import os, base64, io

BASE = os.path.dirname(os.path.abspath(__file__))

def img_to_data_uri(path):
    raw = open(path, 'rb').read()
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(raw)).convert('RGB')
        im.thumbnail((900, 1200), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format='JPEG', quality=86, optimize=True)
        raw = buf.getvalue()
    except Exception:
        pass
    return 'data:image/jpeg;base64,' + base64.b64encode(raw).decode('ascii')

def main():
    html = open(os.path.join(BASE, 'index.html'), encoding='utf-8').read()
    css  = open(os.path.join(BASE, 'styles.css'), encoding='utf-8').read()
    thjs = open(os.path.join(BASE, 'theory.js'), encoding='utf-8').read()
    asjs = open(os.path.join(BASE, 'assembly.js'), encoding='utf-8').read()
    js   = open(os.path.join(BASE, 'app.js'), encoding='utf-8').read()

    imgs = [
        'assets/erin_alley_ink.jpg',
        'assets/erin_intimate_ink.jpg',
        'assets/beginner_chibi_erin.jpg',
        'assets/beginner_apose_erin.jpg',
        'assets/beginner_apose_erin_lineart.jpg',
        'assets/beginner_fullbody_erin.jpg',
        'assets/beginner_fullbody_erin_lineart.jpg',
        'assets/beginner_eyes.jpg',
        'assets/beginner_expressions.jpg',
        'assets/beginner_hands.jpg',
        'assets/erin_part_face.jpg',
        'assets/erin_part_face_lineart.jpg',
        'assets/erin_part_torso.jpg',
        'assets/erin_part_torso_lineart.jpg',
        'assets/erin_part_arms.jpg',
        'assets/erin_part_arms_lineart.jpg',
        'assets/erin_part_skirt.jpg',
        'assets/erin_part_skirt_lineart.jpg',
        'assets/erin_part_legs.jpg',
        'assets/erin_part_legs_lineart.jpg',
    ]
    js_inlined = js
    as_inlined = asjs
    for rel in imgs:
        p = os.path.join(BASE, rel.replace('/', os.sep))
        if os.path.isfile(p):
            uri = img_to_data_uri(p)
            js_inlined = js_inlined.replace(f"'{rel}'", repr(uri)).replace(f'"{rel}"', f'"{uri}"')
            as_inlined = as_inlined.replace(f"'{rel}'", repr(uri)).replace(f'"{rel}"', f'"{uri}"')

    import re
    out_html = re.sub(r'<link rel="stylesheet" href="styles\.css[^"]*">', lambda _: f'<style>\n{css}\n</style>', html)
    out_html = re.sub(r'<script src="theory\.js[^"]*"></script>', lambda _: f'<script>\n{thjs}\n</script>', out_html)
    out_html = re.sub(r'<script src="assembly\.js[^"]*"></script>', lambda _: f'<script>\n{as_inlined}\n</script>', out_html)
    out_html = re.sub(r'<script src="app\.js[^"]*"></script>', lambda _: f'<script>\n{js_inlined}\n</script>', out_html)

    out_path = os.path.join(BASE, 'SketchCoach-Offline.html')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(out_html)

    kb = os.path.getsize(out_path) / 1024
    has_ext = ('styles.css' in out_html) or ('app.js' in out_html) or ('assets/erin_' in out_html)
    print(f'SUCCESS: {out_path} ({kb:.1f} KB, external_refs={has_ext})')

if __name__ == '__main__':
    main()
