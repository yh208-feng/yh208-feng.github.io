import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { advantages } from '../data/content';
import { useNav } from '../App';
import './Advantages.css';

const ease = [0.22, 1, 0.36, 1];

export default function Advantages() {
  const { goTo } = useNav();
  const click = (e, id) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <section className="section section--light advantages" id="advantages">
      <div className="scroll-y advantages__scroller">
        <div className="container advantages__inner">
          <div className="section-head">
            <span className="section-index">03 — 核心能力</span>
            <span className="section-rule" />
            <span className="eyebrow">个人优势</span>
          </div>

          <motion.div
            className="advantages__head"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease }}
          >
            <h2 className="advantages__title">
              从建模、绑骨到动画
              <br />
              <span className="advantages__accent">全流程把关</span>的三件事。
            </h2>
            <p className="advantages__desc">
              6 年制作经验积累下的 4 个核心能力模块——对应角色从 0 到 1 落地的每一个关键节点。
            </p>
          </motion.div>

          <div className="advantages__grid">
            {advantages.map((a, i) => (
              <AdvantageCard key={a.title} item={a} index={i} />
            ))}
          </div>

          <div className="advantages__cta">
            <div className="advantages__cta-inner">
              <div>
                <span className="eyebrow" style={{ marginBottom: 14, display: 'inline-block' }}>准备好开始了吗？</span>
                <h3 className="advantages__cta-title">
                  把你的角色想法交给我，用最克制的方式做到最好。
                </h3>
              </div>
              <a
                href="#contact"
                onClick={(e) => click(e, 'contact')}
                className="btn btn--light"
              >
                现在开启合作
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdvantageCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      className="advantage"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay: 0.08 * index }}
    >
      <div className="advantage__glow" />

      <div className="advantage__icon" aria-hidden="true">
        <span className="advantage__icon-num">{String(index + 1).padStart(2, '0')}</span>
        <div className="advantage__icon-glyph">
          <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
            {item.glyph === 'topology' && (
              <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="24,6 40,16 40,32 24,42 8,32 8,16" />
                <polyline points="24,6 24,42" />
                <polyline points="8,16 40,32" />
                <polyline points="40,16 8,32" />
              </g>
            )}
            {item.glyph === 'bone' && (
              <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="14" r="6" />
                <circle cx="36" cy="34" r="6" />
                <line x1="16" y1="18" x2="32" y2="30" />
                <circle cx="12" cy="14" r="2" fill="currentColor" />
                <circle cx="36" cy="34" r="2" fill="currentColor" />
              </g>
            )}
            {item.glyph === 'play' && (
              <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="24" r="16" />
                <path d="M20,16 L34,24 L20,32 Z" fill="currentColor" />
              </g>
            )}
            {item.glyph === 'spark' && (
              <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24,6 L18,22 H6 L15,30 L11,44 L24,34 L37,44 L33,30 L42,22 H30 Z" />
              </g>
            )}
          </svg>
        </div>
      </div>

      <h3 className="advantage__title">{item.title}</h3>
      <p className="advantage__desc">{item.desc}</p>

      <ul className="advantage__list">
        {item.points.map((p) => (
          <li key={p}>
            <span className="advantage__list-dot" />
            {p}
          </li>
        ))}
      </ul>

      <div className="advantage__bottom">
        <span className="advantage__metric">{item.metric}</span>
      </div>
    </motion.article>
  );
}
