PAGES = []
def P(slug, size, t, pk, sk, intent, title, meta, h1, angle, ex, wf, faq, rel, fn=None, cta=None, outline=None, reader=None):
    PAGES.append(dict(slug=slug, size=size, t=t, pk=pk, sk=sk, intent=intent, title=title, meta=meta, h1=h1,
                      angle=angle, ex=ex, wf=wf, faq=faq, rel=rel, fn=fn, cta=cta, outline=outline, reader=reader))
