"""Compose native artwork around unaltered simulator screenshots, then render promos."""
from pathlib import Path
from xml.sax.saxutils import escape
import argparse, base64, json, subprocess, struct
import cairosvg
parser=argparse.ArgumentParser();parser.add_argument('screens');parser.add_argument('output');parser.add_argument('--branding-only',action='store_true');args=parser.parse_args()
screens=Path(args.screens);out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
base=Path(__file__).resolve().parents[1]/'apps/capsule-duo/ios/CapsuleDuo/Assets.xcassets'
def data(path):return 'data:image/png;base64,'+base64.b64encode(path.read_bytes()).decode()
scenery=data(base/'Sunrise.imageset/art.png');icon=data(base/'EnvelopeBrand.imageset/art.png')
def text(x,y,words,size=54,color='#f7f2e7',serif=False,anchor='start'):
 family = "DejaVu Serif" if serif else "DejaVu Sans"
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-family="{family}" text-anchor="{anchor}">{escape(words)}</text>'
def render(name,w,h,headline,sub,screen=None,wide=False):
 body=f'<rect width="{w}" height="{h}" fill="#160c25"/><image href="{scenery}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" opacity=".46"/><rect width="{w}" height="{h}" fill="url(#shade)"/>'
 if wide:
  body+=f'<image href="{icon}" x="95" y="100" width="140" height="140"/>'
  body+=text(95,315,'DEAR TOMORROW',27,'#e4c997')
  for i,line in enumerate(headline): body+=text(95,440+i*90,line,74,'#f7f2e7',True)
  for i,line in enumerate(sub):body+=text(95,705+i*48,line,31,'#d9cfe1')
  if screen:
   iw,ih=struct.unpack('>II',screen.read_bytes()[16:24])
   fw=min(518,924*iw/ih);fh=fw*ih/iw;fx=1551-fw/2;fy=(h-fh)/2
   body+=f'<rect x="{fx-18}" y="{fy-18}" width="{fw+36}" height="{fh+36}" rx="44" fill="#0c0715" stroke="#e4c997" stroke-width="2"/>'
   body+=f'<image href="{data(screen)}" x="{fx}" y="{fy}" width="{fw}" height="{fh}" preserveAspectRatio="xMidYMid meet"/>'
  else:body+=f'<image href="{icon}" x="1220" y="235" width="550" height="550"/>'
  body+=text(95,h-68,'CTNETWORK STUDIOS  ·  COMING TO IPHONE',22,'#e4c997')
 else:
  body+=text(w/2,130,'DEAR TOMORROW',28,'#e4c997',anchor='middle')
  for i,line in enumerate(headline):body+=text(w/2,270+i*94,line,76 if w>1200 else 62,'#f7f2e7',True,'middle')
  sy=270+len(headline)*94
  for i,line in enumerate(sub):body+=text(w/2,sy+i*46,line,32 if w>1200 else 27,'#d9cfe1',anchor='middle')
  top=sy+len(sub)*46+60;bottom=h-150
  if screen:
   sw=w-160;sh=bottom-top
   iw,ih=struct.unpack('>II',screen.read_bytes()[16:24])
   fw=min(sw,sh*iw/ih);fh=fw*ih/iw;fx=(w-fw)/2;fy=top+(sh-fh)/2
   body+=f'<rect x="{fx-15}" y="{fy-15}" width="{fw+30}" height="{fh+30}" rx="36" fill="#0d0716" stroke="#e4c99766" stroke-width="2"/>'
   body+=f'<image href="{data(screen)}" x="{fx}" y="{fy}" width="{fw}" height="{fh}" preserveAspectRatio="xMidYMid meet"/>'
   body+=text(w/2,h-75,'Actual app screen · Sample memories',23,'#c2b3ce',anchor='middle')
  else:
   body+=f'<defs><clipPath id="brandIcon"><rect x="{w*.18}" y="{top+50}" width="{w*.64}" height="{w*.64}" rx="{w*.12}"/></clipPath></defs>'
   body+=f'<image href="{icon}" x="{w*.18}" y="{top+50}" width="{w*.64}" height="{w*.64}" clip-path="url(#brandIcon)"/>'
   body+=text(w/2,h-190,'Coming to iPhone',34,'#e4c997',anchor='middle')
   body+=text(w/2,h-100,'CTNETWORK STUDIOS',22,'#d9cfe1',anchor='middle')
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#160c25" stop-opacity=".2"/><stop offset="1" stop-color="#160c25" stop-opacity=".9"/></linearGradient></defs>{body}</svg>'
 path=out/(name+'.png');cairosvg.svg2png(bytestring=svg.encode(),write_to=str(path));return path

