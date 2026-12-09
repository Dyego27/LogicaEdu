import type { ReactNode } from 'react';
import type { AccountScreen, AppState, Navigate, OpenModule, OpenPicker, Profile, Resource, ResourceActions } from './models';

type AccountProps = { profile: Profile; teacher: boolean; go: Navigate };
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Switch, View } from 'react-native';
import { LEVELS, MEC, MODULES, XP_PER_MODULE } from './course';
import { actionTitle, streak, xpTotal } from './state';
import { ResourceCard } from './library';
import { Back, Badge, Bubble, Button, Card, Copy, Field, Heading, Icon, Picker, layout, palette as p } from './ui';

export function Account({ profile, teacher, go, signOut }: AccountProps & { signOut: () => void }) {
  const completed = Object.keys(profile.completed).length;
  const initials = profile.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return <View style={layout.stack}>
    <Heading>Minha Conta</Heading>
    <Card style={[styles.profile, layout.stack]}>
      <View style={layout.row}>
        {teacher && profile.name === 'Ana Souza' ? <Image source={require('../assets/avatar.jpg')} style={styles.avatar} /> :
          <View style={[styles.avatar, styles.initials]}><Copy bold color={p.deep}>{initials}</Copy></View>}
        <View style={layout.grow}><Heading level={2}>{profile.name}</Heading><Copy small muted>{profile.school || (teacher ? 'Professor(a)' : 'Estudante')}</Copy></View>
      </View>
      <Badge onPress={() => go('settings')}>{LEVELS[profile.level]}</Badge>
    </Card>
    <View style={styles.stats}>
      {([
        ['trophy', completed + '/' + MODULES.length, 'Conquistas', 'xp'],
        ['book', completed, 'Módulos', 'trail'],
        ['flame', streak(profile) + ' dias', 'Sequência', 'xp'],
      ] as const).map(([icon, value, label, screen]) =>
        <Card key={label} style={styles.stat} onPress={() => go(screen)}>
          <Bubble name={icon} size={31} gold /><Copy bold>{value}</Copy><Copy muted small>{label}</Copy>
        </Card>)}
    </View>
    <View style={styles.links}>
      {([
        ['folder', 'Materiais salvos', 'saved'], ['clock', 'Histórico de acesso', 'history'],
        ['bell', 'Notificações', 'notifications'], ['settings', 'Configurações', 'settings'],
        ['logout', 'Sair', 'signout'],
      ] as const).map(([icon, label, screen]) =>
        <Pressable key={screen} accessibilityRole="button" style={styles.link} onPress={() => screen === 'signout' ? signOut() : go(screen)}>
          <Icon name={icon} color={screen === 'signout' ? '#b6423e' : p.deep} />
          <Copy style={layout.grow} color={screen === 'signout' ? '#b6423e' : p.ink}>{label}</Copy><Icon name="right" size={17} />
        </Pressable>)}
    </View>
    <Copy muted small>LogicaEdu · Aprender para transformar</Copy>
  </View>;
}

export function AccountPage({ name, profile, teacher, go, openModule, resources, resourceActions, backTo }: AccountProps & {
  name: AccountScreen; openModule: OpenModule; resources: readonly Resource[]; resourceActions: ResourceActions; backTo: 'home' | 'account';
}) {
  const completed = Object.entries(profile.completed).filter((entry): entry is [string, number] => typeof entry[1] === 'number').sort((a, b) => b[1] - a[1]);
  let title;
  let content: ReactNode;
  switch (name) {
    case 'xp':
      title = 'Conquistas';
      content = <>
        <Card style={layout.stack}>
          <View style={layout.spread}><Heading level={2}>{xpTotal(profile)} XP</Heading><Bubble name="trophy" gold /></View>
          <Copy>{teacher ? 'Ganhe 50 XP ao concluir um módulo da sua formação. Seu XP fica no perfil docente.' : 'Ganhe 50 XP ao concluir cada módulo pela primeira vez.'}</Copy>
          <Copy muted small>Os pontos registram participação. As atividades têm feedback próprio.</Copy>
        </Card>
        <Card style={layout.row}><Bubble name="flame" gold /><View style={layout.grow}><Copy bold>{streak(profile)} dias seguidos</Copy><Copy small>Conclua um módulo em dias consecutivos para manter sua sequência.</Copy></View></Card>
        {completed.length ? completed.map(([index]) => <Card key={index} style={layout.row}><Bubble name="medal" gold size={31} /><Copy>{MODULES[Number(index)].medal}</Copy></Card>) :
          <Copy muted>Sua primeira conquista aparece quando você termina um módulo.</Copy>}
      </>;
      break;
    case 'saved':
      title = 'Materiais salvos';
      content = resources.length ? resources.map(item => <ResourceCard key={item.id} item={item} profile={profile} {...resourceActions} />) : <>
        <Card><Copy>Os recursos que você salvar na Comunidade aparecem aqui.</Copy></Card>
        <Button title="Ver comunidade" icon="arrow" onPress={() => go('community')} />
      </>;
      break;
    case 'history':
      title = 'Histórico de acesso';
      content = profile.history.length ? [...profile.history].reverse().map(({ i, at }) => <Card key={i} onPress={() => openModule(i)}>
        <Copy bold>{actionTitle(i)}</Copy><Copy muted small>{new Date(at).toLocaleString('pt-BR')}</Copy>
      </Card>) : <Card><Copy>Os módulos que você abrir aparecem aqui.</Copy></Card>;
      break;
    default:
      title = 'Notificações';
      content = completed.length ? completed.map(([i, at]) => <Card key={i} style={layout.row}><Bubble name="bell" gold size={31} />
        <View style={layout.grow}><Copy bold>{MODULES[Number(i)].short || MODULES[Number(i)].title} concluído</Copy><Copy muted small>+{XP_PER_MODULE} XP · {new Date(at).toLocaleDateString('pt-BR')}</Copy></View>
      </Card>) : <Card><Copy>As suas conquistas recentes aparecerão aqui.</Copy></Card>;
  }
  return <View style={layout.stack}><Back onPress={() => go(backTo)}>{backTo === 'home' ? 'Voltar ao início' : 'Voltar à conta'}</Back><Heading>{title}</Heading>{content}</View>;
}

