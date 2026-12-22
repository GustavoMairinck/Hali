# Roteiro dos vídeos das receitas (A a D e G). Gera ../src/receitas.json.
# Cada cena: kick (título), rail (passo destacado na lista da receita, -1 = nenhum),
# itens: (fala para a voz, legenda ou None = igual à fala, bloco que aparece nessa frase ou None).
import json, math
R='\\textcolor{#FF8175}'; B='\\textcolor{#7DB7FF}'  # polos e zeros, tema escuro do site
def F(tex,hl=False): return {'t':'f','tex':tex,'hl':hl}
def P(html): return {'t':'p','html':html}
def Q(tag,html): return {'t':'q','tag':tag,'html':html}
def T(rows,hl=None): return {'t':'table','rows':rows,'hl':hl}
def BOX(html): return {'t':'box','html':html}
def plano(p,z=(),zones=False): return {'t':'plano','p':p,'z':list(z),'zones':zones}
def curva(z,wn,tmax,marks=True):
    def c(t):
        r=math.sqrt(1-z*z);wd=wn*r;return 1-math.exp(-z*wn*t)*(math.cos(wd*t)+z/r*math.sin(wd*t))
    W,H,l,rr,tt,b=760,330,50,20,20,40;ym=1.45
    X=lambda x:l+x/tmax*(W-l-rr); Y=lambda y:tt+(ym-y)/ym*(H-tt-b)
    d=' '.join(('M' if k==0 else 'L')+f'{X(k/400*tmax):.1f} {Y(c(k/400*tmax)):.1f}' for k in range(401))
    r=math.sqrt(1-z*z);tp=math.pi/(wn*r);ts=4/(z*wn);cm=c(tp)
    return {'t':'curva','W':W,'H':H,'d':d,'y0':Y(0),'y1':Y(1),'yb':[Y(1.02),Y(0.98)],'tp':[X(tp),Y(cm)],'ts':X(ts),'l':l,'r':W-rr,
            'ltp':f'Tp = {tp:.3f} s'.replace('.',','),'lup':f'pico {cm:.3f}'.replace('.',','),'lts':f'Ts = {ts:.2f} s'.replace('.',',')}

