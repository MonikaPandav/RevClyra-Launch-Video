# Phase 14D — Conceptual UI normalization & correction (deterministic, re-runnable).
#
# Reads the owner-approved ORIGINAL downloads in 08_Assets/Conceptual_UI/ (never modified) and writes
# corrected, versioned production copies to 08_Assets/Conceptual_UI/Production/ as
# AST-CONCEPT-UI-XX_<Name>_v1.png (RGB, native 1672x941, no resampling, no stretching).
#
# Corrections are limited to truthfulness, privacy and branding (see
# 13_Quality_Assurance/REVCLYRA_UI_ASSET_QA_REPORT.md):
#   - personal email addresses removed (UI-09, UI-10)
#   - legacy Clyptus logo replaced by the plain "RevClyra" sidebar wordmark used in UI-10 (UI-09)
#   - invented platform statistics neutralised to "—" / empty tracks (UI-03, UI-08, UI-09, UI-10, UI-12)
#   - synthetic answers / comments replaced by neutral skeleton lines; CC = Convergent Charging (UI-12, UI-13)
#   - canonical demo question everywhere it appears (UI-11, UI-12, UI-13)
#   - citation modal subtitle no longer claims the synthetic sources were retrieved (UI-04)
#   - unsupported share icons removed (UI-11), typo fixed (UI-03)
#
# Usage: python -I scripts/normalize-conceptual-ui.py   (from 11_Remotion/)
import hashlib
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
WS = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(WS, '08_Assets', 'Conceptual_UI')
OUT = os.path.join(SRC, 'Production')
FONTS = 'C:/Windows/Fonts'
CANONICAL_Q = 'How do SOM, CC and CI connect in SAP BRIM?'

ORIGINALS = {
    'UI-01': ('UI-01_Chat_Workspace.png', 'Chat_Workspace'),
    'UI-02': ('UI-02_Question_Submission.png', 'Question_Submission'),
    'UI-03': ('UI-03_Scholar_Response.png', 'Scholar_Response'),
    'UI-04': ('UI-04_Citations.png', 'Citations'),
    'UI-05': ('UI-05_Scholar_Mode.png', 'Scholar_Mode'),
    'UI-06': ('UI-06_Sprint_Mode.png', 'Sprint_Mode'),
    'UI-07': ('UI-07_Conversation_History.png', 'Conversation_History'),
    'UI-08': ('UI-08_Super_Admin_Dashboard.png', 'Super_Admin_Dashboard'),
    'UI-09': ('UI-09_BRIM_Knowledge.png', 'BRIM_Knowledge'),
    'UI-10': ('UI-10_Documents_Ingestion.png', 'Documents_Ingestion'),
    'UI-11': ('UI-11_Share_To_Hub.png', 'Share_To_Hub'),
    'UI-12': ('UI-12_Organisation_Knowledge_Hub.png', 'Organisation_Knowledge_Hub'),
    'UI-13': ('UI-13_Shared_Answer_Detail.png', 'Shared_Answer_Detail'),
}


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


REG = lambda s: font('segoeui.ttf', s)
SEMI = lambda s: font('seguisb.ttf', s)
BOLD = lambda s: font('segoeuib.ttf', s)


