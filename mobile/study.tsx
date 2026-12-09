import type { ReactNode } from 'react';
import type { AnswerResult, ChangeProfile, ExportPlan, Module, Navigate, OpenModule, OpenPicker, Profile } from './models';
import type { Glyph } from './ui';

type StudyProps = { profile: Profile; teacher: boolean; go: Navigate; openModule: OpenModule; openPicker: OpenPicker; changeProfile: ChangeProfile };
type AxisSelection = { selectAxis: (index: number) => void };
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { AXES, LEVELS, MODULES, XP_PER_MODULE } from './course';
import { actionTitle, nextModule, streak } from './state';
import { Badge, Back, Brand, Bubble, Button, Card, Choice, Copy, Eyebrow, Heading, Icon, Picker, Progress, layout, palette as p } from './ui';

const levelChoices = LEVELS.map((label, value) => ({ label, value }));
const percent = (profile: Profile) => Math.round(Object.keys(profile.completed).length / MODULES.length * 100);
const shortName = (item: Module) => item.short ?? item.title;

export function Welcome({ profile, teacher, changeProfile, switchRole, start }: Pick<StudyProps, 'profile' | 'teacher' | 'changeProfile'> & { switchRole: () => void; start: () => void }) {
  return <View style={styles.welcome}>
    <Brand size={50} />
    <Copy style={styles.intro}>{teacher ? 'Aprenda a ensinar computação na sua escola' : 'Aprenda computação no seu ritmo'}</Copy>
    <Badge>SEU PRIMEIRO PASSO</Badge>
    <View style={styles.full}>
      <Heading level={2}>{teacher ? 'Qual nível você leciona?' : 'Em qual nível você estuda?'}</Heading>
      <Copy muted>Vamos personalizar sua jornada.</Copy>
    </View>
    <View style={[styles.full, layout.stack]}>
      {LEVELS.map((level, i) => <Card key={level} style={styles.choiceCard}>
        <Choice selected={profile.level === i} onPress={() => changeProfile({ level: i })}>
          {level}{[' (1º ao 5º ano)', ' (6º ao 9º ano)', '', ''][i]}
        </Choice>
      </Card>)}
    </View>
    <View style={[styles.full, layout.section, layout.stack]}>
      <Button title="Começar" onPress={start} icon="arrow" />
      <Copy muted small style={layout.centerText}>{teacher ? 'No seu ritmo. Para a sua sala de aula.' : 'No seu ritmo. Uma atividade por vez.'}</Copy>
      <Button tone="plain" small title={teacher ? 'Sou estudante' : 'Sou professor(a)'} onPress={switchRole} />
    </View>
  </View>;
}

export function Home({ profile, teacher, go, selectAxis, openModule }: Pick<StudyProps, 'profile' | 'teacher' | 'go' | 'openModule'> & AxisSelection) {
  const next = nextModule(profile);
  const done = Object.keys(profile.completed);
  const days = streak(profile);
  const firstName = profile.name.trim().split(/\s+/)[0];
  const resume = () => !profile.axis ? go('axes') : next < 0 ? go('trail') : openModule(next);
  return <View style={layout.stack}>
    <Eyebrow>Sua jornada continua</Eyebrow>
    <Heading>Olá, {teacher && firstName === 'Ana' ? 'Professora ' : ''}{firstName}! 👋</Heading>
    <Copy muted>{teacher ? 'Um pouco a cada dia. Muito para ensinar.' : 'Um pouco a cada dia. Muito para aprender.'}</Copy>
    <Card style={layout.stack}>
      <View style={layout.spread}><Copy bold>Material</Copy><Bubble name="folder" size={31} /></View>
      <Button small tone="line" title={teacher ? 'Planos de aula e atividades' : 'Atividades e materiais'} icon="book" onPress={() => go('explore')} />
      <Button small tone="line" title="Materiais salvos" icon="bookmark" onPress={() => go('saved')} />
    </Card>
    <Card onPress={() => go('xp')} style={layout.row}>
      <Bubble name="flame" size={32} gold /><Copy style={layout.grow}>{days ? days + (days === 1 ? ' dia de formação' : ' dias seguidos') : 'Comece sua sequência de estudos'}</Copy>
    </Card>
    <Card onPress={resume} style={layout.stack}>
      <Eyebrow>{profile.axis && done.length ? 'Continuar onde parou' : 'Formação BNCC de Computação'}</Eyebrow>
      <Heading level={2}>{next < 0 ? 'Trilha concluída' : actionTitle(next)}</Heading>
      <Copy small muted>Pensamento Computacional</Copy>
      <View style={layout.row}><Copy color={p.deep}>{next < 0 ? 'Revisar os módulos' : profile.axis ? 'Retomar a jornada' : 'Escolher eixo'}</Copy><Icon name="arrow" size={16} /></View>
    </Card>
    <Card onPress={() => go('xp')} style={layout.row}>
      <Bubble name="trophy" gold />
      <View style={layout.grow}><Copy bold>{done.length ? MODULES[Number(done.at(-1))].medal : 'Sua primeira conquista'}</Copy><Copy small muted>{done.length ? 'Veja suas conquistas da trilha.' : 'Conclua um módulo para desbloquear.'}</Copy></View>
    </Card>
    <Heading level={2}>Sugestão para você</Heading>
    <View style={layout.row}>
      <Card style={[layout.grow, layout.stack, styles.quick]} onPress={() => selectAxis(0)}><Icon name="brain" /><Copy>Pensamento Computacional</Copy><Progress value={percent(profile)} /></Card>
      <Card style={[layout.grow, layout.stack, styles.quick]} onPress={() => selectAxis(2)}><Icon name="lock" /><Copy>Cultura Digital</Copy><Copy small muted>Bloqueado</Copy></Card>
    </View>
  </View>;
}