V={}
# ---------------- RECEITA A ----------------
V['A']={'title':'FTMF e estabilidade','steps':['Separe N e D','N em cima, D + N embaixo','Ache os polos','Olhe o sinal da parte real'],'scenes':[
 {'kick':'Como cai na prova','rail':-1,'items':[
  ('Na prova, essa questão vem assim.',None,Q('P1 · Q9 · 1,5 ponto',r'$G(s)=\dfrac{1}{s-0{,}5}$, realimentação unitária. Determine: a) a FTMF · b) o diagrama de polos e zeros · c) a estabilidade.')),
  ('O professor dá a gê da malha aberta e pede a malha fechada, os polos e se o sistema é estável.','O professor dá a G da malha aberta e pede a malha fechada, os polos e se o sistema é estável.',None),
  ('E esse é o primeiro passo de quase todas as outras contas da matéria.',None,None),
  ('A receita tem quatro passos. Vamos fazer com um exemplo.',None,F(r'G(s)=\dfrac{4}{(s+1)(s+3)}')),
 ]},
 {'kick':'Passo 1 · Separe N e D','rail':0,'items':[
  ('Passo um: separe o de cima, que chamamos de ene, e o de baixo, que chamamos de dê.','Passo 1: separe o de cima, que chamamos de N, e o de baixo, que chamamos de D.',F(r'N = 4 \qquad D = (s+1)(s+3)')),
  ('A fórmula da malha fechada só usa esses dois pedaços.',None,None),
 ]},
 {'kick':'Passo 2 · N em cima, D + N embaixo','rail':1,'items':[
  ('Passo dois: a malha fechada é sempre o ene em cima, e dê mais ene embaixo.','Passo 2: a malha fechada é sempre o N em cima, e D + N embaixo.',F(r'T(s)=\dfrac{N}{D+N}',True)),
  ('Primeiro abra o dê, multiplicando tudo por tudo.','Primeiro abra o D, multiplicando tudo por tudo.',F(r'(s+1)(s+3) = s^2 + 3s + s + 3 = s^2+4s+3')),
  ('Agora some o ene. O quatro não tem esse, então soma no cê, que é o três.','Agora some o N. O 4 não tem s, então soma no c (o 3).',F(r's^2+4s+3+\mathbf{4} = s^2+4s+7')),
  ('Pronto. A malha fechada é quatro sobre esse polinômio.','Pronto. A malha fechada é 4 sobre esse polinômio.',F(r'T(s)=\dfrac{4}{s^2+4s+7}',True)),
 ]},
 {'kick':'Passo 3 · Ache os polos','rail':2,'items':[
  ('Passo três: os polos são os valores de esse que zeram o de baixo.','Passo 3: os polos são os valores de s que zeram o de baixo.',F(r's^2+4s+7=0')),
  ('Como é segundo grau, use Bhaskara. Delta dá dezesseis menos vinte e oito, que é menos doze.','Como é 2º grau, use Bhaskara. Delta dá 16 − 28 = −12.',F(r'\Delta = 4^2 - 4\cdot 1\cdot 7 = -12')),
  ('Delta negativo vira jota. Os polos ficam em menos dois, mais ou menos um vírgula setenta e três jota.','Delta negativo vira j. Os polos ficam em −2 ± 1,73j.',F(r's=\dfrac{-4\pm j\,3{,}46}{2} = '+R+r'{-2 \pm 1{,}73j}')),
 ]},
 {'kick':'Passo 4 · Olhe o sinal','rail':3,'items':[
  ('Passo quatro: olhe só a parte real dos polos. Aqui é menos dois.','Passo 4: olhe só a parte real dos polos. Aqui é −2.',plano([[-2,1.73],[-2,-1.73]],zones=True)),
  ('Negativa quer dizer lado esquerdo. Todos os polos à esquerda: o sistema é estável.',None,BOX('Parte real negativa → lado esquerdo → <b class="g">estável</b>')),
 ]},
 {'kick':'Agora a questão da prova','rail':-1,'items':[
  ('Voltando à prova: gê era um sobre esse menos zero vírgula cinco.','Voltando à prova: G era 1/(s − 0,5).',F(r'N = 1 \qquad D = s - 0{,}5')),
  ('Dê mais ene dá esse mais zero vírgula cinco.','D + N dá s + 0,5.',F(r'T(s)=\dfrac{1}{s-0{,}5+1}=\dfrac{1}{s+0{,}5}',True)),
  ('O polo fica em menos zero vírgula cinco, e não tem zeros. Então é estável.','O polo fica em −0,5, e não tem zeros. Então é estável.',plano([[-0.5,0]])),
  ('Repare: a malha aberta tinha polo positivo e era instável. A realimentação estabilizou.',None,None),
 ]},
 {'kick':'Atalhos e resumo','rail':-1,'items':[
  ('Atalho um: segundo grau com todos os números positivos já é estável.',None,BOX('2º grau, todos positivos → já é <b class="g">estável</b>')),
  ('Atalho dois: se for terceiro grau, ou tiver ká, vá para a receita cê, do Routh.','Atalho 2: se for 3º grau, ou tiver K, vá para a receita C, do Routh.',BOX('3º grau ou tem K → <b>Receita C</b> (Routh)')),
  ('Resumindo: separe, some, ache o polo e olhe o sinal.',None,{'t':'check'}),
 ]},
]}
# ---------------- RECEITA B ----------------
V['B']={'title':'Especificações de 2ª ordem','steps':['a, b, c e ωn','ζ','ωd','Tp','%UP','Ts','Tr pela tabela','Esboço'],'scenes':[
 {'kick':'Como cai na prova','rail':-1,'items':[
  ('Na prova, essa questão vem assim.',None,Q('P1 · Q10 · 1,5 ponto',r'$G(s)=\dfrac{361}{s^2+16s+361}$. Determine $\zeta$, $\omega_n$, $T_p$, $\%UP$, $T_s$ e $T_r$ e esboce a resposta.')),
  ('Foi a discursiva de um ponto e meio da primeira prova, e é a aposta mais forte para a final.','Foi a discursiva de 1,5 ponto da 1ª prova, e é a aposta mais forte para a final.',None),
  ('Tudo sai de dois números, ômega ene e zeta. A receita tem oito passos, sempre na mesma ordem.','Tudo sai de dois números, ωn e ζ. A receita tem oito passos, sempre na mesma ordem.',F(r'G(s)=\dfrac{64}{s^2+6{,}4s+64}')),
 ]},
 {'kick':'Passo 1 · a, b, c e ωn','rail':0,'items':[
  ('Passo um: leia o de baixo como na Bhaskara, á esse ao quadrado, mais bê esse, mais cê.','Passo 1: leia o de baixo como na Bhaskara: as² + bs + c.',F(r'as^2+bs+c')),
  ('Aqui, á é um, bê é seis vírgula quatro, e cê é sessenta e quatro. O á tem que ser um.','Aqui a = 1, b = 6,4 e c = 64. O a tem que ser 1.',F(r'a=1,\quad b=6{,}4,\quad c=64')),
  ('Se o á fosse dois, você dividiria tudo por dois antes.','Se a = 2, você dividiria tudo por 2 antes.',F(r'2s^2+8s+50 \;\to\; s^2+4s+25')),
  ('Ômega ene é a raiz do cê. Raiz de sessenta e quatro: oito.','ωn é a raiz do c. Raiz de 64: 8.',F(r'\omega_n=\sqrt{c}=\sqrt{64}=8\ \text{rad/s}',True)),
 ]},
 {'kick':'Passo 2 · ζ','rail':1,'items':[
  ('Passo dois: zeta é o bê dividido por duas vezes ômega ene.','Passo 2: ζ é o b dividido por 2ωn.',F(r'\zeta=\dfrac{b}{2\omega_n}=\dfrac{6{,}4}{2\cdot 8}=\dfrac{6{,}4}{16}=0{,}4',True)),
  ('Zeta entre zero e um: subamortecido. Se der maior que um, a conta está errada.','ζ entre 0 e 1: subamortecido. Se der maior que 1, a conta está errada.',BOX('0 &lt; ζ &lt; 1 → subamortecido')),
 ]},
 {'kick':'Passo 3 · ωd, a frequência amortecida','rail':2,'items':[
  ('Passo três: calcule ômega dê, a frequência amortecida. É ômega ene vezes a raiz de um menos zeta ao quadrado.','Passo 3: calcule ωd, a frequência amortecida: ωd = ωn·√(1 − ζ²).',F(r'\omega_d=\omega_n\sqrt{1-\zeta^2}')),
  ('Substitua: oito vezes a raiz de um menos zero vírgula quatro ao quadrado. Dá oito vezes zero vírgula nove um sete, sete vírgula trinta e três.','Substitua: 8·√(1 − 0,4²) = 8 · 0,917 ≈ 7,33 rad/s.',F(r'\omega_d=8\cdot\sqrt{1-0{,}4^2}=8\cdot 0{,}917\approx 7{,}33\ \text{rad/s}',True)),
  ('Anote também a raiz, zero vírgula nove um sete. Ela volta no sobressinal.','Anote também √(1 − ζ²) ≈ 0,917. Ela volta no %UP.',None),
 ]},
 {'kick':'Passo 4 · Tp','rail':3,'items':[
  ('Passo quatro: tê pê, o instante de pico, é pi dividido por ômega dê.','Passo 4: Tp, o instante de pico, é π dividido por ωd.',F(r'T_p=\dfrac{\pi}{\omega_d}=\dfrac{3{,}1416}{7{,}33}\approx 0{,}429\ \text{s}',True)),
 ]},
 {'kick':'Passo 5 · %UP','rail':4,'items':[
  ('Passo cinco: o sobressinal sai em duas contas.','Passo 5: o sobressinal sai em duas contas.',F(r'\%UP = 100\,e^{-\zeta\pi/\sqrt{1-\zeta^2}}')),
  ('Primeiro o expoente: zeta vezes pi, dividido pela raiz de um menos zeta ao quadrado. Dá um vírgula trinta e sete.','Primeiro o expoente: ζ·π ÷ √(1 − ζ²). Dá 1,371.',F(r'\dfrac{\zeta\,\pi}{\sqrt{1-\zeta^2}}=\dfrac{0{,}4\cdot\pi}{0{,}917}\approx 1{,}371')),
  ('Depois, na calculadora, e elevado a menos um vírgula trinta e sete, vezes cem. Vinte e cinco vírgula quatro por cento.','Depois, na calculadora, e^(−1,371) × 100 = 25,4%.',F(r'100\,e^{-1{,}371}\approx 25{,}4\%',True)),
  ('Cuidado para não esquecer o sinal de menos no expoente.',None,None),
 ]},
 {'kick':'Passo 6 · Ts','rail':5,'items':[
  ('Passo seis: tê esse é quatro dividido por zeta vezes ômega ene.','Passo 6: Ts é 4 dividido por ζ·ωn.',F(r'T_s=\dfrac{4}{\zeta\,\omega_n}=\dfrac{4}{0{,}4\cdot 8}=\dfrac{4}{3{,}2}=1{,}25\ \text{s}',True)),
  ('Atalho: zeta vezes ômega ene é sempre a metade do bê. Seis vírgula quatro dividido por dois, três vírgula dois.','Atalho: ζ·ωn é sempre b ÷ 2. 6,4 ÷ 2 = 3,2.',None),
 ]},
 {'kick':'Passo 7 · Tr pela tabela','rail':6,'items':[
  ('Passo sete: tê érre sai da tabela que o professor dá na prova.','Passo 7: Tr sai da tabela que o professor dá na prova.',T([['ζ','0,3','0,4','0,5'],['ωn·Tr','1,321','1,463','1,638']],hl=2)),
  ('Para zeta zero vírgula quatro, a tabela dá um vírgula quatrocentos e sessenta e três. Divida por ômega ene.','Para ζ = 0,4 a tabela dá 1,463. Divida por ωn.',F(r'T_r=\dfrac{\text{tabela}(\zeta)}{\omega_n}=\dfrac{1{,}463}{8}\approx 0{,}183\ \text{s}',True)),
  ('Se o zeta cair no meio de duas colunas, faça uma regra de três.','Se o ζ cair no meio de duas colunas, faça uma regra de três.',None),
 ]},
 {'kick':'Passo 8 · Esboço','rail':7,'items':[
  ('Passo oito: para o esboço, marque o valor final, que aqui é um.','Passo 8: para o esboço, marque o valor final, que aqui é 1.',curva(0.4,8,2.0)),
  ('Marque o pico em tê pê, com altura um mais o sobressinal.','Marque o pico em Tp, com altura 1 + %UP.',None),
  ('E a faixa de dois por cento, onde a curva entra em tê esse e não sai mais.','E a faixa de ±2%, onde a curva entra em Ts e não sai mais.',None),
 ]},
 {'kick':'Agora a questão da prova','rail':-1,'items':[
  ('Na prova: ômega ene é raiz de trezentos e sessenta e um, dezenove. Zeta é dezesseis sobre trinta e oito, zero vírgula quatrocentos e vinte e um.','Na prova: ωn = √361 = 19. ζ = 16/38 ≈ 0,421.',F(r'\omega_n=\sqrt{c}=\sqrt{361}=19 \qquad \zeta=\dfrac{b}{2\,\omega_n}=\dfrac{16}{2\cdot19}\approx 0{,}421')),
  ('Seguindo os mesmos passos: tê pê zero vírgula cento e oitenta e dois, sobressinal vinte e três por cento, tê esse meio segundo.','Seguindo os mesmos passos: Tp ≈ 0,182 s, %UP ≈ 23,3%, Ts = 0,5 s, Tr ≈ 0,079 s.',F(r'\begin{gathered}T_p\approx0{,}182\ \text{s}\qquad \%UP\approx23{,}3\%\\ T_s=0{,}5\ \text{s}\qquad T_r\approx0{,}079\ \text{s}\end{gathered}',True)),
  ('O erro que mais tirou ponto foi dividir dezesseis só por ômega ene, em vez de duas vezes ômega ene.','O erro que mais tirou ponto foi dividir 16 só por ωn, em vez de 2ωn.',BOX('ζ = b ÷ <b>2</b>ω<sub>n</sub>')),
  ('Resumindo os oito passos.',None,{'t':'check'}),
 ]},
]}
# ---------------- RECEITA C ----------------
V['C']={'title':'Routh com K','steps':['Abra o de baixo','D + N = 0 e nomeie a₃…a₀','Esqueleto da tabela','Linha s¹: a cruz','Linha s⁰ repete a₀','Leia a 1ª coluna','Resolva e junte','Ku e Pu'],'scenes':[
 {'kick':'Como cai na prova','rail':-1,'items':[
  ('Na prova, essa questão vem assim.',None,Q('P2 · Q9 · 1,5 ponto',r'$G(s)=\dfrac{K(s+20)}{s(s+2)(s+3)}$, realimentação unitária. Determine o intervalo de $K$ que torna o sistema estável, aplicando Routh-Hurwitz.')),
  ('Foi a discursiva de um ponto e meio da segunda prova. A pergunta é: para quais valores de ká o sistema fica estável?','Foi a discursiva de 1,5 ponto da 2ª prova. A pergunta é: para quais valores de K o sistema fica estável?',None),
  ('A ideia é montar a tabela com o ká dentro, como se fosse um número qualquer. Vamos treinar com este exemplo.','A ideia é montar a tabela com o K dentro, como se fosse um número qualquer. Vamos treinar com este exemplo.',F(r'G(s)=\dfrac{K}{(s+1)(s+2)(s+3)}')),
 ]},
 {'kick':'Passo 1 · Abra o de baixo','rail':0,'items':[
  ('Passo um: abra o de baixo, dois parênteses por vez.','Passo 1: abra o de baixo, dois parênteses por vez.',F(r'(s+1)(s+2)=s^2+3s+2')),
  ('Depois multiplique o resultado pelo terceiro.',None,F(r'(s^2+3s+2)(s+3)=s^3+6s^2+11s+6')),
 ]},
 {'kick':'Passo 2 · D + N = 0 e os nomes','rail':1,'items':[
  ('Passo dois: some o ene e iguale a zero. O ká não tem esse, então soma no seis.','Passo 2: some o N e iguale a zero. O K não tem s, então soma no 6.',F(r's^3+6s^2+11s+(6+K)=0',True)),
  ('Agora dê nome aos coeficientes, do maior expoente para o menor: á três, á dois, á um e á zero.','Agora dê nome aos coeficientes, do maior expoente para o menor: a₃, a₂, a₁ e a₀.',F(r'\underbrace{1}_{a_3}s^3+\underbrace{6}_{a_2}s^2+\underbrace{11}_{a_1}s+\underbrace{(6+K)}_{a_0}')),
 ]},
 {'kick':'Passo 3 · O esqueleto da tabela','rail':2,'items':[
  ('Passo três: a tabela tem uma linha para cada potência, de esse três até esse zero.','Passo 3: a tabela tem uma linha para cada potência, de s³ até s⁰.',F(r'\begin{array}{c|cc} s^3 & a_3 & a_1\\ s^2 & a_2 & a_0\\ s^1 & b_1 & 0\\ s^0 & c_1 & \end{array}')),
  ('As duas de cima são os coeficientes em zigue-zague. O primeiro e o terceiro em cima, o segundo e o quarto embaixo.','As duas de cima são os coeficientes em zigue-zague: 1º e 3º em cima, 2º e 4º embaixo.',T([['s³','1','11'],['s²','6','6 + K']])),
  ('E o zero? Os coeficientes acabaram. À direita não tem mais nada, então essas casas valem zero.','E o 0? Os coeficientes acabaram. À direita não tem mais nada, então essas casas valem 0.',BOX('casa vazia = <b>0</b>')),
 ]},
 {'kick':'Passo 4 · Linha s¹: a cruz','rail':3,'items':[
  ('Passo quatro: bê um é á dois vezes á um, menos á três vezes á zero, tudo dividido por á dois.','Passo 4: b₁ = (a₂·a₁ − a₃·a₀) ÷ a₂.',F(r'b_1=\dfrac{a_2\,a_1-a_3\,a_0}{a_2}')),
  ('Substitua: seis vezes onze, menos um vezes seis mais ká, dividido por seis. Dá sessenta menos ká, sobre seis.','Substitua: (6·11 − 1·(6 + K)) ÷ 6 = (60 − K)/6.',F(r'b_1=\dfrac{6\cdot 11-1\cdot(6+K)}{6}=\dfrac{60-K}{6}',True)),
  ('O zero ao lado é a mesma cruz feita com as casas vazias. Zero menos zero, dá zero.','O 0 ao lado é a mesma cruz feita com as casas vazias: 0 − 0 = 0.',None),
 ]},
 {'kick':'Passo 5 · Linha s⁰ repete a₀','rail':4,'items':[
  ('Passo cinco: a última linha usa a mesma cruz, agora com as linhas esse dois e esse um.','Passo 5: a última linha usa a mesma cruz, agora com as linhas s² e s¹.',F(r'c_1=\dfrac{b_1\,a_0-a_2\cdot 0}{b_1}=\dfrac{b_1\,a_0}{b_1}=a_0')),
  ('O bê um cancela em cima e embaixo. Sobra á zero. Por isso a última linha sempre repete o último número da linha esse dois.','O b₁ cancela em cima e embaixo. Sobra a₀. Por isso a última linha sempre repete o último número da linha s².',T([['s³','1','11'],['s²','6','6 + K'],['s¹','(60 − K)/6','0'],['s⁰','6 + K','']],hl='r3')),
 ]},
 {'kick':'Passo 6 · Leia a 1ª coluna','rail':5,'items':[
  ('Passo seis: olhe só a primeira coluna. Um, seis, sessenta menos ká sobre seis, e seis mais ká.','Passo 6: olhe só a 1ª coluna: 1, 6, (60 − K)/6 e 6 + K.',T([['s³','1','11'],['s²','6','6 + K'],['s¹','(60 − K)/6','0'],['s⁰','6 + K','']],hl='c1')),
  ('A regra: cada troca de sinal é um polo do lado direito. Para ser estável, todos têm que ser positivos.','A regra: cada troca de sinal é um polo do lado direito. Para ser estável, todos têm que ser positivos.',BOX('todos &gt; 0 → estável · cada troca de sinal = 1 polo à direita')),
  ('O um e o seis já são positivos. Só os que têm ká viram condição.','O 1 e o 6 já são positivos. Só os que têm K viram condição.',None),
 ]},
 {'kick':'Passo 7 · Resolva e junte','rail':6,'items':[
  ('Sessenta menos ká sobre seis maior que zero. Multiplique por seis, que é positivo e não vira o sinal: ká menor que sessenta.','(60 − K)/6 > 0. Multiplique por 6 (positivo, não vira o sinal): K < 60.',F(r'\dfrac{60-K}{6}>0 \Rightarrow 60-K>0 \Rightarrow K<60')),
  ('Seis mais ká maior que zero dá ká maior que menos seis.','6 + K > 0 dá K > −6.',F(r'6+K>0 \Rightarrow K>-6')),
  ('O ká tem que obedecer às duas ao mesmo tempo. Fica no meio: entre menos seis e sessenta.','O K tem que obedecer às duas ao mesmo tempo. Fica no meio: entre −6 e 60.',F(r'-6<K<60',True)),
  ('Teste: com ká igual a cem, a coluna fica um, seis, menos seis vírgula sete, cento e seis. Duas trocas de sinal, instável.','Teste: com K = 100, a coluna fica 1, 6, −6,7, 106. Duas trocas de sinal: instável.',P('K = 100 → 1, 6, <b class="r">−6,7</b>, 106 → 2 trocas → instável')),
  ('Como ká é ganho de controlador, normalmente se escreve entre zero e sessenta.','Como K é ganho de controlador, normalmente se escreve 0 < K < 60.',None),
 ]},
 {'kick':'Passo 8 · Ku e Pu','rail':7,'items':[
  ('Se pedir o ganho crítico, é o limite de cima, onde a linha esse um zera: ká u igual a sessenta.','Se pedir o ganho crítico, é o limite de cima, onde a linha s¹ zera: Ku = 60.',F(r'K_u=60')),
  ('A frequência sai da linha esse dois: á dois esse ao quadrado mais á zero igual a zero.','A frequência sai da linha s²: a₂s² + a₀ = 0.',F(r'a_2s^2+a_0=0 \Rightarrow 6s^2+66=0 \Rightarrow \omega=\sqrt{11}\approx 3{,}32')),
  ('O período é dois pi sobre ômega, um vírgula oitenta e nove segundos.','O período é 2π/ω ≈ 1,89 s.',F(r'P_u=\dfrac{2\pi}{\omega}\approx 1{,}89\ \text{s}')),
 ]},
 {'kick':'Agora a questão da prova','rail':-1,'items':[
  ('Na prova, a equação ficava assim.',None,F(r's^3+5s^2+(6+K)s+20K=0')),
  ('A cruz dava seis menos três ká, e a última linha vinte ká.','A cruz dava 6 − 3K, e a última linha 20K.',T([['s³','1','6 + K'],['s²','5','20K'],['s¹','6 − 3K','0'],['s⁰','20K','']])),
  ('Então ká menor que dois e ká maior que zero. Resposta: entre zero e dois.','Então K < 2 e K > 0. Resposta: 0 < K < 2.',F(r'0<K<2',True)),
 ]},
 {'kick':'Confira em 10 segundos','rail':-1,'items':[
  ('Para conferir em terceiro grau: o produto dos dois do meio tem que ser maior que o último.','Para conferir em 3º grau: o produto dos dois do meio tem que ser maior que o último.',F(r'a_3s^3+a_2s^2+a_1s+a_0:\quad a_2\cdot a_1>a_3\cdot a_0')),
  ('No exemplo: seis vezes onze maior que seis mais ká, que dá ká menor que sessenta. Bate.','No exemplo: 6·11 > 6 + K, que dá K < 60. Bate.',None),
  ('Resumindo os oito passos.',None,{'t':'check'}),
 ]},
]}
# ---------------- RECEITA D ----------------
V['D']={'title':'Erro de regime permanente','steps':['Deu G ou T?','Confira se é estável','Conte os s sozinhos (tipo)','Tabela de ouro','Kv ou Kp: troque s por 0','Com controlador P: × Kp antes'],'scenes':[
 {'kick':'Como cai na prova','rail':-1,'items':[
  ('Erro de regime caiu em três questões da segunda prova.','Erro de regime caiu em três questões da 2ª prova.',Q('P2 · Q3, Q4 e Q10','Erro para rampa dada a FTMF · função erro E(s) · erro com controlador proporcional.')),
  ('A ideia é contar quantos esses sozinhos tem embaixo da gê. Isso já diz se o erro é zero, um número ou infinito.','A ideia é contar quantos s sozinhos tem embaixo da G. Isso já diz se o erro é zero, um número ou infinito.',F(r'G(s)=\dfrac{50(s+2)}{s(s+5)(s+10)}')),
 ]},
 {'kick':'Passo 1 · Deu G ou T?','rail':0,'items':[
  ('Passo um: veja se a questão deu a gê, da malha aberta, ou a tê, da malha fechada.','Passo 1: veja se a questão deu a G, da malha aberta, ou a T, da malha fechada.',None),
  ('Se deu a tê, volte para a gê: ene sobre dê menos ene.','Se deu a T, volte para a G: N sobre D − N.',F(r'G=\dfrac{N}{D-N}',True)),
  ('Aqui já deu a gê. Segue.','Aqui já deu a G. Segue.',None),
 ]},
 {'kick':'Passo 2 · É estável?','rail':1,'items':[
  ('Passo dois: confira se a malha fechada é estável. Se não for, não existe erro final.','Passo 2: confira se a malha fechada é estável. Se não for, não existe erro final.',F(r's^3+15s^2+100s+100')),
  ('Teste rápido de terceiro grau: quinze vezes cem é maior que cem. Estável.','Teste rápido de 3º grau: 15·100 > 100. Estável.',BOX('15 · 100 &gt; 100 → <b class="g">estável</b>')),
 ]},
 {'kick':'Passo 3 · O tipo','rail':2,'items':[
  ('Passo três: conte os esses sozinhos embaixo. Aqui tem um.','Passo 3: conte os s sozinhos embaixo. Aqui tem um.',F(r'\dfrac{50(s+2)}{'+R+r'{s}\,(s+5)(s+10)} \Rightarrow \text{tipo 1}',True)),
  ('Cada esse sozinho é um polo na origem, um integrador. Quanto mais deles, mais tipos de entrada o sistema segue sem erro.','Cada s sozinho é um polo na origem, um integrador. Quanto mais deles, mais tipos de entrada o sistema segue sem erro.',None),
 ]},
 {'kick':'Passo 4 · Tabela de ouro','rail':3,'items':[
  ('Passo quatro: olhe a tabela de ouro.','Passo 4: olhe a tabela de ouro.',T([['','Degrau','Rampa'],['Tipo 0','1/(1+Kp)','∞'],['Tipo 1','0','1/Kv'],['Tipo 2','0','0']],hl='r2')),
  ('Tipo um com degrau: erro zero, sem conta nenhuma. Com rampa, precisa do ká vê.','Tipo 1 com degrau: erro zero, sem conta nenhuma. Com rampa, precisa do Kv.',None),
 ]},
 {'kick':'Passo 5 · Kv','rail':4,'items':[
  ('Passo cinco: para o ká vê, cancele o esse sozinho e troque os outros esses por zero.','Passo 5: para o Kv, cancele o s sozinho e troque os outros s por zero.',F(r'K_v=\lim_{s\to0}s\,G=\dfrac{50(0+2)}{(0+5)(0+10)}=\dfrac{100}{50}=2')),
  ('O erro à rampa é um sobre ká vê: zero vírgula cinco.','O erro à rampa é 1/Kv: 0,5.',F(r'e_{rampa}=\dfrac{1}{K_v}=0{,}5',True)),
 ]},
 {'kick':'Passo 6 · Com controlador P','rail':5,'items':[
  ('Passo seis: com controlador proporcional, multiplique a gê pelo ká pê antes de tudo.','Passo 6: com controlador proporcional, multiplique a G pelo Kp antes de tudo.',F(r'K_p=4 \Rightarrow K_v = 4\cdot 2 = 8')),
  ('O erro cai para zero vírgula cento e vinte e cinco.','O erro cai para 0,125.',F(r'e=\dfrac18=0{,}125',True)),
  ('O proporcional diminui o erro, mas não zera. Só a ação integral zera.',None,BOX('P diminui o erro. Só o <b>I</b> zera.')),
 ]},
 {'kick':'Se pedirem a função erro E(s)','rail':-1,'items':[
  ('Se pedirem a função erro, use: é igual a erre vezes dê sobre dê mais ene.','Se pedirem a função erro, use: E = R · D/(D + N).',F(r'E(s)=R(s)\cdot\dfrac{D}{D+N}',True)),
  ('Na prova, com gê igual a dez sobre esse vezes esse mais dois, e degrau, o esse cancela.','Na prova, com G = 10/(s(s+2)) e degrau, o s cancela.',F(r'E(s)=\dfrac1s\cdot\dfrac{s(s+2)}{s^2+2s+10}=\dfrac{s+2}{s^2+2s+10}')),
 ]},
 {'kick':'A pegadinha da prova','rail':-1,'items':[
  ('Na questão três, o ká vê dava três vírgula setenta e cinco, e esse número estava nas alternativas.','Na Q3, o Kv dava 3,75, e esse número estava nas alternativas.',F(r'K_v=3{,}75')),
  ('Mas o erro é o inverso: um sobre três vírgula setenta e cinco, zero vírgula vinte e sete.','Mas o erro é o inverso: 1/3,75 ≈ 0,27.',F(r'e=\dfrac{1}{3{,}75}\approx 0{,}27',True)),
  ('Resumindo os seis passos.',None,{'t':'check'}),
 ]},
]}
# ---------------- RECEITA G ----------------
# planta do exemplo: G = 6/((s+1)(s+2)(s+3)), com PID em malha fechada (Runge-Kutta)
def malha(kp,ki,kd,T,h=0.002):
    def der(x):
        e=1-6*x[0];u=kp*e+ki*x[3]-kd*6*x[1];return [x[1],x[2],u-6*x[0]-11*x[1]-6*x[2],e]
    mais=lambda x,k,c:[a+c*b for a,b in zip(x,k)]
    x=[0,0,kd,0];p=[(0,0)];n=round(T/h)
    for i in range(1,n+1):
        a=der(x);b=der(mais(x,a,h/2));c=der(mais(x,b,h/2));d=der(mais(x,c,h))
        x=[x[j]+h/6*(a[j]+2*b[j]+2*c[j]+d[j]) for j in range(4)]
        if i%10==0: p.append((i*h,6*x[0]))
    return p
