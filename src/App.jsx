
import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard, Users, Radio, Gift, Coins, ShieldCheck,
  Search, Menu, ArrowUpRight, History, X, LogOut,
  LockKeyhole, Mail, Eye, EyeOff, RefreshCw
} from 'lucide-react';
import { supabase } from './supabase';
import './style.css';

const SITE_URL = 'https://shizostar.github.io/twadde-admin/';

const navigation = [
  { title: 'Главная', icon: LayoutDashboard },
  { title: 'Пользователи', icon: Users },
  { title: 'Сообщества', icon: Radio },
  { title: 'Подарки', icon: Gift },
  { title: 'Twads', icon: Coins },
  { title: 'Администраторы', icon: ShieldCheck },
  { title: 'Журнал действий', icon: History }
];

function LoginScreen({ onLogin, onRecovery, loading, error, message }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-shell">
      <form className="login-card" onSubmit={(event) => {
        event.preventDefault();
        onLogin(email.trim(), password);
      }}>
        <div className="login-brand">
          <div className="brand-icon">T</div>
          <span>twadde<span className="brand-light"> admin</span></span>
        </div>

        <div className="login-lock">
          <LockKeyhole size={25} />
        </div>

        <div className="login-heading">
          <div className="eyebrow">ЗАЩИЩЁННЫЙ ДОСТУП</div>
          <h1>Вход в панель</h1>
          <p>Войдите в аккаунт Twadde с правами администратора.</p>
        </div>

        <label className="login-label">Электронная почта</label>
        <div className="login-input-wrap">
          <Mail size={18} />
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            autoComplete="username"
            required
          />
        </div>

        <label className="login-label">Пароль</label>
        <div className="login-input-wrap">
          <LockKeyhole size={18} />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Введите пароль"
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Показать или скрыть пароль"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && <div className="login-error">{error}</div>}
        {message && <div className="login-security">{message}</div>}

        <button className="login-submit" type="submit" disabled={loading}>
          {loading ? 'Проверяем доступ...' : 'Войти в Twadde Admin'}
        </button>

        <button
          type="button"
          className="login-security"
          onClick={() => onRecovery(email.trim())}
          disabled={loading}
          style={{
            width: '100%',
            border: 0,
            background: 'transparent',
            cursor: 'pointer'
          }}
        >
          Забыли пароль? Восстановить
        </button>

        <div className="login-security">
          <LockKeyhole size={14} />
          Доступ только для уполномоченных аккаунтов
        </div>
      </form>
    </div>
  );
}

function RecoveryScreen({ onSave, loading, error }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div className="login-shell">
      <form className="login-card" onSubmit={(event) => {
        event.preventDefault();
        if (password !== confirmPassword) return;
        onSave(password);
      }}>
        <div className="login-brand">
          <div className="brand-icon">T</div>
          <span>twadde<span className="brand-light"> admin</span></span>
        </div>

        <div className="login-lock">
          <LockKeyhole size={25} />
        </div>

        <div className="login-heading">
          <div className="eyebrow">ВОССТАНОВЛЕНИЕ ДОСТУПА</div>
          <h1>Новый пароль</h1>
          <p>Придумайте новый пароль для своего аккаунта Twadde.</p>
        </div>

        <label className="login-label">Новый пароль</label>
        <div className="login-input-wrap">
          <LockKeyhole size={18} />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            placeholder="Минимум 8 символов"
            autoComplete="new-password"
            required
          />
        </div>

        <label className="login-label">Повторите пароль</label>
        <div className="login-input-wrap">
          <LockKeyhole size={18} />
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            minLength={8}
            placeholder="Повторите новый пароль"
            autoComplete="new-password"
            required
          />
        </div>

        {password && confirmPassword && password !== confirmPassword && (
          <div className="login-error">Пароли не совпадают.</div>
        )}

        {error && <div className="login-error">{error}</div>}

        <button
          className="login-submit"
          type="submit"
          disabled={loading || password.length < 8 || password !== confirmPassword}
        >
          {loading ? 'Сохраняем...' : 'Установить пароль'}
        </button>
      </form>
    </div>
  );
}

