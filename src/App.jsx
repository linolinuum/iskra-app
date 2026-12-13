import { useRef, useState } from 'react';
import { Alert, Badge, Button, Card, Container, Group, Modal, Menu, PasswordInput, Notification, Stack, Text, Textarea, TextInput, Title } from '@mantine/core';
import { DEMO_LOGIN, DEMO_PASSWORD, endMockSession, readMockSession, startMockSession } from './auth.js';
import { pickIdea, readIdeas, saveIdeas, STATUSES } from './storage.js';

const statusLabel = (status) => STATUSES.find(({ value }) => value === status)?.label;

function SparkMark({ className = '' }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M25 3.5 29.1 17l12.3-7.3-7.3 12.4L47.5 26l-13.4 4.1 7.3 12.4-12.3-7.3L25 48.5l-4.1-13.3-12.4 7.3 7.4-12.4L2.5 26l13.4-3.9-7.4-12.4L20.9 17 25 3.5Z" fill="currentColor"/>
    <circle cx="25" cy="26" r="4" fill="#FFD86F" />
  </svg>;
}

function Icon({ name }) {
  const paths = {
    ideas: <><path d="M12 3a7 7 0 0 0-4.5 12.36c.8.68 1.5 1.59 1.75 2.64h5.5c.25-1.05.95-1.96 1.75-2.64A7 7 0 0 0 12 3Z"/><path d="M9 21h6M10 18h4M12 7v2m-3.5.5 1.4 1.4m7.1-1.4-1.4 1.4"/></>,
    inspiration: <><path d="m12 3 1.8 5.7L20 11l-6.2 2.1L12 19l-1.8-5.9L4 11l6.2-2.3L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
    bulb: <><path d="M12 6.5a6 6 0 0 0-3.9 10.55c.85.72 1.38 1.54 1.62 2.45h4.56c.24-.91.77-1.73 1.62-2.45A6 6 0 0 0 12 6.5Z"/><path d="M9.5 19.5h5m-4.2 2.2h3.4"/><path d="M12 1.8v2.5M5.35 4.7l1.8 1.8m11.5-1.8-1.8 1.8" strokeWidth="1.55"/></>,
    archive: <><path d="M4 7h16v13H4zM3 4h18v3H3z"/><path d="M9 11h6m-5 0v2h4v-2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    exit: <><path d="M14 8V5H5v14h9v-3"/><path d="M10 12h11m-4-4 4 4-4 4"/></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function StatusIcon({ status }) {
  const icon = status === 'planned' ? 'bulb' : status === 'archived' ? 'archive' : 'star';
  const label = status === 'planned' ? 'Хочу реализовать' : status === 'archived' ? 'Архив' : 'Новая';
  return <span className={`status-icon status-icon-${status}`} title={label} aria-hidden="true"><Icon name={icon}/></span>;
}

function IdeaArtwork({ status }) {
  const outerPoly = status === 'planned'
    ? 'm282 38 69 20 43 61-14 83-88 27-77-39-21-76 39-61 49-15Z'
    : status === 'archived'
      ? 'm240 49 77-14 66 48 13 72-52 71-77-9-58-58 4-74 27-36Z'
      : 'm282 39 81 30 27 75-58 69-83-8-48-69 21-67 60-30Z';
  const innerPoly = status === 'planned'
    ? 'm282 58 51 15 31 45-10 60-65 20-56-29-15-56 29-45 35-10Z'
    : status === 'archived'
      ? 'm246 62 65-12 52 38 9 59-42 54-62-7-46-46 3-60 21-26Z'
      : 'm282 58 62 23 20 58-45 52-63-6-36-52 16-51 46-24Z';
  const firstOrbit = status === 'planned' ? -27 : status === 'archived' ? -12 : -19;
  const secondOrbit = status === 'planned' ? 18 : status === 'archived' ? 32 : 25;
  const trail = status === 'planned'
    ? 'M70 163c65 27 113 18 163-16 47-32 67-42 107-25 36 15 69 9 110-18'
    : status === 'archived'
      ? 'M86 177c49-35 82-63 126-55 50 10 75 43 124 22 38-16 67-51 111-46'
      : 'M78 184c69-52 113-59 158-43 42 16 64 13 104-18 37-29 66-34 105-20';
  return <svg className={`idea-art idea-art-${status}`} viewBox="0 0 500 260" fill="none" aria-hidden="true">
    <g className="idea-art-piece idea-art-orbits">
      <ellipse cx="282" cy="132" rx="204" ry="62" transform={`rotate(${firstOrbit} 282 132)`} stroke="currentColor" strokeOpacity=".6" strokeWidth="1.4"/>
      <ellipse cx="282" cy="132" rx="192" ry="77" transform={`rotate(${secondOrbit} 282 132)`} stroke="currentColor" strokeOpacity=".68" strokeWidth="1.3"/>
    </g>
    <g className="idea-art-piece idea-art-trail">
      <path d={trail} stroke="currentColor" strokeOpacity=".76" strokeWidth="1.5" strokeDasharray="4 8" strokeLinecap="round"/>
    </g>
    <g className="idea-art-piece idea-art-core">
      <path d={outerPoly} fill="currentColor" fillOpacity=".46" stroke="currentColor" strokeOpacity=".92" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d={innerPoly} fill="currentColor" fillOpacity=".34" stroke="currentColor" strokeOpacity=".72" strokeWidth="1.2" strokeLinejoin="round"/>
      {status === 'planned' ? <g className="idea-art-symbol idea-art-bulb" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M282 98a27 27 0 0 0-17.4 47.6c4.3 3.6 7 8.2 7.8 13.4h19.2c.8-5.2 3.5-9.8 7.8-13.4A27 27 0 0 0 282 98Z" strokeWidth="4.2"/>
        <path d="M274 168h16m-13 8h10" strokeWidth="4"/>
        <path d="M282 74v10M239 88l7 7m79-7-7 7" strokeWidth="3.8"/>
      </g> : status === 'archived' ? <g className="idea-art-symbol idea-art-archive" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
        <path d="M252 111h60v51h-60zM247 100h70v13h-70z"/>
        <path d="M270 127h24m-21 0v11h18v-11"/>
      </g> : <g className="idea-art-symbol idea-art-star" stroke="currentColor" strokeLinejoin="round">
        <path d="m282 94 11 25 27 2-20 18 6 27-24-14-24 14 6-27-20-18 27-2 11-25Z" strokeWidth="4"/>
        <path d="m282 107 6 13 14 1-10 9 3 14-13-7-13 7 3-14-10-9 14-1 6-13Z" fill="currentColor" fillOpacity=".22" strokeWidth="2"/>
      </g>}
    </g>
    <g className="idea-art-piece idea-art-satellites">
      <path d="m140 64 7 16 17 7-17 7-7 16-7-16-16-7 16-7 7-16Zm263 93 5 12 13 5-13 5-5 13-5-13-13-5 13-5 5-12Z" fill="currentColor" fillOpacity=".72"/>
      <circle cx="105" cy="160" r="6" fill="currentColor" fillOpacity=".62"/>
      <circle cx="405" cy="78" r="7" fill="currentColor" fillOpacity=".72"/>
      <circle cx="348" cy="213" r="4.5" fill="currentColor" fillOpacity=".56"/>
      <path d="m199 43 12 18m150 134 15 13m-255-40 18-3" stroke="currentColor" strokeOpacity=".72" strokeWidth="2.2" strokeLinecap="round"/>
    </g>
    <g className="idea-art-piece idea-art-orbit-stars">
      <path d="m386 35 4 9 10 4-10 4-4 10-4-10-10-4 10-4 4-9Z" fill="currentColor" fillOpacity=".88"/>
      <circle cx="177" cy="221" r="4.5" fill="currentColor" fillOpacity=".62"/>
      <circle cx="453" cy="176" r="3.5" fill="currentColor" fillOpacity=".7"/>
    </g>
  </svg>;
}

function InspirationArtwork() {
  return <svg className="inspiration-art" viewBox="0 0 500 330" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="inspiration-glow" cx="0" cy="0" r="1" gradientTransform="matrix(0 145 -168 0 286 158)" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF" stopOpacity=".92"/><stop offset=".68" stopColor="#F7D5E9" stopOpacity=".8"/><stop offset="1" stopColor="#DCCCF8" stopOpacity=".24"/></radialGradient>
      <linearGradient id="inspiration-core" x1="208" y1="73" x2="342" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#8964DA"/><stop offset="1" stopColor="#5637A2"/></linearGradient>
      <filter id="inspiration-shadow" x="134" y="28" width="255" height="290" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <circle cx="278" cy="166" r="137" fill="url(#inspiration-glow)"/>
    <g className="art-build-piece art-build-1">
      <circle cx="278" cy="166" r="137" stroke="#fff" strokeOpacity=".78"/>
      <ellipse cx="278" cy="166" rx="207" ry="70" transform="rotate(-25 278 166)" stroke="#fff" strokeOpacity=".68" strokeWidth="1.4"/>
      <ellipse cx="278" cy="166" rx="226" ry="94" transform="rotate(28 278 166)" stroke="#7553BD" strokeOpacity=".19" strokeWidth="1.3"/>
      <path d="M53 236c58-30 105-29 151-9 45 20 74 20 120-2 43-21 80-51 127-41" stroke="#fff" strokeOpacity=".76" strokeWidth="2" strokeDasharray="3 8"/>
    </g>
    <g className="art-build-piece art-build-2">
      <circle cx="86" cy="161" r="7" fill="#F29BC2"/><circle cx="430" cy="133" r="6" fill="#FFCF66"/><circle cx="374" cy="278" r="4" fill="#fff"/>
      <path d="m158 196 6 14 15 6-15 6-6 15-6-15-15-6 15-6 6-14Zm239-127 4 9 10 4-10 4-4 10-4-10-10-4 10-4 4-9Z" fill="#fff"/>
      <path d="m201 34 5 13 14 5-14 5-5 14-5-14-14-5 14-5 5-13Z" fill="#F29BC2"/>
    </g>
    <g className="art-build-piece art-build-3">
      <g filter="url(#inspiration-shadow)" opacity=".25"><path d="m264 58 20 45 49 5-36 34 10 48-43-24-43 24 10-48-36-34 49-5 20-45Z" fill="#5637A2"/></g>
      <path d="m264 49 20 45 49 5-36 34 10 48-43-24-43 24 10-48-36-34 49-5 20-45Z" fill="url(#inspiration-core)"/>
      <path d="m264 49 20 45 49 5-36 34 10 48-43-24-43 24 10-48-36-34 49-5 20-45Z" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5"/>
      <path d="m264 93 9 20 22 2-16 15 4 22-19-11-19 11 4-22-16-15 22-2 9-20Z" fill="#FFCF66"/>
      <path d="m264 105 5 11 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1 5-11Z" fill="#fff"/>
    </g>
    <g className="art-build-piece art-build-4">
      <rect x="91" y="71" width="75" height="48" rx="15" fill="#fff" fillOpacity=".82" transform="rotate(-10 91 71)"/>
      <path d="m111 103 11-13 10 5 15-17" stroke="#F29BC2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g className="art-build-piece art-build-5">
      <rect x="360" y="206" width="84" height="50" rx="16" fill="#FFE5A5" fillOpacity=".9" transform="rotate(9 360 206)"/>
      <path d="m388 226 10 10 19-21" stroke="#6E44CE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>;
}

function HeroArtwork() {
  return <svg className="hero-art" viewBox="0 0 520 390" fill="none" role="img" aria-label="Графическая композиция: мысль становится искрой">
    <defs>
      <linearGradient id="orb" x1="154" y1="78" x2="392" y2="332" gradientUnits="userSpaceOnUse"><stop stopColor="#F6B9D7"/><stop offset="1" stopColor="#E5D8FF"/></linearGradient>
      <linearGradient id="paper" x1="184" y1="92" x2="345" y2="302" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#F8F3FF"/></linearGradient>
      <filter id="shadow" x="130" y="44" width="300" height="320" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>
    <circle cx="278" cy="195" r="150" fill="url(#orb)" opacity=".8"/>
    <g className="art-build-piece art-build-1">
      <circle cx="278" cy="195" r="150" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5"/>
      <path d="M42 247c70-33 98-84 161-94 49-8 65 20 105-4 41-24 75-71 160-72" stroke="#fff" strokeOpacity=".72" strokeWidth="2" strokeDasharray="4 8"/>
      <path d="M70 287c58 20 106 17 157-6 50-23 93-68 145-58 28 5 46 20 79 11" stroke="#6E44CE" strokeOpacity=".3" strokeWidth="1.5"/>
    </g>
    <g className="art-build-piece art-build-2">
      <path d="m96 78 7 17 17 7-17 7-7 17-7-17-17-7 17-7 7-17Z" fill="#fff"/>
      <path d="m407 253 5 12 12 5-12 5-5 12-5-12-12-5 12-5 5-12Z" fill="#FFCF66"/>
      <circle cx="134" cy="179" r="6" fill="#6E44CE"/><circle cx="413" cy="119" r="8" fill="#F29BC2"/>
      <circle cx="335" cy="77" r="4" fill="#FFCF66"/><circle cx="111" cy="301" r="4" fill="#fff"/>
      <path d="M194 58 180 36m177 17 14-19M403 205l28-4M155 307l-17 17" stroke="#5637A2" strokeWidth="2" strokeLinecap="round"/>
    </g>
    <g className="art-build-piece art-build-3">
      <g filter="url(#shadow)" opacity=".25"><path d="m226 73 123 34 42 141-116 65-112-69 7-123 56-48Z" fill="#5637A2"/></g>
      <path d="m224 65 126 34 42 142-116 69-115-73 8-122 55-50Z" fill="#6E44CE"/>
      <path d="m224 65 126 34 42 142-116 69-115-73 8-122 55-50Z" stroke="#fff" strokeOpacity=".45" strokeWidth="1.5"/>
      <path d="m238 102 88 24 28 105-75 45-83-53 6-88 36-33Z" fill="#5637A2"/>
      <path d="m241 134 23 43 48-11-23 43 25 43-47-14-33 36 1-49-43-23 47-12 2-56Z" fill="#FFCF66"/>
      <path d="m258 166 11 22 24-5-12 21 13 21-24-7-17 18 1-25-22-12 24-6 2-27Z" fill="#fff"/>
    </g>
    <g className="art-build-piece art-build-4">
      <rect x="112" y="215" width="72" height="52" rx="15" fill="#fff" transform="rotate(-11 112 215)"/>
      <path d="m132 244 10-12 10 5 12-17" stroke="#F29BC2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g className="art-build-piece art-build-5">
      <rect x="335" y="272" width="85" height="48" rx="15" fill="#FFE5A5" transform="rotate(8 335 272)"/>
      <path d="M358 293c8-6 17-3 20 4 4-7 14-7 20 0 8 10-9 21-20 28-10-8-29-21-20-32Z" fill="#6E44CE"/>
    </g>
  </svg>;
}

function EmptyArtwork() {
  return <svg className="empty-art" viewBox="0 0 190 150" fill="none" aria-hidden="true">
    <path d="M29 115c19-35 47-55 84-55s55 20 61 55" stroke="#BDA9ED" strokeWidth="2" strokeDasharray="4 7"/>
    <path d="m89 29 8 20 21 8-21 8-8 21-8-21-21-8 21-8 8-20Z" fill="#6E44CE"/>
    <path d="m136 28 4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#F29BC2"/>
    <rect x="42" y="91" width="54" height="37" rx="11" fill="#F8D5E8" transform="rotate(-8 42 91)"/>
    <rect x="101" y="88" width="48" height="40" rx="12" fill="#FFE5A5" transform="rotate(7 101 88)"/>
    <path d="M57 107h21m-19 7h15m37-5 6 6 12-14" stroke="#5637A2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function IdeaCard({ idea, onStatusChange, featured = false }) {
  return (
    <Card component="article" data-status={idea.status} className={`idea-card${featured ? ' featured-card' : ''}`}>
      <IdeaArtwork status={idea.status}/>
      <div className="idea-card-top"><Text className="idea-kicker">ИДЕЯ / {idea.status === 'new' ? '01' : idea.status === 'planned' ? '02' : '03'}</Text><StatusIcon status={idea.status}/></div>
      <Title order={3} className="idea-title">{idea.title}</Title>
      {idea.description && <Text className="idea-description">{idea.description}</Text>}
      <div className="idea-footer">
        {onStatusChange ? (
          <Menu position="bottom-start" withinPortal shadow="md" radius={16} width={228}>
            <Menu.Target>
              <Button variant="default" className="status-pill" aria-label={`Статус идеи «${idea.title}»: ${statusLabel(idea.status)}`} rightSection={<span className="status-chevron" aria-hidden="true">⌄</span>}>{statusLabel(idea.status)}</Button>
            </Menu.Target>
            <Menu.Dropdown>{STATUSES.map(({ value, label }) => <Menu.Item key={value} onClick={() => onStatusChange(idea.id, value)} rightSection={idea.status === value ? <span aria-hidden="true">✓</span> : null} aria-label={`${label}${idea.status === value ? ', текущий статус' : ''}`}>{label}</Menu.Item>)}</Menu.Dropdown>
          </Menu>
        ) : <Badge className="read-status" data-status={idea.status}>{statusLabel(idea.status)}</Badge>}
        <span className="card-index">SPARK STUDIO</span>
      </div>
    </Card>
  );
}

function loadInitial() {
  try { return { ideas: readIdeas(window.localStorage), error: '' }; }
  catch { return { ideas: [], error: 'Не удалось прочитать сохранённые идеи. Данные могут быть повреждены или хранилище недоступно. Исходная запись не изменена. Добавление временно недоступно.' }; }
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(() => { try { return readMockSession(window.localStorage); } catch { return false; } });
  const [login, setLogin] = useState(''); const [password, setPassword] = useState(''); const [authError, setAuthError] = useState('');
  const [initial] = useState(loadInitial); const [ideas, setIdeas] = useState(initial.ideas); const [storageError, setStorageError] = useState(initial.error);
  const [notice, setNotice] = useState(null); const [adding, setAdding] = useState(false); const [title, setTitle] = useState(''); const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState(''); const [formError, setFormError] = useState(''); const [selected, setSelected] = useState(null); const [activeTab, setActiveTab] = useState('ideas'); const [inspirationPulse, setInspirationPulse] = useState(0);
  const selectedIdea = selected ? ideas.find((idea) => idea.id === selected.id) : null; const titleRef = useRef(null);
  function openForm() { setTitle(''); setDescription(''); setTitleError(''); setFormError(''); setAdding(true); }
  function commit(next) {
    try { saveIdeas(window.localStorage, next); setIdeas(next); setStorageError(''); return true; }
    catch { setStorageError('Не удалось сохранить изменения. Проверьте доступность хранилища браузера. Если запись повреждена, она оставлена без изменений.'); return false; }
  }
  function addIdea(event) {
    event.preventDefault();
    if (!title.trim()) { setTitleError('Введите название идеи'); titleRef.current?.focus(); return; }
    const idea = { id: crypto.randomUUID(), title: title.trim(), description: description.trim(), status: 'new', createdAt: new Date().toISOString() };
    if (!commit([idea, ...ideas])) { setFormError('Идея не сохранена. Введённый текст оставлен в форме. Хранилище недоступно или содержит повреждённые данные.'); return; }
    setAdding(false); setNotice({ message: 'Идея сохранена', color: 'green' });
  }
  function inspire() { const idea = pickIdea(ideas); if (idea) setSelected(idea); else setNotice({ message: 'Сначала сохраните хотя бы одну идею', color: 'violet' }); }
  function changeStatus(id, status) { if (commit(ideas.map((item) => item.id === id ? { ...item, status } : item))) setNotice({ message: 'Статус сохранён', color: 'green' }); }
  function signIn(event) {
    event.preventDefault(); if (!login.trim() || !password.trim()) { setAuthError('Заполните логин и пароль.'); return; }
    try { if (!startMockSession(window.localStorage, login, password)) { setAuthError('Неверный логин или пароль. Проверьте демонстрационные данные.'); return; } setAuthError(''); setAuthenticated(true); }
    catch { setAuthError('Не удалось сохранить mock-сессию. Проверьте доступность хранилища браузера.'); }
  }
  function signOut() { try { endMockSession(window.localStorage); setAuthenticated(false); setLogin(''); setPassword(''); setNotice(null); } catch { setStorageError('Не удалось завершить mock-сессию. Хранилище браузера недоступно.'); } }

  if (!authenticated) return <Container component="main" className="app-shell login-shell"><Card component="section" className="login-card"><div className="login-brand"><SparkMark className="brand-mark"/><span>ИСКРА / STUDIO</span></div><Stack gap="md"><header><Text className="eyebrow">Пространство для ваших мыслей</Text><Title order={1} className="app-title">Искра</Title><Text c="dimmed" className="intro">Войдите, чтобы открыть свои идеи.</Text></header><form onSubmit={signIn} noValidate><Stack><TextInput label="Логин" autoComplete="username" required withAsterisk value={login} onChange={(event) => { setLogin(event.currentTarget.value); setAuthError(''); }}/><PasswordInput label="Пароль" autoComplete="current-password" required withAsterisk value={password} onChange={(event) => { setPassword(event.currentTarget.value); setAuthError(''); }}/>{authError && <Alert color="red" role="alert">{authError}</Alert>}<Button type="submit" fullWidth>Войти</Button></Stack></form><Alert color="violet" title="Демонстрационные данные"><Text size="sm">Логин: <strong>{DEMO_LOGIN}</strong><br/>Пароль: <strong>{DEMO_PASSWORD}</strong></Text></Alert><Text size="sm" c="dimmed">Это учебная имитация входа. Она не защищает данные и не использует сервер.</Text></Stack></Card></Container>;

  return <div className="app-frame">
    <aside className="sidebar" aria-label="Главная навигация">
      <a className="brand-link" href="#main" aria-label="Искра — к началу"><SparkMark className="brand-mark"/><span className="brand-name">Искра</span></a>
      <div className="side-divider" />
      <nav className="side-nav" aria-label="Разделы">
        <button className={`nav-item${activeTab === 'ideas' ? ' is-active' : ''}`} type="button" onClick={() => setActiveTab('ideas')} aria-current={activeTab === 'ideas' ? 'page' : undefined} title="Мои идеи"><Icon name="ideas"/><span>Мои идеи</span></button>
        <button className={`nav-item${activeTab === 'inspiration' ? ' is-active' : ''}`} type="button" onClick={() => setActiveTab('inspiration')} aria-current={activeTab === 'inspiration' ? 'page' : undefined} title="Вдохновение"><Icon name="inspiration"/><span>Вдохновение</span></button>
      </nav>
      <div className="sidebar-bottom"><div className="side-note"><SparkMark/><span>МЫСЛЬ<br/>НАЧИНАЕТСЯ<br/>С ИСКРЫ</span></div><button className="nav-item exit-item" type="button" onClick={signOut} title="Выйти"><Icon name="exit"/><span>Выйти</span></button></div>
    </aside>
    <main id="main" className="main-content">
      <header className="topbar"><div className="breadcrumb"><span>ЛИЧНОЕ ПРОСТРАНСТВО</span><i>/</i><b>{activeTab === 'ideas' ? 'МОИ ИДЕИ' : 'ВДОХНОВЕНИЕ'}</b></div><div className="topbar-mark"><span>SPARK STUDIO</span><SparkMark/></div></header>
      {storageError && <Alert color="red" title="Проблема с хранением" role="alert" mb="md">{storageError}</Alert>}
      {notice && <Notification data-kind={notice.color === 'green' ? 'success' : 'info'} color={notice.color} onClose={() => setNotice(null)} closeButtonProps={{ 'aria-label': 'Закрыть сообщение' }} role="status" mb="md">{notice.message}</Notification>}
      {activeTab === 'ideas' ? <>
        <section className="hero-panel" aria-labelledby="hero-title"><div className="hero-copy"><Text className="hero-eyebrow"><span/>ТВОЁ ПРОСТРАНСТВО ИДЕЙ</Text><Title id="hero-title" order={1} className="hero-title">Поймай мысль,<br/><em>пока она здесь.</em></Title><Text className="hero-description">Идеи не должны теряться. Сохраняй их здесь и возвращайся к ним, когда придёт вдохновение.</Text><Button className="hero-button primary-cta" onClick={openForm} disabled={Boolean(initial.error)}>Добавить идею <Icon name="plus"/></Button><span className="hero-edition">№ 01 <b>—</b> ЗАПИСЫВАЙ СРАЗУ</span></div><HeroArtwork/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/></section>
        <section className="ideas-section" aria-labelledby="ideas-heading"><div className="ideas-toolbar"><div><Text className="section-overline">ТВОЯ КОЛЛЕКЦИЯ</Text><div className="section-heading-line"><Title order={2} id="ideas-heading" className="list-title">Мои идеи</Title><span className="ideas-count">{String(ideas.length).padStart(2, '0')}</span></div></div><Button className="add-button primary-cta" onClick={openForm} disabled={Boolean(initial.error)}><Icon name="plus"/> Добавить идею</Button></div>
          {ideas.length === 0 ? <Card className="empty-card"><div className="empty-art-wrap"><EmptyArtwork/></div><div className="empty-copy"><Text className="section-overline">ПЕРВАЯ СТРАНИЦА</Text><Title order={3}>У каждой большой идеи есть момент рождения.</Title><Text c="dimmed">Запиши первую мысль, даже если она ещё не сложилась в план.</Text><Button className="primary-cta" onClick={openForm} disabled={Boolean(initial.error)}>Добавить первую идею <Icon name="plus"/></Button></div></Card> : <div className="ideas-grid">{ideas.map((idea) => <IdeaCard key={idea.id} idea={idea} onStatusChange={changeStatus}/>)}</div>}
        </section>
      </> : <section className="inspiration-page"><div className="inspiration-head"><Text className="hero-eyebrow"><span/>ВТОРОЙ ВЗГЛЯД</Text><Title order={2} className="inspiration-title">Поймай <em>вдохновение</em></Title><Text className="intro">Иногда старые идеи заслуживают второго шанса.</Text><div className="inspiration-action-wrap"><Button className="inspiration-action primary-cta" onClick={() => { setInspirationPulse((pulse) => pulse + 1); inspire(); }}>{selectedIdea ? 'Показать ещё идею' : 'Вдохнови меня'} <Icon name="bulb"/></Button><span key={inspirationPulse} className="inspiration-sparks" aria-hidden="true"><Icon name="inspiration"/><Icon name="inspiration"/><Icon name="inspiration"/><Icon name="inspiration"/><Icon name="inspiration"/></span></div><InspirationArtwork/></div>{ideas.length === 0 ? <Card className="empty-card"><EmptyArtwork/><div><Title order={3}>Вдохновение начинается с первой идеи</Title><Text c="dimmed">Сохраните хотя бы одну мысль, чтобы вернуться к ней здесь.</Text><Button className="primary-cta" onClick={() => { setActiveTab('ideas'); openForm(); }} disabled={Boolean(initial.error)}>Добавить первую идею <Icon name="plus"/></Button></div></Card> : <div className="inspiration-result" aria-live="polite" aria-atomic="true">{selectedIdea && <IdeaCard idea={selectedIdea} featured/>}</div>}</section>}
    </main>
    <Modal opened={adding} onClose={() => setAdding(false)} title="Добавить идею" centered closeButtonProps={{ 'aria-label': 'Закрыть форму' }}><form onSubmit={addIdea} noValidate><Stack><TextInput label="Название" placeholder="Что пришло вам в голову?" withAsterisk required data-autofocus ref={titleRef} value={title} error={titleError} onChange={(event) => { setTitle(event.currentTarget.value); setTitleError(''); }}/><Textarea label="Описание" description="Необязательно" placeholder="Добавьте детали, если хотите" autosize minRows={3} maxRows={8} value={description} onChange={(event) => setDescription(event.currentTarget.value)}/>{formError && <Alert color="red" role="alert">{formError}</Alert>}<Group justify="flex-end" className="form-actions"><Button variant="default" onClick={() => setAdding(false)}>Отмена</Button><Button type="submit">Сохранить</Button></Group></Stack></form></Modal>
  </div>;
}
