import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { profile } from '../data/content';
import { useNav } from '../App';
import './Footer.css';

const ease = [0.22, 1, 0.36, 1];

export default function Footer() {
  const { goTo } = useNav();
  const click = (e, id) => {
    e.preventDefault();
    goTo(id);
  };
  const topRef = useRef(null);
  const inView = useInView(topRef, { once: true, margin: '-80px' });

  return (
    <footer className="footer" id="contact">
      <div className="scroll-y footer__scroller">
        {/* 背景装饰 */}
        <div className="footer__bg" aria-hidden="true">
          <div className="footer__bg-radial footer__bg-radial--1" />
          <div className="footer__bg-radial footer__bg-radial--2" />
          <div className="footer__bg-grid" />
        </div>

        <div className="container footer__inner" ref={topRef}>
          <motion.div
            className="footer__head"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease }}
          >
            <span className="footer__eyebrow">
              <span className="footer__eyebrow-line" /> 04 — 最终页 · 合作入口
            </span>

            <div className="footer__title-wrap">
              <h1 className="footer__title">
                <motion.span
                  className="footer__title-row"
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1, ease, delay: 0.2 }}
                >
                  让下一个角色
                </motion.span>
                <motion.span
                  className="footer__title-row footer__title-row--accent"
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1, ease, delay: 0.3 }}
                >
                  成为值得骄傲的作品。
                </motion.span>
              </h1>
            </div>

            <motion.p
              className="footer__desc"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.45 }}
            >
              无论你是独立开发者、工作室，还是影视 / 游戏项目团队——都可以直接通过下方方式联系我，
              24 小时内必回复。
            </motion.p>

            <motion.div
              className="footer__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.55 }}
            >
              <a href={`mailto:${profile.email}`} className="btn footer__cta">
                {profile.email}
                <span>立即发送邮件</span>
              </a>
              <a
                href="#top"
                onClick={(e) => click(e, 'top')}
                className="btn btn--outline-footer"
              >
                回到首页
                <span>↑</span>
              </a>
            </motion.div>
          </motion.div>

          <div className="footer__contact-grid">
            <div className="footer__card">
              <span className="footer__card-k">直接邮箱</span>
              <a className="footer__card-v footer__card-link" href={`mailto:${profile.email}`}>
                {profile.email}
                <span>→</span>
              </a>
              <span className="footer__card-sub">工作日 24 小时内必复</span>
            </div>

            <div className="footer__card">
              <span className="footer__card-k">商务电话</span>
              <span className="footer__card-v">{profile.phone}</span>
              <span className="footer__card-sub">工作日 10:00 – 19:00</span>
            </div>

            <div className="footer__card">
              <span className="footer__card-k">工作状态</span>
              <span className="footer__card-v footer__card-v--live">
                <i /> 开放 2026 年档期
              </span>
              <span className="footer__card-sub">接受中长期项目合作</span>
            </div>

            <div className="footer__card">
              <span className="footer__card-k">工作地点</span>
              <span className="footer__card-v">{profile.location}</span>
              <span className="footer__card-sub">远程 & 驻场均可</span>
            </div>
          </div>

          <div className="footer__bottom">
            <div className="footer__brand">
              <div className="footer__brand-mark">
                <span>{profile.nameZh}</span>
              </div>
              <div className="footer__brand-text">
                <strong>{profile.name} · {profile.rolesZh}</strong>
                <span>数字角色 · 全流程制作</span>
              </div>
            </div>

            <div className="footer__sitemap">
              <a href="#top" onClick={(e) => click(e, 'top')}>首页</a>
              <i />
              <a href="#about" onClick={(e) => click(e, 'about')}>个人档案</a>
              <i />
              <a href="#work" onClick={(e) => click(e, 'work')}>精选作品</a>
              <i />
              <a href="#advantages" onClick={(e) => click(e, 'advantages')}>个人优势</a>
              <i />
              <a href="#contact" onClick={(e) => click(e, 'contact')}>联系合作</a>
            </div>

            <div className="footer__copy">
              <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
              <span className="footer__copy-tm">本站内容与作品均为演示用占位素材</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
