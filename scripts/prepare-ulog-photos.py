# Converte a seleção de fotos da ULOG (acervo WEBP lossless) em WebP otimizado: 1600 px (<=195 KB) e 800 px (<=70 KB).
# Uso: python scripts/prepare-ulog-photos.py "<pasta Fotos ULOG - organizadas>" public/img/ulysses/ulog
# Placas legíveis são pixelizadas depois, à mão (ver docs/contratos/ulog-pagina.md).
import sys, os, glob, json
from PIL import Image, ImageOps
SRC=sys.argv[1]; OUT=sys.argv[2]
SEL={
 # slug destino : nome origem (sem extensão)
 "ulog-boias-sinalizacao-galpao":"boias-amarelas-embaladas-no-galpao-da-base-01",
 "ulog-caminhao-munck-bote-carroceria":"caminhao-munck-com-bote-na-carroceria-01",
 "ulog-embarcacao-ulysses-carreta-base":"embarcacao-ulysses-sobre-carreta-na-base-01",
 "ulog-prancha-embarcacao-motor-popa":"prancha-inclinada-na-movimentacao-de-embarcacao-05",
 "ulog-manutencao-ancora-oficina":"colaborador-manutencao-de-ancora-na-oficina-04",
 "ulog-icamento-bote-entre-caminhoes":"icamento-de-bote-entre-caminhoes-02",
 "ulog-caminhao-munck-bote-aerea":"caminhao-munck-com-bote-vista-aerea-02",
 "ulog-icamento-bote-cais":"icamento-de-bote-com-munck-no-cais-01",
 "ulog-colaborador-uniformizado-galpao":"colaborador-uniformizado-no-galpao-da-base-02",
 "ulog-colaborador-epi-oficina":"colaborador-com-epi-na-oficina-da-base-03",
 "ulog-equipe-boia-sinalizacao":"equipe-na-operacao-com-boia-de-sinalizacao-02",
 "ulog-colaborador-boia-vermelha":"colaborador-junto-a-boia-vermelha-de-sinalizacao-01",
 "ulog-operacao-munck-cais-aerea":"operacao-de-munck-no-cais-vista-aerea-01",
 "ulog-munck-cais-aerea-guanabara":"operacao-de-munck-no-cais-vista-aerea-03",
 "ulog-caminhao-munck-bote-icado":"caminhao-munck-com-bote-na-carroceria-03",
 "ulog-icamento-bote-equipe-caminhoes":"icamento-de-bote-entre-caminhoes-05",
 "ulog-base-vista-aerea-superior":"vista-aerea-superior-da-base-ulog-14",
 "ulog-base-patio-galpoes-aerea":"vista-aerea-do-patio-e-galpoes-da-base-16",
 "ulog-patio-prancha-embarcacao":"patio-da-base-com-prancha-e-embarcacao-02",
 "ulog-picape-bote-patio":"picape-e-bote-no-patio-da-base-01",
 "ulog-detalhe-ancora-luvas":"detalhe-de-ancora-e-luvas-na-manutencao-01",
 "ulog-area-convivencia-base":"area-coberta-de-convivencia-da-base-01",
 "ulog-escritorio-estacoes-trabalho":"estacoes-de-trabalho-do-escritorio-03",
 "ulog-sala-reuniao-grupo-ubm":"sala-administrativa-com-mesa-de-reuniao-02",
 "ulog-motor-popa-base":"motor-de-popa-de-embarcacao-na-base-01",
 "ulog-boias-galpao-detalhe":"boias-amarelas-embaladas-no-galpao-da-base-02",
}
idx={os.path.splitext(os.path.basename(p))[0]:p for p in glob.glob(os.path.join(SRC,'WEBP','*','*.webp'))}
res={}
for slug,name in SEL.items():
    p=idx.get(name)
    if not p: print("MISSING",name); continue
    im=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    for size,q,suf,lim in ((1600,76,'',195),(800,72,'-800',70)):
        c=im.copy(); c.thumbnail((size,size),Image.LANCZOS)
        f=os.path.join(OUT,slug+suf+'.webp')
        while True:
            c.save(f,'WEBP',quality=q,method=6)
            if os.path.getsize(f)//1024<=lim or q<=50: break
            q-=4
        if os.path.getsize(f)//1024>lim:
            c.thumbnail((int(size*.85),int(size*.85)),Image.LANCZOS); c.save(f,'WEBP',quality=q,method=6)
        if not suf: res[slug]=dict(w=c.width,h=c.height,kb=os.path.getsize(f)//1024)
    print(slug,res[slug])
json.dump(res,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ulog-photos-manifest.json'),'w'),indent=1)
