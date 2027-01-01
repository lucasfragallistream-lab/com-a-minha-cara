"""Monta a pasta site/ (página + aplicativo instalável, que abre sem internet). Uso: python ferramentas/publicar.py

Precisa de Python com playwright. Publique o conteúdo de site/."""
import json,shutil,base64
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parent.parent;S=R/'site';shutil.rmtree(S,ignore_errors=True)
SW="""const C='v1-1';self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.webmanifest','./icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
"""
def app(org,dst,nome,curto,cor,icone):
    dst.mkdir(parents=True);t=org.read_text(encoding='utf-8')
    (dst/'icone-512.png').write_bytes(icone(512));(dst/'icone-192.png').write_bytes(icone(192));(dst/'icone-180.png').write_bytes(icone(180))
    (dst/'manifest.webmanifest').write_text(json.dumps({'name':nome,'short_name':curto,'lang':'pt-BR','start_url':'./','scope':'./','display':'standalone','background_color':cor,'theme_color':cor,'icons':[{'src':f'icone-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':'any'} for n in(192,512)]},ensure_ascii=False))
    (dst/'sw.js').write_text(SW)
    cab=f'<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" href="icone-192.png"><meta name="theme-color" content="{cor}"><meta name="apple-mobile-web-app-title" content="{curto}"><meta name="robots" content="noindex">'
    dica="""<div id="inst" hidden style="max-width:560px;margin:14px auto 30px;padding:14px 18px;background:#fff;border:4px solid #43264d;border-radius:24px;font:600 16px/1.4 Nunito,sans-serif;color:#43264d;text-align:center"><strong>Quer o ícone na tela do celular?</strong><br><span id="instt"></span></div><script>{const d=document.getElementById('inst'),s=document.getElementById('instt'),ios=/iPhone|iPad/.test(navigator.userAgent);if(!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){if(ios){s.textContent='No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.';d.hidden=false}addEventListener('beforeinstallprompt',e=>{e.preventDefault();d.hidden=false;s.innerHTML='<button id="instb" style="margin-top:8px;font:800 17px Nunito,sans-serif;background:#ffd23f;color:#43264d;border:4px solid #43264d;border-radius:99px;padding:10px 22px;min-height:48px">Instalar</button>';document.getElementById('instb').onclick=()=>{e.prompt();d.hidden=true}})}if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}</script>"""
    i=t.index('</title>')+8;t=t[:i]+cab+t[i:];j=t.rindex('</body>');(dst/'index.html').write_text(t[:j]+dica+t[j:],encoding='utf-8')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':512,'height':512})
    def ic(svg,cor):
        def f(n):
            pg.set_viewport_size({'width':n,'height':n});pg.set_content(f'<body style="margin:0;background:{cor}"><div style="width:{n}px;height:{n}px;display:grid;place-items:center">{svg.replace("@@W",str(round(n*.86)))}</div>');return pg.screenshot()
        return f
    leao='data:image/png;base64,'+base64.b64encode((R/'pronto/pagina/img/r-leao.png').read_bytes()).decode()
    shutil.copytree(R/'pronto/pagina',S);li=ic(f'<img src="{leao}" width="@@W">','#ffdf5e')
    app(R/'pronto/app-etiquetas/index.html',S/'criar-7h3p9d2e','Com a Minha Cara','Minha Cara','#ffdf5e',li)
    app(R/'pronto/app-completo/index.html',S/'criar-5k8t4n6b','Com a Minha Cara','Minha Cara','#ffdf5e',li)
    (S/'_headers').write_text('\n'.join(f'/{d.name}/*\n  X-Robots-Tag: noindex' for d in sorted(S.iterdir()) if d.is_dir() and d.name!='img')+'\n')
    b.close()
print('site/ pronto')