class Doc:
    def __init__(self, im):
        self.im = im
        self.d = ImageDraw.Draw(im)
        self.log = []

    def px(self, x, y):
        return self.im.getpixel((x, y))

    def fill(self, box, color=None, sample=None, note=None):
        """Fill a box with a flat colour (explicit, or sampled at `sample`)."""
        c = color if color is not None else self.px(*sample)
        self.d.rectangle(box, fill=c)
        if note:
            self.log.append(note)
        return c

    def text(self, xy, s, f, color, anchor='la'):
        self.d.text(xy, s, font=f, fill=color, anchor=anchor)

    def dash(self, x, y_mid, size, color):
        self.d.text((x, y_mid), '\u2014', font=SEMI(size), fill=color, anchor='lm')

    def bar(self, x, y, w, h, color):
        self.d.rounded_rectangle((x, y, x + w, y + h), radius=h // 2, fill=color)

    def clone(self, src_box, dst_xy):
        self.im.paste(self.im.crop(src_box), dst_xy)

    def blur(self, box, radius):
        region = self.im.crop(box).filter(ImageFilter.GaussianBlur(radius))
        self.im.paste(region, box[:2])


SKELETON = (226, 232, 240)  # #E2E8F0 (frontend border/skeleton grey)
INK = (15, 23, 42)  # #0F172A


def fix_ui03(d):
    # Remove the invented "Grounded response" claim pill and the fabricated "~ 320 tokens" count.
    d.fill((900, 192, 1120, 240), sample=(1200, 215), note='removed "Grounded response" pill (unverified grounding claim)')
    d.fill((1418, 192, 1566, 240), sample=(1200, 215), note='removed "~ 320 tokens" invented count')
    # Fix the "thiis" typo in the permanent disclaimer line.
    bg = d.fill((468, 733, 1300, 762), sample=(1320, 747))
    d.text((472, 748), 'AI answers can make mistakes. If you think this answer is not correct, click Regenerate to get a new answer.', REG(17), (51, 65, 85), anchor='lm')
    d.log.append('corrected disclaimer typo "thiis" -> "this"')


def fix_ui04(d):
    d.fill((394, 206, 1200, 240), sample=(1250, 222))
    d.text((397, 223), 'Illustrative synthetic sources for design review \u2014 not retrieved runtime evidence', REG(19), (71, 85, 105), anchor='lm')
    d.log.append('subtitle no longer claims sources were retrieved; sources disclosed as synthetic illustration')


def fix_ui08(d):
    for x0, x1 in [(460, 520), (714, 790), (967, 1080), (1192, 1300), (1477, 1520)]:
        d.fill((x0, 255, x1, 298), color=(255, 255, 255))
        d.dash(x0 + 2, 276, 28, (100, 116, 139))
    track = d.px(1540, 789)
    for y in [498, 557, 615, 673, 730, 789]:
        d.fill((1172, y - 10, 1560, y + 10), sample=(1165, y))
        d.bar(1177, y - 6, 378, 12, track)
        d.fill((1580, y - 16, 1630, y + 16), sample=(1640, y))
        d.dash(1598, y, 20, (100, 116, 139))
    d.log.append('neutralised 5 platform tiles and 6 organisation-status counts/bars (invented statistics)')


def fix_ui09(d, ui10):
    side = d.px(200, 60)
    d.fill((6, 4, 250, 80), color=side)
    mark = ui10.crop((22, 10, 150, 54))
    d.im.paste(mark, (26, 16))
    d.log.append('replaced legacy Clyptus logo with plain RevClyra sidebar wordmark (from UI-10 mockup; not official logo artwork)')
    d.fill((76, 880, 262, 902), sample=(200, 905), note='removed personal email address')
    for x0, x1, y in [(436, 500, 293), (692, 790, 293), (960, 1050, 293), (1202, 1310, 293), (1473, 1550, 301)]:
        d.fill((x0, y - 17, x1, y + 17), color=(255, 255, 255))
        d.dash(x0 + 4, y, 28, (100, 116, 139))
    track = d.px(1062, 833)
    phrase = (1180, 670, 1532, 695)  # "Keyword evidence, not verified knowledge" (row CM)
    for y in [476, 529, 581, 632, 682, 732, 783, 833]:
        d.fill((890, y - 12, 1074, y + 12), sample=(880, y))
        d.bar(895, y - 5, 173, 10, track)
        d.fill((1080, y - 13, 1130, y + 13), sample=(1140, y))
        d.dash(1088, y, 18, (100, 116, 139))
    for y in [476, 529, 581, 632, 732]:
        d.fill((1180, y - 13, 1560, y + 13), sample=(1570, y))
        d.clone(phrase, (1180, y - 12))
    d.log.append('neutralised 5 tiles, 8 folder coverage bars/percentages; every folder row reads "Keyword evidence, not verified knowledge"')


def fix_ui10(d):
    d.fill((76, 896, 258, 918), sample=(200, 922), note='removed personal email address')
    for x0, x1 in [(410, 470), (650, 710), (860, 900), (1070, 1095), (1286, 1312), (1508, 1600)]:
        d.fill((x0, 216, x1, 250), color=(255, 255, 255))
        d.dash(x0 + 2, 232, 24, (100, 116, 139))
    for y in [379, 434]:
        d.fill((1590, y - 13, 1630, y + 13), sample=(1580, y))
        d.dash(1600, y, 18, (100, 116, 139))
    d.fill((1125, 500, 1630, 522), sample=(1120, 470))
    d.bar(1130, 505, 382, 12, (232, 235, 240))
    tabs = [((352, 605, 527, 637), 'All Documents', (179, 71, 0)),
            ((540, 605, 654, 637), 'Pending', (30, 41, 59)),
            ((667, 605, 794, 637), 'Processing', (30, 41, 59)),
            ((807, 605, 949, 637), 'Completed', (30, 41, 59)),
            ((962, 605, 1056, 637), 'Failed', (30, 41, 59))]
    for box, label, col in tabs:
        x0, y0, x1, y1 = box
        bg = d.px(x0 + 8, (y0 + y1) // 2)
        d.d.rounded_rectangle((x0 + 3, y0 + 3, x1 - 3, y1 - 3), radius=12, fill=bg)
        d.text(((x0 + x1) // 2, (y0 + y1) // 2), label, SEMI(15), col, anchor='mm')
    for y in [712, 750, 788, 826]:
        d.fill((1238, y - 12, 1300, y + 12), sample=(1310, y))
        d.dash(1246, y, 16, (100, 116, 139))
    d.log.append('neutralised 6 tiles, queue counts/progress, tab counts and chunk counts (invented statistics); file rows are synthetic demo rows')


def fit(text, f, max_w):
    if f.getlength(text) <= max_w:
        return text
    while text and f.getlength(text + '...') > max_w:
        text = text[:-1]
    return text.rstrip() + '...'


def fix_ui11(d):
    outer = d.px(1040, 110)
    bubble = d.px(462, 111)
    fg = d.px(480, 112)
    # derive text colour from darkest pixel in the original line
    line = d.im.crop((475, 98, 990, 125))
    fg = min(line.get_flattened_data(), key=lambda p: sum(p[:3]))
    d.fill((448, 80, 1030, 143), color=outer)
    f = REG(21)
    w = int(f.getlength(CANONICAL_Q))
    d.d.rounded_rectangle((453, 85, 453 + w + 44, 138), radius=16, fill=bubble)
    d.text((475, 111), CANONICAL_Q, f, fg, anchor='lm')
    d.log.append('dimmed backdrop question replaced with canonical Q-01')
    pill = d.px(30, 295)
    sfg = min(d.im.crop((48, 285, 270, 305)).get_flattened_data(), key=lambda p: sum(p[:3]))
    d.fill((40, 280, 300, 310), color=pill)
    d.text((48, 295), fit(CANONICAL_Q, REG(17), 248), REG(17), sfg, anchor='lm')
    d.log.append('active sidebar chat title aligned with canonical Q-01')
    d.fill((676, 718, 1066, 794), sample=(670, 760), note='removed unsupported e-mail / people / external share icons (frontend offers copy link, X, LinkedIn, Reddit)')


def skeleton_lines(d, x, ys, widths, h=10):
    for y, w in zip(ys, widths):
        d.bar(x, y - h // 2, w, h, SKELETON)


def fix_ui12(d):
    hdr = (100, 116, 139)
    d.fill((836, 36, 940, 64), sample=(950, 50))
    d.text((838, 50), 'Members', REG(18), (30, 41, 59), anchor='lm')
    d.fill((998, 36, 1150, 64), sample=(1160, 50))
    d.text((1000, 50), 'Shared answers', REG(18), (30, 41, 59), anchor='lm')
    d.fill((1532, 198, 1645, 236), sample=(1525, 217), note='removed "42 answers" count')
    for y in [281, 327, 374, 421, 469, 516, 563, 611, 658]:
        d.fill((585, y - 16, 634, y + 16), sample=(575, y))
    d.log.append('neutralised member / shared-answer / topic counts (invented statistics)')
    # card answer previews -> neutral skeleton lines (the generated copy mis-defined CC)
    for y1, y2 in [(378, 397), (542, 562), (701, 720), (849, 868)]:
        d.fill((696, y1 - 12, 1560, y2 + 12), sample=(690, y1))
        skeleton_lines(d, 701, [y1, y2], [760, 540])
    d.log.append('replaced 4 synthetic answer previews (incorrect CC definition) with neutral skeleton lines')
    tfg = min(d.im.crop((700, 340, 1490, 365)).get_flattened_data(), key=lambda p: sum(p[:3]))
    d.fill((696, 506, 1500, 534), sample=(690, 520))
    d.text((700, 520), CANONICAL_Q, BOLD(21), tfg, anchor='lm')
    d.log.append('card 2 title aligned with canonical Q-01')


def fix_ui13(d):
    d.blur((0, 0, 931, 941), 7)
    d.log.append('defocused dimmed backdrop (contained garbled synthetic text)')
    tfg = min(d.im.crop((965, 110, 1585, 140)).get_flattened_data(), key=lambda p: sum(p[:3]))
    d.fill((960, 104, 1650, 148), sample=(955, 125))
    d.text((964, 125), CANONICAL_Q, BOLD(28), tfg, anchor='lm')
    # answer body: corrected module names + neutral skeleton lines (no fabricated answer text)
    d.fill((974, 166, 1640, 394), sample=(1300, 162))
    skeleton_lines(d, 984, [184, 205], [600, 380])
    dot = (234, 88, 12)
    rows = [(236, 'SOM (Subscription Order Management)'), (303, 'CC (Convergent Charging)'), (352, 'CI (Convergent Invoicing)')]
    for y, label in rows:
        d.d.ellipse((990, y - 4, 998, y + 4), fill=dot)
        f = BOLD(17)
        d.text((1010, y), label, f, INK, anchor='lm')
        lw = int(f.getlength(label))
        d.bar(1010 + lw + 12, y - 5, max(80, 600 - lw), 10, SKELETON)
        d.bar(1010, y + 15, 420 if y != 236 else 560, 10, SKELETON)
    d.log.append('answer body rebuilt as neutral skeleton with corrected module names (CC = Convergent Charging)')
    for (nx, ny, name, stamp), (ax, ay, ini) in [((1033, 540, 'Demo Member', 'Jan 17, 2025, 10:24 AM'), (999, 549, 'DM')), ((1033, 652, 'Demo Reviewer', 'Jan 18, 2025, 4:07 PM'), (999, 661, 'DR'))]:
        d.fill((1030, ny - 11, 1300, ny + 11), sample=(1304, ny))
        d.text((nx + 2, ny), name, SEMI(15), INK, anchor='lm')
        nw = SEMI(15).getlength(name)
        d.text((nx + 2 + nw + 8, ny), '·  ' + stamp, REG(13), (100, 116, 139), anchor='lm')
        bg = d.px(ax - 12, ay)
        d.d.ellipse((ax - 17, ay - 17, ax + 17, ay + 17), fill=bg)
        d.text((ax, ay), ini, SEMI(14), (179, 71, 0), anchor='mm')
    # shift timestamps right of the longer names
    d.fill((1035, 553, 1630, 610), sample=(1632, 580))
    skeleton_lines(d, 1037, [565, 585], [560, 420])
    d.fill((1035, 665, 1600, 704), sample=(1610, 680))
    skeleton_lines(d, 1037, [676, 694], [540, 300])
    for cx, ini in [(1569, 'DM'), (1622, 'DR')]:
        bg = d.px(cx, 422)
        d.fill((cx - 19, 423, cx + 19, 442), color=bg)
        d.text((cx, 432), ini, SEMI(14), (179, 71, 0), anchor='mm')
    d.log.append('synthetic personal names replaced by role labels; comment bodies replaced by skeleton lines')


FIXES = {'UI-03': fix_ui03, 'UI-04': fix_ui04, 'UI-08': fix_ui08, 'UI-10': fix_ui10, 'UI-11': fix_ui11, 'UI-12': fix_ui12, 'UI-13': fix_ui13}


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def main():
    os.makedirs(OUT, exist_ok=True)
    ui10 = Image.open(os.path.join(SRC, ORIGINALS['UI-10'][0])).convert('RGB')
    report = []
    for uid, (fname, name) in ORIGINALS.items():
        src = os.path.join(SRC, fname)
        im = Image.open(src).convert('RGB')
        d = Doc(im)
        if uid == 'UI-09':
            fix_ui09(d, ui10)
        elif uid in FIXES:
            FIXES[uid](d)
        out_name = f'AST-CONCEPT-{uid}_{name}_v1.png'
        out = os.path.join(OUT, out_name)
        im.save(out, format='PNG', optimize=False)
        report.append({
            'uiId': uid, 'assetId': f'AST-CONCEPT-{uid}', 'sourceFilename': fname, 'sourceSha256': sha(src),
            'normalizedFilename': out_name, 'normalizedSha256': sha(out), 'dimensions': f'{im.width}x{im.height}',
            'corrections': d.log or ['none required (validated as-is; RGB normalisation only)'],
        })
        print(uid, out_name, f'{im.width}x{im.height}', len(d.log), 'corrections')
    with open(os.path.join(OUT, 'NORMALIZATION_LOG.json'), 'w', encoding='utf8') as fh:
        json.dump({'generatedBy': '11_Remotion/scripts/normalize-conceptual-ui.py', 'assets': report}, fh, indent=2, ensure_ascii=False)


if __name__ == '__main__':
    sys.exit(main())
