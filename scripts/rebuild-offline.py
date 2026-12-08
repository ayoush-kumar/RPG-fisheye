"""Rebuild the application section using the engine and chunks from the original v5 archive.
Run from project root. Supply original v5 ZIP, or use existing dist as seed.
Not a general JS bundler: import order below is explicit and modules are wrapped together.
"""
from pathlib import Path
import re, sys, zipfile, shutil
if len(sys.argv)>1:
    with zipfile.ZipFile(sys.argv[1]) as archive:
        for member in archive.namelist():
            parts=Path(member).parts
            if len(parts)>2 and parts[1]=='dist' and not member.endswith('/'):
                out=Path(*parts[1:]);out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(archive.read(member))
p=next(Path('dist/assets').glob('index-*.js'));s=p.read_text()
marker='\n;(()=>{\nconst ArcRotateCamera=Th,'
if marker not in s: raise SystemExit('Original Babylon wrapper missing. Use npm run build or original v5 ZIP.')
prefix=s[:s.index(marker)];exports=s[s.rfind('export{'):]
files=['src/weapons/definitions.js','src/persistence/config.js','src/weapons/actionState.js','src/character/model/fighter.js','src/core/simulation.js','src/weapons/weaponModels.js','src/ui/equipmentPanels.js','src/core/game.js','src/main.js']
modules=[]
for filename in files:
    t=Path(filename).read_text();t=re.sub(r'^import .*?\n','',t,flags=re.M);t=re.sub(r'\bexport (?=(?:function|const)\b)','',t);modules.append(t)
alias='const ArcRotateCamera=Th,Color3=I,Color4=Ae,Engine=pg,HemisphericLight=K1,MeshBuilder=Cm,Scene=oc,StandardMaterial=zg,Vector3=M,DirectionalLight=N3,ShadowGenerator=Gb,TransformNode=Fc;'
p.write_text(prefix+'\n;(()=>{\n'+alias+'\n'+'\n'.join(modules)+'\n})();\n'+exports)
html=Path('index.html').read_text();css=next(Path('dist/assets').glob('index-*.css'));css.write_text(Path('src/style.css').read_text());html=html.replace('<script type="module" src="/src/main.js"></script>',f'<script type="module" src="./assets/{p.name}"></script>');html=html.replace('</head>',f'<link rel="stylesheet" href="./assets/{css.name}"></head>');Path('dist/index.html').write_text(html)
print('Rebuilt v6 application and stylesheet against v5 bundled engine.')
