"""Local production build checks. Requires Python, lxml and Playwright with Chrome."""
import collections
import concurrent.futures
import json
import subprocess
import time
import urllib.parse
import urllib.request
from xml.etree import ElementTree

from lxml import html
from playwright.sync_api import sync_playwright

base = 'http://localhost:39126'
domain = 'https://www.calmasounds.com'
plans = '/best-sleep-sounds-app-without-subscription'
offline = '/offline-sleep-sounds-app'
locales = ['en', 'de', 'es', 'fr', 'pl', 'pt-BR', 'ja', 'ko']


def fetch(path):
    with urllib.request.urlopen(base + (path or '/'), timeout=30) as response:
        assert response.status == 200 and response.url == base + (path or '/'), path
        return response.read()


def links(path):
    doc = html.fromstring(fetch(path).decode('utf8'))
    assert len(doc.xpath('//h1')) == 1, path
    assert doc.xpath('//link[@rel="canonical"]/@href')[0].rstrip('/') == domain + path, path
    home = path in ['' if lang == 'en' else '/' + lang for lang in locales]
    if home or path.endswith('/sound-mixer-app'):
        assert doc.xpath('//a[@href="#try-mixer"]'), path
        assert len(doc.xpath('//*[@id="try-mixer"]//input[@type="range"]')) == 3, path
    if path.endswith('/press'):
        assert 'Mateusz Kozłowski' in doc.text_content() and 'MiTySoft' in doc.text_content()
        assert len(doc.xpath('//a[@data-cta-location="press_developer"]')) == 2, path
    if home:
        nodes = [json.loads(node.text) for node in doc.xpath('//script[@type="application/ld+json"]')]
        schemas = {item.get('@id'): item for node in nodes for item in node.get('@graph', [node])}
        app = schemas[domain + '/#app']
        assert app['creator']['name'] == 'Mateusz Kozłowski' and len(app['sameAs']) == 2, path
        assert not set(app['sameAs']).intersection(schemas[domain + '/#organization']['sameAs']), path
        urls = doc.xpath('//*[@id="more-apps"]//a/@href')
        assert any('id6797218195' in url for url in urls), path
        play = next(url for url in urls if 'id=com.calma.calma_color' in url)
        if path == '/pl':
            assert 'https://calmacolor.app/pl' in urls
            assert play.endswith('&referrer=utm_source%3Dcalmacolor.app%26utm_medium%3Dweb%26utm_campaign%3Dpl')
    if path == '/blog/best-sounds-for-studying':
        assert doc.xpath('//a[@data-cta-location="study_focus"]/@href') == ['/focus-sounds-app']
    if path == '/sound-mixer-app':
        assert doc.xpath('//a[@data-cta-location="mixer_fan"]/@href') == ['/download']
    if path.endswith((plans, offline)):
        faq = [json.loads(node.text) for node in doc.xpath('//main/script[@type="application/ld+json"]|//main//section/script[@type="application/ld+json"]')]
        qa = next(node for node in faq if node.get('@type') == 'FAQPage')
        for q in qa['mainEntity']:
            assert q['name'] in doc.text_content() and q['acceptedAnswer']['text'] in doc.text_content(), path
        if path.endswith(plans):
            assert doc.xpath('//main//tbody/tr/td/text()')[:6] == ['55','193','3','6','5','25'], path
        else:
            assert len(doc.xpath('//main//ol/li')) == 3, path
    def targets(selector):
        for href in doc.xpath(selector):
            url = urllib.parse.urlsplit(urllib.parse.urljoin(domain + path, href))
            if url.hostname == 'www.calmasounds.com' and url.path.rstrip('/') != path:
                yield url.path.rstrip('/')
    return path, set(targets('//a/@href')), set(targets('//main//a/@href'))


def graph():
    images = ElementTree.fromstring(fetch('/image-sitemap.xml'))
    assert len(images) == 74
    assets = [node.text for node in images.iter('{http://www.google.com/schemas/sitemap-image/1.1}loc')]
    assert len(assets) == 292 and len(set(assets)) == 32
    for url in sorted(set(assets)):
        assert url.startswith(domain + '/screenshots/') and fetch(url.removeprefix(domain))[8:12] == b'WEBP', url
    sitemap = ElementTree.fromstring(fetch('/sitemap.xml'))
    paths = {node[0].text.removeprefix(domain).rstrip('/') for node in sitemap}
    assert len(paths) == 258
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        pages = list(pool.map(links, sorted(paths)))
    incoming = collections.Counter(target for _, destinations, _ in pages for target in destinations)
    context = {path: links for path, _, links in pages}
    missing = [path for path in paths if not incoming[path]]
    print('Sitemap pages:', len(paths), 'Orphans:', missing)
    assert not missing
    graph = {path: links for path, links, _ in pages}
    reached = {"" if lang == "en" else "/" + lang for lang in locales}
    fringe = set(reached)
    while fringe:
        fringe = {target for node in fringe for target in graph[node] if target in paths} - reached
        reached |= fringe
    assert reached == paths, paths - reached
    print("Reachable from localized homepages:", len(reached))
    for lang in locales:
        prefix = '' if lang == 'en' else '/' + lang
        for source, target in [
            ('', '/press'), ('/white-noise-app', '/white-noise-brown-noise-pink-noise'),
            ('/sleep-sounds-app', offline), ('/sleep-sounds-app', plans),
            (plans, '/calma-vs-calm'), (plans, '/calma-vs-bettersleep')
        ]:
            assert prefix + target in context[prefix + source], (lang, source, target)
    print('Passed all 48 contextual links, plan limits and visible FAQ checks.')


