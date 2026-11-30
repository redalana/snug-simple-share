# Rendered-output language audit: opens each path in English, French and Spanish
# and lists visible text/alt/aria/placeholder strings that are identical to the
# English page (likely untranslated). Usage: python3 scripts/i18n-rendered-audit.py /,/about
import asyncio, sys, re, json
from pathlib import Path
from playwright.async_api import async_playwright, expect
BASE="http://localhost:8080"
paths=sys.argv[1].split(",") if len(sys.argv)>1 else ["/"]
ALLOW=re.compile(r"^(AbuFarha.*|WhatsApp|Philips.*|Siemens.*|GE .*|Canon.*|Mindray|Esaote|Richard Wolf|Hitachi|Shimadzu|Abbott|Medtronic|Boston Scientific|DEXA|MRI|CT|PET/CT|HQ|Newsletter|Email|E-mail|Message|Hospital|Somalia|Bangladesh|Somaliland|English|Français|Español|Dr\. .*|Eng\. .*|[\W\d_]+|.{0,3})$")
JS="""() => { const out=[]; const w=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 let n; while((n=w.nextNode())){ const t=n.textContent.replace(/\\s+/g,' ').trim(); if(!t) continue;
 const el=n.parentElement; if(!el|| el.closest('script,style,noscript,[aria-hidden=true],.sr-only')) continue;
 out.push(t);} 
 document.querySelectorAll('[aria-label],[placeholder],img[alt]').forEach(e=>{['aria-label','placeholder','alt'].forEach(a=>{const v=e.getAttribute(a); if(v&&v.trim()) out.push('@'+a+': '+v.trim())})});
 return out; }"""
async def texts(page,url):
    await page.goto(url, wait_until="domcontentloaded")
    await expect(page.locator("main")).to_be_visible()
    h=await page.evaluate("document.body.scrollHeight")
    for y in range(0,h+2000,700):
        await page.mouse.wheel(0,700)
    await page.wait_for_function("() => document.readyState==='complete'")
    return await page.evaluate(JS)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True)
        ctx=await b.new_context(viewport={"width":1280,"height":1800})
        page=await ctx.new_page()
        page.on("pageerror", lambda e: print("PAGEERROR:", e))
        for path in paths:
            en=set(await texts(page,BASE+path))
            for loc in ["fr","es"]:
                url=BASE+("/"+loc+(path if path!="/" else ""))
                tx=await texts(page,url)
                leak=sorted({t for t in tx if t in en and not ALLOW.match(t.split(": ",1)[-1])})
                lang=await page.evaluate("document.documentElement.lang")
                title=await page.title()
                robots=await page.evaluate("[...document.querySelectorAll('meta[name=robots]')].map(m=>m.content)")
                print(f"== {url} lang={lang} title={title!r} robots={robots} leaks={len(leak)}")
                for t in leak[:80]: print("   ",t[:140])
        await b.close()
asyncio.run(main())
