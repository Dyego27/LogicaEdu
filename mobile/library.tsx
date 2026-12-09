import type { Attachment, Filters as LibraryFilters, Mode as ResourceMode, Navigate, OpenPicker, Profile, Resource, ResourceActions, ResourceDraft, ResourceType } from './models';

type FilterProps = { filters: LibraryFilters; openPicker: OpenPicker };
type BrowserProps = FilterProps & { changeFilters: (value: LibraryFilters) => void; profile: Profile };

import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { AXES, EXAMPLES, LEVELS, MODULES } from './course';
import { filterResources, httpUrl, normalize } from './state';
import { Back, Bubble, Button, Card, Copy, Eyebrow, Field, Heading, Icon, Picker, layout, palette as p } from './ui';

const types: readonly ResourceType[] = ['Atividade', 'Plano de aula', 'Vídeo', 'Material de apoio'];
const modes: readonly ResourceMode[] = ['Plugada', 'Desplugada'];
const choices = (items: readonly string[]) => items.map((label, value) => ({ label, value }));
const levels = choices(LEVELS);
const axes = choices(AXES.map(axis => axis[0]));
const all = { label: 'Todos', value: '' } as const;

function Mode({ value, onChange }: { value: ResourceMode | ''; onChange: (value: ResourceMode) => void }) {
  return <View style={layout.row}>{modes.map((mode, index) =>
    <Pressable key={mode} accessibilityRole="button" accessibilityState={{ selected: mode === value }}
      onPress={() => onChange(mode)} style={[styles.mode, mode === value && styles.selectedMode]}>
      <Icon size={15} name={index ? 'plug' : 'bolt'} color={mode === value ? p.white : p.deep} />
      <Copy small color={mode === value ? p.white : p.deep}>{mode}</Copy>
    </Pressable>)}</View>;
}

function Filters({ filters, change, openPicker, community }: FilterProps & { change: (value: LibraryFilters) => void; community?: boolean }) {
  const update = <K extends keyof LibraryFilters,>(key: K, value: LibraryFilters[K]) => change({ ...filters, [key]: value });
  return <View style={layout.stack}>
    <View style={[styles.search, layout.row]}><Icon name="search" />
      <TextInput value={filters.query} onChangeText={query => update('query', query)}
        accessibilityLabel={community ? 'Buscar recursos' : 'Buscar conteúdo'} placeholder={community ? 'Buscar recursos...' : 'Buscar conteúdo...'}
        placeholderTextColor={p.muted} style={styles.searchInput} returnKeyType="search" />
    </View>
    <View style={styles.filters}>
      <Picker style={styles.filter} title="Eixo" value={filters.axis ? AXES[Number(filters.axis)][0] : 'Todos'}
        choices={[all, ...axes.map(item => ({ ...item, value: String(item.value) }))]} openPicker={openPicker} onChange={value => update('axis', value)} />
      <Picker style={styles.filter} title="Nível" value={filters.level ? LEVELS[Number(filters.level)] : 'Todos'}
        choices={[all, ...levels.map(item => ({ ...item, value: String(item.value) }))]} openPicker={openPicker} onChange={value => update('level', value)} />
      <Picker style={styles.filter} title={community ? 'Tipo' : 'Formato'} value={filters.type || 'Todos'}
        choices={[all, ...types.filter(t => community || t !== 'Vídeo').map(label => ({ label, value: label }))]}
        openPicker={openPicker} onChange={value => update('type', value)} />
    </View>
    <Mode value={filters.mode} onChange={value => update('mode', filters.mode === value ? '' : value)} />
  </View>;
}

const empty: LibraryFilters = { query: '', axis: '', level: '', type: '', mode: '', collection: '' };