if args.branding_only:
 render('launch-artwork',1080,1920,['Your memories.','Yours forever.'],['A little piece of today,','waiting for tomorrow.'])
 raise SystemExit(0)

def pick(*names):
 for n in names:
  p=screens/(n+'-snapshot-2.png')
  if p.exists():return p
 raise FileNotFoundError(names)
home=pick('iphone-home','shelf');letter=pick('iphone-write','write');opened=pick('iphone-opened','opened');vault=pick('vault');sealed=pick('sealed');welcome=pick('welcome')
store=[(['A little piece','of today.'],['Waiting for your tomorrow.'],home),(['Words worth','coming back to.'],['Write a letter to your future self.'],letter),(['Give a memory','its moment.'],['Choose a date or an Open When moment.'],sealed),(['Your own','Memory Vault.'],['Browse, revisit and reply.'],vault),(['Meet the person','you used to be.'],['Make room for reflection.'],opened),(['Your memories.','Yours forever.'],['One purchase. All features included.'],welcome)]
for i,(head,sub,screen) in enumerate(store,1):render(f'app-store-{i:02}',1320,2868,head,sub,screen)
wideframes=[]
for i,(head,sub,screen) in enumerate(store):wideframes.append(render(f'wide-frame-{i}',1920,1080,head,sub,screen,True))
render('launch-artwork',1080,1920,['Your memories.','Yours forever.'],['A little piece of today,','waiting for tomorrow.'])

def video(name,frames,w,h):
 clips=[]
 for i,frame in enumerate(frames):
  clip=out/(name+f'-part-{i}.mp4')
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-loop','1','-i',str(frame),'-vf',f"scale={w}:{h},zoompan=z='min(zoom+0.00018,1.025)':d=150:s={w}x{h}:fps=30,fade=t=in:st=0:d=0.3,fade=t=out:st=4.7:d=0.3",'-t','5','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-an',str(clip)],check=True)
  clips.append(clip)
 manifest=out/(name+'-concat.txt');manifest.write_text(''.join("file '"+str(p.resolve())+"'\n" for p in clips))
 target=out/(name+'.mp4');duration=5*len(frames)
 chord='0.012*(sin(2*PI*110*t)+sin(2*PI*164.81*t)+sin(2*PI*220*t))'
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(manifest),'-f','lavfi','-i',f'aevalsrc={chord}:s=48000:d={duration}','-af',f'afade=t=in:d=1,afade=t=out:st={duration-2}:d=2','-c:v','copy','-c:a','aac','-b:a','128k','-t',str(duration),'-movflags','+faststart',str(target)],check=True)
 for p in clips:p.unlink()
 manifest.unlink()
 result=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(target)]))
 assert abs(float(result['format']['duration'])-duration)<0.1
 assert any(s['codec_name']=='h264' and s['width']==w and s['height']==h for s in result['streams'])
 return {'name':target.name,'seconds':duration,'width':w,'height':h,'original_audio':'Synthesized ambient A/E chord; no third-party recording'}
reports=[video('Dear_Tomorrow_Promo_30s',wideframes,1920,1080)]
social=[('Future_Self',['Dear future me.','Remember today.'],['A letter for who you’ll become.'],letter),('Loved_Ones',['Some moments','deserve a place.'],['Preserve memories for the people you love.'],home),('Milestones',['Look how far','you’ve come.'],['Return to a memory. Start a new chapter.'],opened)]
for name,head,sub,screen in social:
 frames=[render(name+'-1',1080,1920,head,sub,screen),render(name+'-2',1080,1920,['A little piece','of today.'],['Your own personal time capsule.'],screen),render(name+'-3',1080,1920,['Your memories.','Yours forever.'],['One purchase. All features included.'])]
 reports.append(video('Dear_Tomorrow_'+name+'_15s',frames,1080,1920))
(out/'media-validation.json').write_text(json.dumps(reports,indent=2))
(out/'README.txt').write_text('Dear Tomorrow prelaunch marketing package.\nSix App Store compositions at 1320x2868 use unaltered genuine simulator screenshots with sample memories.\nOne 30-second landscape promotional video and three 15-second vertical promotional videos.\nThese are marketing promos, not uploaded App Store app-preview recordings.\nOriginal quiet synthesized ambient audio. No third-party licensed music.\nNo promotional posts have been published. Public launch remains owner controlled.\n')
print(json.dumps(reports,indent=2))
