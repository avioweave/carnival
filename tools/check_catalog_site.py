"""Check the standalone site users actually load, including its embedded HTML."""
import json
import re
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

docs = Path(__file__).resolve().parents[1] / "docs"
index = (docs / "index.html").read_text()
catalog = json.loads((docs / "catalog.json").read_text())
layout = (docs / "layout-core.js").read_text()
viewer = (docs / "viewer.html").read_text()


def embedded(source, marker):
    return json.JSONDecoder().raw_decode(source, source.index(marker) + len(marker))[0]


assert embedded(index, "const cat=") == catalog, "Rebuild docs/index.html with node tools/index.cjs"
pages = embedded(index, ",pages=")
models = set(re.findall(r'<option value="([^"]+)"', viewer))
measured = embedded(layout, "MEASURED = ")
viewer_ids = set(embedded(layout, "VIEWER_IDS = new Set("))
spec_only = {"haul", "chain-cart"}  # See AUDIT.md.
assert set(measured) == {c["id"] for c in catalog} - spec_only
assert models == {p.stem for p in (docs / "models").glob("*.glb")}

for key, body in [("header", index.split("<script>")[0]), *pages.items()]:
    for ref in re.findall(r'(?:href|src)="([^"]+)"', body):
        url = urlsplit(ref)
        if url.scheme or url.netloc:
            continue
        if not url.path:
            assert url.fragment == "home" or url.fragment in pages, (key, ref)
        else:
            assert (docs / url.path).is_file(), (key, ref)
        if url.path == "viewer.html" and url.query:
            assert parse_qs(url.query)["model"][0] in models, (key, ref)

for card in catalog:
    cid = card["id"]
    key = "pages/" + cid
    body = pages[key]
    source = (docs / (key + ".md")).read_text()
    assert f'src="art/{cid}.webp"' in body and f'href="data/{cid}.json"' in body, cid
    assert not re.search(r"\b(todo|placeholder|coming soon)\b", body, re.I), cid
    links = r'viewer\.html\?model=([\w-]+)'
    assert re.findall(links, body) == re.findall(links, source), cid
    if card.get("capacity"):
        assert "data:image/svg+xml;base64," in body, cid
    if card["category"] == "Games":
        assert "Staff access" in body, cid
    if cid in spec_only:
        assert not re.search(links, body), cid
        continue
    model = measured[cid]["model"]
    assert model in viewer_ids and model in models, cid
    assert model in {m.removesuffix("-far") for m in re.findall(links, body)}, cid
    if card["category"] == "Games":
        assert model + "-far" in models, cid

print(f"Verified {len(catalog)} cards, {len(pages)} embedded pages, "
      f"{len(models)} viewer models and {len(measured)} layout mappings")
