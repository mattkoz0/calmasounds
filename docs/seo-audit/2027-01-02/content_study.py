"""python content_study.py private_directory ; requires lxml. Keep query exports private."""
import csv,json,re,sys
from pathlib import Path
from lxml import html
from collections import Counter
out=Path(__file__).parent
d=Path(sys.argv[1])
base='https://www.calmasounds.com'
def save(file,header,rows):
 with open(out/(file+'.csv'),'w',encoding='utf-8-sig',newline='') as f:
  w=csv.writer(f);w.writerow(header.split());w.writerows(rows)
def read(days):
 with open(d/f'{days}_query.csv',encoding='utf-8-sig') as f:return list(csv.DictReader(f))
q0,q28=read(0),read(28)
routes='best-sleep-sounds-app-without-subscription white-noise-app offline-sleep-sounds-app sound-mixer-app rain-sounds-app sleep-sounds-app nature-sounds-app calma-vs-bettersleep calma-vs-calm blog/binaural-beats-for-sleep-and-focus blog/best-sounds-for-studying blog/best-sounds-for-sleep blog/brown-noise-vs-white-noise-vs-pink-noise blog/green-noise-for-sleep white-noise-brown-noise-pink-noise focus-sounds-app blog/rain-sounds-vs-white-noise pink-noise-app brown-noise-app'.split()
# Each '+' means AND, pipes are OR. Approximate lexical market signal, not exact intent.
spec=r"""
0 5 sleep+app+subscription WWWW cena i sklepy|Zastąp superlatyw tabelą Free/PRO z reklamami i limitami.
1 2 white noise+offline|without wi WWWW sklepy i TMSOFT|FAQ o Pure White Noise z testem w trybie samolotowym.
2 5 sleep+without wi|offline|without internet WWWW strony narzędzi|Rozdziel lokalny odsłuch, zakup i reklamy. Pokaż test przed wyjazdem.
3 5 mix+sleep WWWŚ sprzęt i miksery|Pod trzema krokami umieść dwa suwaki i zmianę proporcji deszczu do szumu.
3 15 mix+ambient|free ŚŚWW narzędzia web|Demo bez rejestracji, bez automatycznego startu. Po odsłuchu zaproś do zapisania miksu w aplikacji.
4 6 thunder WŚWW listingi Play|Połącz Steady Rain i Distant Thunderstorm w Free. Distant Summer Storm oznacz jako PRO.
5 1 \bfan\b WŚWŚ sklepy i aplikacje jednofunkcyjne|W sekcji nocnej pokaż Ceiling Fan w Free i Room Fan w PRO.
6 11 ocean+app WWWŚ sklepy|Dodaj Distant Ocean i przepis ze Steady Rain. Rozważ /ocean-sounds-app dopiero przy osobnej intencji i przejściach do sklepu.
6 11 forest WŚŚW sklepy i wideo|Pokaż Forest Stream w Free na stronie natury.
6 3 fireplace|campfire|crackling WŚWŚ sklepy i wideo kominka|Calm Campfire w Free, Winter Cabin Fire w PRO. Nie kieruj intencji wideo do aplikacji audio.
5 2 screen off|lock screen|locked screen|background play WWWW poradniki i odtwarzacze|FAQ z testem blokady ekranu na obu platformach i ścieżką pomocy.
5 3 timer|fade.out WWWW audio i timery|Pokaż ustawienie wygaszenia na zrzucie wersji mobilnej.
1 2 white noise+account|login|sign.up WŚŚW sklepy i web|Dodaj odpowiedź o pierwszym uruchomieniu i różnicy między kontem aplikacji a zakupem.
0 5 sleep+one.time|pay once|buy once|lifetime WWWW sklepy i dyskusje|Pokaż co odblokowuje zakup oraz zasady przywracania na obu platformach.
7 0 bettersleep|better sleep app WŚWŚ strony alternatyw|Tabela funkcji z linkami do źródeł i datą weryfikacji, oba sklepy.
8 0 \bcalm\b+alternative|versus|\bvs\b|instead WŚWŚ rankingi i aplikacje|Najpierw kryterium wyboru między historiami a mikserem. Nie obiecuj zamiennika medytacji.
7 0 relax melodies ŚŚŚW katalogi|Po potwierdzeniu rebrandingu dodaj nazwę historyczną do FAQ, bez nowego URL.
9 3 binaural+generat|custom|frequency ŚNŚŚ generatory Hz|Wyjaśnij różnicę między sesją a regulacją PRO, nie obiecuj generatora WWW.
10 15 study|studying+noise|ambient|sound WŚŚW poradniki i narzędzia|Obok próbek dodaj ćwiczenie porównania szumu i deszczu, odejdź od obietnicy supermocy.
11 5 neighbou?r|through walls ŚNŚŚ branża akustyczna|Wyjaśnij różnicę między tłem dźwiękowym a izolacją, nie obiecuj wyciszenia ścian.
11 1 snor WŚŚŚ poradniki|Przykład stałego tła na odgłosy partnera bez obietnic leczenia chrapania.
3 5 custom|personalized|\bown\b+soundscape|mix|sleep WWWW produkty i generatory|Przepis na miks deszczowy z proporcjami i zrzutem ekranu.
12 14 white+brown+vs|versus|difference|compare WŚŚW wydawcy i audio|Dodaj szybkie przełączanie A/B przy wyrównanej głośności odczuwanej.
12 17 pink+brown+vs|versus|difference|compare WŚŚW wydawcy i audio|Dodaj bezpośrednią odpowiedź nad porównaniem trzech kolorów.
13 14 green+brown+vs|versus|difference|compare ŚNŚW media i audio|Porównaj konkretne nagrania z brązowym szumem zamiast obiecywać wynik zdrowotny.
""".strip().splitlines()
g=[];mapping=[]
for (query,a,b,c,calma),line in zip(json.loads((out/'serp_snapshot.json').read_text(encoding='utf-8-sig')),spec,strict=True):
 i,j,tail=line.split(' ',2)
 rule,ratings,rest=re.split(r' ([WŚN]{4}) ',tail,maxsplit=1)
 fmt,action=rest.split('|')
 primary,secondary=[base+'/'+routes[int(k)] for k in (i,j)]
 def stats(data):
  sel=[r for r in data if all(re.search(x,r['query'],re.I) for x in rule.split('+'))]
  return [len(sel),sum(int(r['impressions']) for r in sel),sum(int(r['clicks']) for r in sel),sum(int(r['impressions']) for r in data if query.lower()==r['query'].lower())]
 g.append([query,primary,rule,*stats(q0),*stats(q28),*ratings,fmt,action,'N/A',a,b,c,calma])
 mapping.append([query,primary,secondary,action])
