import pathlib,json,re,xml.etree.ElementTree as ET
P=pathlib.Path
cat=json.loads(P('docs/catalog.json').read_text())
assert len(set(x['id'] for x in cat))==146
paths=0
for f in P('.').rglob('*.md'):
 for ref in re.findall(r'\]\(([^)]+)\)',f.read_text()):
  if not ref.startswith('http'):assert (f.parent/ref.split('?')[0].split('#')[0]).exists(),(f,ref)
for f in P('docs/svg').glob('*.svg'):ET.parse(f)
for r in cat:
 i=r['id'];x=json.loads(P('docs/data/'+i+'.json').read_text())
 assert P('docs/art/'+i+'.webp').exists()
 for a,b in [('setup','setupMin'),('strike','strikeMin')]:
  assert x[a][-1]['end']==x[b]
 if 'paths' not in x:continue
 assert len(x['paths'])==len(set(p['seat'] for p in x['paths']))==x['capacity']
 for p in x['paths']:
  assert p['enter'][-1]==p['exit'][0] and p['unit'] in x['groups'][p['batch']-1]
  paths+=1
print('Validated',len(cat),'cards,',paths,'seat or guest paths and',len(list(P('docs/svg').glob('*.svg'))),'SVG files')
