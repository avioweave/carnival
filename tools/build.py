"""Build the Markdown and normalized game data. Run with Python 3.10+."""
from pathlib import Path
import math,json,os,html
os.chdir(Path(__file__).resolve().parent.parent)
ALL=[]
def write(path,s):Path(path).write_text(s.strip()+'\n',encoding='utf8')
def svg(name,w,h,body):
 write('docs/svg/'+name+'.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="100%" height="100%" rx="16" fill="#071c30"/><g font-family="Arial, sans-serif" fill="#f0f7ff">{body}</g></svg>')
def t(x,y,a,z=14,c='#f0f7ff',anchor='middle'):
 return f'<text x="{x}" y="{y}" fill="{c}" font-size="{z}" font-weight="bold" text-anchor="{anchor}">{html.escape(str(a))}</text>'
def box(x,y,w,h,c='#163954',r=6):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
def line(p,c='#466982',s=2):return f'<polyline points="{" ".join(f"{x},{y}" for x,y in p)}" stroke-width="{s}" stroke-linecap="round" stroke-linejoin="round" stroke="{c}" fill="none"/>'
def dot(x,y,r,c):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
aqua='#4ee0d0'; gold='#ffc461';dark='#071c30';ice='#78c6ff'
def controls(id,title,labs):
 b=t(24,33,title.upper(),18,ice,'start')+t(774,33,'SIM  /  STATE MONITOR',13,aqua,'end')
 for j,L in enumerate(labs):
  x=20+j%3*255;y=50+j//3*60
  b+=box(x,y,246,51)+dot(x+25,y+25,11,dark)+dot(x+25,y+25,6,[aqua,gold,ice][j%3])+t(x+46,y+31,L.upper(),14,'white','start')
 svg(id+'-panel',800,188,b)
