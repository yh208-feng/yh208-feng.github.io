import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { profile, resumeSkills, socials, toolstack } from '../data/content';
import './About.css';

const ease = [0.22, 1, 0.36, 1];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* 三个简化能力模块的卡片 图标 */
function SkillIcon({ id }) {
  // 轻量级 inline SVG（与 Advantages 一致的造型）
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  if (id === 'sk-model') {
    return (
      <svg {...common}>
        <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
        <path d="m4 7 8 4 8-4" />
        <path d="M12 11v10" />
      </svg>
    );
  }
  if (id === 'sk-rig') {
    return (
      <svg {...common}>
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="5" cy="12" r="2.2" />
        <circle cx="19" cy="12" r="2.2" />
        <circle cx="12" cy="19" r="2.2" />
        <path d="M12 7.2v9.6M7.2 12h9.6" />
      </svg>
    );
  }
  // sk-anim
  return (
    <svg {...common}>
      <path d="M6 4v16" />
      <path d="M10 8c1.6-1.6 3.6-2.4 6-2.4 2.2 0 3.8 1.4 3.8 3.4S18.2 12.4 16 12.4c-2.2 0-3.8-1.2-6-3.6-1.6-1.8-3.4-2.6-6-2.4" />
      <path d="M10 20c1.6 1.6 3.6 2.4 6 2.4 2.2 0 3.8-1.4 3.8-3.4S18.2 15.6 16 15.6c-2.2 0-3.8 1.2-6 3.6" />
    </svg>
  );
}

export default function About() {
  // 按用户提供的参考图格式：两列基础信息
  const facts = profile.facts || {};
  const leftCol = [
    ['手机', `+86 ${profile.phonePlain || profile.phone.replace('+86 ', '')}`],
    ['微信', 'yxz9620nk'],
    ['性别', facts.gender || '男'],
    ['年龄', facts.age || '20'],
    ['身高', facts.height || '177'],
    ['民族', facts.ethnicity || '汉'],
  ];
  const rightCol = [
    ['邮箱', profile.email],
    ['QQ', '3234634146'],
    ['出生日期', facts.birth || '2006.05.28'],
    ['体重', facts.weight || '135'],
    ['所在城市', '广州'],
    ['职业身份', profile.rolesZh],
  ];

  return (
    <section className="section section--light about" id="about">
      <div className="scroll-y about__scroller">
        <div className="container about__inner">
          {/* 标题下移，避免被顶部导航遮挡 */}
          <div className="section-head about__profile-head">
            <span className="section-index">01 — 个人档案</span>
            <span className="section-rule" />
            <span className="eyebrow">关于我</span>
          </div>

          {/* 按用户参考图格式：左 = 缩小的人物图，右 = 姓名色块 + 分隔线 + 两列资料 */}
          <div className="about__profile-card">
            <motion.div
              className="about__profile-card-media"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease }}
            >
              <div className="about__avatar about__avatar--slim">
                <img src="/avatar.jpg" alt={profile.name} />
              </div>
            </motion.div>

            <motion.div
              className="about__profile-card-main"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
            >
              {/* 姓名 + 绿色色块（参考图样式） */}
              <div className="about__profile-name">
                <div className="about__profile-name-block" aria-hidden="true" />
                <h2 className="about__profile-name-text">{profile.nameZh}</h2>
              </div>
              <div className="about__profile-role">
                {profile.name} · {profile.rolesZh}
              </div>

              {/* 分隔横线（贯穿名色块下方） */}
              <div className="about__profile-divider" aria-hidden="true" />

              {/* 两列资料字段 */}
              <div className="about__profile-facts">
                <dl className="about__profile-facts-col">
                  {leftCol.map(([k, v]) => (
                    <div key={k} className="about__profile-fact">
                      <dt>{k}：</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <dl className="about__profile-facts-col">
                  {rightCol.map(([k, v]) => (
                    <div key={k} className="about__profile-fact">
                      <dt>{k}：</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>

          {/* 教育经历 + 在校经历：与个人档案卡同级，
              外层占满版心，内层统一背景板拉伸到与 02 工具栈一样宽 */}
          <motion.section
            className="about__edu-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <div className="about__edu-section-inner">
              {profile.education?.length ? (
                <div className="about__profile-edu-block">
                  <h4 className="about__profile-edu-title">教育经历</h4>
                  {profile.education.map((ed) => (
                    <div key={ed.school} className="about__profile-edu-item">
                      <div className="about__profile-edu-head">
                        <h5>{ed.school}</h5>
                        <span className="about__profile-edu-period">{ed.period}</span>
                      </div>
                      <div className="about__profile-edu-major">{ed.major}</div>
                    </div>
                  ))}
                </div>
              ) : null}

              {profile.awards?.length ? (
                <div className="about__profile-edu-block">
                  <h4 className="about__profile-edu-title">在校经历</h4>
                  <ul className="about__profile-edu-awards">
                    {profile.awards.map((aw) => (
                      <li key={aw}>
                        <span className="about__profile-edu-dot" aria-hidden />
                        <span>{aw}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </motion.section>

          {/* 自我介绍：放在教育经历 + 在校经历下方、02 工具栈上方，即个人档案部分最下面 */}
          {profile.bio?.length ? (
            <motion.section
              className="about__bio-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
            >
              <div className="about__bio-section-inner">
                <h4 className="about__profile-edu-title">自我介绍</h4>
                <div className="about__bio-grid">
                  {profile.bio.map((it) => (
                    <div key={it.title} className="about__profile-edu-block about__bio-block">
                      <h5 className="about__bio-subtitle">{it.title}</h5>
                      <p className="about__bio-body">{it.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          ) : null}

          {/* ============================================================
              02 — 工具栈
              （按用户要求：除工具栈外其他全部删除）
              ============================================================ */}
          <motion.section
            className="about__tools-section"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="about__tools-section-inner">
              <div className="section-head">
                <span className="section-index">02 — 工具栈</span>
                <span className="section-rule" />
                <span className="eyebrow">使用软件</span>
              </div>
              <div className="about__tools about__tools--large">
                {toolstack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ============================================================
              03 — 核心能力：骨骼绑定
              用户删除动画表演模块
              ============================================================ */}
          <motion.div
            className="about__skills"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="section-head">
              <span className="section-index">03 — 核心能力</span>
              <span className="section-rule" />
              <span className="eyebrow">我负责的事</span>
            </div>
            <h3 className="about__skills-title">
              把每一个 <span>角色</span>
              <br />都做成会被记住的 <span>故事</span>。
            </h3>

            <div className="about__skills-grid">
              {resumeSkills.map((s, i) => (
                <motion.article
                  key={s.id}
                  className="resume-skill"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease, delay: 0.1 * i }}
                >
                  <header className="resume-skill__head">
                    <div className="resume-skill__icon" aria-hidden>
                      <SkillIcon id={s.id} />
                    </div>
                    <div className="resume-skill__titles">
                      <h4>{s.title}</h4>
                      <span>{s.subtitle}</span>
                    </div>
                    {s.metric ? <span className="resume-skill__metric">{s.metric}</span> : null}
                  </header>
                  <p className="resume-skill__summary">{s.summary}</p>
                  <ul className="resume-skill__points">
                    {s.points.map((pt) => (
                      <li key={pt}>
                        <span className="resume-skill__dot" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>

            <div className="about__contact-end-bottom about__contact-end-bottom--alt">
              <span>© {new Date().getFullYear()} {profile.name} · {profile.nameZh}. All rights reserved.</span>
              <em>Designed &amp; hand-coded with care.</em>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