export function Explore({ filters, changeFilters, openPicker, showMaterial, profile }: BrowserProps & { showMaterial: (index: number, level: number, mode: ResourceMode | '') => void }) {
  const active = Object.values(filters).some(Boolean);
  const list = MODULES.map((module, index) => ({ module, index })).filter(({ module, index }) =>
    (!filters.axis || filters.axis === '0') && (filters.collection !== 'sixth' || index < 8) &&
    normalize([module.title, module.idea, module.plugged, module.unplugged].join(' ')).includes(normalize(filters.query))
  );
  const mode = filters.collection === 'offline' ? 'Desplugada' : filters.mode;
  const level = filters.level !== '' ? Number(filters.level) : filters.collection === 'sixth' ? 1 : profile.level;
  return <View style={layout.stack}>
    <Eyebrow>Ideias que viram aula</Eyebrow><Heading>Explorar</Heading>
    <Filters filters={filters} change={changeFilters} openPicker={openPicker} />
    {active ? <View style={[layout.stack, layout.section]}>
      <View style={layout.spread}>
        <Heading level={2} style={layout.grow}>{filters.collection === 'offline' ? 'Sem internet?' : filters.collection === 'sixth' ? 'Começar no 6º ano' : 'Materiais encontrados'}</Heading>
        <Button small tone="plain" title="Limpar" onPress={() => changeFilters(empty)} />
      </View>
      {list.length ? list.map(({ module, index }) =>
        <Card key={module.title} onPress={() => showMaterial(index, level, mode)} style={layout.row}>
          <View style={layout.grow}><Copy bold>{module.title}</Copy><Copy small muted>{mode || filters.type || 'Material da formação'} · {LEVELS[level]}</Copy></View>
          <Icon name="right" size={17} />
        </Card>) : <Card><Copy>Nenhum material corresponde aos filtros.</Copy></Card>}
    </View> : <View style={[layout.stack, layout.section]}>
      <Heading level={2}>Coleções em destaque</Heading>
      <Card style={[styles.collection, styles.gold]} onPress={() => changeFilters({ ...empty, collection: 'offline', mode: 'Desplugada' })}>
        <Icon name="box" size={32} /><View style={layout.grow}><Heading level={2}>{'Sem internet?\nSem problema.'}</Heading><Copy>{MODULES.length} atividades desplugadas</Copy><Copy small color={p.deep}>Explorar coleção →</Copy></View>
      </Card>
      <Card style={[styles.collection, styles.violet]} onPress={() => changeFilters({ ...empty, collection: 'sixth', level: '1' })}>
        <Icon name="rocket" size={32} /><View style={layout.grow}><Heading level={2}>{'Começar do zero\ncom o 6º ano'}</Heading><Copy>8 módulos</Copy><Copy small color={p.deep}>Explorar coleção →</Copy></View>
      </Card>
      <Copy small muted>Conteúdo para a sua realidade. Dentro e fora da tela.</Copy>
    </View>}
  </View>;
}

export function ResourceCard({ item, profile, toggle, showResource, download }: ResourceActions & { item: Resource; profile: Profile }) {
  const liked = profile.likes.includes(item.id);
  const saved = profile.saved.includes(item.id);
  return <Card style={layout.stack}>
    <Pressable accessibilityRole="button" onPress={() => showResource(item)} style={layout.row}>
      <Bubble name="brain" size={34} /><Heading level={3} style={layout.grow}>{item.title}</Heading>
    </Pressable>
    <Copy small muted>{LEVELS[item.level]} · {item.type}</Copy>
    <Copy small muted>Por: {item.author}</Copy><Copy small color={p.deep}>{item.mode}</Copy>
    <View style={layout.spread}>
      <Pressable accessibilityRole="button" accessibilityLabel={liked ? 'Remover curtida' : 'Curtir'}
        accessibilityState={{ selected: liked }} onPress={() => toggle('likes', item.id)} style={styles.iconButton}>
        <Icon name={liked ? 'heartFill' : 'heart'} /><Copy small>{liked ? 1 : 0}</Copy>
      </Pressable>
      <Button tone="line" small title="Baixar" onPress={() => download(item)} />
      <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remover dos salvos' : 'Salvar material'}
        accessibilityState={{ selected: saved }} onPress={() => toggle('saved', item.id)} style={styles.iconButton}>
        <Icon name={saved ? 'bookmarkFill' : 'bookmark'} />
      </Pressable>
    </View>
  </Card>;
}

export function Community({ filters, changeFilters, openPicker, posts, go, ...actions }: BrowserProps & ResourceActions & { posts: readonly Resource[]; go: Navigate }) {
  const resources = filterResources([...posts].reverse().concat(EXAMPLES), filters);
  return <View style={layout.stack}>
    <Eyebrow>Professores que compartilham</Eyebrow><Heading>Comunidade</Heading>
    <Filters filters={filters} change={changeFilters} openPicker={openPicker} community />
    <View style={[layout.row, layout.section]}><Icon name="star" /><Heading level={2} style={layout.grow}>{filters.query ? 'Resultados' : 'Mais populares esta semana'}</Heading></View>
    {resources.length ? resources.map(item => <ResourceCard key={item.id} item={item} {...actions} />) :
      <Card><Copy>Nenhum recurso corresponde aos filtros.</Copy></Card>}
    <Button title="+ Publicar" onPress={() => go('publish')} />
    <Copy small muted>Os seus recursos ficam neste aparelho. Abra um recurso para compartilhar.</Copy>
  </View>;
}


