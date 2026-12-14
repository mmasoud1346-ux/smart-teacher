"""Render the two working documents as readable offline pages."""
import html, re, sys
from pathlib import Path

root = Path(sys.argv[1])
out = Path(sys.argv[2]) / "docs"
out.mkdir(parents=True, exist_ok=True)

def inline(text):
    text = html.escape(text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text)
    return text

def md_to_html(raw):
    lines = raw.split("\n")
    out_lines, i = [], 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line.startswith("# "):
            out_lines.append(f"<h1>{inline(line[2:])}</h1>")
            i += 1
        elif line.startswith("## "):
            out_lines.append(f"<h2>{inline(line[3:])}</h2>")
            i += 1
        elif line.startswith("### "):
            out_lines.append(f"<h3>{inline(line[4:])}</h3>")
            i += 1
        elif line.strip() == "---":
            out_lines.append("<hr />")
            i += 1
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            body = [r for r in rows if not re.match(r"^:?-{2,}:?$", r[0].replace(" ", ""))]
            if body:
                head, rest = body[0], body[1:]
                t = "<table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                for r in rest:
                    t += "<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>"
                out_lines.append(t + "</tbody></table>")
        elif re.match(r"^\s*[-*] ", line):
            items = []
            while i < len(lines) and re.match(r"^\s*[-*] ", lines[i]):
                items.append(inline(re.sub(r"^\s*[-*] ", "", lines[i])))
                i += 1
            out_lines.append("<ul>" + "".join(f"<li>{x}</li>" for x in items) + "</ul>")
        elif re.match(r"^\d+\. ", line):
            items = []
            while i < len(lines) and re.match(r"^\d+\. ", lines[i]):
                items.append(inline(re.sub(r"^\d+\. ", "", lines[i])))
                i += 1
            out_lines.append("<ol>" + "".join(f"<li>{x}</li>" for x in items) + "</ol>")
        elif line.startswith(">"):
            out_lines.append(f"<blockquote>{inline(line.lstrip('> '))}</blockquote>")
            i += 1
        else:
            para = []
            while i < len(lines) and lines[i].strip() and not re.match(r"^(#|\||- |\* |\d+\. |>|--)", lines[i]):
                para.append(lines[i])
                i += 1
            out_lines.append(f"<p>{inline(' '.join(para))}</p>")
    return "\n".join(out_lines)

PAGE = """<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{title} | Menvio</title>
<style>
@font-face {{ font-family: Vazirmatn; src: url('../fonts/Vazirmatn-Regular.woff2') format('woff2'); font-weight: 400; }}
@font-face {{ font-family: Vazirmatn; src: url('../fonts/Vazirmatn-SemiBold.woff2') format('woff2'); font-weight: 600; }}
@font-face {{ font-family: Vazirmatn; src: url('../fonts/Vazirmatn-Bold.woff2') format('woff2'); font-weight: 700; }}
:root {{ color-scheme: dark; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: #080A0F; color: #F5F7FA; font-family: Vazirmatn, system-ui, sans-serif; line-height: 2.05; }}
header {{ border-bottom: 1px solid #1e3a66; padding: 18px 24px; display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }}
header a {{ color: #087BFF; text-decoration: none; font-size: 14px; }}
header .brand {{ font-weight: 700; color: #F5F7FA; font-size: 18px; letter-spacing: .5px; }}
main {{ max-width: 820px; margin: 0 auto; padding: 40px 24px 90px; }}
h1 {{ font-size: 30px; line-height: 1.6; letter-spacing: -.6px; margin: 0 0 28px; }}
h2 {{ font-size: 21px; margin: 40px 0 14px; color: #F5F7FA; }}
h3 {{ font-size: 17px; margin: 28px 0 10px; color: #DCEAFF; }}
p, li {{ color: #C3CCDA; font-size: 15px; }}
hr {{ border: 0; border-top: 1px solid #1e3a66; margin: 34px 0; }}
code {{ background: #101B35; border: 1px solid #26364F; border-radius: 5px; padding: 1px 5px; font-size: 13px; color: #9EC5FF; direction: ltr; display: inline-block; }}
table {{ width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px; }}
th, td {{ border: 1px solid #26364F; padding: 9px 11px; text-align: start; vertical-align: top; }}
th {{ background: #101B35; color: #F5F7FA; font-weight: 600; }}
td {{ color: #C3CCDA; }}
ul, ol {{ padding-inline-start: 22px; }}
li {{ margin-bottom: 6px; }}
blockquote {{ margin: 18px 0; padding: 12px 16px; border-inline-start: 3px solid #087BFF; background: #101B35; color: #C3CCDA; }}
a {{ color: #087BFF; }}
footer {{ border-top: 1px solid #1e3a66; padding: 20px 24px; color: #8A97AB; font-size: 12px; text-align: center; }}
</style>
</head>
<body>
<header><span class="brand">Menvio</span><a href="../index.html">صفحهٔ اصلی</a><a href="index.html">همهٔ سندها</a><a href="../blog/index.html">مجله</a></header>
<main>{body}</main>
<footer>پیش‌نمایش آفلاین · Menvio © 2026</footer>
</body>
</html>
"""

docs = [
    ("BRAND-VOICE.md", "brand-voice.html", "راهنمای لحن و شخصیت کلامی"),
    ("FEEDBACK-REGISTER.md", "feedback.html", "دفتر بازخورد"),
]
for src, dest, title in docs:
    raw = (root / "content" / src).read_text(encoding="utf-8")
    (out / dest).write_text(PAGE.format(title=title, body=md_to_html(raw)), encoding="utf-8")

index_body = "<h1>اسناد کاری منویو</h1><ul>" + "".join(
    f'<li><a href="{dest}">{title}</a></li>' for _, dest, title in docs
) + "</ul>"
(out / "index.html").write_text(PAGE.format(title="اسناد کاری", body=index_body), encoding="utf-8")
print("docs rendered:", ", ".join(d for _, d, _ in docs))
