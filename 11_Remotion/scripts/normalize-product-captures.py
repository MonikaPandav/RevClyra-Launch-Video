# Phase 14F.2 — genuine application capture normalisation (deterministic, re-runnable).
# Originals in 08_Assets/Product_Captures/<area>/ are never modified. Corrected copies are written to
# 08_Assets/Product_Captures/Approved/ as AST-UI-IMG-*_v1.png.
#   AST-UI-IMG-SOURCES-01: CitationModal (Super Admin) cropped to the modal; document filenames and verbatim
#                          excerpts obscured (uncleared corpus content); legacy branding falls outside the crop.
#   AST-UI-IMG-BRIM-01:    /admin/brim BRIM knowledge page; legacy Clyptus logo replaced by the plain RevClyra
#                          sidebar wordmark (post-production branding treatment); personal email removed.
import hashlib
import json
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

WS = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SRC = os.path.join(WS, '08_Assets', 'Product_Captures')
OUT = os.path.join(SRC, 'Approved')


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def blur(im, box, r):
    im.paste(im.crop(box).filter(ImageFilter.GaussianBlur(r)), box[:2])


def sources(log):
    src = os.path.join(SRC, 'Scholar', 'scholar_citations_modal.png.png')
    im = Image.open(src).convert('RGB')
    # obscure document filenames (uncleared corpus names) and verbatim retrieved passages
    for box in [(500, 386, 808, 418), (500, 824, 760, 856)]:
        blur(im, box, 9)
    for box in [(456, 526, 1454, 736), (456, 962, 1446, 1046)]:
        blur(im, box, 7)
    im = im.crop((384, 72, 1536, 1128))
    out = os.path.join(OUT, 'AST-UI-IMG-SOURCES-01_Sources_Modal_v1.png')
    im.save(out)
    log.append({'assetId': 'AST-UI-IMG-SOURCES-01', 'sourceFile': os.path.relpath(src, WS).replace('\\', '/'), 'sourceSha256': sha(src),
                'file': os.path.relpath(out, WS).replace('\\', '/'), 'sha256': sha(out), 'dimensions': f'{im.width}x{im.height}',
                'corrections': ['cropped to the CitationModal (blurred background with legacy branding excluded)',
                                'two document filenames obscured', 'two verbatim retrieved passages obscured']})


def brim(log):
    src = os.path.join(SRC, 'Knowledge_Folders', 'admin_brim_folders.png.png')
    im = Image.open(src).convert('RGB')
    d = ImageDraw.Draw(im)
    side = im.getpixel((250, 60))
    d.rectangle((10, 12, 300, 92), fill=side)
    d.text((30, 52), 'RevClyra', font=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 34), fill=(15, 23, 42), anchor='lm')
    d.rectangle((86, 1432, 330, 1458), fill=im.getpixel((200, 1462)))
    out = os.path.join(OUT, 'AST-UI-IMG-BRIM-01_BRIM_Knowledge_v1.png')
    im.save(out)
    log.append({'assetId': 'AST-UI-IMG-BRIM-01', 'sourceFile': os.path.relpath(src, WS).replace('\\', '/'), 'sourceSha256': sha(src),
                'file': os.path.relpath(out, WS).replace('\\', '/'), 'sha256': sha(out), 'dimensions': f'{im.width}x{im.height}',
                'corrections': ['legacy Clyptus logo replaced by plain "RevClyra" sidebar wordmark (video post-production only; application unchanged)',
                                'personal email address removed from the profile footer']})


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    log = []
    sources(log)
    brim(log)
    json.dump({'generatedBy': '11_Remotion/scripts/normalize-product-captures.py', 'assets': log}, open(os.path.join(OUT, 'NORMALIZATION_LOG.json'), 'w', encoding='utf8'), indent=2)
    for a in log:
        print(a['assetId'], a['dimensions'], a['sha256'][:16])
