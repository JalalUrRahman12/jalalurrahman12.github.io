"""Render the built site's reel on a fixed clock and mux the local narration."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
import subprocess
import base64

class LocalFiles(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

out = Path('qa-output')
out.mkdir(exist_ok=True)
server = ThreadingHTTPServer(('127.0.0.1',0),partial(LocalFiles,directory='dist'))
Thread(target=server.serve_forever,daemon=True).start()
fps=20
with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True,timeout=90000)
    page = browser.new_page(viewport={'width':1280,'height':720})
    page.on('pageerror',lambda err: print(str(err),flush=True))
    page.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='networkidle',timeout=90000)
    page.locator('.watch').click()
    page.get_by_label('Pause reel').click()
    page.add_style_tag(content="""
      dialog.cinema{margin:0!important;max-width:none;max-height:none;width:100%;height:100%;border:0;border-radius:0;overflow:hidden}
      dialog.cinema .close,.controls,.reel input,#home{display:none}
      .cinema::backdrop{backdrop-filter:none}
      .modal-inner>div{transform:none!important;opacity:1!important}
    """)
    page.evaluate("document.fonts.ready")
    page.evaluate("""() => {
      const slider=document.querySelector('.reel input')
      const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set
      slider.step='0.01'
      window.sample=(time)=>{
        set.call(slider,time)
        slider.dispatchEvent(new Event('input',{bubbles:true}))
        const start=[0,7.9,15.2,23.1].filter(t=>t<=time).pop()
        for(const animation of document.querySelector('.reel-shot').getAnimations({subtree:true})){
          animation.pause()
          animation.currentTime=(time-start)*1000
        }
      }
    }""")
    session=page.context.new_cdp_session(page)
    command=['ffmpeg.exe','-v','error','-y','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','-','-i','qa-output/Jalal-Showreel-Mix.wav','-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','veryfast','-threads','2','-c:a','aac','-b:a','160k','-movflags','+faststart',str(out/'Jalal-Showreel.mp4')]
    with subprocess.Popen(command,stdin=subprocess.PIPE) as video:
        for i in range(fps*32):
            page.evaluate('t=>window.sample(t)',i/fps)
            frame=base64.b64decode(session.send('Page.captureScreenshot',{'format':'jpeg','quality':96})['data'])
            if i % (fps*4)==0:
                print(i/fps, page.locator('.subtitles').inner_text(),flush=True)
            video.stdin.write(frame)
        video.stdin.close()
        assert video.wait()==0
    browser.close()
server.shutdown()