export function Publish({ profile, go, openPicker, chooseAttachment, publish }: {
  profile: Profile; go: Navigate; openPicker: OpenPicker; chooseAttachment: () => Promise<Attachment | null>; publish: (form: ResourceDraft) => Promise<void>;
}) {
  const [form, setForm] = useState<ResourceDraft>({ title: '', description: '', link: '', attachment: null, level: profile.level, type: types[0], mode: modes[0] });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const transaction = useRef(false);
  const update = <K extends keyof ResourceDraft,>(key: K, value: ResourceDraft[K]) => setForm(previous => ({ ...previous, [key]: value }));
  const run = async (operation: () => Promise<void>) => {
    if (transaction.current) return;
    transaction.current = true;
    setError('');
    setBusy(true);
    try { await operation(); } catch (failure) { setError(failure instanceof Error ? failure.message : 'Não foi possível completar a ação.'); }
    finally { transaction.current = false; setBusy(false); }
  };
  const attach = () => run(async () => {
    const file = await chooseAttachment();
    if (file) update('attachment', file);
  });
  const submit = () => run(async () => {
    const title = form.title.trim();
    const description = form.description.trim();
    const link = httpUrl(form.link);
    if (!title || !description || link === null) {
      throw new Error('Preencha título e descrição. Para anexar um link, use http ou https.');
    }
    await publish({ ...form, title, description, link });
  });
  return <View style={layout.stack}>
    <Back onPress={() => { if (!busy) go('community'); }}>Voltar à comunidade</Back>
    <Heading>Publicar recurso</Heading>
    <Field title="Título do material" value={form.title} onChangeText={value => update('title', value)} maxLength={80} placeholder="Cartões de Sequências" />
    <Picker title="Tipo de recurso" value={form.type} choices={types.map(label => ({ label, value: label }))} openPicker={openPicker} onChange={value => update('type', value)} />
    <Card style={styles.axisField}><Copy small muted>Eixo da BNCC-C</Copy><Copy>Pensamento Computacional</Copy></Card>
    <Picker title="Nível de ensino" value={LEVELS[form.level]} choices={levels} openPicker={openPicker} onChange={value => update('level', value)} />
    <Copy small muted>Modalidade</Copy><Mode value={form.mode} onChange={value => update('mode', value)} />
    <Field title="Descrição breve do material" value={form.description} onChangeText={value => update('description', value)} maxLength={800} multiline placeholder="Descreva como usar o recurso." />
    <Button title={form.attachment ? form.attachment.name : '+ Anexar arquivo'} icon="upload" tone="line" disabled={busy} onPress={attach} />
    {form.attachment && <Button title="Remover anexo" small tone="plain" disabled={busy} onPress={() => update('attachment', null)} />}
    <Field title="Anexar link" value={form.link} onChangeText={value => update('link', value)} maxLength={500} keyboardType="url" placeholder="https://exemplo.com/seu-recurso" />
    {error ? <Copy color="#9c342c">{error}</Copy> : null}
    <Button title="Publicar recurso" onPress={submit} disabled={busy} />
  </View>;
}

const styles = StyleSheet.create({
  search: { backgroundColor: p.white, borderRadius: 13, paddingHorizontal: 12, borderWidth: 1, borderColor: p.line },
  searchInput: { flex: 1, minHeight: 48, color: p.ink },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filter: { flexGrow: 1, flexBasis: 88 },
  mode: { minHeight: 35, flex: 1, borderRadius: 99, paddingHorizontal: 8, paddingVertical: 5, borderWidth: 1, borderColor: p.purple, backgroundColor: p.white, flexDirection: 'row', alignItems: 'center', gap: 5 },
  selectedMode: { backgroundColor: p.purple },
  collection: { flexDirection: 'row', padding: 17, minHeight: 137, gap: 14 },
  gold: { backgroundColor: p.gold },
  violet: { backgroundColor: p.lilac },
  iconButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, minWidth: 44, minHeight: 44 },
  axisField: { borderRadius: 12, padding: 11, elevation: 0 },
});
