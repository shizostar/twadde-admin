
import React, { useState } from 'react';
import {
  LayoutDashboard, Users, Radio, Gift, Coins,
  ShieldCheck, Settings, Search, Bell, Menu,
  TrendingUp, UserPlus, Activity, ArrowUpRight
} from 'lucide-react';
import './style.css';

const navigation = [
  { title: 'Главная', icon: LayoutDashboard },
  { title: 'Пользователи', icon: Users },
  { title: 'Каналы', icon: Radio },
  { title: 'Подарки', icon: Gift },
  { title: 'Twads', icon: Coins },
  { title: 'Администраторы', icon: ShieldCheck },
  { title: 'Настройки', icon: Settings }
];

const stats = [
  { label: 'Всего пользователей', value: '12 840', change: '+12,8%', icon: Users },
  { label: 'Активные сегодня', value: '3 294', change: '+8,2%', icon: Activity },
  { label: 'Всего каналов', value: '486', change: '+5,4%', icon: Radio },
  { label: 'Оборот Twads', value: '284 500', change: '+18,6%', icon: Coins }
];

const users = [
  { name: 'Alexander Morgan', username: '@alexm', status: 'Активен', date: '13 дек. 2026' },
  { name: 'Sofia Williams', username: '@sofia_w', status: 'Активен', date: '12 дек. 2026' },
  { name: 'Daniel Smith', username: '@dan_smith', status: 'Заблокирован', date: '11 дек. 2026' },
  { name: 'Emma Johnson', username: '@emma_j', status: 'Активен', date: '10 дек. 2026' }
];

export default function App() {
  const [active, setActive] = useState('Главная');
  const [search, setSearch] = useState('');

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>twadde<span className="brand-light"> admin</span></span>
        </div>

        <div className="nav-label">МЕНЮ</div>
        <nav>
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                className={`nav-item ${active === item.title ? 'active' : ''}`}
                onClick={() => setActive(item.title)}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Главный админ</strong>
            <small>Super Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <span>TWADDE</span>
            <span>/</span>
            <strong>{active}</strong>
          </div>
          <div className="top-actions">
            <div className="online"><span /> Система активна</div>
            <button className="icon-button"><Bell size={19} /></button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">ПАНЕЛЬ УПРАВЛЕНИЯ</div>
              <h1>{active === 'Главная' ? 'Добро пожаловать!' : active}</h1>
              <p>Управление экосистемой Twadde в одном месте.</p>
            </div>
            <div className="date-label">13 декабря 2026</div>
          </div>

          {active === 'Главная' ? (
            <>
              <div className="stats-grid">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div className="stat-card" key={stat.label}>
                      <div className="stat-top">
                        <span>{stat.label}</span>
                        <div className="stat-icon"><Icon size={20} /></div>
                      </div>
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-change">
                        <TrendingUp size={14} /> {stat.change}
                        <span> за месяц</span>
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
                    <button className="text-button" onClick={() => setActive('Пользователи')}>
                      Все пользователи <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="search-box">
                    <Search size={17} />
                    <input
                      placeholder="Поиск пользователей..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>

                  <div className="user-list">
                    {users.filter(user =>
                      `${user.name} ${user.username}`.toLowerCase().includes(search.toLowerCase())
                    ).map((user, index) => (
                      <div className="user-row" key={user.username}>
                        <div className={`user-avatar avatar-${index}`}>{user.name[0]}</div>
                        <div className="user-info">
                          <strong>{user.name}</strong>
                          <span>{user.username}</span>
                        </div>
                        <span className={`status ${user.status === 'Активен' ? 'status-active' : 'status-blocked'}`}>
                          {user.status}
                        </span>
                        <span className="user-date">{user.date}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Быстрые действия</h2>
                      <p>Управление платформой</p>
                    </div>
                  </div>
                  <button className="action-card" onClick={() => setActive('Пользователи')}>
                    <div className="action-icon purple"><Users size={20} /></div>
                    <span><strong>Пользователи</strong><small>Аккаунты и блокировки</small></span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button className="action-card" onClick={() => setActive('Подарки')}>
                    <div className="action-icon pink"><Gift size={20} /></div>
                    <span><strong>Подарки</strong><small>Каталог и маркетплейс</small></span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button className="action-card" onClick={() => setActive('Администраторы')}>
                    <div className="action-icon blue"><ShieldCheck size={20} /></div>
                    <span><strong>Доступы</strong><small>Роли и разрешения</small></span>
                    <ArrowUpRight size={17} />
                  </button>
                </section>
              </div>
            </>
          ) : (
            <section className="panel empty-panel">
              <div className="empty-icon"><Settings size={28} /></div>
              <h2>{active}</h2>
              <p>Раздел создан. Следующим шагом добавим сюда инструменты управления.</p>
            </section>
          )}

          <footer>© 2026 Twadde Admin <span>•</span> Панель управления</footer>
        </section>
      </main>
    </div>
  );
}
