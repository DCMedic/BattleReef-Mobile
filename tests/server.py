import http.server as h,os
class Handler(h.SimpleHTTPRequestHandler):
 def end_headers(self):
  self.send_header('Cross-Origin-Opener-Policy','same-origin')
  self.send_header('Cross-Origin-Embedder-Policy','require-corp')
  super().end_headers()
 def do_GET(self):
  if os.path.isfile(self.path.lstrip('/')+'.html'):self.path+='.html'
  super().do_GET()
h.ThreadingHTTPServer(('127.0.0.1',4191),Handler).serve_forever()
