import numpy as np, soundfile as sf
SR=44100; rng=np.random.default_rng(3)
def T(d): return np.arange(int(d*SR))/SR
def save(n,x): x=x/(np.abs(x).max()+1e-9)*0.9; sf.write(f'build/sfx/{n}.wav',x.astype(np.float32),SR)
# record scratch: noise through a fast pitch-swept resonance, back-and-forth
t=T(0.55); sw=np.concatenate([np.linspace(0,1,len(t)//2),np.linspace(1,0.2,len(t)-len(t)//2)])
f=300+2200*sw; ph=np.cumsum(f)/SR; n=rng.standard_normal(len(t))
save('scratch', (np.sin(2*np.pi*ph)*0.6+n*0.5*np.abs(np.sin(2*np.pi*ph*0.5)))*np.exp(-t*2.5))
t=T(1.2); save('ding', (np.sin(2*np.pi*1568*t)+0.5*np.sin(2*np.pi*2350*t)+0.3*np.sin(2*np.pi*3136*t))*np.exp(-t*4))
t=T(0.35); g=np.sign(np.sin(2*np.pi*np.repeat(rng.uniform(80,900,int(len(t)/700)+1),700)[:len(t)]*t)); save('glitch', g*(rng.random(len(t))>0.3)*np.exp(-t*5))
t=T(0.6); f=180+400*np.abs(np.sin(t*30))*np.exp(-t*5); save('boing', np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5))
t=T(0.04); save('tick', rng.standard_normal(len(t))*np.exp(-t*150)+np.sin(2*np.pi*2400*t)*np.exp(-t*120))
t=T(0.25); n=rng.standard_normal(len(t)); save('shutter', n*(np.exp(-t*60)+0.6*np.exp(-np.maximum(t-0.09,0)*50)*(t>0.09)))
t=T(1.5); f=70*np.exp(-t*4)+30; sub=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2); save('hit', np.tanh((sub+rng.standard_normal(len(t))*np.exp(-t*25)*0.6)*2.5))
t=T(0.3); save('bloop', np.sin(2*np.pi*np.cumsum(400+800*t/0.3)/SR)*np.exp(-t*10))
print('ok')
