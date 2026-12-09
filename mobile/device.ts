import type { Attachment, Resource } from './models';
import { Linking, Platform, Share } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { LEVELS, MEC, MODULES } from './course';
import { httpUrl } from './state';

const maxAttachment = 15 * 1024 * 1024;
const { StorageAccessFramework } = FileSystem;
const safeName = (name: string) => name.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-').trim().slice(0, 100) || 'Material';
const escapeHtml = (text: string) => String(text).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char] ?? char);

export async function openLink(value: string) {
  const url = httpUrl(value);
  if (!url) throw new Error('Endereço indisponível.');
  await Linking.openURL(url);
}

export async function chooseAttachment(): Promise<Attachment | null> {
  const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
  if (result.canceled) return null;
  const file = result.assets[0];
  const info = await FileSystem.getInfoAsync(file.uri);
  if (!info.exists || (info.size ?? file.size ?? 0) > maxAttachment) {
    throw new Error('O anexo precisa ter até 15 MB.');
  }
  return { uri: file.uri, name: safeName(file.name), mime: file.mimeType || 'application/octet-stream' };
}

export async function keepAttachment(file: Attachment | null, id: string): Promise<Attachment | null> {
  if (!file) return null;
  const directory = FileSystem.documentDirectory + 'materials/' + id + '/';
  await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
  const uri = directory + encodeURIComponent(file.name);
  await FileSystem.copyAsync({ from: file.uri, to: uri });
  return { ...file, uri };
}

async function shareFile(file: Attachment) {
  if (!await Sharing.isAvailableAsync()) throw new Error('Compartilhamento indisponível neste aparelho.');
  await Sharing.shareAsync(file.uri, { mimeType: file.mime, dialogTitle: file.name });
}

async function saveFile(file: Attachment) {
  if (Platform.OS !== 'android') {
    await shareFile(file);
    return true;
  }
  const permission = await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!permission.granted) return false;
  const base64 = await FileSystem.readAsStringAsync(file.uri, { encoding: FileSystem.EncodingType.Base64 });
  const stem = file.name.replace(/\.[a-z0-9]{1,10}$/i, '');
  const destination = await StorageAccessFramework.createFileAsync(permission.directoryUri, stem, file.mime);
  try {
    await StorageAccessFramework.writeAsStringAsync(destination, base64, { encoding: FileSystem.EncodingType.Base64 });
  } catch (error) {
    await StorageAccessFramework.deleteAsync(destination).catch(() => {});
    throw error;
  }
  return true;
}

async function savePdf(title: string, sections: ReadonlyArray<readonly [string, string]>) {
  const markup = sections.map(([label, content]) =>
    '<section><h2>' + escapeHtml(label) + '</h2><p>' + escapeHtml(content) + '</p></section>'
  ).join('');
  const { uri } = await Print.printToFileAsync({
    html: '<!doctype html><html lang="pt-BR"><meta charset="utf-8">' +
      '<style>body{font:15px sans-serif;color:#211b30;padding:26px}h1{color:#493d99}h2{font-size:16px}section{break-inside:avoid}p{overflow-wrap:anywhere}</style>' +
      '<body><header>LogicaEdu</header><h1>' + escapeHtml(title) + '</h1>' + markup + '</body></html>',
  });
  if (Platform.OS === 'android') {
    try {
      return await saveFile({ uri, mime: 'application/pdf', name: safeName(title) + '.pdf' });
    } finally {
      await FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => {});
    }
  }
  return saveFile({ uri, mime: 'application/pdf', name: safeName(title) + '.pdf' });
}

export function savePlan(index: number, level: number, teacher: boolean) {
  const m = MODULES[index];
  return savePdf((teacher ? 'Plano de aula: ' : 'Material de estudo: ') + m.title, [
    ['BNCC de Computação', 'Pensamento Computacional · ' + LEVELS[level]],
    ['Objetivo', m.evidence],
    ['Conceito', m.idea + ' ' + m.concept],
    ['Exemplo · 5 min', m.example + ' ' + m.why],
    ['Prática plugada · 20 min', m.plugged],
    ['Prática desplugada · 20 min', m.unplugged],
    ['Fechamento · 10 min', 'Compare duas soluções e peça uma justificativa. Registre uma melhoria para a próxima aula.'],
    ['Verificação', m.questions[0][1] + ' Gabarito: ' + m.questions[0][2][m.questions[0][3]] + '.'],
    ['Referência', MEC],
  ]);
}

export async function downloadResource(item: Resource, teacher: boolean) {
  if (item.attachment) return saveFile(item.attachment);
  if (item.link) {
    await openLink(item.link);
    return false;
  }
  if (typeof item.module === 'number' && Number.isInteger(item.module)) return savePlan(item.module, item.level, teacher);
  return savePdf(item.title, [['Descrição', item.description], ['Autor', item.author], ['Modalidade', item.mode]]);
}

export function shareResource(item: Resource) {
  if (item.attachment) return shareFile(item.attachment);
  return Share.share({ message: [item.title, item.description, item.link].filter(Boolean).join('\n') });
}
