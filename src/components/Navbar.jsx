import { motion } from 'framer-motion';
import { profile, sections } from '../data/content';
import { useNav } from '../App';
import './Navbar.css';

const ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { activeId, goTo, activeIndex } = useNav();

  const handleClick = (e, id) => {
    e.preventDefault();
    goTo(id);
  };

  // 首页 vs 其他段的浅深色切换(保留用于未来扩展)
  const darkPage = activeIndex === 0;

  return (
    <motion.header
      className={`nav nav--enhanced ${darkPage ? 'nav--dark' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease, delay: 0.2 }}
    >
      <div className="container nav__inner">
        <a
          href="#top"
          className="nav__brand"
          onClick={(e) => handleClick(e, 'top')}
        >
          <span className="nav__brand-mark">{profile.brand}</span>
          <span className="nav__brand-name">
            {profile.name}
            <em>{profile.nameZh} · {profile.rolesZh}</em>
          </span>
        </a>

        {/* 导航链接：仅 3 项（首页 / 作品合集 / 个人简历） */}
        <nav className="nav__links">
          {sections.map((s) => {
            const isActive = s.id === activeId;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`nav__link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleClick(e, s.id)}
              >
                <span className="nav__link-en">{s.en}</span>
                <span className="nav__link-zh">{s.label}</span>
              </a>
            );
          })}
        </nav>

        {/* 按用户需求：移除右侧"联系合作"CTA 按钮 */}
      </div>
    </motion.header>
  );
}