# gráfico com várias linhas. linhas: (pontos, cor, nome, frase em que entra); segs e txts entram na frase 'em'
def graf(T_,y,linhas,ref=None,segs=(),txts=()):
    W,H,l,r,tt,b=780,330,50,20,16,36
    X=lambda x:round(l+x/T_*(W-l-r),1); Y=lambda v:round(tt+(y[1]-v)/(y[1]-y[0])*(H-tt-b),1)
    path=lambda p:' '.join(('M' if k==0 else 'L')+f'{X(a)} {Y(v)}' for k,(a,v) in enumerate(p))
    return {'t':'graf','W':W,'H':H,'l':l,'r':W-r,'tt':tt,'y0':Y(0),'ref':None if ref is None else Y(ref),
            'linhas':[{'d':path(p),'c':c,'nome':n,'em':em} for p,c,n,em in linhas],
            'segs':[{'x1':X(x1),'y1':Y(y1),'x2':X(x2),'y2':Y(y2),'c':c,'w':w,'em':em} for x1,y1,x2,y2,c,w,em in segs],
            'txts':[{'x':X(x),'y':Y(v),'s':s,'c':c,'em':em} for x,v,s,c,em in txts]}
_L=math.log(3)-2/3; _T=2.25
reacao=graf(6,(0,1.15),[([(k*0.02,(1-math.exp(-k*0.02))**3) for k in range(301)],'curva','saída',0),([(_L,0),(_L+_T,1)],'azul','tangente',1)],ref=1,
    segs=[(0,0.03,_L,0.03,'errado',7,2),(_L,0.03,_L+_T,0.03,'certo',7,3),(_L+_T,0,_L+_T,1,'cinza',2,3)],
    txts=[(_L/2,0.08,'L','errado',2),(_L+_T/2+0.35,0.08,'T','certo',3)])
