#!/usr/bin/env python3
"""Confere um vídeo narrado e extrai folha de contato; não avalia estética ou áudio."""
import argparse,json,subprocess,sys
from pathlib import Path

def run(args):
 result=subprocess.run(args,capture_output=True,text=True,encoding='utf8',errors='replace')
 if result.returncode:raise RuntimeError(result.stderr.strip()or f'Falhou: {args[0]}')
 return result.stdout

def main():
 ap=argparse.ArgumentParser(description=__doc__)
 ap.add_argument('video',type=Path)
 ap.add_argument('--width',type=int,default=1080);ap.add_argument('--height',type=int,default=1920)
 ap.add_argument('--fps',type=float,default=30);ap.add_argument('--frames',type=int)
 ap.add_argument('--report',type=Path);ap.add_argument('--sheet',type=Path)
 args=ap.parse_args()
 if not args.video.is_file():raise ValueError(f'Vídeo não encontrado: {args.video}')
 data=json.loads(run(['ffprobe','-v','error','-count_frames','-show_entries','stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_frames,duration','-show_entries','format=duration,size','-of','json',str(args.video.resolve())]))
 video=next((s for s in data['streams']if s.get('codec_type')=='video'),None)
 if not video:raise ValueError('Arquivo sem vídeo')
 num,den=map(float,video['r_frame_rate'].split('/'));fps=num/den
 frames=int(video['nb_read_frames']);duration=float(data['format']['duration'])
 checks={'resolucao':video.get('width')==args.width and video.get('height')==args.height,'fps':abs(fps-args.fps)<.001,'audio_presente':any(s.get('codec_type')=='audio'for s in data['streams']),'duracao_positiva':duration>0,'quadros_presentes':frames>0}
 if args.frames is not None:
  checks['quadros_esperados']=frames==args.frames
  checks['duracao_esperada']=abs(duration-args.frames/args.fps)<max(.08,2/args.fps)
 report={'ok':all(checks.values()),'file':str(args.video.resolve()),'checks':checks,'probe':data,'limits':'Não avalia estética, fluidez, ciência ou loudness. Inspecionar imagens e medir áudio separadamente.'}
 if args.report:
  args.report.parent.mkdir(parents=True,exist_ok=True);args.report.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
 if not report['ok']:raise ValueError('Verificação falhou: '+', '.join(k for k,v in checks.items()if not v))
 if args.sheet:
  args.sheet.parent.mkdir(parents=True,exist_ok=True)
  samples=sorted(set(round(i*(frames-1)/8)for i in range(9)))
  select='+'.join(f'eq(n\\,{f})'for f in samples)
  run(['ffmpeg','-v','error','-y','-i',str(args.video.resolve()),'-vf',f'select={select},scale=360:640,tile=3x3','-frames:v','1',str(args.sheet.resolve())])
  if not args.sheet.is_file()or args.sheet.stat().st_size==0:raise ValueError('Folha de contato não foi gerada')
 print(json.dumps({'ok':True,'seconds':duration,'frames':frames,'width':video['width'],'height':video['height'],'fps':fps,'sheet':str(args.sheet)if args.sheet else None},ensure_ascii=False))

if __name__=='__main__':
 try:main()
 except (ValueError,RuntimeError,FileNotFoundError,KeyError)as e:print(f'ERRO: {e}',file=sys.stderr);sys.exit(1)
