import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Radio,
  Gift,
  Coins,
  ShieldCheck,
  Search,
  Bell,
  Menu,
  Activity,
  ArrowUpRight,
  UsersRound,
  History,
  Layers,
  X
} from 'lucide-react';
import './style.css';

const navigation = [
  { title: 'Главная', icon: LayoutDashboard },
  { title: 'Пользователи', icon: Users },
  { title: 'Сообщества', icon: Radio },
  { title: 'Подарки', icon: Gift },
  { title: 'Twads', icon: Coins },
  { title: 'Администраторы', icon: ShieldCheck },
  { title: 'Журнал действий', icon: History }
];

const emptyMessages = {
  'Пользователи': 'Пользователи пока не загружены.',
  'Сообщества': 'Сообщества пока не загружены.',
  'Подарки': 'Подарки пока не загружены.',
  'Twads': 'История операций пока не загружена.',
  'Администраторы': 'Список администраторов пока не загружен.',
  'Журнал действий': 'Записей в журнале пока нет.'
};

export default function App() {
  const [active, setActive] = useState('Главная');
  const [search, setSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (section) => {
    setActive(section);
    setSearch('');
    setMobileMenuOpen(false);
  };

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
          <span>
            twadde<span className="brand-light"> admin</span>
          </span>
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
          <div className="admin-avatar">A</div>
          <div>
            <strong>Администратор</strong>
            <small>Профиль управления</small>
          </div>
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
            <button className="icon-button" aria-label="Уведомления">
              <Bell size={19} />
            </button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">TWADDE ADMINISTRATION</div>
              <h1>
                {active === 'Главная' ? 'Панель управления' : active}
              </h1>
              <p>
                Управление экосистемой Twadde в одном месте.
              </p>
            </div>
          </div>

          {active === 'Главная' ? (
            <>
              <div className="stats-grid">
                {[
                  {
                    label: 'Пользователи',
                    icon: Users
                  },
                  {
                    label: 'Сообщества',
                    icon: Radio
                  },
                  {
                    label: 'Подарки',
                    icon: Gift
                  },
                  {
                    label: 'Оборот Twads',
                    icon: Coins
                  }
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
                      <div className="stat-value">—</div>
                      <div className="stat-change">
                        <span>Нет данных</span>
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
                      Все пользователи
                      <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="empty-state">
                    <div className="empty-icon">
                      <Users size={25} />
                    </div>
                    <h3>Пока нет пользователей</h3>
                    <p>
                      Здесь появятся реальные аккаунты после подключения данных.
                    </p>
                  </div>
                </section>

                <section className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Быстрый доступ</h2>
                      <p>Основные разделы управления</p>
                    </div>
                  </div>

                  <button
                    className="action-card"
                    onClick={() => navigate('Пользователи')}
                  >
                    <div className="action-icon purple">
                      <Users size={20} />
                    </div>
                    <span>
                      <strong>Пользователи</strong>
                      <small>Аккаунты и управление</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    className="action-card"
                    onClick={() => navigate('Сообщества')}
                  >
                    <div className="action-icon blue">
                      <Radio size={20} />
                    </div>
                    <span>
                      <strong>Сообщества</strong>
                      <small>Каналы и группы</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    className="action-card"
                    onClick={() => navigate('Администраторы')}
                  >
                    <div className="action-icon pink">
                      <ShieldCheck size={20} />
                    </div>
                    <span>
                      <strong>Администраторы</strong>
                      <small>Роли и разрешения</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>
                </section>
              </div>
            </>
          ) : active === 'Сообщества' ? (
            <div className="section-grid community-grid">
              <button
                className="panel module-card"
                onClick={() => setSearch('Каналы')}
              >
                <div className="module-icon purple">
                  <Radio size={25} />
                </div>
                <h2>Каналы</h2>
                <p>Управление каналами Twadde</p>
                <ArrowUpRight size={18} />
              </button>

              <button
                className="panel module-card"
                onClick={() => setSearch('Группы')}
              >
                <div className="module-icon blue">
                  <UsersRound size={25} />
                </div>
                <h2>Группы</h2>
                <p>Управление групповыми чатами</p>
                <ArrowUpRight size={18} />
              </button>
            </div>
          ) : (
            <section className="panel empty-panel">
              <div className="empty-icon">
                {active === 'Пользователи' && <Users size={27} />}
                {active === 'Подарки' && <Gift size={27} />}
                {active === 'Twads' && <Coins size={27} />}
                {active === 'Администраторы' && <ShieldCheck size={27} />}
                {active === 'Журнал действий' && <History size={27} />}
              </div>

              <h2>{active}</h2>

              <p>
                {emptyMessages[active]}
              </p>

              <span className="module-note">
                Раздел подготовлен к подключению реальных данных.
              </span>
            </section>
          )}

          <footer>
            © Twadde Admin
            <span>•</span>
            Панель управления
          </footer>
        </section>
      </main>
    </div>
  );
                }
