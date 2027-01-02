from extra import *
parts=json.loads((root/'parts.json').read_text())
langs={
'en':['See how to play sleep sounds offline.','Compare free features and the one-time PRO upgrade.','Compare Calma with','Compare white, brown, and pink noise.','Calma press kit'],
'pl':['Sprawdź, jak słuchać dźwięków do snu offline.','Porównaj wersję darmową z jednorazowym zakupem PRO.','Porównaj aplikację Calma z','Porównaj biały, brązowy i różowy szum.','Materiały prasowe Calma'],
'fr':['Découvrez comment écouter des sons hors ligne.','Comparez la version gratuite et l’achat unique de PRO.','Comparez Calma à','Comparez les bruits blanc, brun et rose.','Dossier de presse Calma'],
'de':['So hörst du Schlafgeräusche offline.','Vergleiche die kostenlose Version mit dem einmaligen PRO-Kauf.','Vergleiche Calma mit','Vergleiche weißes, braunes und rosa Rauschen.','Calma-Pressemappe'],
'es':['Descubre cómo escuchar sonidos para dormir sin conexión.','Compara la versión gratuita con el pago único de PRO.','Compara Calma con','Compara el ruido blanco, marrón y rosa.','Kit de prensa de Calma'],
'pt-BR':['Saiba como ouvir sons para dormir offline.','Compare a versão gratuita com a compra única do PRO.','Compare o Calma com','Compare os ruídos branco, marrom e rosa.','Kit de imprensa do Calma'],
'ko':['오프라인에서 수면 소리를 듣는 방법을 알아보세요.','무료 버전과 일시불 PRO 버전을 비교해 보세요.','Calma vs.','백색, 갈색, 분홍색 소음을 비교해 보세요.','Calma 보도 자료'],
'ja':['オフラインで睡眠音を聴く方法をご覧ください。','無料版と買い切りのPRO版を比較しましょう。','Calma vs.','ホワイト・ブラウン・ピンクノイズを聴き比べましょう。','Calma プレスキット']}
targets=['offline-sleep-sounds-app','best-sleep-sounds-app-without-subscription','calma-vs-calm','calma-vs-bettersleep','white-noise-brown-noise-pink-noise','press']
sources=['sleep-sounds-app','sleep-sounds-app',targets[1],targets[1],'white-noise-app','']
rows=[]
for j,t in enumerate(targets):
 for lang,a in langs.items():
  b=base+('/'+lang if lang!='en' else '')
  u=b+('/'+sources[j] if sources[j] else '')
  s=[a[0],a[1],a[2]+' Calm',a[2]+' BetterSleep',a[3],a[4]][j]
  p=parts[u]
  sample=next((x for x in p if len(x)>40),p[0])
  if lang=='en' and j<2:sample=['Listen completely offline','Skip the monthly subscription'][j]
  rows.append(dict(source=u,target=b+'/'+t,section=['Offline / po intro','Cena / po intro','Po tabeli kosztów lub sekcji PRO','Po tabeli kosztów lub sekcji PRO','Po definicji szumu','Po opisie produktu'][j],current_text=sample,anchor=s.rstrip('.。'),sentence=s,priority='P1' if j<4 else 'P2',reason=['Test w trybie samolotowym','Model płatności','Wybór aplikacji','Wybór aplikacji','Przejście od definicji do porównania','Identyfikacja twórcy'][j]))
save('internal_link_opportunities',rows)
