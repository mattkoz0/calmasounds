from pathlib import Path
import csv,sys,pandas as pd
d=Path(__file__).parent;p=Path(sys.argv[1])
def table(f,h,s):
 a=[v.split('|') for v in s.strip().splitlines()]
 assert all(len(v)==len(h.split()) for v in a)
 t=pd.DataFrame(a,columns=h.split())
 if 'slug' in t:
  t['url']='https://www.calmasounds.com/'+t.slug
  t['file']=t.slug.map(lambda x:'app/[locale]/'+(x+'/' if x else '')+'page-en.tsx' if x not in ['rain-sounds-app','pink-noise-app'] else 'app/[locale]/_components/sound-landing.tsx')
 t.to_csv(d/(f+'.csv'),encoding='utf-8-sig',index=False)
 return t
a=table('proposed_titles_descriptions','slug title h1 description decision',"""|Calma – Mix Your Own Sounds for Sleep and Focus|Make a soundscape that feels like yours|Blend rain, ocean waves, and colored noise on iPhone or Android. Start with 55 free sounds, adjust each layer, and listen offline.|P1 marka i produkt zamiast powtórzenia sleep
sleep-sounds-app|Free Sleep Sounds App With an Offline Mixer – Calma|Mix your own sleep sounds for free|Mix up to three sounds for free and set a timer to fade them out. Listen offline on iPhone or Android. No subscription required.|Wariant rezerwowy po teście home. Chronić 128 kliknięć
best-sleep-sounds-app-without-subscription|Sleep Sounds Without a Subscription – Calma Free vs. PRO|What’s free and what a one-time purchase unlocks|Compare 55 free sounds and three layers with 193 sounds and six layers in PRO. Pay once to remove ads and save up to 25 mixes.|P1 warunki płatności zamiast superlatywu
offline-sleep-sounds-app|Offline Sleep Sounds for Flights and Travel – Calma|Play sleep sounds without Wi-Fi|Install Calma before you travel. Try a rain and ocean mix in airplane mode, set a fade-out timer, and see which features need a connection.|P1 odpowiada na pytanie o działanie
nature-sounds-app|Nature Sounds App – Mix Rain, Ocean and Forest |Build a nature soundscape, one layer at a time|Try Distant Ocean with Light Rainfall. Adjust each layer separately, save your mix, and play it offline on iPhone or Android.|P2 najpierw próbka i pozycja
rain-sounds-app|Rain Sounds App With Thunder and a Sleep Timer – Calma|Mix rain and thunder at your own volume|Pair Steady Rain with Distant Thunderstorm for free. Turn the thunder down, set a fade-out timer, and listen offline.|P2 po usunięciu 404
sound-mixer-app|Free Sound Mixer for Sleep and Focus – Calma|Mix rain, fan sounds, and brown noise|Start with three free layers and save up to five mixes. Set a separate volume for each sound and take your mix offline on Android or iOS.|P1 po demo
white-noise-app|White Noise App With Offline Playback – Calma|Play white noise without an account|Start with Pure White Noise for free. Add rain, adjust the volume, or use the sleep timer. PRO removes ads with a one-time purchase.|P2 szczegóły darmowego produktu
blog/rain-sounds-vs-white-noise|Is Rain White Noise? Compare Two Audio Samples|Is rain white noise? Listen to the difference|Play rain and white noise side by side. Hear how a changing rainfall differs from steady noise, then try combining the two in Calma.|P2 test opisu przed zmianą trafnego H1""")
b=table('reviewed_gaps','query slug class section heading copy rationale risk priority',"""how do sleep sound apps work offline?|sleep-sounds-app|A|Listen completely offline|What works in airplane mode?|Calma stores its sound loops on your phone. Once you’ve installed the app, you can play your available sounds and use the timer without Wi-Fi. Purchases and rewarded ads need a connection.|Wyjaśnić mechanizm i wyjątki, link do offline|Średnie, szczegóły na offline|P1
can i mix my own sleep sounds?|sound-mixer-app|B|Po trzech krokach|Try a two-sound mix|Start with Steady Rain. Bring in Deep Brown Noise until you can just hear it under the rain. Use the sliders to find your balance.|Przejście od instrukcji do działania|Niskie, sleep odsyła|P1
are there any free apps for creating custom sleep sound mixes?|sleep-sounds-app|B|Create your own bedtime mix|What can I save for free?|Mix up to three sounds at a time and save five mixes for free. Try the mixer to find a combination you like.|Podać liczbę zapisów i odesłać do miksera|Średnie, demo tylko na mixer|P1
free sleep sounds app no subscription|sleep-sounds-app|B|Skip the monthly subscription|Is PRO required?|No. You can keep using the free version with ads. A one-time PRO purchase removes ads and unlocks all 193 sounds.|Zachować obecną odpowiedź, dodać link do pełnej tabeli|Wysokie przy migracji, nie przenosić|P1
free sleep sounds app no ads|sleep-sounds-app|A|FAQ|Does the free version have ads?|Yes. To listen without ads, you can unlock PRO with a single purchase.|Odróżnić brak reklam od braku abonamentu, połączyć z poprzednią odpowiedzią|Niskie, mała próba|P2
free white noise app no subscription|white-noise-app|F|Pod pierwszym CTA|What’s included for free?|Play Pure White Noise without signing up. The free app has ads, and there’s no recurring fee.|Adres ruchu sleep, poprawić link do właściwego produktu|Średnie|P2
white noise sleep sound app|sleep-sounds-app|B|White, brown and pink sleep noise|Try white noise with rain|Start with Pure White Noise, then add a little Light Rainfall. Hear white noise on its own before adding the second layer.|Link do próbki na white|Średnie|P2
rain sound app|rain-sounds-app|B|Pod próbką deszczu|Add a distant roll of thunder|Mix Steady Rain with Distant Thunderstorm and set a different volume for each. Both are free.|Liczba mnoga poprawna, test przykładu po 404|Niskie|P2
sound machine app|sleep-sounds-app|F|FAQ|Can I use my phone as a sound machine?|Choose Ceiling Fan, set the volume, and let it play in the background. Add a timer if you want it to fade out.|Skrót z linkiem do istniejącej sekcji miksera|Średnie|P2
free sleep sounds app android|sleep-sounds-app|B|Obok Google Play|Listen on Android|Install Calma from Google Play and start with 55 free sounds. No Calma account is required.|Test etykiety, zachować główny tytuł|Niskie|P2""")
q=pd.read_csv(p/'28_query_page.csv')
b=b.merge(q.sort_values('impressions',ascending=False).drop_duplicates('query'),on='query',how='left')
b.to_csv(p/'reviewed_zero.csv',index=False,encoding='utf-8-sig')
links=pd.read_csv(d/'internal_link_opportunities.csv')
traffic=pd.read_csv(p/'28_page.csv').set_index('page').clicks
links['source_clicks']=links.source.map(lambda u:traffic.get(u if u!='https://www.calmasounds.com' else u+'/',0))
links.sort_values(['priority','source_clicks'],ascending=[True,False]).head(20).to_csv(p/'top_links.csv',index=False)

