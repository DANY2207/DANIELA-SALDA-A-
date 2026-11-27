import subprocess,sys,json,os
S=sys.argv[1]; T=S+'/tools'
js=subprocess.run([T+'/node_modules/.bin/esbuild',S+'/web3/app.jsx','--loader:.jsx=jsx','--jsx-factory=React.createElement','--jsx-fragment=React.Fragment','--target=es2019','--minify'],capture_output=True,text=True)
if js.returncode: print(js.stderr); sys.exit(1)
shell=open(S+'/web3/shell.html',encoding='utf8').read()
mp=open(S+'/web2/map.json').read()
cdn='''<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/framer-motion@11.11.17/dist/framer-motion.js"></script>'''
local=f'''<script src="file://{T}/node_modules/react/umd/react.production.min.js"></script>
<script src="file://{T}/node_modules/react-dom/umd/react-dom.production.min.js"></script>
<script src="file://{T}/package/dist/framer-motion.js"></script>'''
def make(scripts): return shell.replace('%%SCRIPTS%%',scripts).replace('%%MAP%%',mp).replace('%%APP%%',js.stdout)
art=make(cdn); open(S+'/web3/dollar-studios.html','w',encoding='utf8').write(art)
open(S+'/web3/test.html','w',encoding='utf8').write(make(local))
head,rest=art.split('</style>',1)
full='<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'+head+'</style>\n</head>\n<body>\n'+rest+'\n</body>\n</html>\n'
open(sys.argv[2],'w',encoding='utf8').write(full)
print('ok',len(art),len(js.stdout))
