from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent.parent / 'dist'
origin = 'https://thhryve.com'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.h1 = 0; self.canonical = []; self.descriptions = []; self.links = []; self.ids = set(); self.schemas = []; self.ld = False; self.robots = ''; self.title = False; self.title_text = ''
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'h1': self.h1 += 1
        if 'id' in attrs: self.ids.add(attrs['id'])
        if tag == 'a': self.links.append(attrs.get('href', ''))
        if tag == 'title': self.title = True
        if tag == 'link' and attrs.get('rel') == 'canonical': self.canonical.append(attrs['href'])
        if tag == 'meta' and attrs.get('name') == 'description': self.descriptions.append(attrs['content'])
        if tag == 'meta' and attrs.get('name') == 'robots': self.robots = attrs['content']
        if tag == 'script' and attrs.get('type') == 'application/ld+json': self.ld = True
    def handle_endtag(self, tag):
        if tag == 'script': self.ld = False
        if tag == 'title': self.title = False
    def handle_data(self, data):
        if self.ld: self.schemas.append(json.loads(data))
        if self.title: self.title_text += data
pages = {}
for file in root.rglob('*.html'):
    p = Page(); p.feed(file.read_text()); pages[file] = p
    assert p.h1 == 1, (file, 'h1 count', p.h1)
    assert len(p.descriptions) == 1 and p.descriptions[0], (file, 'description')
    if file.name == '404.html':
        assert 'noindex' in p.robots and not p.canonical
        continue
    route = '/' if file.parent == root else '/' + str(file.parent.relative_to(root)) + '/'
    assert p.canonical == [origin + route], (file, p.canonical)
    assert p.schemas, file
    nodes = p.schemas[0]['@graph']
    node_ids = {n['@id'] for n in nodes if '@id' in n}
    for node in nodes:
        ref = node.get('mainEntity', {}).get('@id')
        assert not ref or ref in node_ids, (file, 'unresolved mainEntity', ref)
    assert 'LocalBusiness' not in {n['@type'] for n in nodes}, file
    for href in p.links:
        u = urlsplit(href)
        if u.scheme or u.netloc: continue
        target = root / u.path.strip('/') / 'index.html' if u.path.startswith('/') else file
        assert target.exists(), (file, 'missing internal link', href)
        if u.fragment:
            dest = Page(); dest.feed(target.read_text())
            assert unquote(u.fragment) in dest.ids, (file, 'missing anchor', href)
titles = [p.title_text for f,p in pages.items() if f.name != '404.html']
assert len(set(titles)) == len(titles), 'duplicate titles'
for item in ET.parse(root / 'sitemap.xml').getroot():
    loc = item[0].text
    target = root / urlsplit(loc).path.strip('/') / 'index.html'
    assert target.exists() and pages[target].canonical == [loc], loc
assert 'Allow: /' in (root / 'robots.txt').read_text()
print(f'PASS: {len(pages)} pages; unique titles, descriptions, H1s, canonical URLs, schema references, internal links, anchors, sitemap and robots.txt.')
