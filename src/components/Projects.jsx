import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import ParticleField from './ParticleField';
import { projects } from '../data/content';
import { useNav } from '../App';
import './Projects.css';

const ease = [0.22, 1, 0.36, 1];

export default function Projects() {
  const { goTo } = useNav();
  const click = (e, id) => {
    e.preventDefault();
    goTo(id);
  };

  // 当前点击的作品
  //  - cover 作为整页背景大图
  //  - 整个对象用于：在「精选的6个代表作品」描述文字下面弹出视频播放区
  const [activeProject, setActiveProject] = useState(null);
  const videoRef = useRef(null);

  // 当前 active 作品在 projects 数组中的 index（用于上/下切换）
  const activeIndex = activeProject
    ? projects.findIndex((p) => p.id === activeProject.id)
    : -1;

  // 在视频弹层内部切换作品：
  //  · 点击"下一个"：最后一个作品 → 回到第一个（循环）
  //  · 点击"上一个"：第一个作品 → 跳到最后一个
  const gotoNeighbor = (dir) => {
    if (activeIndex < 0) return;
    const n = projects.length;
    const next = (activeIndex + dir + n) % n;
    setActiveProject(projects[next]);
  };

  // 每次切换作品时：有 src 就自动播放，没有 src 就保持 poster
  useEffect(() => {
    if (videoRef.current && activeProject?.video?.src) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeProject]);

  // 作品面板展开时隐藏 App 层的页码器与底部段落标，避免浮动元素遮挡面板。
  useEffect(() => {
    document.body.classList.toggle('projects-panel-open', Boolean(activeProject));
    return () => document.body.classList.remove('projects-panel-open');
  }, [activeProject]);

  // 视频弹层打开时的全局键盘快捷键：
  //  · 空格：播放/暂停当前视频（并阻止页面滚动）
  //  · ← / →：切换上一个/下一个作品
  //  · Esc：关闭视频弹层
  useEffect(() => {
    if (!activeProject) return;

    const onKey = (e) => {
      // 避免在输入框里打字时误触发
      const target = e.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        const v = videoRef.current;
        if (!v) return;
        if (!v.src && !v.currentSrc) return;
        if (v.paused || v.ended) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        gotoNeighbor(-1);
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        gotoNeighbor(1);
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, activeIndex]);

  return (
    <section className="section projects projects--galaxy" id="work">
      {/* 浅蓝渐变 + 星光粒子（粒子从底部向上缓慢浮动） */}
      <div className="projects__bg">
        <ParticleField
          density={0.00012}
          variant="starup"
          className="projects__particles"
        />
      </div>

      {/* 点击作品后：被选中的作品图片作为整页背景
          使用 AnimatePresence 做切换时的淡入淡出 */}
      <AnimatePresence initial={false}>
        {activeProject?.cover && (
          <motion.div
            className="projects__cover-bg"
            key={activeProject.cover}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <img src={activeProject.cover} alt="" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
      {/* 背景大图上面覆盖一层浅蓝渐变蒙版，保证标题/文字可见 */}
      <div className="projects__cover-mask" aria-hidden="true" />

      <div className="scroll-y projects__scroller">
        <div className="container projects__inner">
          {/* 1. 删除所有“作品档案”文字与前置数字序号（section-head 整块移除） */}

          <div className="projects__intro">
            <h2 className="projects__title">
              把每一个 <span className="projects__accent">角色</span>
              <br />都做成会被记住的 <span className="projects__accent">故事</span>。
            </h2>
            <p className="projects__desc">
              精选的 12 个代表作品，涵盖实时游戏角色、影视级数字人与短片角色绑定。
            </p>
            {/* 首页“3D模型绑骨”同款胶囊提示：左侧小圆点 + 蓝色发光 + pulse 呼吸动画 */}
            <div className="hero__rail-v hero__rail-v--live projects__live-hint">
              <i /> 点击图片打开视频与介绍
            </div>
          </div>

          {/* 点击作品图像后：在上面这列文字（描述）下面自然展开视频播放区
               · 首次/切换不再整块重新挂载，切换作品时内部 crossfade 平滑过渡
               · 用 height 从 0 向上展开，代替突兀的 scale 缩放弹入 */}
          <motion.div
            className="projects__video-wrap"
            key="video-wrap"
            animate={{
              height: activeProject ? 'auto' : 0,
              opacity: activeProject ? 1 : 0,
              marginBottom: activeProject ? 32 : 0,
            }}
            initial={false}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="projects__video-pop">
              {/* 手机端专用 sticky 工具条：关闭按钮始终在面板顶部，避免滚动到视频末尾才能关闭 */}
              {activeProject && (
                <div className="projects__video-mobilebar">
                  <span className="projects__video-mobilebar-count">
                    作品 {activeIndex + 1} / {projects.length}
                  </span>
                  <button
                    type="button"
                    className="projects__video-close projects__video-close--mobile"
                    onClick={() => setActiveProject(null)}
                    aria-label="关闭作品详情面板"
                  >
                    <span>关闭</span>
                    <span aria-hidden="true">✕</span>
                  </button>
                </div>
              )}

              {/* 顶部：mini 缩略图条：点击任一小图直接切到对应作品（不关闭视频，直接在弹层里切） */}
              <div className="projects__video-thumbs" role="tablist" aria-label="作品切换缩略图列表">
                {projects.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === i}
                    className={
                      'projects__video-thumbs-item' +
                      (activeIndex === i ? ' is-active' : '')
                    }
                    onClick={() => setActiveProject(p)}
                    title={p.title}
                  >
                    <img src={p.cover} alt={p.title} />
                  </button>
                ))}
              </div>

              {/* 弹层内部：左文字介绍 + 右视频框 + 左右切换按钮（悬浮在两侧） */}
              <div className="projects__video-pop-stage">
                {/* 左：上一个作品 */}
                <button
                  type="button"
                  className="projects__video-nav projects__video-nav--prev"
                  onClick={() => gotoNeighbor(-1)}
                  aria-label="上一个作品"
                >
                  <span className="projects__video-nav-arrow" aria-hidden="true">‹</span>
                </button>

                {/* 左：文字介绍框架（与视频同步淡入淡出） */}
                <AnimatePresence initial={false} mode="wait">
                  {activeProject && (
                    <motion.aside
                      className="projects__video-info"
                      key={activeProject.id + '-info'}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <div className="projects__video-info-row">
                        <span className="projects__video-info-k">项目类型</span>
                        <span className="projects__video-info-v">{activeProject.type}</span>
                      </div>
                      <div className="projects__video-info-row">
                        <span className="projects__video-info-k">我的职责</span>
                        <span className="projects__video-info-v">{activeProject.role}</span>
                      </div>
                      <div className="projects__video-info-row">
                        <span className="projects__video-info-k">项目来源</span>
                        <span className="projects__video-info-v">{activeProject.client}</span>
                      </div>
                      <div className="projects__video-info-tags">
                        {activeProject.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="projects__video-info-summary">{activeProject.summary}</div>
                    </motion.aside>
                  )}
                </AnimatePresence>

                <div className="projects__video-pop-box">
                  {/* 切换作品：视频区内部 crossfade，避免突兀的"黑屏闪一下" */}
                  <AnimatePresence initial={false} mode="wait">
                    {activeProject && (
                      <motion.div
                        className="projects__video-inner"
                        key={activeProject.id + '-video'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                      >
                        <video
                          ref={videoRef}
                          className="projects__video-player"
                          poster={activeProject.video?.poster || activeProject.cover}
                          controls
                          playsInline
                          preload="metadata"
                        >
                          {activeProject.video?.src && (
                            <source src={activeProject.video.src} type="video/mp4" />
                          )}
                          您的浏览器不支持 HTML5 视频播放。
                        </video>
                        {!activeProject.video?.src && (
                          <div className="projects__video-placeholder">
                            <img
                              src={activeProject.cover}
                              alt={activeProject.title}
                            />
                            <div className="projects__video-placeholder-tip">
                              <span className="projects__video-placeholder-icon" />
                              <span>该作品视频素材待配置（当前展示预览图）</span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 右：下一个作品 + 关闭按钮（上下排列） */}
                <div className="projects__video-right-col">
                  <button
                    type="button"
                    className="projects__video-nav projects__video-nav--next"
                    onClick={() => gotoNeighbor(+1)}
                    aria-label="下一个作品"
                  >
                    <span className="projects__video-nav-arrow" aria-hidden="true">›</span>
                  </button>
                  <button
                    type="button"
                    className="projects__video-close"
                    onClick={() => setActiveProject(null)}
                    aria-label="关闭视频"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="projects__video-pop-head">
                {/* 切换作品时：标题 crossfade 淡入淡出，而不是整块重载 */}
                <AnimatePresence initial={false} mode="wait">
                  {activeProject && (
                    <motion.div
                      key={activeProject.id + '-head'}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <span className="projects__video-k">
                        正在播放 ·{' '}
                        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {activeIndex + 1} / {projects.length}
                        </span>
                      </span>
                      <h3 className="projects__video-title">{activeProject.title}</h3>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 最底行：快捷键提示（与整体蓝白毛玻璃风格统一） */}
              <div className="projects__video-hints" aria-label="快捷键提示">
                <div className="projects__video-hints-item">
                  <kbd>空格</kbd>
                  <span>播放 / 暂停</span>
                </div>
                <div className="projects__video-hints-item">
                  <kbd>Esc</kbd>
                  <span>退出</span>
                </div>
                <div className="projects__video-hints-item">
                  <kbd>←</kbd>
                  <kbd>→</kbd>
                  <span>切换作品</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. 作品缩略图整体布局放置页面下半区域 */}
          <div className="projects__grid projects__grid--lower">
            {projects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onCoverClick={() => setActiveProject(p)}
              />
            ))}
          </div>

          <div className="projects__footer">
            <a
              href="#about"
              onClick={(e) => click(e, 'about')}
              className="btn btn--primary"
            >
              跳转个人简历（含核心能力）
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onCoverClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    // 预留交互扩展点：悬停 tilt / 视频预览切换
  }, []);

  // 3. 统一缩略图缩放：不再区分 large/mid 尺寸，让所有缩略图统一大小
  const flip = index % 2 === 1;

  return (
    <motion.article
      ref={ref}
      className={`project project--unified ${flip ? 'project--flip' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease, delay: 0.05 * index }}
    >
      {/* 点击图片 → 切换作品合集页面背景为该作品封面 */}
      <div
        className="project__media"
        onClick={onCoverClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onCoverClick();
        }}
      >
        <img src={project.cover} alt={project.title} loading="lazy" />
        <div className="project__overlay">
          <div className="project__meta">
            <span className="project__meta-k">项目类型</span>
            <span className="project__meta-v">{project.type}</span>
          </div>
          <div className="project__meta">
            <span className="project__meta-k">我的职责</span>
            <span className="project__meta-v">{project.role}</span>
          </div>
          <div className="project__play">
            <span className="project__play-ring" />
            <span className="project__play-triangle" />
            <span className="project__play-label">点击播放视频</span>
          </div>
        </div>
        {/* 1. 删除缩略图右上角 #01/#02… 的前置数字序号 */}
      </div>

      <div className="project__info">
        {/* 只保留标题，删除图片下方标签 */}
        <h3 className="project__name">{project.title}</h3>
      </div>
    </motion.article>
  );
}