function DataTable({ columns, rows, emptyText }) {
  if (!rows.length) {
    return <div className="table-empty">{emptyText}</div>;
  }

  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.user_id || row.id || index}>
              {columns.map(column => (
                <td key={column.key}>
                  {column.render
                    ? column.render(row)
                    : (row[column.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [accessDenied, setAccessDenied] = useState(false);
  const [role, setRole] = useState('');
  const [active, setActive] = useState('Главная');
  const [search, setSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [communities, setCommunities] = useState([]);
  const [stats, setStats] = useState({
    users: '—',
    communities: '—'
  });
  const [dataError, setDataError] = useState('');

  const loadData = useCallback(async () => {
    setDataError('');

    const [
      profilesResult,
      profilesCount,
      communitiesCount,
      communitiesResult
    ] = await Promise.all([
      supabase
        .from('profiles')
        .select('user_id, display_name, account_id, created_at')
        .order('created_at', { ascending: false })
        .limit(100),

      supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true }),

      supabase
        .from('conversations')
        .select('*', { count: 'exact', head: true }),

      supabase
        .from('conversations')
        .select('id, kind, title, username, is_public, created_at')
        .order('created_at', { ascending: false })
        .limit(100)
    ]);

    if (profilesResult.error) {
      setDataError(
        'Не удалось загрузить пользователей: ' +
        profilesResult.error.message
      );
    } else {
      setProfiles(profilesResult.data || []);
    }

    if (communitiesResult.error) {
      setCommunities([]);
    } else {
      setCommunities(communitiesResult.data || []);
    }

    setStats({
      users: profilesCount.error
        ? '—'
        : String(profilesCount.count ?? 0),

      communities: communitiesCount.error
        ? '—'
        : String(communitiesCount.count ?? 0)
    });
  }, []);

  const verifyAccess = useCallback(async (user) => {
    setChecking(true);
    setError('');
    setAccessDenied(false);

    const { data, error: roleError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .maybeSingle();

    if (roleError) {
      setError(
        'Не удалось проверить права доступа: ' +
        roleError.message
      );
      setAccessDenied(true);
      setChecking(false);
      return;
    }

    if (!data || !['developer', 'admin'].includes(data.role)) {
      setRole('');
      setAccessDenied(true);
      setChecking(false);
      return;
    }

    setRole(data.role);
    setAccessDenied(false);

    await loadData();
    setChecking(false);
  }, [loadData]);

  useEffect(() => {
    let activeEffect = true;

    const isRecoveryLink =
      new URLSearchParams(window.location.hash.slice(1))
        .get('type') === 'recovery';

    if (isRecoveryLink) {
      setRecoveryMode(true);
    }

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        if (!activeEffect) return;

        if (event === 'PASSWORD_RECOVERY') {
          setSession(currentSession);
          setRecoveryMode(true);
          setError('');
          setChecking(false);
        }

        if (event === 'SIGNED_OUT') {
          setSession(null);
          setRole('');
          setAccessDenied(false);
          setProfiles([]);
          setCommunities([]);
          setRecoveryMode(false);
        }
      }
    );

    const restoreSession = async () => {
      const { data, error: sessionError } =
        await supabase.auth.getSession();

      if (!activeEffect) return;

      if (sessionError) {
        setError(sessionError.message);
        setChecking(false);
        return;
      }

      if (data.session) {
        setSession(data.session);

        if (isRecoveryLink) {
          setRecoveryMode(true);
          setChecking(false);
        } else {
          await verifyAccess(data.session.user);
        }
      } else {
        setChecking(false);
      }
    };

    restoreSession();

    return () => {
      activeEffect = false;
      listener.subscription.unsubscribe();
    };
  }, [verifyAccess]);

  const handleLogin = async (email, password) => {
    setLoggingIn(true);
    setError('');
    setMessage('');

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (loginError) {
      setError('Ошибка входа. Проверьте почту и пароль.');
      setLoggingIn(false);
      return;
    }

    setSession(data.session);
    await verifyAccess(data.user);
    setLoggingIn(false);
  };

  const handleRecovery = async (email) => {
    setError('');
    setMessage('');

    if (!email) {
      setError('Сначала введите адрес электронной почты.');
      return;
    }

    const { error: recoveryError } =
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: SITE_URL
      });

    if (recoveryError) {
      setError(
        'Не удалось отправить письмо: ' +
        recoveryError.message
      );
      return;
    }

    setMessage('Письмо для восстановления отправлено. Проверьте почту.');
  };

  const handleSavePassword = async (password) => {
    setSavingPassword(true);
    setError('');

    const { data, error: updateError } =
      await supabase.auth.updateUser({ password });

    if (updateError) {
      setError(
        'Не удалось изменить пароль: ' +
        updateError.message
      );
      setSavingPassword(false);
      return;
    }

    setRecoveryMode(false);
    setMessage('Пароль успешно изменён.');

    if (data.user) {
      await verifyAccess(data.user);
    }

    setSavingPassword(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setRole('');
    setAccessDenied(false);
    setRecoveryMode(false);
    setActive('Главная');
  };

  const navigate = (section) => {
    setActive(section);
    setSearch('');
    setMobileMenuOpen(false);
  };

  const filteredProfiles = profiles.filter(profile => {
    const value =
      `${profile.display_name || ''} ` +
      `${profile.account_id || ''} ` +
      `${profile.user_id || ''}`;

    return value.toLowerCase().includes(search.toLowerCase());
  });

  if (recoveryMode) {
    return (
      <RecoveryScreen
        onSave={handleSavePassword}
        loading={savingPassword}
        error={error}
      />
    );
  }

  if (checking) {
    return (
      <div className="login-shell">
        <div className="login-card loading-card">
          <div className="brand-icon">T</div>
          <RefreshCw className="loading-spin" size={25} />
          <h2>Проверяем доступ</h2>
          <p>Подключаемся к защищённой панели Twadde.</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        onRecovery={handleRecovery}
        loading={loggingIn}
        error={error}
        message={message}
      />
    );
  }

  if (accessDenied) {
    return (
      <div className="login-shell">
        <div className="login-card denied-card">
          <div className="login-lock denied-lock">
            <ShieldCheck size={26} />
          </div>
          <div className="eyebrow">ДОСТУП ЗАПРЕЩЁН</div>
          <h1>Недостаточно прав</h1>
          <p>
            Этот аккаунт не имеет роли администратора
            или разработчика Twadde.
          </p>
          {error && <div className="login-error">{error}</div>}
          <button className="login-submit" onClick={handleLogout}>
            Выйти из аккаунта
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Закрыть меню"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>twadde<span className="brand-light"> admin</span></span>

          <button
            className="mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Закрыть меню"
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">УПРАВЛЕНИЕ</div>

        <nav>
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`nav-item ${active === item.title ? 'active' : ''}`}
                onClick={() => navigate(item.title)}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">T</div>

          <div className="admin-identity">
            <strong>
              {role === 'developer' ? 'Разработчик' : 'Администратор'}
            </strong>
            <small>Защищённый доступ</small>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
            title="Выйти"
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Открыть меню"
            >
              <Menu size={21} />
            </button>

            <span>TWADDE</span>
            <span>/</span>
            <strong>{active}</strong>
          </div>

          <div className="top-actions">
            <button
              className="icon-button"
              onClick={loadData}
              aria-label="Обновить данные"
            >
              <RefreshCw size={17} />
            </button>

            <div className="top-avatar">T</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">TWADDE ADMINISTRATION</div>
              <h1>
                {active === 'Главная' ? 'Панель управления' : active}
              </h1>
              <p>Управление экосистемой Twadde в одном месте.</p>
            </div>
          </div>

          {dataError && (
            <div className="data-warning">{dataError}</div>
          )}

          {active === 'Главная' ? (
            <>
              <div className="stats-grid">
                {[
                  { label: 'Пользователи', value: stats.users, icon: Users },
                  { label: 'Сообщества', value: stats.communities, icon: Radio },
                  { label: 'Подарки', value: '—', icon: Gift },
                  { label: 'Оборот Twads', value: '—', icon: Coins }
                ].map(item => {
                  const Icon = item.icon;

                  return (
                    <div className="stat-card" key={item.label}>
                      <div className="stat-top">
                        <span>{item.label}</span>
                        <div className="stat-icon">
                          <Icon size={20} />
                        </div>
                      </div>

                      <div className="stat-value">{item.value}</div>

                      <div className="stat-change">
                        <span>
                          {item.value === '—'
                            ? 'Нет данных'
                            : 'Данные Supabase'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="section-grid">
                <section className="panel users-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Последние пользователи</h2>
                      <p>Недавно зарегистрированные аккаунты</p>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => navigate('Пользователи')}
                    >
                      Все пользователи <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <DataTable
                    columns={[
                      { key: 'display_name', label: 'Имя' },
                      { key: 'account_id', label: 'ID аккаунта' },
                      {
                        key: 'created_at',
                        label: 'Регистрация',
                        render: row => row.created_at
                          ? new Date(row.created_at).toLocaleDateString('ru-RU')
                          : '—'
                      }
                    ]}
                    rows={profiles.slice(0, 5)}
                    emptyText="Пользователи пока не найдены."
                  />
                </section>

                <section className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Быстрый доступ</h2>
                      <p>Основные разделы управления</p>
                    </div>
                  </div>

                  {[
                    {
                      title: 'Пользователи',
                      subtitle: 'Аккаунты и управление',
                      icon: Users,
                      color: 'purple'
                    },
                    {
                      title: 'Сообщества',
                      subtitle: 'Каналы и группы',
                      icon: Radio,
                      color: 'blue'
                    },
                    {
                      title: 'Администраторы',
                      subtitle: 'Роли и разрешения',
                      icon: ShieldCheck,
                      color: 'pink'
                    }
                  ].map(item => {
                    const Icon = item.icon;

                    return (
                      <button
                        className="action-card"
                        key={item.title}
                        onClick={() => navigate(item.title)}
                      >
                        <div className={`action-icon ${item.color}`}>
                          <Icon size={20} />
                        </div>

                        <span>
                          <strong>{item.title}</strong>
                          <small>{item.subtitle}</small>
                        </span>

                        <ArrowUpRight size={17} />
                      </button>
                    );
                  })}
                </section>
              </div>
            </>
          ) : active === 'Пользователи' ? (
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Пользователи Twadde</h2>
                  <p>Загружено аккаунтов: {profiles.length}</p>
                </div>
              </div>

              <div className="table-search">
                <Search size={17} />
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Поиск по имени, ID или UUID"
                />
              </div>

              <DataTable
                columns={[
                  { key: 'display_name', label: 'Имя' },
                  { key: 'account_id', label: 'ID аккаунта' },
                  { key: 'user_id', label: 'UUID' },
                  {
                    key: 'created_at',
                    label: 'Дата регистрации',
                    render: row => row.created_at
                      ? new Date(row.created_at).toLocaleDateString('ru-RU')
                      : '—'
                  }
                ]}
                rows={filteredProfiles}
                emptyText="Пользователи не найдены."
              />
            </section>
          ) : active === 'Сообщества' ? (
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Каналы и группы</h2>
                  <p>Сообщества, доступные текущей роли</p>
                </div>
              </div>

              <DataTable
                columns={[
                  { key: 'title', label: 'Название' },
                  { key: 'kind', label: 'Тип' },
                  { key: 'username', label: 'Username' },
                  {
                    key: 'is_public',
                    label: 'Публичное',
                    render: row => row.is_public ? 'Да' : 'Нет'
                  }
                ]}
                rows={communities}
                emptyText="Нет доступных сообществ или отсутствует разрешение на их просмотр."
              />
            </section>
          ) : (
            <section className="panel empty-panel">
              <div className="empty-icon">
                {active === 'Подарки' && <Gift size={27} />}
                {active === 'Twads' && <Coins size={27} />}
                {active === 'Администраторы' && <ShieldCheck size={27} />}
                {active === 'Журнал действий' && <History size={27} />}
              </div>

              <h2>{active}</h2>

              <p>
                {active === 'Подарки' &&
                  'Управление подарками и коллекциями будет подключено следующим этапом.'}

                {active === 'Twads' &&
                  'Раздел экономики и операций Twads будет подключён следующим этапом.'}

                {active === 'Администраторы' &&
                  'Управление ролями будет подключено через защищённые серверные функции.'}

                {active === 'Журнал действий' &&
                  'Журнал действий появится после подключения системы аудита.'}
              </p>

              <span className="module-note">
                Раздел пока находится в разработке.
              </span>
            </section>
          )}

          <footer>
            © Twadde Admin <span>•</span> Панель управления
          </footer>
        </section>
      </main>
    </div>
  );
}
