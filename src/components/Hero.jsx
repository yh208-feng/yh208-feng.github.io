import { motion } from 'framer-motion';
import ParticleField from './ParticleField';
import { profile, toolstack } from '../data/content';
import { useNav } from '../App';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];

const stagger = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
};

const lineUp = {
  initial: { y: '110%' },
  animate: { y: 0, transition: { duration: 1, ease } },
};

export default function Hero() {
  const { goTo } = useNav();

  const click = (e, id) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <section className="hero" id="top">
      {/* 段内滚动容器 —— 内容超出时内部滚动 */}
      <div className="scroll-y hero__scroller">
        {/* 背景层 */}
        <div className="hero__bg" aria-hidden="true">
          <img src="/hero-bg.jpg" alt="" className="hero__bg-img" />
          <div className="hero__bg-gradient" />
          <div className="hero__bg-grid" />
          <ParticleField className="hero__particles" />
          <div className="hero__bg-vignette" />
        </div>

        {/* 顶部信息栏 */}
        <motion.div
          className="hero__topbar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <span className="hero__topbar-item">
            <i className="hero__topbar-dot" /> 工作地点 · {profile.location}
          </span>
          <span className="hero__topbar-sep" />
          <span className="hero__topbar-item hero__topbar-item--avail">
            {profile.availability}
          </span>
        </motion.div>

        <div className="container hero__inner">
          <motion.div
            className="hero__content"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            <motion.div className="hero__eyebrow" variants={lineUp}>
              <span className="hero__eyebrow-line" />
              {profile.rolesZh}
            </motion.div>

            <h1 className="hero__title">
              <span className="hero__title-line">
                <motion.span variants={lineUp} className="hero__title-text">
                  {profile.heroLine1}
                </motion.span>
              </span>
              <span className="hero__title-line">
                <motion.span
                  variants={lineUp}
                  className="hero__title-text hero__title-text--accent"
                >
                  {profile.heroLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p className="hero__statement" variants={lineUp}>
              {profile.heroStatement}
            </motion.p>

            <motion.div className="hero__actions" variants={lineUp}>
              <a
                href="#work"
                onClick={(e) => click(e, 'work')}
                className="btn btn--light hero__btn-primary"
              >
                浏览作品集
                <span className="hero__btn-arrow">→</span>
              </a>
              <a
                href="#about"
                onClick={(e) => click(e, 'about')}
                className="btn btn--outline-light"
              >
                查看个人简历
              </a>
            </motion.div>
          </motion.div>

          {/* 右侧数据列 */}
          <motion.aside
            className="hero__rail"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1 }}
          >
            <div className="hero__rail-item">
              <span className="hero__rail-k">专业方向</span>
              <span className="hero__rail-v">建模 · 绑骨</span>
            </div>
            <div className="hero__rail-item">
              <span className="hero__rail-k">所在城市</span>
              <span className="hero__rail-v">广州</span>
            </div>
            <div className="hero__rail-item">
              <span className="hero__rail-k">合作状态</span>
              <span className="hero__rail-v hero__rail-v--live">
                <i /> 开放接单中
              </span>
            </div>
          </motion.aside>
        </div>

        {/* 底部工具栈跑马灯 */}
        <motion.div
          className="hero__marquee"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="hero__marquee-label">使用软件</div>
          <div className="hero__marquee-track">
            <div className="hero__marquee-strip">
              {[...toolstack, ...toolstack].map((t, i) => (
                <span key={i} className="hero__marquee-item">
                  {t}
                  <i className="hero__marquee-dot" />
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 滚动/滑入下一页提示 */}
        <motion.button
          type="button"
          onClick={(e) => click(e, 'about')}
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <span className="hero__scroll-text">滑动进入</span>
          <span className="hero__scroll-line" />
          <span className="hero__scroll-arrow">→</span>
        </motion.button>
      </div>
    </section>
  );
}