export function Axes({ profile, selectAxis }: Pick<StudyProps, 'profile'> & AxisSelection) {
  return <View style={layout.stack}>
    <Eyebrow>Currículo na prática</Eyebrow>
    <Heading>BNCC de Computação</Heading>
    <Copy muted>Escolha um eixo para explorar</Copy>
    {AXES.map(([title, desc, glyph], index) => <Card key={title} onPress={() => selectAxis(index)} style={layout.stack}>
      <View style={layout.row}><Bubble name={glyph} /><Heading level={3} style={layout.grow}>{title}</Heading></View>
      <Copy small muted>{desc}</Copy>
      <View style={layout.row}><Progress value={index ? 0 : percent(profile)} />
        {index ? <Icon name="lock" /> : <Copy bold color={p.deep}>{percent(profile)}%</Copy>}
      </View>
      {index ? <Copy small muted>Bloqueado</Copy> : profile.axis && <Eyebrow>Eixo escolhido</Eyebrow>}
    </Card>)}
    <Copy small muted style={layout.section}>Cada eixo é um novo jeito de transformar sua aula.</Copy>
  </View>;
}

export function Trail({ profile, go, openModule, openPicker, changeProfile }: Omit<StudyProps, 'teacher'>) {
  const next = nextModule(profile);
  return <View style={layout.stack}>
    <Back onPress={() => go('axes')}>BNCC de Computação</Back>
    <Heading>Pensamento Computacional</Heading>
    <Picker title="Nível de ensino" value={LEVELS[profile.level]} choices={levelChoices} openPicker={openPicker} onChange={level => changeProfile({ level })} />
    <View style={[layout.stack, layout.gap]}>
      {MODULES.map((item, index) => {
        const done = !!profile.completed[index];
        const active = next === index;
        const state = done ? 'concluído' : active ? 'disponível' : 'bloqueado';
        return <Card key={item.title} onPress={() => openModule(index)} label={'1.' + (index + 1) + ' ' + item.title + ', ' + state}
          style={[layout.row, styles.module, active && styles.activeModule]}>
          <View style={[styles.moduleIcon, { backgroundColor: done ? p.green : active ? p.gold : p.lilac }]}>
            <Icon name={done ? 'check' : active ? 'unlock' : 'lock'} color={done ? p.white : p.deep} />
          </View>
          <View style={layout.grow}><Copy small muted>1.{index + 1}</Copy><Copy muted={!done && !active}>{item.title}</Copy></View><Icon name="right" size={18} />
        </Card>;
      })}
    </View>
    <Copy small muted>Progresso: {Object.keys(profile.completed).length} de {MODULES.length} módulos concluídos</Copy>
    <Progress value={percent(profile)} />
  </View>;
}

