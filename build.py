#!/usr/bin/env python3
"""Monta o jogo publicado a partir do código-fonte.

    python3 build.py          -> gera a pasta docs/ (o site do GitHub Pages)

O que ele faz:
  1. junta todos os arquivos de src/js/ em ordem alfabética (01-, 02-, 10-, ...);
  2. junta o CSS de src/css/game.css;
  3. coloca os dois dentro de src/index.html, gerando um único docs/index.html;
  4. copia public/ (artes, sons e a página de créditos) para docs/.

Gerar um único index.html mantém o jogo funcionando em qualquer lugar
(GitHub Pages, artifact do Claude ou aberto direto do computador).
"""
import os, shutil, glob, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC, PUB, OUT = (os.path.join(ROOT, p) for p in ('src', 'public', 'docs'))


def build():
    js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(SRC, 'js', '*.js'))))
    # material rosa precisa ser transparente para o brilho das setas (ajuste antigo do protótipo)
    js = js.replace('new THREE.MeshBasicMaterial({color:0xe8358a})', 'new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true})')
    css = open(os.path.join(SRC, 'css', 'game.css'), encoding='utf-8').read()
    html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
    assert html.count('/*@js*/') == 1 and html.count('/*@css*/') == 1
    html = html.replace('/*@css*/', css).replace('/*@js*/', js)

    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    shutil.copytree(PUB, OUT)
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)
    open(os.path.join(OUT, '.nojekyll'), 'w').close()

    # checagem de sintaxe (precisa do Node instalado; se não tiver, só avisa)
    tmp = os.path.join(ROOT, '.check.mjs')
    open(tmp, 'w', encoding='utf-8').write(js)
    try:
        r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
        if r.returncode:
            print(r.stderr); sys.exit('Erro de sintaxe no JavaScript: nada foi publicado.')
    except FileNotFoundError:
        print('aviso: Node não encontrado, pulei a checagem de sintaxe')
    finally:
        os.remove(tmp)
    print(f'ok: docs/index.html com {len(html)//1024} KB ({len(js)//1024} KB de JS, {len(css)//1024} KB de CSS)')


if __name__ == '__main__':
    build()
