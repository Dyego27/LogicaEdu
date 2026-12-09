
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, BackHandler, Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import { useAudioPlayer } from 'expo-audio';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AXES, EXAMPLES, LEVELS, MODULES } from './mobile/course.mjs';
import { STORAGE_KEY, answer, initialState, moduleAvailable, readState, recordAccess, toggleId, xpTotal } from './mobile/state.mjs';
import { Account, AccountPage, Settings } from './mobile/account';
import { Community, Explore, Publish } from './mobile/library';
import { Axes, Home, Lesson, Quiz, Success, Trail, Welcome } from './mobile/study';
import { Badge, Brand, Button, Card, Copy, Heading, Icon, Sheet, layout, palette as p } from './mobile/ui';
import { chooseAttachment, downloadResource, keepAttachment, openLink, savePlan, shareResource } from './mobile/device';

const homeFilters = { query: '', axis: '', level: '', type: '', mode: '', collection: '' };
const navTabs = [
  ['home', 'home', 'Início'], ['axes', 'book', 'BNCC'], ['explore', 'search', 'Explorar'],
  ['community', 'users', 'Comunidade'], ['account', 'user', 'Conta'],
];
const navGroup = {
  welcome: 'home', trail: 'axes', lesson: 'axes', quiz: 'axes', success: 'axes', publish: 'community',
  settings: 'account', history: 'account', notifications: 'account', saved: 'account', xp: 'account',
};