def pt(r,u):return [round(400+r*math.sin(u)),round(201+r*math.cos(u))]
def plan(o,mode,n,k,batch):
 id=o['id'];ring=mode in ('ring','cluster')
 b=t(20,28,'BOARDING  /  '+o['name'].upper(),17,ice,'start')+t(778,28,'LOCAL X →   Z ↓',12,aqua,'end')
 b+=box(55,48,690,336,'#102e43',18)+box(65,58,670,316,'#0a2439',13)
 b+=box(630,306,96,46)+t(678,325,'OPERATOR',12)+t(678,342,'BOOTH' if o['booth'] else 'PODIUM',11,ice)
 b+=t(170,433,'IN  ↑',15,aqua)+t(549,433,'OUT  ↓',15,gold)
 start=[[170,413],[170,374]];end=[[549,374],[549,413]]
 if mode=='station':
  b+=dot(400,168,101,'#173c58')+dot(400,168,85,dark)+t(400,163,'INDEXED',15)+t(400,184,'DOCK',14,ice)
  for j in range(n):
   x,y=pt(94,2*math.pi*j/n);y-=33;b+=dot(x,y,11,ice)+t(x,y+4,j+1,11,dark)
 if ring:b+=dot(400,201,152,'#163950')+dot(400,201,116,dark)+dot(400,201,22,'#205475')+t(400,206,'HUB',12)
 slots=[];shown=[]
 for i in range(n):
  if ring:
   u=math.tau*(i+.5)/n;v=u if u<math.pi else u-math.tau
   p=pt(101,u);steps=math.ceil(abs(v)*6)+1
   ins=[[268,360],[400,353]]+[pt(144,v*j/steps) for j in range(steps+1)]
   outs=[pt(125,v*j/steps) for j in reversed(range(steps+1))]+[[400,360],[549,360]]
  elif mode=='station':
   p=[400+int(105*(i%batch-(batch-1)/2)),302];ins=[[170,327],[p[0]-35,327]];outs=[[p[0]+36,353],[549,353]]
  elif mode in ('walk','slide'):
   p=[260+round(280*i/max(1,n-1)),123];ins=[[128,340],[128,84],[p[0],84]]
   outs=[[p[0],288],[549,318]]
  else:
   cols=4 if mode=='arena' else (n if mode=='train' else 1)
   p=[int(400+(i%cols-(cols-1)/2)*min(75,440/cols)),int(113+180*(i//cols)/max(1,math.ceil(n/cols)-1))]
   if mode=='train':p[1]=193
   ins=[[115,356],[115,p[1]+23],[p[0]-20,p[1]+23]];outs=[[p[0]+20,p[1]-23],[590,p[1]-23],[590,359]]
  for h in range(k):
   q=[round(p[0]+(h-(k-1)/2)*(12 if k<=4 else 18)),p[1]]
   slots.append(dict(seat=f'{i+1:02}-{h+1}',unit=i+1,batch=i//batch+1,enter=start+ins+[q],exit=[q]+outs+end,anchor='station' if mode=='station' else 'home'))
  if mode!='station' or i<batch:shown.append(p)
 for path,c in [("enter",aqua),("exit",gold)]:b+=line(slots[0][path],c,4)
 for j,(x,y) in enumerate(shown):b+=dot(x,y,10 if n>24 else 14,gold if j==0 else ice)+t(x,y+4,j+1,11,dark)
 b+=t(92,83,'FENCE',10,ice)+t(403,432,'Unit 1 route',12)
 svg(id+'-map',800,449,b)
 return slots
def support(id,name,kind,staff):
 b=t(20,29,name.upper()+'   /   SITE PLAN',16,ice,'start')
 restricted=id in 'diesel distro water-tank haul bunk shop stock operator chain-cart lights'.split()
 if restricted:labs=['Service lane','Staging','Equipment','Staff only','Barrier','Public bypass']
 elif kind=='Games':labs=['Prize stock','Host','Target / display','Play line','Queue','Collect']
 elif kind=='Food':labs=['Restock','Prep','Finish','Order','Wait','Pickup']
 else:labs=['Service lane','Crew','Station','Arrivals','Pause','Departures']
 for j,l in enumerate(labs):
  x=25+(j%3)*255;y=48+(j//3)*100
  b+=box(x,y,238,63,'#183a55' if j<3 else '#114451')+t(x+119,y+36,l,16)
 b+=line([(20,129),(776,129)],gold,4)+t(400,238,'BACK   /   '+str(staff)+' STAFF           •           FRONT   /   FLOW  →',13,aqua)
 svg(id+'-map',800,257,b)
def phases(total,items,weights):
 edges=[round(total*sum(weights[:j])/sum(weights)) for j in range(len(items)+1)]
 return [{'start':s,'end':e,'action':l} for s,e,l in zip(edges,edges[1:],items)]
def tab(title,ls,unit='min'):
 return f'\n### {title}\n\n| {unit} | Scene cue |\n|---|---|\n'+''.join(f"| {e['start']}–{e['end']} | {e['action']} |\n" for e in ls)
def diagram(id):
 return f'\n![Guest and crew layout](../svg/{id}-map.svg)\n\n![Fictional interface](../svg/{id}-panel.svg)\n'
def save(o,body,up,down,crew,tear):
 id=o['id'];o['setupMin']=up;o['strikeMin']=down;o['setupCrew']=crew;o['strikeCrew']=tear
 body+=f"""
## From truck to midway

**Scene budget** · {crew} people for {up} min in · {tear} people for {down} min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.
"""
 body+=tab('Build montage',o['setup'])+tab('Strike montage',o['strike'])
 body+="""
### Placement

"""+o['site']+""" On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
"""
 write('docs/pages/'+id+'.md',f"""# {o['name']}

![{o['alias']}](../art/{id}.webp)

**{o['alias']}** · {o['category']} · [Scene data](../data/{id}.json)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

"""+body)
 write('docs/data/'+id+'.json',json.dumps(o,indent=1))
 ALL.append({k:v for k,v in o.items() if k not in ['setup','strike','paths','motion','light','cycle']})
def read(f):
 for l in Path('tools/'+f+'.txt').read_text().splitlines():yield l.split('|')
examples={'sky-stitch':'[Chance sheet](../SOURCES.md) · 42 in minimum and 5,440 lb aggregate for its 32 chairs. The 170 lb figure is an average, not an individual limit. Its listed 65 kW splits into 30 drive and 35 incandescent lights.','loop':'[Chance](../SOURCES.md) describes twelve two-person cars with two cars loading together on one trailer. [Reithoffer](../SOURCES.md) lists 48 in, no single riders and at most 340 lb combined per car for its example.','dragon':'48 in on one listed Dragon Wagon.','carousel':'36 in accompanied, 42 in alone on one listed carousel.','slide':'36 in accompanied, 42 in alone on one listed slide.','wheel':'48 in for one wheel. A different 16-car model lists 42 in accompanied or 48 alone.','rotor':'46 in on one open rotor.','saucer':'48 in on one enclosed rotor.','planes':'36 in accompanied or 42 alone for a listed plane attraction.'}
for id,name,alias,nums,feel,motion,bar,truck,floor,frame,cars,color,light,wear,display in read('rides'):
 mode,*p=nums.split();n,k,batch,tix,thrill,sick,run,load,exit,kw,up,down,crew,tear,staff,booth=map(int,p)
 groups=n//batch;cap=n*k;total=load+run+exit
 walk=mode in ['walk','slide','arena'] and id!='dodgems'
 indexing=groups>1
 o=dict(id=id,name=name,category='Rides',alias=alias,mode=mode,units=n,placesPerUnit=k,capacity=cap,tickets=tix,thrill=thrill,queasiness=sick,motion=motion,booth=bool(booth),staff=staff,showKW=kw,seconds=dict(board=load,show=run,clear=exit),batchUnits=batch,groups=[list(range(i+1,i+batch+1)) for i in range(0,n,batch)],restrictionProfile=None,restraint=bar,operatorXZ=[678,329],light=light,palette=color)
 o['site']=('Give the structure a full prepared pad with a dedicated carrier route and space for separate loads.' if up>=260 else 'Use a prepared pitch with a clear rear service lane and separate queue frontage.')
 o['paths']=plan(o,mode,n,k,batch)
 controls(id,name,['entry gate',display,'exit gate','group / '+str(groups),'start / hold','stop / reset'])
 o['setup']=phases(up,['Park the closed load. '+truck+'.','Show the site changing from reserved to prepared. Reveal support props and mark the work area.',floor.capitalize()+'.',frame.capitalize()+'.',cars.capitalize()+'.','Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release.'],[8,14,18,24,26,10])
 o['strike']=phases(down,['Clear the guest graph and fade to work lights. Cut to the released work scene.','Remove the queue dressing and stow light props.','Return passenger pieces to their transport poses. Reverse this reveal — '+cars+'.','Collapse the main silhouette in a slow reverse blend — '+frame+'.','Close the platform or base layers — '+floor+'.','Show the closed load with inventory complete. '+truck+'.'],[8,15,26,24,17,10])
 if id=='sky-stitch':
  o['setup']=phases(up,['Bed arrives with mast down, wings upright and 32 seats tucked in shallow side trays.','Cut to supported bed. The center strip remains fixed while the long deck leaves open.','The folded crown lifts from horizontal. Extend the visible ram and keep both cylinder ends on their pivots.','Spread radial arms. Numbered chairs move from trays to deck marks, chains initially coiled.','Uncoil each pair into straight runs, then blend to a hanging catenary as the head rises.','Reveal skirts, queue and station. Cut past inspection to an empty light sweep.'],[10,30,30,40,50,20])
  o['strike']=phases(down,['Fade the show, clear riders, cut to a closed work scene.','Lower to parked chair height. Let the chain legs sag while the seats rest on their marks.','Turn each chain into a loose pile next to its seat. Leave two piles visible longer than the rest.','Transfer bundles in staggered pairs to numbered under-bed lockers on both sides.','Fold crown ribs inward. Retract the visible ram and ease the mast into the lengthwise cradle.','Fold side floors against the long bed and reveal a road-ready exterior.'],[8,12,23,30,25,12])
 o['cycle']=phases(run,['Invite the first steps','Move through the attraction','Feature room or lane','Reach the return area','Pause at the clear point'] if walk else ['Close the visible '+bar+' and freeze admissions','Ease into the first movement','Play the feature motion','Coast toward the home pose','Damp residual motion and confirm the dock pose'],[7,18,50,19,6])
 policy='Admit the whole party in one wave.' if walk else ('All units accept guests together. Fill the farthest places first.' if not indexing else f'Exchange {batch} unit(s) at the fixed dock per stop. {groups} stops serve a full roster. Show about {load/groups:.1f} s in and {exit/groups:.1f} s out per group, including index pauses.')
 if mode=='station':policy+=' Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only.'
 if id=='double':policy+=' Units 1–8 belong to wheel A and 9–16 to B.'
 if id=='dodgems':policy+=' Rebuild exit paths from the actual parked car positions before guests leave.'
 if id=='carousel':policy+=' The manifest models individual mounts. The scenic carriage is unoccupied.'
 rule=examples.get(id,'No verified model-specific minimum or maximum in this profile.')
 b=f"""{feel}

**{tix} tickets** · Thrill {thrill}/5 · Queasiness {sick}/5 · {staff} on shift · {kw} kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

{n} units × {k} place(s) = **{cap} places**. {policy}

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| {load} s | {run} s | {exit} s | {total} s | {int(cap*3600/total)} |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · {'Glazed booth' if booth else 'Open podium'} at the front right looking across the admission edge. {('Attendants cover the approach and return.' if staff>1 else 'One host watches both lanes.')} The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · {bar.capitalize()}. {rule} [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.
{diagram(id)}
## Motion and lights

{motion}

**Finish** · {color}. Model {wear}.

**Show cue** · {light.capitalize()}. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every {round(3.6-.42*thrill,2)} s, then resolve to a stationary outline at the dock. Keep gate lighting separate.
"""
 b+=tab('Show timeline',o['cycle'],'s')
 if id=='sky-stitch':b+='\n[Open the swing rig storyboard](../SWINGS.md) · [Separate chain cart](chain-cart.md)\n'
 save(o,b,up,down,crew,tear)
for f,kind in [('games','Games'),('food','Food'),('site','Grounds')]:
 for id,name,alias,nums,*a in read(f):
  vals=list(map(float,nums.split()))
  o=dict(id=id,name=name,alias=alias,category=kind,tickets=None)
  if kind=='Games':
   tx,tries,dur,staff=map(int,vals);play,demo,kit,wear,color=a
   powered=id in ['water','roll','claw','moles','fish','ducks']
   kw=1.5 if powered else .4
   up,down,crew=(85,55,3) if powered or id in ['hammer','ladder','dunk'] else (40,25,2)
   o.update(tickets=tx,attempts=tries,playSeconds=dur)
   labs=['ticket check','round timer','turns left','result','reset scene','prize tier']
   desc=f"""{play}

**{tx} tickets** · {tries} attempt(s) in a {dur} s turn · {staff} host(s). Allow another {15 if dur<60 else 30} s for turnover. Scores and tickets are relative game values.

### What makes it tricky

{demo} The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. {'Offer a mirror check and hand back belongings.' if id=='face' else 'Show the result, hand off any award to the right and restore the play surface.'} The host faces the line with stock behind. {'The target area is closed to guests between rounds.' if id not in ['face','ladder','hammer'] else 'Leave a clear one-person activity bay.'}"""
   build='Open the frontage and show '+kit;remove='Clear the last round and return loose props and stock to bins'
   light='a two-step border chase, steady play light and a three-second result pulse'
   plume='no combustion plume'
  elif kind=='Food':
   kw,gas,dur,staff=vals;staff=int(staff);recipe,kit,wear,plume,color=a
   crew=3 if gas or kw>3 else 2;up=90 if crew==3 else 45;down=65 if crew==3 else 35
   o.update(LPGkgPerHour=gas,orderSeconds=dur)
   labs=['orders','stock','pickup','service light','restock','shift state']
   desc=f"""**Service loop** · {recipe}

Budget {int(dur)} s per order on a stocked line and {staff} worker(s). Four orders ahead add about {int(dur*4)} s with a single service lane. Batch preparation can run behind the window. Mark an empty batch as waiting rather than serving an invisible item.

### Counter and supply

Orders enter left and pickup is on the right. {'The vendor pivots between the case and handoff.' if staff==1 else 'Split the register and the preparation pose. Pass finished portions across the inner shelf.'} Stage deliveries behind the unit. Leave the wash point and closed waste props off the guest path.

**Fuel animation** · {gas:g} kg/h LPG budget in game. {'Wood is tracked separately as a prop.' if id=='smoke' else 'No dedicated combustion source in this preset.' if not gas else 'Track fuel stock separately from electrical demand.'}"""
   light='a warm counter strip and slow alternating perimeter bulbs'
   build='Raise the awning and expose '+kit;remove='Close the service window, clear displayed food and roll away supply bins'
  else:
   kw,up,down,crew,staff=vals;up,down,crew,staff=map(int,[up,down,crew,staff])
   desc,build,remove,kit,wear,display,color=a
   light='steady task spill with a small state indicator' if id not in ['rails','trash','toilets','crossing','chain-cart','haul','arch'] else ('an amber chase over the entry' if id=='arch' else 'reflected midway color and no powered decorative lamps')
   plume='localized warm air at the exhaust outlet' if id in ['diesel','haul'] else 'no local engine plume in this scene'
   labs=[display,'yard access','shift state','inspect view','work light','reset scene']
   desc+='\n\n### Scene logic\n\nRecord **'+display+'** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).'
   if id=='diesel':
    o['fuelCurve']=[[.5,28],[.75,41],[1,56]];o['primeKW']=182
    desc+='\n\n**Example source** · The [182 ekW reference](../SOURCES.md) gives 28, 41 and 56 L/h at half, three-quarter and full load. Animate a varying meter and fan pitch. Zero below refers to consumer load. The trailer supplies power. Do not infer capacity for a real midway from this example.'
   if id=='chain-cart':desc+='\n\n[Chain states and seat IDs](../SWINGS.md)'
  support(id,name,kind,staff);controls(id,name,labs)
  o.update(staff=staff,showKW=kw,site='Reserve a serviced pitch with a firm frontage and a separate backstage access strip.' if id not in ['rails','crossing','trash','dining'] else 'Use a prepared walking surface with clear passage at each end.',palette=color,light=light)
  o['setup']=phases(up,['Show the packed load at the reserved pitch.',build[0].upper()+build[1:]+'.','Reveal '+(kit if kind=='Grounds' else 'the dressed counter, crew and waiting marks')+'.','Set the open state and reveal '+light+'.'],[15,42,28,15])
  o['strike']=phases(down,['Stop arrivals and clear the frontage.',remove[0].upper()+remove[1:]+'.','Transition to packed inventory for '+kit+'.','Show an empty pitch with only surface marks.'],[15,35,35,15])
  save(o,desc+f"""

## Art and service notes

- **Inventory** · {kit}.
- **Palette** · {color}. Show {light}.
- **Surface story** · {wear}. Atmosphere cue — {plume}.
- **Sim demand** · {kw:g} kW electric · {staff} assigned during use. Controls below describe the simulation overlay even on unpowered props.
{diagram(id)}
""",up,down,crew,crew)
write('docs/catalog.json',json.dumps(ALL,indent=2))
s="""# AvioWeave Carnival

![AvioWeave Carnival](docs/cover.jpg)

A traveling show from road arrival to the last trailer out. Open **docs/index.html** (or the live GitHub Pages site) to search all 90 entries, select a place on a ride and play or scrub its boarding and exit paths. Choose an illustration to open its field card. All names are provisional nicknames, not final or trademark-cleared. Tickets express relative game value only.

[Ride index](docs/Rides.md) · [Games](docs/Games.md) · [Food](docs/Food.md) · [Grounds](docs/Grounds.md)

[Chain swing storyboard](docs/SWINGS.md) · [Midway plan and power](docs/SITE.md) · [Scene conventions](docs/SIM.md) · [Reference notes](docs/SOURCES.md) · [Catalog data](docs/catalog.json)

This is a visual design library for a simulator. Real machines vary. Numbers are authored game settings unless explicitly cited. No equipment instructions or certification are implied.
"""
for kind in ['Rides','Games','Food','Grounds']:
 items=[x for x in ALL if x['category']==kind]
 ss='\n## '+kind+'\n\n| | | |\n|---|---|---|\n'
 ssRoot=ss
 for i in range(0,len(items),3):
  ss+='| '+' | '.join(f"""[![{x['name']}](art/{x['id']}.webp)](pages/{x['id']}.md)<br>**[{x['name']}](pages/{x['id']}.md)**<br>{x['alias'].split(',')[0]}""" for x in items[i:i+3])+' |\n'
  ssRoot+='| '+' | '.join(f"""[![{x['name']}](docs/art/{x['id']}.webp)](docs/pages/{x['id']}.md)<br>**[{x['name']}](docs/pages/{x['id']}.md)**<br>{x['alias'].split(',')[0]}""" for x in items[i:i+3])+' |\n'
 s+=ssRoot;write('docs/'+kind+'.md','[Midway](../README.md)\n'+ss)
write('README.md',s)
b=t(24,32,'MIDWAY   /   LAYERS',17,ice,'start')
for j,l in enumerate(['Generator','Distribution','Ride backs','Restock','Kitchen','Queue','Protected crossing','Gate','Dining','Guest route']):
 x=20+(j%5)*156;y=68+(j//5)*135
 b+=box(x,y,143,52,'#19374d' if j<5 else '#125050')+t(x+71,y+31,l,13)
b+=line([(94,127),(94,148),(403,148),(403,127)],gold,5)+line([(247,149),(247,194)],gold,5)+line([(92,190),(715,190)],aqua,4)+t(650,155,'Service side',15,gold)+t(390,285,'Public side   •   schematic only',14,aqua)
svg('site',810,305,b)
b=''
for j,title in enumerate(['Road pose','Deck wings','Mast rising','Chairs staged','Chains hanging','Running','Settling','Loose piles','Side racks']):
 x=300*(j%3);y=220*(j//3)
 b+=box(x+5,y+5,290,210,'#0f2e45')+t(x+18,y+29,str(j+1).zfill(2)+'    '+title,15,ice,'start')
 b+=line([(x+18,y+192),(x+282,y+192)],'#476278',2)
 for q in [66,89,231]:b+=dot(x+q,y+179,12,dark)+dot(x+q,y+179,5,'#56758f')
 b+=box(x+37,y+151,229,16,'#687c90')+box(x+106,y+166,106,20,dark)
 if j in (0,8):
  for k in range(8):b+=box(x+110+k*12,y+170,9,11,'#ff8161',2)
 if j==0:b+=box(x+39,y+118,222,33,'#255675')
 else:b+=line([(x+13,y+149),(x+286,y+149)],aqua,4)
 if j in (0,1,8):b+=box(x+60,y+126,172,18,ice)+box(x+41,y+109,22,41,gold)
 elif j==2:
  b+=line([(x+167,y+143),(x+78,y+56)],ice,14)+line([(x+61,y+73),(x+95,y+39)],gold,12)+line([(x+70,y+145),(x+117,y+95)],aqua,5)
 else:
  Y=y+[0,0,0,83,62,48,74,84][j]
  b+=box(x+139,Y,22,y+146-Y,ice)+line([(x+61,Y+9),(x+149,Y-5),(x+240,Y+9)],gold,8)
  for k in range(6):
   a=x+60+36*k;h=y+136;d=a
   if j in (4,5,6):
    if j==5:d+=(-36 if k<3 else 36);h-=26
    if j==4:h-=9
    for u in [-5,5]:b+=line([(a+u,Y+10),(d+u,h)],'#d9f5ff',1.8)
   elif j==3:b+=line([(a-12,h-19),(a-12,h+9),(a+12,h+9),(a+12,h-20)],aqua,1.4)
   else:
    for m in range(4):b+=f'<ellipse cx="{a-7+4*m}" cy="{h-5-m%2*5}" rx="6" ry="3" stroke="{aqua}" fill="none"/>'
   b+=box(d-9,h,18,9,'#ff805f',2)
svg('swing',900,660,b)