function Accordion({ icon, title, label, children }: { icon: Glyph; title: string; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Card style={styles.accordion}>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} style={layout.row} onPress={() => setOpen(value => !value)}>
      <Icon name={icon} /><View style={layout.grow}><Copy>{title}</Copy><Copy small color={p.deep}>{label}</Copy></View><Icon name={open ? 'right' : 'down'} size={17} />
    </Pressable>
    {open && <Copy muted style={layout.gap}>{children}</Copy>}
  </Card>;
}

function MiniLesson({ item }: { item: Module }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setTime(t => Math.min(24, t + 1)), 1000);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => { if (time === 24) setPlaying(false); }, [time]);
  const scenes = [['brain', 'A ideia', item.idea], ['chat', 'Um exemplo', item.example], ['check', 'Como aplicar', item.concept]] as const;
  const [glyph, title, copy] = scenes[Math.min(2, Math.floor(time / 8))];
  return <View style={layout.stack}>
    <View style={styles.video}>
      <Icon name={glyph} color={p.gold} size={40} />
      <Heading level={2} style={{ color: p.white }}>{title}</Heading>
      <Copy color={p.white} style={layout.centerText}>{copy}</Copy>
    </View>
    <View style={layout.row}>
      <Button small tone="line" title={playing ? 'Pausar' : 'Reproduzir'} icon={playing ? 'pause' : 'play'}
        onPress={() => { if (time === 24) setTime(0); setPlaying(value => !value); }} />
      <Progress value={Math.round(time / 24 * 100)} />
      <Button small tone="line" title="Avançar" onPress={() => setTime(t => Math.min(24, (Math.floor(t / 8) + 1) * 8))} />
    </View>
    <Copy small muted>Miniaula visual · {time} de 24 segundos</Copy>
    <Card style={layout.stack}><Copy bold>Transcrição</Copy><Copy>{item.idea} {item.example} {item.concept}</Copy></Card>
  </View>;
}

const adaptations = [
  'Use exemplos concretos, instruções curtas e materiais manipuláveis. Demonstre um caso antes da prática em duplas.',
  'Peça que a turma justifique a estratégia, compare duas soluções e registre o caso em que cada uma funciona.',
  'Proponha um problema interdisciplinar. Inclua casos-limite e peça uma revisão da solução a partir dos testes.',
  'Ajuste a quantidade de passos, a autonomia e a exigência da justificativa para cada turma.',
];

export function Lesson({ index, level, teacher, go, savePlan }: Pick<StudyProps, 'teacher' | 'go'> & { index: number; level: number; savePlan: ExportPlan }) {
  const item = MODULES[index];
  const [tab, setTab] = useState('Explicação');
  return <View style={layout.stack}>
    <Back onPress={() => go('trail')}>Voltar ao eixo</Back>
    <Heading level={2}>{actionTitle(index)}</Heading><Eyebrow>Pensamento Computacional</Eyebrow>
    <View style={styles.tabs}>
      {['Explicação', 'Vídeo', 'Atividades'].map(name => <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected: tab === name }}
        onPress={() => setTab(name)} style={[styles.tab, tab === name && styles.activeTab]}><Copy small color={tab === name ? p.deep : p.muted}>{name}</Copy></Pressable>)}
    </View>
    {tab === 'Explicação' && <>
      <Heading level={2}>O que é?</Heading><Copy muted>{item.idea}</Copy>
      <Card style={layout.stack}><Eyebrow>Na sua escola</Eyebrow><Copy>{item.example}</Copy></Card>
      <Copy muted>{item.why}</Copy><Copy muted>{item.concept}</Copy>
      <Accordion icon="bolt" title={teacher ? 'Como ensinar com tecnologia' : 'Pratique com tecnologia'} label="(Plugada)">{item.plugged}</Accordion>
      <Accordion icon="plug" title={teacher ? 'Como ensinar sem tecnologia' : 'Pratique sem tecnologia'} label="(Desplugada)">{item.unplugged}</Accordion>
      <Accordion icon="book" title="Aplicação por nível" label={LEVELS[level]}>{adaptations[level]}</Accordion>
    </>}
    {tab === 'Vídeo' && <MiniLesson item={item} />}
    {tab === 'Atividades' && <>
      <Heading level={2}>Pratique o que aprendeu</Heading>
      <Copy muted>São três exercícios com situações da escola. Confira a explicação depois de responder.</Copy>
      <Accordion icon="target" title="Objetivo da atividade" label="Pensamento Computacional">{item.evidence}</Accordion>
      <Button tone="line" title="Baixar material em PDF" onPress={() => savePlan(index)} />
    </>}
    <Button title={tab === 'Atividades' ? 'Começar exercícios' : 'Ver atividades'} icon="arrow" onPress={() => go('quiz', { index })} />
  </View>;
}