function LogicaEdu() {
  const [fontsReady, fontError] = useFonts({
    Playfair: require('./assets/playfair.ttf'),
    ...MaterialCommunityIcons.font,
  });
  const player = useAudioPlayer(require('./assets/celebrate.wav'));
  const [state, setState] = useState(null);
  const current = useRef(null);
  const pendingSave = useRef(Promise.resolve());
  const actionInProgress = useRef(false);
  const noticeTimer = useRef();
  const [route, setRoute] = useState({ name: 'welcome' });
  const [sheet, setSheet] = useState(null);
  const [notice, setNotice] = useState('');
  const [readError, setReadError] = useState(false);
  const [readAttempt, setReadAttempt] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [exploreFilters, setExploreFilters] = useState(homeFilters);
  const [communityFilters, setCommunityFilters] = useState({ ...homeFilters, mode: 'Desplugada' });

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (!active) return;
      const loaded = readState(raw);
      current.current = loaded;
      setState(loaded);
      setRoute({ name: loaded.started ? 'home' : 'welcome' });
    }).catch(() => { if (active) setReadError(true); });
    return () => { active = false; };
  }, [readAttempt]);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then(value => { if (active) setReducedMotion(value); }).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReducedMotion);
    return () => { active = false; subscription.remove(); clearTimeout(noticeTimer.current); };
  }, []);

  const notify = text => {
    clearTimeout(noticeTimer.current);
    setNotice(text);
    noticeTimer.current = setTimeout(() => setNotice(''), 2900);
  };
  const change = update => {
    const next = update(current.current);
    current.current = next;
    setState(next);
    pendingSave.current = pendingSave.current
      .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)))
      .catch(() => { notify('Não foi possível salvar os dados no aparelho.'); });
    return pendingSave.current;
  };
  const changeProfile = values => change(value => ({
    ...value, profiles: { ...value.profiles, [value.role]: { ...value.profiles[value.role], ...values } },
  }));


  const go = (name, info = {}) => {
    const data = current.current;
    if (!data) return;
    const active = data.profiles[data.role];
    if (name === 'home' && !data.started) name = 'welcome';
    if (name === 'trail' && !active.axis) name = 'axes';
    if (['lesson', 'quiz', 'success'].includes(name) && !moduleAvailable(active, info.index)) {
      notify(active.axis ? 'Conclua o módulo anterior para avançar.' : 'Escolha o eixo Pensamento Computacional primeiro.');
      return;
    }
    setSheet(null);
    setRoute({ name, ...info });
  };
  const backTo = route.from === 'home' ? 'home' : 'account';
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (sheet) { setSheet(null); return true; }
      if (!state || route.name === 'home' || route.name === 'welcome') return false;
      if (route.name === 'quiz') go('lesson', { index: route.index });
      else if (route.name === 'lesson' || route.name === 'success') go('trail');
      else if (route.name === 'trail') go('axes');
      else if (route.name === 'publish') go('community');
      else if (['settings', 'saved', 'history', 'notifications', 'xp'].includes(route.name)) go(backTo);
      else go('home');
      return true;
    });
    return () => sub.remove();
  }, [route, sheet, state, backTo]);

  if (!state || (!fontsReady && !fontError)) {
    return <SafeAreaView style={styles.loading}>
      <Heading level={2}>LogicaEdu</Heading>
      <Copy muted>{readError ? 'Não foi possível abrir seus dados locais.' : 'Carregando…'}</Copy>
      {readError && <>
        <Button title="Tentar novamente" onPress={() => { setReadError(false); setReadAttempt(value => value + 1); }} />
        <Button title="Reiniciar dados locais" tone="line" onPress={() => setSheet({
          title: 'Reiniciar dados locais?',
          content: <><Copy>Isso apaga os perfis, o progresso e as publicações salvos nesta instalação.</Copy>
            <Button title="Apagar e começar" onPress={async () => {
              try {
                await AsyncStorage.removeItem(STORAGE_KEY);
                setSheet(null);
                current.current = initialState();
                setState(current.current);
              } catch { setReadError(true); setSheet(null); }
            }} /></>,
        })} />
        <Sheet data={sheet} close={() => setSheet(null)} />
      </>}
    </SafeAreaView>;
  }

  const profile = state.profiles[state.role];
  const teacher = state.role === 'teacher';
  const { name, index } = route;
  const openPicker = (title, choices, onChange) => setSheet({
    title, content: <View style={layout.stack}>{choices.map(choice => <Button key={String(choice.value)}
      tone="line" small title={choice.label} onPress={() => { setSheet(null); onChange(choice.value); }} />)}</View>,
  });
  const selectAxis = i => {
    if (i !== 0) {
      setSheet({ title: AXES[i][0], content: <Copy>Este eixo está bloqueado nesta edição. A formação disponível é Pensamento Computacional.</Copy> });
    } else if (profile.axis) go('trail');
    else setSheet({
      title: 'Escolher este eixo?',
      content: <><Copy>Sua trilha de formação será Pensamento Computacional. Os demais eixos ficam bloqueados nesta edição.</Copy>
        <Button title="Confirmar eixo" onPress={() => { changeProfile({ axis: true }); go('trail'); }} /></>,
    });
  };
  const openModule = index => {
    const latest = current.current.profiles[current.current.role];
    if (moduleAvailable(latest, index)) changeProfile({ history: recordAccess(latest, index, Date.now()).history });
    go('lesson', { index });
  };
  const confirmAnswer = (index, step, option) => {
    const latest = current.current;
    const result = answer(latest.profiles[latest.role], index, step, option, Date.now());
    if (!result?.correct) return result;
    changeProfile(result.profile);
    if (result.finished) {
      go('success', { index, fresh: result.fresh });
      if (result.fresh && latest.sound) {
        player.seekTo(0).then(() => player.play()).catch(() => {});
      }
    }
    return result;
  };
  const runNative = async (operation, success) => {
    if (actionInProgress.current) return;
    actionInProgress.current = true;
    try {
      const result = await operation();
      if (result && success) notify(success);
    } catch (error) {
      notify(error?.message || 'Não foi possível completar a ação.');
    } finally { actionInProgress.current = false; }
  };
  const exportPlan = (index, level = profile.level) => runNative(() => savePlan(index, level, teacher), 'Arquivo salvo.');
  const download = item => runNative(() => downloadResource(item, teacher), 'Arquivo salvo.');
  const showMaterial = (i, level, mode) => {
    const m = MODULES[i];
    const available = moduleAvailable(profile, i);
    setSheet({
      title: m.title,
      content: <>
        <Copy>{m.idea}</Copy><Copy>{mode === 'Plugada' ? m.plugged : mode === 'Desplugada' ? m.unplugged : m.example}</Copy>
        <Copy small muted>{LEVELS[level]}</Copy>
        <Button tone="line" title="Baixar material em PDF" onPress={() => { setSheet(null); exportPlan(i, level); }} />
        <Button title={available ? 'Abrir módulo' : 'Ver trilha'} onPress={() => available ? openModule(i) : selectAxis(0)} />
      </>,
    });
  };
  const showResource = item => setSheet({
    title: item.title,
    content: <>
      <Copy>{item.description}</Copy><Copy small muted>{LEVELS[item.level]} · {item.mode}</Copy>
      <Button tone="line" title="Baixar recurso" icon="download" onPress={() => { setSheet(null); download(item); }} />
      <Button tone="line" title="Compartilhar" icon="share" onPress={() => { setSheet(null); runNative(() => shareResource(item)); }} />
    </>,
  });
  const resourceActions = {
    toggle: (key, id) => {
      const latest = current.current.profiles[current.current.role];
      const next = toggleId(latest[key], id);
      changeProfile({ [key]: next });
      if (key === 'saved') notify(next.includes(id) ? 'Material salvo.' : 'Material removido dos salvos.');
    },
    showResource, download,
  };
  const publish = async form => {
    const id = 'local-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const attachment = await keepAttachment(form.attachment, id);
    await change(value => ({ ...value, posts: [...value.posts, { ...form, id, author: profile.name, attachment }] }));
    setCommunityFilters(homeFilters);
    go('community');
    notify('Recurso adicionado à comunidade deste aparelho.');
  };


  const mainProps = { profile, teacher, go, openModule, openPicker, changeProfile };
  let screen;
  switch (name) {
    case 'welcome':
      screen = <Welcome {...mainProps} switchRole={() => change(value => ({ ...value, role: value.role === 'teacher' ? 'student' : 'teacher' }))}
        start={() => { change(value => ({ ...value, started: true })); go('home'); }} />;
      break;
    case 'home': screen = <Home {...mainProps} selectAxis={selectAxis} />; break;
    case 'axes': screen = <Axes profile={profile} selectAxis={selectAxis} />; break;
    case 'trail': screen = <Trail {...mainProps} />; break;
    case 'lesson': screen = <Lesson index={index} level={profile.level} teacher={teacher} go={go} savePlan={exportPlan} />; break;
    case 'quiz': screen = <Quiz index={index} initialStep={profile.attempts[index] || 0} confirmAnswer={confirmAnswer} go={go} />; break;
    case 'success':
      screen = <Success {...mainProps} index={index} fresh={route.fresh} animate={state.motion && !reducedMotion} savePlan={exportPlan} />;
      break;
    case 'explore':
      screen = <Explore {...mainProps} filters={exploreFilters} changeFilters={setExploreFilters} showMaterial={showMaterial} />;
      break;
    case 'community':
      screen = <Community {...mainProps} {...resourceActions} posts={state.posts} filters={communityFilters} changeFilters={setCommunityFilters} />;
      break;
    case 'publish': screen = <Publish {...mainProps} chooseAttachment={chooseAttachment} publish={publish} />; break;
    case 'account':
      screen = <Account {...mainProps} signOut={() => setSheet({
        title: 'Sair do perfil?',
        content: <><Copy>Seu progresso fica salvo neste aparelho.</Copy><Button title="Sair" onPress={() => {
          change(value => ({ ...value, started: false })); go('welcome');
        }} /></>,
      })} />;
      break;
    case 'settings':
      screen = <Settings state={state} go={go} openPicker={openPicker} openReference={url => runNative(() => openLink(url))}
        save={patch => { change(value => ({ ...value, ...patch })); go('account'); notify('Configurações salvas.'); }} />;
      break;
    default:
      screen = <AccountPage {...mainProps} name={name} backTo={backTo} resourceActions={resourceActions}
        resources={profile.saved.map(id => [...EXAMPLES, ...state.posts].find(item => item.id === id)).filter(Boolean)} />;
  }

  const selected = navGroup[name] || name;
  return <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
    <StatusBar barStyle="dark-content" />
    <ScrollView key={name + (index ?? '')} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
      {name !== 'welcome' && name !== 'success' && <View style={styles.header}>
        <Brand onPress={() => go('home')} /><Badge gold icon="star" onPress={() => go('xp', { from: name })}>{xpTotal(profile)} XP</Badge>
      </View>}
      <View style={styles.content}>{screen}</View>
    </ScrollView>
    <SafeAreaView edges={['bottom']} style={styles.navBackground}>
      <View style={styles.nav}>
        {navTabs.map(([destination, glyph, label]) => <Pressable key={destination} accessibilityRole="tab"
          accessibilityState={{ selected: selected === destination }} onPress={() => go(destination)} style={styles.navItem}>
          <Icon name={glyph} size={23} color={selected === destination ? p.deep : p.muted} />
          <Copy small color={selected === destination ? p.deep : p.muted} bold={selected === destination} style={styles.navText}>{label}</Copy>
        </Pressable>)}
      </View>
    </SafeAreaView>
    {notice ? <View accessibilityLiveRegion="polite" style={styles.notice} pointerEvents="none"><Copy color={p.white} style={layout.centerText}>{notice}</Copy></View> : null}
    <Sheet data={sheet} close={() => setSheet(null)} />
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><LogicaEdu /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: p.background },
  loading: { flex: 1, backgroundColor: p.background, alignItems: 'center', justifyContent: 'center', padding: 20, gap: 15 },
  scroll: { flexGrow: 1, alignItems: 'center' },
  header: { width: '100%', maxWidth: 540, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15 },
  content: { width: '100%', maxWidth: 540, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 },
  navBackground: { backgroundColor: p.white, borderTopWidth: 1, borderTopColor: p.line },
  nav: { flexDirection: 'row', width: '100%', maxWidth: 540, alignSelf: 'center', minHeight: 62 },
  navItem: { flex: 1, paddingHorizontal: 1, paddingVertical: 8, justifyContent: 'center', alignItems: 'center', gap: 4 },
  navText: { fontSize: 10, textAlign: 'center', lineHeight: 13 },
  notice: { position: 'absolute', bottom: 90, alignSelf: 'center', maxWidth: '90%', paddingHorizontal: 13, paddingVertical: 9, borderRadius: 12, backgroundColor: '#282047' },
});