V['G']={'title':'PID e Ziegler-Nichols','steps':['P, I ou D?','Junte os efeitos','Qual método?','Curva: L e T','Oscilação: K<sub>u</sub> e P<sub>u</sub>','Ache K<sub>i</sub> e K<sub>d</sub>','Ajuste fino'],'scenes':[
 {'kick':'Como cai na prova','rail':-1,'items':[
  ('Controladores e Ziegler Nichols caíram em quatro questões da segunda prova.','Controladores e Ziegler-Nichols caíram em quatro questões da 2ª prova.',Q('P2 · Q5, Q6, Q7 e Q8','Efeitos do PD · efeito principal do P · para que serve o I · os dois métodos de Ziegler-Nichols.')),
  ('Pense num carro com piloto automático. O carro é a planta, e o piloto é o controlador, com três botões: pê, i e dê.','Pense num carro com piloto automático. O carro é a planta, e o piloto é o controlador, com três botões: P, I e D.',BOX('carro = <b>planta</b> · piloto automático = <b>controlador</b>')),
  ('Primeiro vamos ver o que cada botão faz. Depois, quanto girar cada um.',None,None),
 ]},
 {'kick':'Passo 1 · <i>P, I ou D?</i>','rail':0,'items':[
  ('Passo um: olhe quais pedaços aparecem no controlador.','Passo 1: olhe quais pedaços aparecem no controlador.',F(r'C(s)=K_p+\dfrac{K_i}{s}+K_d\,s')),
  ('O pê olha o erro de agora. Deixa mais rápido e diminui o erro, mas não zera.','O P olha o erro de agora. Deixa mais rápido e diminui o erro, mas não zera.',P('<b>P</b> · erro de agora → mais rápido, erro menor')),
  ('A ação i soma o erro que já passou. Ele coloca um polo na origem, e por isso zera o erro ao degrau.','A ação I soma o erro que já passou. Ele coloca um polo na origem, e por isso zera o erro ao degrau.',P('<b>I</b> · erro acumulado → <b class="r">polo na origem</b>, zera o erro')),
  ('O dê olha a velocidade do erro. Ele coloca um zero, e freia antes de passar do ponto.','O D olha a velocidade do erro. Ele coloca um zero, e freia antes de passar do ponto.',P('<b>D</b> · velocidade do erro → <b class="b">zero</b>, menos overshoot')),
 ]},
 {'kick':'Passo 2 · Junte os efeitos','rail':1,'items':[
  ('Passo dois: some os efeitos das letras. Veja a mesma planta só com o pê: ela para antes do valor pedido.','Passo 2: some os efeitos das letras. Veja a mesma planta só com o P: ela para antes do valor pedido.',
   graf(10,(0,1.8),[(malha(4,0,0,10),'azul','P',0),(malha(4,2.5,0,10),'errado','PI',1),(malha(4,2.5,2,10),'certo','PID',2)],ref=1)),
  ('Com pê i, ela chega no valor certo, mas balança bastante.','Com PI, ela chega no valor certo, mas balança bastante.',None),
  ('Com pê i dê, chega no valor certo e quase não balança.','Com PID, chega no valor certo e quase não balança.',None),
 ]},
 {'kick':'Passo 2 · As pegadinhas','rail':1,'items':[
  ('Agora elimine as pegadinhas. O pê elimina o erro? Falso, ele só reduz.','Agora elimine as pegadinhas. O P elimina o erro? Falso, ele só reduz.',P('"P <b>elimina</b> o erro" → <b class="r">falso</b>, só reduz')),
  ('O pê dê adiciona um polo na origem? Falso. Ele adiciona um zero. O polo é do i.','O PD adiciona um polo na origem? Falso. Ele adiciona um zero. O polo é do I.',P('"PD adiciona <b>polo na origem</b>" → <b class="r">falso</b>, é zero')),
 ]},
 {'kick':'Passo 3 · Qual método?','rail':2,'items':[
  ('Quanto girar cada botão? Ziegler Nichols é uma receita: faça um teste, anote dois números e olhe na tabela.','Quanto girar cada botão? Ziegler-Nichols é uma receita: faça um teste, anote dois números e olhe na tabela.',BOX('1 teste → 2 números → tabela')),
  ('São dois testes. A curva de reação é em malha aberta: um degrau, e você lê éle e tê.','São dois testes. A curva de reação é em malha aberta: um degrau, e você lê L e T.',T([['','Curva','Oscilação'],['Malha','aberta','fechada, só com P'],['Teste','degrau','sobe K<sub>p</sub> até oscilar'],['Números','L e T','K<sub>u</sub> e P<sub>u</sub>']],hl=1)),
  ('A oscilação é em malha fechada, só com o pê: aumente o ganho até oscilar sem parar, e leia ká u e pê u.','A oscilação é em malha fechada, só com o P: aumente o ganho até oscilar sem parar, e leia Ku e Pu.',None),
  ('Na questão oito, as alternativas erradas trocavam um método pelo outro.','Na Q8, as alternativas erradas trocavam um método pelo outro.',None),
 ]},
 {'kick':'Passo 4 · Curva: leia <i>L e T</i>','rail':3,'items':[
  ('Passo quatro: a curva de reação. A saída sobe em forma de ésse.','Passo 4: a curva de reação. A saída sobe em forma de S.',reacao),
  ('Encoste uma reta no ponto onde ela sobe mais depressa. É a tangente.',None,None),
  ('Éle é o atraso: do zero até a tangente cortar o eixo. Aqui, zero vírgula quarenta e três segundos.','L é o atraso: do zero até a tangente cortar o eixo. Aqui, 0,43 s.',None),
  ('Tê começa dali, e vai até a tangente chegar no valor final. Dois vírgula vinte e cinco segundos.','T começa dali, e vai até a tangente chegar no valor final: 2,25 s.',None),
 ]},
 {'kick':'Passo 4 · Curva: use a tabela','rail':3,'items':[
  ('Agora a tabela. Para o pê i dê, use a última linha.','Agora a tabela. Para o PID, use a última linha.',T([['','K<sub>p</sub>','T<sub>i</sub>','T<sub>d</sub>'],['P','T/L','∞','0'],['PI','0,9·T/L','L/0,3','0'],['PID','1,2·T/L','2L','0,5L']],hl='r3')),
  ('Ká pê é um vírgula dois vezes tê sobre éle. Dá seis vírgula vinte e oito.','Kp = 1,2 · T/L. Dá 6,28.',F(r'K_p=1{,}2\,\dfrac{T}{L}=1{,}2\cdot\dfrac{2{,}25}{0{,}43}\approx 6{,}28',True)),
  ('Tê i vale duas vezes éle, e tê dê é metade de éle.','Ti vale duas vezes L, e Td é metade de L.',F(r'T_i=2L=0{,}86\ \text{s}\qquad T_d=0{,}5L\approx 0{,}22\ \text{s}',True)),
  ('Se o valor final não for um, divida o ká pê por ele.','Se o valor final não for 1, divida o Kp por ele.',None),
 ]},
 {'kick':'Passo 5 · Oscilação: o que procurar','rail':4,'items':[
  ('Passo cinco: a oscilação. Com ganho pequeno, o balanço morre.','Passo 5: a oscilação. Com ganho pequeno, o balanço morre.',
   graf(8,(-0.7,2.7),[(malha(5,0,0,8),'certo','K = 5: morre',0),(malha(11.5,0,0,8),'errado','K = 11,5: cresce',1),(malha(10,0,0,8),'curva','K = 10: não para',2)])),
  ('Com ganho grande demais, ele cresce.',None,None),
  ('No meio existe o valor exato, em que ele nem morre nem cresce. Esse é o ká u, o ganho crítico.','No meio existe o valor exato, em que ele nem morre nem cresce. Esse é o Ku, o ganho crítico.',None),
 ]},
 {'kick':'Passo 5 · Oscilação: <i>K<sub>u</sub></i> pelo Routh','rail':4,'items':[
  ('No papel, quem acha esse limite é o Routh. A planta é a mesma.','No papel, quem acha esse limite é o Routh. A planta é a mesma.',F(r'G(s)=\dfrac{6}{(s+1)(s+2)(s+3)}')),
  ('Abra o de baixo e some ká vezes o de cima, que é seis.','Abra o de baixo e some K vezes o de cima, que é 6.',F(r's^3+6s^2+11s+(6+6K)=0')),
  ('A linha esse um é a cruz: seis vezes onze, menos seis mais seis ká, dividido por seis. Dá dez menos ká.','A linha s¹ é a cruz: (6·11 − (6 + 6K)) ÷ 6 = 10 − K.',F(r'\dfrac{6\cdot 11-1\cdot(6+6K)}{6}=10-K')),
  ('O limite é quando essa linha zera. Ká u é dez.','O limite é quando essa linha zera: Ku = 10.',F(r'10-K=0 \Rightarrow K_u=10',True)),
 ]},
 {'kick':'Passo 5 · Oscilação: <i>P<sub>u</sub></i>','rail':4,'items':[
  ('A frequência sai da linha esse dois, com ká igual a dez.','A frequência sai da linha s², com K = 10.',F(r'6s^2+(6+6\cdot10)=0 \Rightarrow s^2=-11')),
  ('Ômega é raiz de onze, três vírgula trinta e dois.','ω é raiz de 11: 3,32 rad/s.',F(r'\omega=\sqrt{11}\approx 3{,}32\ \text{rad/s}')),
  ('Pê u é dois pi sobre ômega: um vírgula oitenta e nove segundos.','Pu é 2π sobre ω: 1,89 s.',F(r'P_u=\dfrac{2\pi}{\omega}=\dfrac{6{,}28}{3{,}32}\approx 1{,}89\ \text{s}',True)),
 ]},
 {'kick':'Passo 5 · Oscilação: use a tabela','rail':4,'items':[
  ('De novo a tabela, na linha do pê i dê.','De novo a tabela, na linha do PID.',T([['','K<sub>p</sub>','T<sub>i</sub>','T<sub>d</sub>'],['P','0,5·K<sub>u</sub>','∞','0'],['PI','0,45·K<sub>u</sub>','P<sub>u</sub>/1,2','0'],['PID','0,6·K<sub>u</sub>','P<sub>u</sub>/2','P<sub>u</sub>/8']],hl='r3')),
  ('Ká pê é zero vírgula seis vezes dez: seis.','Kp = 0,6 · 10 = 6.',F(r'K_p=0{,}6\,K_u=0{,}6\cdot10=6',True)),
  ('Tê i vale pê u sobre dois, e tê dê vale pê u sobre oito.','Ti vale Pu sobre 2, e Td vale Pu sobre 8.',F(r'T_i=\dfrac{P_u}{2}\approx 0{,}95\ \text{s}\qquad T_d=\dfrac{P_u}{8}\approx 0{,}24\ \text{s}',True)),
  ('Compare com a curva de reação: seis vírgula vinte e oito. Testes diferentes, quase o mesmo controlador.','Compare com a curva de reação: 6,28. Testes diferentes, quase o mesmo controlador.',None),
 ]},
 {'kick':'Passo 6 · Ache <i>K<sub>i</sub> e K<sub>d</sub></i>','rail':5,'items':[
  ('Passo seis: a tabela dá tempos. Para achar os ganhos, a ação i divide.','Passo 6: a tabela dá tempos. Para achar os ganhos, a ação I divide.',F(r'K_i=\dfrac{K_p}{T_i}=\dfrac{6}{0{,}95}\approx 6{,}3',True)),
  ('E a ação dê multiplica.','E a ação D multiplica.',F(r'K_d=K_p\,T_d=6\cdot0{,}24\approx 1{,}4',True)),
  ('Cuidado: como divide, tê i maior deixa a ação i mais fraca.','Cuidado: como divide, Ti maior deixa a ação I mais fraca.',BOX('T<sub>i</sub> maior → I mais <b>fraco</b>')),
 ]},
 {'kick':'Passo 7 · Ajuste fino','rail':6,'items':[
  ('Passo sete: a receita quase sempre passa do ponto. Aqui passou quarenta e quatro por cento.','Passo 7: a receita quase sempre passa do ponto. Aqui passou 44%.',
   graf(8,(0,1.7),[(malha(6,6/0.947,6*0.2368,8),'errado','ZN puro: 44%',0),(malha(4,3,2,8),'certo','ajustado: 6%',2)],ref=1)),
  ('É normal, porque a tabela é só o ponto de partida.',None,None),
  ('Diminua o ká pê, aumente o tê i e aumente o tê dê, um de cada vez. O overshoot caiu para seis por cento, e o erro continuou zero.','Diminua o Kp, aumente o Ti e aumente o Td, um de cada vez. O overshoot caiu para 6%, e o erro continuou zero.',None),
 ]},
 {'kick':'Resumo','rail':-1,'items':[
  ('Se a planta só tem dois polos, ela nunca oscila para sempre. Aí não existe ká u: use a curva.','Se a planta só tem dois polos, ela nunca oscila para sempre. Aí não existe Ku: use a curva.',BOX('só 2 polos → não tem K<sub>u</sub> → método da <b>curva</b>')),
  ('Resumindo os sete passos.','Resumindo os 7 passos.',{'t':'check'}),
 ]},
]}
json.dump(V,open(__file__.rsplit('/',1)[0]+'/../src/receitas.json','w'),ensure_ascii=False,indent=0)
for k,v in V.items():
    s=[it[0] for sc in v['scenes'] for it in sc['items']]
    json.dump(s,open(f'/tmp/tts/s{k}.json','w'),ensure_ascii=False)
    print(k,len(s))
