"""Choose from configured devices; create new test devices from their type/runtime."""
import json, os, pathlib, re, sys

role,inventory,receipt=sys.argv[1:]
data=json.loads(pathlib.Path(inventory).read_text())
devices=[dict(d,runtime=r) for r,items in data['devices'].items() if 'iOS' in r for d in items]
if role=='duo':
    candidates=[d for d in devices if 'Duo' in d['name']]
    if not candidates: candidates=[d for d in devices if 'iPhone' in d['name']]
else:
    candidates=[d for d in devices if 'iPhone' in d['name'] and 'Duo' not in d['name'] and re.search(r'iOS-\d+-\d+$',d['runtime'])]
    if role=='small': candidates=[d for d in candidates if not any(x in d['name'] for x in ['Max','Plus'])]
    if candidates:
        version=lambda d:tuple(map(int,re.search(r'iOS-(\d+)-(\d+)$',d['runtime']).groups()))
        latest=max(map(version,candidates)); candidates=[d for d in candidates if version(d)==latest]
        if role=='standard': candidates.sort(key=lambda d:('Pro Max' not in d['name'],d['name']))
        else: candidates.sort(key=lambda d:(not any(x in d['name'] for x in ['SE','mini']),d['name']))
if not candidates: raise SystemExit('No configured simulator matches role '+role)
pick=candidates[0]
pathlib.Path(receipt).write_text(json.dumps(dict(source=os.environ.get('GITHUB_SHA'),model=pick['name'],runtime=pick['runtime'],role=role),indent=2))
print(pick['deviceTypeIdentifier'],pick['runtime'])