def browser():
    with sync_playwright() as pw:
        chrome = pw.chromium.launch(channel='chrome', headless=True)
        page = chrome.new_page(viewport={'width': 360, 'height': 820}, locale='en-US')
        errors, media = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: media.append(r.url) if '.m4a' in r.url or '/mixer/' in r.url else None)
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') and '/_vercel/' not in r.request.url else r.abort())
        videos = []
        page.on('request', lambda r: videos.append(r.url) if '/demo.mp4' in r.url else None)
        page.goto(base, wait_until='networkidle')
        assert not videos, videos
        page.locator('video').evaluate('(video) => video.play()')
        assert videos
        page.locator('video').evaluate('(video) => video.pause()')
        print("Video loaded on demand.")
        for lang in locales:
            page.context.clear_cookies()
            page.goto(base + ('' if lang == 'en' else '/' + lang) + plans, wait_until='networkidle')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), lang
        page.context.clear_cookies()
        page.context.add_cookies([{'name': 'NEXT_LOCALE', 'value': 'en', 'url': base}])
        page.goto(base + '/sound-mixer-app#try-mixer', wait_until='networkidle')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.locator('html').get_attribute('lang') == 'en', page.url
        assert not media, media
        page.evaluate('() => { window.testEvents = []; window.gtag = (...args) => window.testEvents.push(args); }')
        preview = page.locator('#try-mixer')
        button = preview.get_by_role('button').first
        button.click()
        preview.get_by_text('Stop mix', exact=True).wait_for(timeout=10000)
        assert len(media) == 3, media
        selectors = preview.get_by_role('combobox')
        assert selectors.count() == 3
        first = selectors.first
        assert first.locator('option').count() == 18
        assert first.locator('option:disabled').count() == 2
        for sound in ['woods', 'drizzle', 'cicadas', 'ocean', 'lake', 'crickets', 'meadow', 'window', 'leaves']:
            first.select_option(sound)
            preview.get_by_text('Stop mix', exact=True).wait_for(timeout=10000)
            assert first.input_value() == sound
        for name, sounds in [
            ('Winter cabin', ['fireplace', 'winter', 'snow']),
            ('City storm', ['rain', 'thunder', 'city']),
            ('Ocean and rain', ['ocean', 'drizzle', 'sea']),
            ('Forest morning', ['leaves', 'creek', 'morning']),
        ]:
            preview.get_by_role('button', name=name).click()
            preview.get_by_text('Stop mix', exact=True).wait_for(timeout=15000)
            assert [el.input_value() for el in selectors.all()] == sounds
        assert len(set(media)) == 18, media
        for slider in preview.get_by_role('slider').all():
            before = int(slider.input_value())
            slider.press('ArrowRight')
            assert int(slider.input_value()) == before + 1
        button.click()
        assert button.inner_text() == 'Play mix'
        events = page.evaluate('window.testEvents.map(x => x[1]).filter(x => typeof x === "string" && x.startsWith("mixer_"))')
        assert events == ['mixer_start'] + ['mixer_sound'] * 9 + ['mixer_preset'] * 4 + ['mixer_adjust', 'mixer_stop'], events
        page.route('**/mixer/leaves.mp3', lambda route: route.abort(), times=1)
        button.click()
        preview.get_by_text("The preview couldn't load.", exact=False).wait_for(timeout=5000)
        button.click()
        preview.get_by_text('Stop mix', exact=True).wait_for(timeout=10000)
        button.click()
        page.context.clear_cookies()
        media.clear()
        page.goto(base + '/nature-sounds-app#try-mixer', wait_until='networkidle')
        assert not media and first.input_value() == 'ocean'
        button.click()
        preview.get_by_text('Stop mix', exact=True).wait_for(timeout=15000)
        assert sorted(url.split('/')[-1] for url in media) == ['drizzle.mp3','ocean.mp3','sea.mp3']
        button.click()
        media.clear()
        page.goto(base + '/white-noise-app', wait_until='networkidle')
        assert not media
        page.get_by_role('button', name='Play audio').first.click()
        page.get_by_role('button', name='Pause audio').first.wait_for(timeout=10000)
        assert any(url.endswith('/white_noise.m4a') for url in media)
        page.context.clear_cookies()
        page.goto(base + '/pl', wait_until='networkidle')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('a[href="#try-mixer"]').first.click()
        page.wait_for_url('**/pl#try-mixer')
        play = preview.get_by_role('button', name='Odtwórz miks')
        page.wait_for_function("""() => {
            const button = document.querySelector('#try-mixer button')
            const rect = button.getBoundingClientRect()
            return button.contains(document.elementFromPoint(rect.x + 10, rect.y + 10))
        }""", timeout=5000)
        play.click(timeout=5000)
        preview.get_by_role('button', name='Zatrzymaj miks').click(timeout=10000)
        assert not errors, errors
        print('Chrome: no mobile overflow, no preload, play, three sliders, stop, events, error and retry passed.')
        chrome.close()


if __name__ == '__main__':
    server = subprocess.Popen(['node', 'node_modules/next/dist/bin/next', 'start', '-H', 'localhost', '-p', '39126'])
    try:
        time.sleep(3)
        assert server.poll() is None
        subprocess.run(['node', 'tools/verify-seo.mjs', base], check=True)
        graph()
        browser()
    finally:
        server.terminate()
        server.wait()
