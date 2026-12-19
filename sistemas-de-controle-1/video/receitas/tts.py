import sys,json,sherpa_onnx,soundfile as sf,numpy as np
d='kokoro-multi-lang-v1_0/'
cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
  model=d+'model.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data',dict_dir=d+'dict',lexicon=d+'lexicon-us-en.txt,'+d+'lexicon-zh.txt',lang='pt-br'),num_threads=4))
tts=sherpa_onnx.OfflineTts(cfg)
# entrada: json [[texto],...] ; saida: wav e tempos
inp=json.load(open(sys.argv[1])); out=sys.argv[2]
sr=None; chunks=[]; times=[]; t=0.4
chunks.append(np.zeros(int(24000*0.4),dtype=np.float32))
for s in inp:
    a=tts.generate(s,sid=42,speed=1.0); sr=a.sample_rate; x=np.array(a.samples,dtype=np.float32)
    # corta silencio das pontas
    nz=np.where(np.abs(x)>0.01)[0]
    if len(nz): x=x[max(0,nz[0]-240):nz[-1]+1200]
    d0=t; t+=len(x)/sr; times.append([round(d0,3),round(t,3)])
    gap=0.35; chunks+= [x,np.zeros(int(sr*gap),dtype=np.float32)]; t+=gap
y=np.concatenate(chunks); sf.write(out+'.wav',y,sr)
json.dump({'dur':round(t,3),'times':times},open(out+'.json','w'))
print(out,round(t,1))