export function Quiz({ index, initialStep, confirmAnswer, go }: {
  index: number; initialStep: number; go: Navigate; confirmAnswer: (index: number, step: number, option: number) => AnswerResult | null;
}) {
  const item = MODULES[index];
  const [step, setStep] = useState(initialStep);
  const [selected, choose] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [scenario, question, options, , explanation] = item.questions[step];
  const confirm = () => {
    if (selected === null || feedback === 'correct') return;
    const result = confirmAnswer(index, step, selected);
    if (result?.finished) return;
    if (result) setFeedback(result.correct ? 'correct' : 'wrong');
  };
  const next = () => { setStep(s => s + 1); choose(null); setFeedback(null); };
  return <View style={layout.stack}>
    <Back onPress={() => go('lesson', { index })}>Voltar ao conteúdo</Back>
    <Heading>Atividades — 1.{index + 1}</Heading>
    <Badge icon="target">Exercício {step + 1} de {item.questions.length}</Badge>
    <Card style={[layout.stack, styles.question]}>
      <Badge>PENSE NA SUA ESCOLA</Badge>
      <Copy style={styles.scenario}>{scenario}</Copy><Copy bold>{question}</Copy>
      {options.map((label, i) => <Choice key={label} selected={selected === i} disabled={feedback === 'correct'}
        onPress={() => { choose(i); setFeedback(null); }}>{label}</Choice>)}
    </Card>
    <Button title="Confirmar" disabled={selected === null || feedback === 'correct'} onPress={confirm} />
    {feedback && <View accessibilityLiveRegion="polite" style={[styles.feedback, feedback === 'wrong' && styles.wrong]}>
      <Copy bold>{feedback === 'correct' ? 'Correto! Veja o gabarito.' : 'Tente outra resposta.'}</Copy>
      <Copy small>{feedback === 'correct' ? explanation : 'Releia a situação e escolha outra opção.'}</Copy>
    </View>}
    {step < item.questions.length - 1 && <Button title="Próximo" tone="line" disabled={feedback !== 'correct'} onPress={next} icon="arrow" />}
  </View>;
}

const colors = [p.gold, p.purple, '#37c88c', '#ee7b93', '#69b7ec', '#a092e6'];

function CelebrationTrophy({ animate }: { animate: boolean }) {
  const { width } = useWindowDimensions();
  const clock = useRef(new Animated.Value(animate ? 0 : 1)).current;
  const particles = useRef(Array.from({ length: 46 }, (_, index) => ({
    color: colors[index % colors.length],
    angle: (Math.random() * 0.82 + 1.09) * Math.PI,
    speed: 80 + Math.random() * 155,
    size: 4 + Math.random() * 6,
    spin: 300 + Math.random() * 520,
  }))).current;
  useEffect(() => {
    if (!animate) { clock.setValue(1); return undefined; }
    const animation = Animated.timing(clock, { toValue: 1, duration: 1700, useNativeDriver: true, isInteraction: false });
    animation.start();
    return () => animation.stop();
  }, [animate, clock]);
  return <View style={styles.trophyWrap} pointerEvents="none">
    <Icon name="star" size={26} />
    <Animated.View style={[styles.trophy, { transform: [{ scale: clock.interpolate({ inputRange: [0, 0.24, 0.43, 1], outputRange: [0.7, 1.06, 1, 1] }) }] }]}>
      <Icon name="trophy" size={76} />
    </Animated.View>
    <Icon name="star" size={26} />
    {animate && particles.map(({ color, angle, speed, size, spin }, index) => {
      const lateral = Math.cos(angle) * speed * Math.min(1, width / 420);
      const vertical = Math.sin(angle) * speed;
      return <Animated.View key={index} style={[styles.particle, {
        backgroundColor: color, width: size, height: size * 0.67, borderRadius: index % 5 === 0 ? size : 1,
        opacity: clock.interpolate({ inputRange: [0, 0.57, 1], outputRange: [1, 1, 0] }),
        transform: [
          { translateX: clock.interpolate({ inputRange: [0, 1], outputRange: [0, lateral] }) },
          { translateY: clock.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0, vertical * 0.52, vertical + 246] }) },
          { rotate: clock.interpolate({ inputRange: [0, 1], outputRange: ['0deg', spin + 'deg'] }) },
        ],
      }]} />;
    })}
  </View>;
}

