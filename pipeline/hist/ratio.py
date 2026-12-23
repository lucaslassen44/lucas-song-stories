import sys,json,numpy as np,soundfile as sf
for k in sys.argv[1:]:
  D='hist/'+k; tl=json.load(open(D+'/timeline.json')); n,sr=sf.read(D+'/narration_raw.wav'); p,_=sf.read(D+'/mix_preview_pre.wav'); p=p.mean(1); N=min(len(n),len(p)); n=n[:N]; p=p[:N]
  m=np.zeros(N,bool)
  for l in tl['lines']: m[int(l['at']*sr):int(l['end']*sr)]=True
  mus=p-n*(np.dot(p[m],n[m])/np.dot(n[m],n[m]))  # rough music+sfx residual
  v=np.sqrt(np.mean(n[m]**2)); a=np.sqrt(np.mean(mus[m]**2)); g=np.sqrt(np.mean(p[~m]**2))
  print(k,'voice over bed: %.1f dB'%(20*np.log10(v/a)),'| gaps vs voice: %.1f dB'%(20*np.log10(g/v)))
