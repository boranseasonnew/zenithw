"""Mark static, site-owned text for translation; never walk live visitor/media data."""
from pathlib import Path
from html.parser import HTMLParser
import html, json, re, time

root = Path(__file__).resolve().parents[1]
frontend = root / 'frontend'
catalog = json.loads((frontend / 'locales/en.json').read_text(encoding='utf-8'))
version = re.search(r"ver:\s*'v([0-9.]+)'", (frontend / 'version.js').read_text(encoding='utf-8'))[1]
desktop_version = json.loads((root / 'shared/site-config.json').read_text(encoding='utf-8'))['windows']['version']
void = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
blocked = {'script','style','svg','code','pre'}
class Markup(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.source=source; self.stack=[]; self.nodes=[]
        self.offsets=[0]
        for line in source.splitlines(keepends=True): self.offsets.append(self.offsets[-1]+len(line))
    def handle_starttag(self, tag, attrs):
        line,column=self.getpos(); start=self.offsets[line-1]+column
        attributes=dict(attrs)
        script_type=(attributes.get('type') or '').strip().lower()
        script_src=attributes.get('src','')
        defer_script=(tag=='script' and script_src and 'async' not in attributes and 'defer' not in attributes
                  and script_type!='module' and not re.search(r'(?:^|/)site-language(?:\.[a-f0-9]+)?\.js(?:[?#]|$)',script_src))
        protected_brand=tag in ('span','a') and 'services-tag' in attributes.get('class','').split()
        protected_format=tag=='option' and attributes.get('value','').lower() in {'mp3','mp4','webm','mkv','mov','avi','m4v','3gp','ts','wmv','m4a','aac','opus','ogg','flac','wav','aiff','wma'}
        node={'start':start,'raw':self.get_starttag_text(),'fields':{},'children':0,'tag':tag,'defer':bool(defer_script),'blocked':tag in blocked or any(item['blocked'] for item in self.stack),'protected':protected_brand or protected_format}
        if self.stack:self.stack[-1]['children']+=1
        # Previously recorded source text remains authoritative on rebuilds.
        if attributes.get('data-l10n'):node['fields']=json.loads(attributes['data-l10n'])
        if not node['blocked']:
            for key in ['alt','title','placeholder','aria-label']:
                value=attributes.get(key,'')
                if value.strip() in catalog:node['fields'].setdefault(key,value)
            if tag=='meta' and (attributes.get('name') in ['description','twitter:title','twitter:description'] or attributes.get('property') in ['og:title','og:description']):
                value=attributes.get('content','')
                if value.strip() in catalog:node['fields'].setdefault('content',value)
        self.nodes.append(node)
        if tag not in void:self.stack.append(node)
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in void:self.handle_endtag(tag)
    def handle_endtag(self, tag):
        for index in range(len(self.stack)-1,-1,-1):
            if self.stack[index]['tag']==tag:
                self.stack=self.stack[:index];break
    def handle_data(self, value):
        if not self.stack:return
        node=self.stack[-1];key='text:'+str(node['children']);node['children']+=1
        if not node['blocked'] and not node['protected'] and value.strip() in catalog:node['fields'].setdefault(key,value)
    def handle_comment(self,value):
        if self.stack:self.stack[-1]['children']+=1
    def result(self):
        output=self.source
        for node in reversed(self.nodes):
            if not node['fields'] and not node['defer']:continue
            raw=re.sub(r'\sdata-l10n="[^"]*"','',node['raw'])
            if node['defer']:
                close=raw.rfind('/>') if raw.endswith('/>') else raw.rfind('>')
                raw=raw[:close]+' defer'+raw[close:]
            replacement=raw
            if node['fields']:
                close=replacement.rfind('/>') if replacement.endswith('/>') else replacement.rfind('>')
                attribute=html.escape(json.dumps(node['fields'],ensure_ascii=False,separators=(',',':')),quote=True)
                replacement=replacement[:close]+' data-l10n="'+attribute+'"'+replacement[close:]
            start=node['start'];output=output[:start]+replacement+output[start+len(node['raw']):]
        return output

count=0
for path in frontend.rglob('*.html'):
    # Zenith Type owns its browser-language UI and typing performance budget.
    if path.name == 'typing.html':
        continue
    source=path.read_text(encoding='utf-8')
    parser=Markup(source);parser.feed(source);output=parser.result()
    if 'site-language.js' not in output and not re.search(r'/cache-assets/site-language\.[a-f0-9]+\.js',output):
        output=output.replace('<head>','<head>\n<link rel="stylesheet" href="/site-language.css">\n<script src="/site-language.js"></script>',1)
    # Keep shared appearance rules after route-specific styles, once per page.
    output=re.sub(r'<link rel="stylesheet" href="/(?:cache-assets/)?site-language(?:\.[a-f0-9]+)?\.css">\r?\n?', '', output)
    output=output.replace('</head>', '<link rel="stylesheet" href="/site-language.css">\n</head>', 1)
    output=re.sub(r'-desktop[0-9]+\.[0-9]+\.[0-9]+', '-desktop'+desktop_version, output)
    output=re.sub(r'version\.js\?v=[0-9.]+', 'version.js?v='+version, output)
    output=re.sub(r'src="/site-shell\.js(?:\?v=[^"]*)?"', 'src="/site-shell.js?v='+version+'-tools"', output)
    if output!=source:
        # Windows file scanners can briefly reject an otherwise writable file.
        for attempt in range(6):
            try:
                path.write_text(output,encoding='utf-8')
                break
            except OSError as error:
                if error.errno!=22 or attempt==5:raise
                time.sleep(.1)
    count+=1
print(f'Localized static text and language controls across {count} pages.')