save('content_gap','intent primary_url regex_AND queries_history impressions_history clicks_history exact_impressions_history queries_28 impressions_28 clicks_28 exact_impressions_28 fit install PRO cannibalization SERP action monthly_volume sample1 sample2 sample3 Calma_in_sample',g)
for name,i,j in [('brown noise app',18,12),('pink noise app',17,12),('focus sounds app',15,10),('noise color mixer',14,12),('rain vs white noise',16,4),('sleep sounds app',5,0),('nature sounds app',6,4),('white noise app',1,14),('rain sounds app',4,16),('sound mixer app',3,5),('offline sleep sounds app',2,5),('Calma vs Calm',8,0),('Calma vs BetterSleep',7,0)]:
 mapping.append([name,base+'/'+routes[i],base+'/'+routes[j],'Produkt i demonstracja na LP, poradnik dla intencji informacyjnej.'])
mapping.append(['Calma Sounds / MiTySoft',base+'/',base+'/press','Marka i skróty do funkcji.'])
save('keyword_url_mapping','cluster primary_url secondary_url differentiation',mapping)
quality=[]
for f in sorted((d/'html').glob('*.html')):
 root=html.fromstring(f.read_text(encoding='utf-8'))
 url=next(iter(root.xpath('//link[@rel="canonical"]/@href')),None)
 if not url:continue
 en=next(iter(root.xpath('//link[@hreflang="en"]/@href')),url)
 main=(root.xpath('//main') or [root])[0]
 for x in main.xpath('.//nav|.//header|.//footer|.//script|.//style|.//aside'):x.drop_tree()
 body=' '.join(main.text_content().split())
 links=main.xpath('.//a/@href')
 google,apple=[sum(s in x for x in links) for s in ('play.google.com','apps.apple.com')]
 h2,audio,img,table=[len(main.xpath('.//'+tag)) for tag in ('h2','audio','img','table')]
 refs=len(set(x for x in links if x.startswith('http') and not re.search('calmasounds|apple.com|play.google|mitysoft|youtube|instagram|facebook|twitter|tiktok|pay-clear|sereo.cc',x)))
 role='użytkowa' if en.endswith(('/privacy-policy','/terms-of-service','/bio','/download','/support')) else 'wybór' if '/calma-vs' in en or 'subscription' in en else 'poradnik' if '/blog/' in en else 'nawigacja' if en==base or en.endswith(('/','/press','/blog')) else 'produkt'
 issue=[]
 if role not in ('użytkowa','nawigacja') and not (google and apple):issue.append('Sprawdź ścieżkę CTA')
 if role in ['wybór','poradnik'] and not refs:issue.append('Sprawdź źródła zewnętrzne')
 if role=='wybór' and not table:issue.append('Rozważ tabelę kryteriów')
 if role=='produkt' and not audio:issue.append('Brak audio w HTML, oceń demo')
 if re.search('baby|babies|tinnitus|adhd|green-noise',en):issue.append('Weryfikacja twierdzeń zdrowotnych')
 if re.search('offline|subscription',en):issue.append('Weryfikacja ograniczeń Free i sieci')
 quality.append([url,en,role,len(body),h2,audio,img,table,refs,google,apple,' / '.join(issue) or 'Kontrola redakcyjna'])
save('content_quality','url template intent chars H2 audio images tables external_candidates play apple review',quality)
print(len(quality),Counter(x[2] for x in quality))