export function Settings({ state, go, openPicker, save, openReference }: {
  state: AppState; go: Navigate; openPicker: OpenPicker;
  save: (patch: Pick<AppState, 'role' | 'profiles' | 'sound' | 'motion'>) => void; openReference: (url: string) => void;
}) {
  const [role, setRole] = useState(state.role);
  const [profiles, setProfiles] = useState(state.profiles);
  const [sound, setSound] = useState(state.sound);
  const [motion, setMotion] = useState(state.motion);
  const profile = profiles[role];
  const update = <K extends 'name' | 'school' | 'level',>(key: K, value: Profile[K]) => setProfiles(previous => ({ ...previous, [role]: { ...previous[role], [key]: value } }));
  return <View style={layout.stack}>
    <Back onPress={() => go('account')}>Voltar à conta</Back><Heading>Configurações</Heading>
    <Field title="Nome" value={profile.name} maxLength={60} onChangeText={value => update('name', value)} />
    <Field title="Escola" value={profile.school} maxLength={80} onChangeText={value => update('school', value)} />
    <Picker<AppState['role']> title="Perfil" value={role === 'teacher' ? 'Professor(a)' : 'Estudante'} choices={[
      { label: 'Professor(a)', value: 'teacher' }, { label: 'Estudante', value: 'student' },
    ]} openPicker={openPicker} onChange={setRole} />
    <Picker title="Nível de ensino" value={LEVELS[profile.level]} choices={LEVELS.map((label, value) => ({ label, value }))}
      onChange={level => update('level', level)} openPicker={openPicker} />
    <Card style={layout.spread}><Copy style={layout.grow}>Som de conclusão</Copy><Switch accessibilityLabel="Som de conclusão" value={sound} onValueChange={setSound} thumbColor={sound ? p.purple : p.white} /></Card>
    <Card style={layout.spread}><Copy style={layout.grow}>Animação e confetes</Copy><Switch accessibilityLabel="Animação e confetes" value={motion} onValueChange={setMotion} thumbColor={motion ? p.purple : p.white} /></Card>
    <Button title="Salvar configurações" onPress={() => {
      const clean = (item: Profile, fallback: string): Profile => ({
        ...item, name: item.name.trim() || fallback, school: item.school.trim(),
      });
      const cleaned = { teacher: clean(profiles.teacher, 'Professor(a)'), student: clean(profiles.student, 'Estudante') };
      save({ role, profiles: cleaned, sound, motion });
    }} />
    <Button title="Referência da BNCC no MEC" tone="line" onPress={() => openReference(MEC)} />
  </View>;
}

const styles = StyleSheet.create({
  profile: { minHeight: 154, justifyContent: 'space-between' },
  avatar: { height: 72, width: 72, borderRadius: 36, backgroundColor: p.lilac },
  initials: { alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: 8, marginVertical: 6 },
  stat: { flex: 1, minHeight: 96, gap: 4, padding: 10 },
  links: { borderTopWidth: 1, borderColor: p.lilac },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 4 },
});
