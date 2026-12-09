# LogicaEdu

Aplicativo Android de formação em BNCC de Computação para professores e estudantes. A interface usa React Native com Expo e TypeScript em modo estrito. O conteúdo da trilha vem com o aplicativo.

## O que funciona

- **Início e Material:** retome a trilha, consulte sugestões e entre nas coleções ou nos materiais salvos.
- **BNCC:** escolha o nível de ensino, ative Pensamento Computacional e avance pelos 13 módulos em sequência. Mundo Digital e Cultura Digital aparecem bloqueados.
- **Aulas:** leia explicações, veja exemplos de sala de aula e miniaulas visuais legendadas, e pratique com 39 exercícios. As atividades incluem propostas plugadas e desplugadas.
- **XP:** a primeira conclusão de cada módulo concede 50 XP e uma conquista, com som e confetes. Repetir o módulo permite praticar sem somar pontos. Há controles separados para som e animação, e o app respeita a preferência de movimento reduzido.
- **Explorar:** busque materiais e navegue pelas coleções e filtros. Os planos de aula e materiais de estudo podem ser exportados em PDF.
- **Comunidade:** consulte os recursos de exemplo, publique recursos locais com anexo ou link, use curtidas e favoritos, e compartilhe pelo Android.
- **Conta:** alterne entre os perfis locais de professor e estudante, com progresso separado. Consulte sequência de estudo, conquistas, histórico e notificações de conclusão.

A trilha funciona offline após a instalação. Progresso, perfis e publicações ficam no aparelho. Links externos abrem no navegador.

## O que falta terminar

- Preencher Mundo Digital e Cultura Digital e definir o desbloqueio dessas trilhas.
- Implementar contas online, sincronização e um feed compartilhado.
- Validar a versão React Native em aparelhos Android, principalmente criação de PDF, acesso a pastas, compartilhamento e som. O projeto inclui testes de regras de formação e pode gerar o bundle Android para verificação.
- Comparar as telas com o Figma em diferentes tamanhos, incluindo escala de texto ampliada.
- Migrar os dados das instalações da versão 1.0. O armazenamento local desta versão é separado dos dados do APK anterior.

## Possíveis evoluções

- Adaptar mais exercícios às etapas de ensino.
- Adicionar narração opcional às miniaulas e ampliar a cobertura de acessibilidade.
- Automatizar os testes e a compilação antes das releases.

## Rodar o projeto

Use Node.js 20.19.4 ou 22 LTS recente, npm e Android Studio com o SDK 36, JDK 17 e um dispositivo ou emulador configurado.

```sh
npm ci
npm run typecheck
npm test
npx expo run:android
```

Para recarregar o JavaScript durante o desenvolvimento, rode `npm start` e selecione Android. Para verificar se a interface e seus recursos entram no bundle:

```sh
npx expo export --platform android --output-dir dist
```

O projeto Android pode ser gerado pelo Expo. Os diretórios nativos produzidos no build ficam fora do Git. O APK de [v1.0.0](../../releases/tag/v1.0.0) corresponde à versão anterior.

| Caminho | Conteúdo |
| --- | --- |
| `App.tsx` | Navegação, hidratação dos perfis e integração das telas |
| `mobile/` | Telas, componentes, modelos de dados, conteúdo didático, regras de progresso e integração com o aparelho |
| `assets/` | Fonte, retrato e som de conclusão |
| `tests/` | Testes em TypeScript das regras de formação e da leitura dos dados locais |
| `app.json` | Identidade do aplicativo e configuração do Expo |

## Referências

- [Protótipo LogicaEdu no Figma](https://www.figma.com/proto/Qm8ewzU5aAGI9JcYuLjxG6/Untitled?node-id=2-2)
- [Guia de Educação Digital e Midiática do MEC](https://www.gov.br/mec/pt-br/escolas-conectadas/documentos/guia_eddigital_versofinaloficial.pdf)
- [Licença da fonte Playfair Display](assets/PlayfairDisplay-OFL.txt)
