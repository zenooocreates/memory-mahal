"""Memory Mahal (SSC CGL GK). Runs only on this computer; --phone also opens it to the same Wi-Fi with a secret link."""
import gzip, http.server, json, os, re, secrets, shutil, socket, subprocess, sys, threading, time, datetime, webbrowser
from urllib.parse import urlparse, parse_qs
HERE = os.path.dirname(os.path.abspath(__file__)); WEB = os.path.join(HERE, 'web')
PROG = os.environ.get('GK_PROGRESS') or os.path.join(HERE, 'progress'); PORT = int(os.environ.get('GK_PORT', 8890))
PHONE = '--phone' in sys.argv; QUIET = '--quiet' in sys.argv; PEOPLE = ('me', 'friend'); lock = threading.Lock(); last = [time.time()]; bye = [0]
os.makedirs(os.path.join(PROG, 'backup'), exist_ok=True)
def key():
    f = os.path.join(PROG, 'phone_key.txt')
    if not os.path.exists(f): open(f, 'w').write(secrets.token_urlsafe(12))
    return open(f).read().strip()
KEY = key() if PHONE else ''
def ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try: s.connect(('192.168.1.1', 9)); return s.getsockname()[0]
    except OSError: return '127.0.0.1'
    finally: s.close()
def read(p):
    f = os.path.join(PROG, p + '.json')
    for g in (f, f + '.bak'):
        try:
            with open(g, encoding='utf8') as h: return json.load(h)
        except (OSError, ValueError): pass
    return None
def write(p, d):
    f = os.path.join(PROG, p + '.json')
    with open(f + '.tmp', 'w', encoding='utf8') as h: json.dump(d, h, ensure_ascii=False, separators=(',', ':')); h.flush(); os.fsync(h.fileno())
    if os.path.exists(f):
        shutil.copy2(f, f + '.bak'); b = os.path.join(PROG, 'backup', f'{p}-{datetime.date.today()}.json')
        if not os.path.exists(b): shutil.copy2(f, b)
    os.replace(f + '.tmp', f)
