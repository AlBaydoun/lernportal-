import re,sys,glob,os,json
root=sys.argv[1]; dry=len(sys.argv)>2
SKIP=re.compile(r'(^typing|^videos|^anim_|^pack_videos|^cloud|^app\.js$|^admin\.js$|^vocab\.js$|^wordgames\.js$)')
# order matters (chips before crisps, phrases before words)
PAIRS=[
 ("a rubber","an eraser"),("rubber –","eraser –"),("(rubber)","(eraser)"),
 ("live in a flat","live in an apartment"),("in our flat","in our apartment"),("Our flat","Our apartment"),("our flat","our apartment"),
 ("{flat}","{apartment}"),("flat = ","apartment = "),("flat – Wohnung","apartment – Wohnung"),("“flat”","“apartment”"),("„flat“","„apartment“"),("«flat»","«apartment»"),
 ("many flats","many apartments"),("makes the flat warm","makes the apartment warm"),("a holiday flat","a vacation rental"),
 ("on holiday","on vacation"),("summer holidays","summer vacation"),("school holidays","school vacation"),
 ("Easter holidays","Easter break"),("Christmas holidays","Christmas break"),("In the holidays","During vacation"),("in the holidays","during vacation"),
 ("for the holidays","for vacation"),("My holiday","My vacation"),("my holiday","my vacation"),("our holiday","our vacation"),
 ("mobile phones","cell phones"),("mobile phone","cell phone"),("car park","parking lot"),("postcode","zip code"),
 ("chips","fries"),("crisps","chips"),
 ("footballs","soccer balls"),("football","soccer"),
 ("maths","math"),("Mummy","Mommy"),("mum","mom"),("autumn","fall"),
 ("biscuits","cookies"),("biscuit","cookie"),("trousers","pants"),("rubbish","trash"),
 ("timetables","schedules"),("timetable","schedule"),
 ("petrol","gasoline"),("motorway","highway"),("pavement","sidewalk"),
 ("films","movies"),("film","movie"),
 ("sweets are","candy is"),("many sweets","many candies"),("sweets","candy"),
 ("shops","stores"),("a shop","a store"),("the shop","the store"),("in shop","in store"),("expensive shop","expensive store"),
 ("shop assistant","salesclerk"),("shop A","store A"),("shop B","store B"),("shop C","store C"),("In a shop","In a store"),("in a shop","in a store"),
 ("jumper","sweater"),("trainers","sneakers"),
 # spelling
 ("colours","colors"),("coloured","colored"),("colourful","colorful"),("colour","color"),
 ("favourites","favorites"),("favourite","favorite"),("neighbours","neighbors"),("neighbourhood","neighborhood"),("neighbour","neighbor"),
 ("behaviour","behavior"),("honour","honor"),("labour","labor"),("flavour","flavor"),("humour","humor"),
 ("centres","centers"),("centre","center"),("theatres","theaters"),("theatre","theater"),
 ("kilometres","kilometers"),("centimetres","centimeters"),("millimetres","millimeters"),("metres","meters"),("metre","meter"),
 ("millilitres","milliliters"),("litres","liters"),("litre","liter"),
 ("practise","practice"),("practised","practiced"),("practising","practicing"),
 ("recognise","recognize"),("recognised","recognized"),("recognising","recognizing"),
 ("organise","organize"),("organised","organized"),("organising","organizing"),("organisation","organization"),
 ("apologise","apologize"),("realise","realize"),("realised","realized"),("favour","favor"),
 ("travelled","traveled"),("travelling","traveling"),("traveller","traveler"),("cancelled","canceled"),
 ("programme","program"),("programmes","programs"),("grey","gray"),("defence","defense"),("licence","license"),
 ("catalogue","catalog"),("dialogues","dialogs"),("dialogue","dialog"),("jewellery","jewelry"),("pyjamas","pajamas"),
 ("tyres","tires"),("tyre","tire"),("aluminium","aluminum"),("learnt","learned"),("spelt","spelled"),("dreamt","dreamed"),
]
# keep phrase pairs as-is; produce capitalized variants
def variants(a,b):
    yield a,b
    if a[0].islower() and a not in ('film','films','shop','shops','lift','flat','flats','chips','crisps'): yield a[0].upper()+a[1:], b[0].upper()+b[1:]
    if len(a)>4 and a not in ('film','films','shop','shops','lift','flat','flats','chips','crisps'): yield a.upper(), b.upper()