export function Success({ index, fresh, animate, profile, teacher, go, openModule, savePlan }: Pick<StudyProps, 'profile' | 'teacher' | 'go' | 'openModule'> & {
  index: number; fresh: boolean; animate: boolean; savePlan: ExportPlan;
}) {
  const item = MODULES[index];
  const doneAll = index === MODULES.length - 1 && nextModule(profile) < 0;
  return <View style={[styles.success, layout.stack]}>
    <Brand onPress={() => go('home')} />
    <CelebrationTrophy animate={fresh && animate} />
    <Heading style={layout.centerText}>{doneAll ? 'Formação concluída!' : 'Módulo concluído!'}</Heading>
    <Copy muted style={layout.centerText}>Você terminou: {shortName(item)} (1.{index + 1})</Copy>
    <Badge gold>{fresh ? '+' + XP_PER_MODULE + ' XP conquistados' : 'Módulo revisado'}</Badge>
    <Card style={[styles.full, layout.row, layout.gap]}>
      <Bubble name="medal" gold /><View style={layout.grow}><Eyebrow>{fresh ? 'Nova conquista' : 'Conquista do módulo'}</Eyebrow><Copy>{item.medal}</Copy></View>
    </Card>
    <View style={[styles.full, layout.stack, layout.gap]}>
      <Button tone="line" title={teacher ? 'Baixar plano de aula' : 'Baixar material de estudo'} onPress={() => savePlan(index)} />
      <Button title={doneAll ? 'Ver trilha' : 'Próximo módulo'} icon="arrow" onPress={() => doneAll ? go('trail') : openModule(index + 1)} />
      <Button title="Voltar ao eixo" tone="plain" onPress={() => go('trail')} />
    </View>
  </View>;
}

const styles = StyleSheet.create({
  full: { width: '100%' },
  welcome: { paddingTop: 60, alignItems: 'center', gap: 22 },
  intro: { textAlign: 'center', fontSize: 20, lineHeight: 27, maxWidth: 330 },
  choiceCard: { minHeight: 58, paddingVertical: 7, paddingHorizontal: 16 },
  quick: { minHeight: 129, alignSelf: 'stretch' },
  module: { minHeight: 65, padding: 10, borderWidth: 1, borderColor: 'transparent' },
  activeModule: { borderColor: p.deep },
  moduleIcon: { height: 39, width: 39, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  accordion: { paddingVertical: 10 },
  tabs: { marginTop: 8, flexDirection: 'row', gap: 6 },
  tab: { flex: 1, borderRadius: 8, paddingVertical: 11, alignItems: 'center' },
  activeTab: { backgroundColor: p.white },
  video: { backgroundColor: p.deep, padding: 22, borderRadius: 18, minHeight: 208, alignItems: 'center', justifyContent: 'center', gap: 10 },
  question: { marginTop: 22, padding: 17 },
  scenario: { fontSize: 19, lineHeight: 27, marginVertical: 10 },
  feedback: { borderWidth: 1, borderColor: '#40ac70', backgroundColor: '#f5fff7', borderRadius: 15, padding: 12 },
  wrong: { borderColor: '#a15a4e', backgroundColor: '#fff4ef' },
  success: { alignItems: 'center', paddingTop: 20, paddingBottom: 14 },
  trophyWrap: { width: '100%', marginVertical: 28, height: 157, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  trophy: { width: 147, height: 147, backgroundColor: p.gold, borderRadius: 74, alignItems: 'center', justifyContent: 'center' },
  particle: { position: 'absolute', left: '50%', top: '50%', zIndex: 3 },
});
