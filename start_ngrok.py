from http.server import HTTPServer, SimpleHTTPRequestHandler
from pyngrok import ngrok
import threading
import time

port = 8000
httpd = HTTPServer(('0.0.0.0', port), SimpleHTTPRequestHandler)

try:
    tunnel = ngrok.connect(port, bind_tls=True)
    print('NGROK_URL=' + tunnel.public_url)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    print('SERVER_RUNNING')
    while True:
        time.sleep(10)
except Exception as e:
    print('ERROR:' + str(e))