RULES=[]
for a,b in PAIRS:
    for x,y in variants(a,b):
        RULES.append((re.compile(r'(?<![A-Za-z0-9_\-/.])'+re.escape(x)+r'(?![A-Za-z0-9_])'),y))
PROTECT=re.compile(r"(?:fish and chips)|(?:public holiday)|(?:American football)|(?:\b(?:id|h|key|lesson|topic|vid|book|g)\s*:\s*'[^']*')|https?://\S+|American football|apartment|stores?\b")

def spans(src):
    """string-literal content spans (template ${} excluded); comments skipped"""
    out=[]; i=0; n=len(src)
    prev_sig=''
    while i<n:
        c=src[i]
        if c=='/' and i+1<n and src[i+1]=='/':
            j=src.find('\n',i); i=n if j<0 else j; continue
        if c=='/' and i+1<n and src[i+1]=='*':
            j=src.find('*/',i+2); i=n if j<0 else j+2; continue
        if c=='/' and prev_sig in '(,=:[!&|?{};+-*%<>~^' :   # regex literal
            j=i+1; cls=False
            while j<n:
                d=src[j]
                if d=='\\': j+=2; continue
                if d=='[': cls=True
                elif d==']': cls=False
                elif d=='/' and not cls: break
                elif d=='\n': break
                j+=1
            i=j+1; prev_sig='/'; continue
        if c in "'\"":
            j=i+1
            while j<n and src[j]!=c:
                if src[j]=='\\': j+=1
                if src[j]=='\n': break
                j+=1
            out.append((i+1,j)); i=j+1; prev_sig='a'; continue
        if c=='`':
            j=i+1; seg=j
            while j<n and src[j]!='`':
                if src[j]=='\\': j+=2; continue
                if src[j]=='$' and j+1<n and src[j+1]=='{':
                    out.append((seg,j)); depth=1; j+=2
                    while j<n and depth:
                        if src[j]=='{': depth+=1
                        elif src[j]=='}': depth-=1
                        elif src[j] in "'\"":
                            q=src[j]; j+=1
                            while j<n and src[j]!=q:
                                if src[j]=='\\': j+=1
                                j+=1
                        j+=1
                    seg=j; continue
                j+=1
            out.append((seg,j)); i=j+1; prev_sig='a'; continue
        if not c.isspace(): prev_sig=c if not (c.isalnum() or c in '_$') else 'a'
        i+=1
    return out
counts={}; changed=[]
for f in sorted(glob.glob(os.path.join(root,'js','*.js'))):
    base=os.path.basename(f)
    if SKIP.search(base): continue
    src=open(f,encoding='utf8').read()
    res=[]; last=0
    for a,b in spans(src):
        res.append(src[last:a]); seg=src[a:b]; last=b
        if 'youtu' in seg or re.fullmatch(r'[A-Za-z0-9_\-]+',seg) and re.search(r'[A-Z].*[a-z]|[a-z][A-Z]|[-_]',seg) :
            res.append(seg); continue
        masks=[]
        def m(mo): masks.append(mo.group(0)); return f'\x00{len(masks)-1}\x00'
        if seg.strip()=='rubber': res.append('eraser'); changed.append((base,0,seg,'eraser')); continue
        L=PROTECT.sub(m,seg)
        if 'England' in seg or 'Англи' in seg: L=re.sub(r'\b(chips|crisps)\b',m,L)
        new=L
        for rx,y in RULES:
            new,k=rx.subn(y,new)
        new=re.sub('\x00(\\d+)\x00',lambda mo:masks[int(mo.group(1))],new)
        if new!=seg: changed.append((base,src.count('\n',0,a)+1,seg[:300],new[:300]))
        res.append(new)
    res.append(src[last:])
    if not dry: open(f,'w',encoding='utf8').write(''.join(res))
json.dump(changed,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'changes.json'),'w',encoding='utf8'),ensure_ascii=False,indent=0)
print(len(changed),'strings changed')
