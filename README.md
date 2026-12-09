# LogicaEdu

Aplicativo Android de formação em BNCC de Computação, voltado a professores e estudantes. A versão 1.0 trabalha o eixo Pensamento Computacional com situações do cotidiano escolar e propostas de atividades com e sem tecnologia.

[Baixar o APK da versão 1.0](../../releases/tag/v1.0.0)

## O que já funciona

- **Formação:** escolha do nível de ensino e ativação do eixo Pensamento Computacional. A trilha tem 13 módulos com desbloqueio sequencial. Mundo Digital e Cultura Digital aparecem bloqueados.
- **Módulos:** explicações, exemplos de sala de aula, atividades plugadas e desplugadas, 13 miniaulas visuais legendadas e 39 exercícios com retorno imediato.
- **XP e conquistas:** a primeira conclusão de cada módulo concede 50 XP, libera uma conquista e exibe uma celebração com som e confetes. A repetição do módulo não soma pontos. Som e animação podem ser desligados.
- **Material e Explorar:** coleções, busca, filtros e exportação de planos de aula ou material de estudo em PDF.
- **Comunidade:** consulta de exemplos, publicação local de recursos com anexo ou link, curtidas, favoritos e compartilhamento pelo Android.
- **Conta:** perfis locais de professor e estudante, progresso separado por perfil, sequência de estudos, histórico e notificações de conquistas.

O conteúdo da trilha funciona sem internet. Perfis, progresso e publicações são armazenados no próprio aparelho. Links externos abrem no navegador.

## O que falta terminar

- Preencher as trilhas de Mundo Digital e Cultura Digital e definir como serão desbloqueadas.
- Implementar contas, sincronização entre aparelhos e um feed compartilhado. A Comunidade atual é local.
- Testar a instalação em aparelhos Android, incluindo exportação de PDF, compartilhamento de anexos e som de conclusão. O fluxo principal foi testado na prévia web e a assinatura do APK foi verificada.
- Comparar cada tela com o protótipo do Figma em diferentes tamanhos. Nesta versão, a adaptação visual foi conferida na prévia web, com a comparação pixel a pixel ainda pendente.

## Possíveis evoluções

- Aprofundar a adaptação dos exercícios para cada etapa de ensino.
- Adicionar narração opcional às miniaulas e ampliar a cobertura de acessibilidade.
- Automatizar a compilação e as verificações do Android antes de cada release.

## Instalação e desenvolvimento

O APK requer Android 8.0 (API 26) ou superior e um Android System WebView atualizado. Na release, abra `LogicaEdu.apk` no aparelho para instalar.

A compilação usa Windows, PowerShell, JDK 21 no `PATH`, Android SDK Platform 36 e Build Tools 36.0.0. O script procura o SDK em `%LOCALAPPDATA%\Android\Sdk`.

```powershell
.\build-apk.ps1 -Output .\build\LogicaEdu.apk
```

O script cria uma chave local de teste na primeira compilação. Um APK recompilado com outra chave terá assinatura diferente da versão publicada.

Para abrir a interface no computador, use Node.js:

```powershell
node .\preview.cjs
```

Acesse [127.0.0.1:8765](http://127.0.0.1:8765/). O seletor de arquivos, a exportação em PDF e o compartilhamento com outros aplicativos usam a integração nativa do Android.

| Caminho | Conteúdo |
| --- | --- |
| `assets/` | Interface, conteúdo didático, fonte e áudio |
| `src/` | Atividade Android, WebView, geração de PDF e compartilhamento |
| `res/` | Recursos do Android |
| `AndroidManifest.xml` | Configuração do aplicativo |
| `build-apk.ps1` | Compilação, assinatura e verificação |
| `sound.cjs` | Geração do áudio original de conclusão |

## Referências

- [Protótipo LogicaEdu no Figma](https://www.figma.com/proto/Qm8ewzU5aAGI9JcYuLjxG6/Untitled?node-id=2-2)
- [Guia de Educação Digital e Midiática do MEC](https://www.gov.br/mec/pt-br/escolas-conectadas/documentos/guia_eddigital_versofinaloficial.pdf)
- [Licença da fonte Playfair Display](assets/PlayfairDisplay-OFL.txt)

