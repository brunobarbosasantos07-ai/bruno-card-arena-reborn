import http.server
import os
import socket
import threading
import webbrowser
from pathlib import Path

os.chdir(Path(__file__).resolve().parent)
PORT = 8820

class Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = True

class Handler(http.server.SimpleHTTPRequestHandler):
    # O registro de tipos MIME do Windows pode classificar WebP incorretamente.
    # Estes tipos sao deterministas e independem do registro do sistema.
    def guess_type(self, path):
        ext = Path(path).suffix.lower()
        explicit = {'.webp': 'image/webp', '.png': 'image/png',
                    '.svg': 'image/svg+xml', '.js': 'application/javascript',
                    '.css': 'text/css', '.webmanifest': 'application/manifest+json',
                    '.html': 'text/html'}
        return explicit[ext] if ext in explicit else super().guess_type(path)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

try:
    server = Server(('0.0.0.0', PORT), Handler)
except OSError as e:
    print(f'Nao foi possivel abrir a porta {PORT}: {e}')
    print('AVISO: outro servidor ja esta na porta 8820 (provavelmente a VERSAO ANTIGA).')
    print('Feche o prompt de comando da versao anterior. NAO apague dados do navegador.')
    print('Depois execute este ABRIR_JOGO_WINDOWS.bat novamente.')
    input('Pressione Enter para sair... ')
    raise SystemExit(1)

local = f'http://127.0.0.1:{PORT}/'
try:
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        s.connect(('192.0.2.1', 80))
        lan_ip = s.getsockname()[0]
except OSError:
    try:
        lan_ip = socket.gethostbyname(socket.gethostname())
    except OSError:
        lan_ip = 'IP-DO-COMPUTADOR'

print('========================================================')
print(' BRUNO CARD ARENA REBORN V0.24.11 - MOBILE E OFFLINE')
print('========================================================')
print('WINDOWS:', local)
print('IPHONE (mesmo Wi-Fi):', f'http://{lan_ip}:{PORT}/')
print('Se o IP nao funcionar, digite ipconfig no Prompt de Comando,')
print('veja seu IPv4 e acesse http://SEU-IPv4:8820/index.html no Safari.')
print('Se solicitado, autorize o Python no firewall da rede PRIVADA.')
print('A conta e um prototipo local e nao deve usar senha pessoal.')
print('Para sair, pressione Ctrl+C nesta janela.')
threading.Timer(1, lambda: webbrowser.open(local)).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