ZIP = {}; TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml'}
MEM = {}  # the whole app (about 65 MB) is kept in memory, so a slow or sleeping drive can never stop the voice or a picture
def load(once=False):
    while True:
        if not once and time.time() - last[0] > 300: time.sleep(5); continue  # nobody is using the app: leave the drive alone
        try:
            now = {}
            for d, _, _ in os.walk(WEB):
                with os.scandir(d) as it:
                    for e in it:
                        if e.is_file(): s = e.stat(); now[os.path.normcase(e.path)] = (e.path, s.st_mtime_ns, s.st_size)
            order = sorted(now, key=lambda p: (os.sep + 'voice' + os.sep in p, os.sep + 'img' + os.sep in p, p))
            for p in order:
                f, m, n = now[p]
                if p not in MEM or MEM[p][0] != (m, n):
                    with open(f, 'rb') as h: b = h.read()
                    if len(b) == n: MEM[p] = ((m, n), b)
            for p in [p for p in MEM if p not in now]: MEM.pop(p, None)
        except OSError: pass
        if once: return
        time.sleep(15)
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    extensions_map = {'': 'application/octet-stream', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.json': 'application/json', **TYPES}  # known types: no slow Windows lookup
    def guess_type(self, path): return self.extensions_map.get(os.path.splitext(str(path))[1].lower(), 'application/octet-stream')
    def __init__(self, *a, **k): super().__init__(*a, directory=WEB, **k)
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache'); self.send_header('X-Content-Type-Options', 'nosniff'); super().end_headers()
    def js(self, d, code=200):
        b = json.dumps(d, ensure_ascii=False).encode('utf8'); self.send_response(code); self.send_header('Content-Type', 'application/json; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def ok(self):
        last[0] = time.time()
        if self.client_address[0] in ('127.0.0.1', '::1'):
            return re.fullmatch(r'(localhost|127\.0\.0\.1)(:\d+)?', self.headers.get('Host', '')) is not None
        q = parse_qs(urlparse(self.path).query).get('k', [''])[0]
        if PHONE and q and secrets.compare_digest(q, KEY):
            self.send_response(302); self.send_header('Set-Cookie', f'gk={KEY}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax'); self.send_header('Location', '/'); self.send_header('Content-Length', '0'); self.end_headers(); return None
        m = re.search(r'(?:^|; )gk=([\w-]+)', self.headers.get('Cookie', '')); return bool(PHONE and m and secrets.compare_digest(m[1], KEY))
    def gate(self):
        a = self.ok()
        if a is False: self.js({'error': 'Open the link shown on the computer.'}, 403)
        return bool(a)
    def who(self):
        p = parse_qs(urlparse(self.path).query).get('p', ['me'])[0]; return p if p in PEOPLE else 'me'
    def do_GET(self):
        if not self.gate(): return
        bye[0] = 0  # somebody is still here
        u = urlparse(self.path).path
        if u == '/api/state': return self.js(read(self.who()))
        if u == '/api/info': return self.js({'phone': f'http://{ip()}:{PORT}/?k={KEY}' if PHONE and self.client_address[0] == '127.0.0.1' else ''})
        if self.quick(u): return
        if 'gzip' in self.headers.get('Accept-Encoding', '') and self.small(u): return
        super().do_GET()
    def quick(self, u):
        f = os.path.normcase(self.translate_path(u + 'index.html' if u.endswith('/') else u)); q = MEM.get(f)
        if os.environ.get('GK_DEV') and os.path.splitext(f)[1] in ('.js', '.html', '.css'): return False
        if not q or self.headers.get('Range'): return False
        (m, n), b = q; tag = f'"{m:x}-{n:x}"'; x = os.path.splitext(f)[1]; t = TYPES.get(x); z = bool(t and 'gzip' in self.headers.get('Accept-Encoding', ''))
        if self.headers.get('If-None-Match') == tag: self.send_response(304); self.send_header('ETag', tag); self.end_headers(); return True
        if z:
            if ZIP.get(f, ('',))[0] != tag: ZIP[f] = (tag, gzip.compress(b, 5))
            b = ZIP[f][1]
        self.send_response(200); self.send_header('Content-Type', t or self.guess_type(f)); self.send_header('ETag', tag)
        if z: self.send_header('Content-Encoding', 'gzip'); self.send_header('Vary', 'Accept-Encoding')
        self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return True
    def small(self, u):
        # send text files squeezed, so a phone loads the app about three times faster
        f = self.translate_path(u + 'index.html' if u.endswith('/') else u); t = TYPES.get(os.path.splitext(f)[1])
        if not t or not os.path.isfile(f): return False
        s = os.stat(f); tag = f'"{s.st_mtime_ns:x}-{s.st_size:x}"'
        if self.headers.get('If-None-Match') == tag: self.send_response(304); self.send_header('ETag', tag); self.end_headers(); return True
        if ZIP.get(f, ('',))[0] != tag:
            with open(f, 'rb') as h: ZIP[f] = (tag, gzip.compress(h.read(), 5))
        b = ZIP[f][1]; self.send_response(200); self.send_header('Content-Type', t); self.send_header('Content-Encoding', 'gzip'); self.send_header('ETag', tag); self.send_header('Vary', 'Accept-Encoding'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return True
    def do_POST(self):
        if not self.gate(): return
        n = int(self.headers.get('Content-Length', 0))
        if urlparse(self.path).path == '/api/bye':  # the app window was closed
            self.rfile.read(min(n, 1000))
            if self.headers.get('Origin') in (f'http://localhost:{PORT}', f'http://127.0.0.1:{PORT}'): bye[0] = time.time()
            return self.js({'ok': 1})
        if urlparse(self.path).path != '/api/state' or self.headers.get('X-App') != 'ssc-gk' or n > 2e7: self.close_connection = True; return self.js({'error': 'no'}, 400)
        try: d = json.loads(self.rfile.read(n)); assert isinstance(d, dict) and isinstance(d.get('rev'), int)
        except (ValueError, AssertionError): return self.js({'error': 'bad'}, 400)
        with lock:
            o = read(self.who())
            if o and o.get('rev', 0) >= d['rev']: return self.js({'rev': o['rev']}, 409)
            write(self.who(), d)
        self.js({'rev': d['rev']})
class Srv(http.server.ThreadingHTTPServer):
    daemon_threads = True; allow_reuse_address = False
    request_queue_size = 128  # with the normal 5, a page asking for many files at once was turned away
    def handle_error(self, *a): pass  # a closed browser tab is not a problem
def show(u):
    for b in (os.environ.get('ProgramFiles', ''), os.environ.get('ProgramFiles(x86)', ''), os.environ.get('LOCALAPPDATA', '')):
        c = os.path.join(b, r'Google\Chrome\Application\chrome.exe')
        if b and os.path.exists(c): return subprocess.Popen([c, '--app=' + u])
    webbrowser.open(u)
if __name__ == '__main__':
    os.chdir(os.path.expanduser('~'))  # do not hold on to the drive the app is on
    u = f'http://localhost:{PORT}/'
    try: s = Srv(('0.0.0.0' if PHONE else '127.0.0.1', PORT), H)
    except OSError:
        if PHONE: print('\n  The GK app is already open on this computer. Close its window, wait a moment and try again.\n')
        elif not QUIET: show(u)
        sys.exit()
    threading.Thread(target=load, daemon=True).start()
    if PHONE: print(f'\n  Memory Mahal is ready.\n\n  Open this on your phone (same Wi-Fi):\n\n     http://{ip()}:{PORT}/?k={KEY}\n\n  Keep this window open while you study.\n')
    if not QUIET: show(u)
    if not PHONE and not QUIET:
        def idle():
            # stops 2.5 minutes after the app window was closed. A window that only sleeps in the background sends no goodbye, so it is never cut off;
            # if no goodbye ever comes (the PC crashed), it stops after 24 hours in which the PC was awake and nothing was asked
            n, seen = 0, last[0]
            while n < 24 * 180 and not (bye[0] and time.time() - bye[0] > 150):
                time.sleep(20); n = n + 1 if last[0] == seen else 0; seen = last[0]
            os._exit(0)
        threading.Thread(target=idle, daemon=True).start()
    try: s.serve_forever()
    except KeyboardInterrupt: pass
