import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, usePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import { sections } from './data/content';
import './App.css';

/* ============================================================
   横向导航上下文：控制滑动方向 + 当前段
   ============================================================ */
const NavContext = createContext({
  activeId: sections[0].id,
  activeIndex: 0,
  goTo: () => {},
  direction: 1,
});

export const useNav = () => useContext(NavContext);

/* 顶部滚动进度条 — 改为"页面段进度条"(横向) */
function SegmentProgress({ index }) {
  return (
    <div className="segment-progress" aria-hidden="true">
      {sections.map((s, i) => (
        <span key={s.id} className={`segment-progress__item ${i <= index ? 'is-active' : ''}`} />
      ))}
    </div>
  );
}

/* 单个页面段的包装：自带入场方向(左/右) */
function SlideWrapper({ children, direction, index }) {
  const [isPresent, safeToRemove] = usePresence();
  return (
    <motion.div
      className="page-slide"
      key={`${index}`}
      initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: isPresent ? 'auto' : 'none' }}
      onAnimationComplete={() => { if (!isPresent) safeToRemove(); }}
    >
      {children}
    </motion.div>
  );
}

// 按用户需求：导航 3 项 → 页面 3 页
//   0. 首页 (Hero)
//   1. 作品合集 (Projects)
//   2. 个人简历 (About)
const pages = [
  { id: 'top', comp: <Hero key="hero" /> },
  { id: 'work', comp: <Projects key="work" /> },
  { id: 'about', comp: <About key="about" /> },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const trackRef = useRef(null);

  const activeId = sections[activeIndex]?.id ?? sections[0].id;

  const goTo = useCallback((id) => {
    const idx = sections.findIndex((s) => s.id === id);
    if (idx === -1 || idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  }, [activeIndex]);

  /* ============================================================
     按用户需求：鼠标上下滑动时 不再让导航页三个模块跳转
     —— 已完全移除基于 wheel/键盘/触摸手势的切换
        仅保留导航栏点击 或 组件内部调用 goTo() 才能切页
     ============================================================ */

  const ctx = useMemo(() => ({
    activeId,
    activeIndex,
    goTo,
    direction,
  }), [activeId, activeIndex, goTo, direction]);

  return (
    <NavContext.Provider value={ctx}>
      <SegmentProgress index={activeIndex} />
      <Navbar />
      <main className="page-track" ref={trackRef}>
        <AnimatePresence initial={false} custom={direction}>
          {pages
            .map((p, i) => [p, i])
            .filter(([, i]) => i === activeIndex)
            .map(([p, i]) => (
              <SlideWrapper
                key={p.id}
                index={activeIndex}
                direction={direction}
              >
                {p.comp}
              </SlideWrapper>
            ))}
        </AnimatePresence>
      </main>

      {/* 侧边页码指示器（3 项） */}
      <div className="side-pager">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`side-pager__item ${i === activeIndex ? 'is-active' : ''}`}
            onClick={() => goTo(s.id)}
            title={`跳转到 ${s.label}`}
          >
            <span className="side-pager__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="side-pager__line" />
          </button>
        ))}
      </div>

      {/* 底部段说明(左下) */}
      <motion.div
        className="bottom-seg"
        key={activeIndex}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="bottom-seg__num">
          {String(activeIndex + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
        </span>
        <span className="bottom-seg__label">{sections[activeIndex].title}</span>
      </motion.div>
    </NavContext.Provider>
  );
}
