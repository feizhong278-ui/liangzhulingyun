import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { artifacts } from '../data/artifacts';
import { getBoundCard } from '../services/identity';
import { Dialog } from './Dialog';

interface SeriesDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SeriesDrawer({ open, onClose }: SeriesDrawerProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentSlug = /^\/artifact\/([^/]+)/.exec(location.pathname)?.[1];

  const go = (slug: string) => {
    const cardId = getBoundCard(slug);
    onClose();
    navigate(cardId ? `/artifact/${slug}?card=${encodeURIComponent(cardId)}` : `/artifact/${slug}`);
  };

  return (
    <Dialog open={open} onClose={onClose} variant="side" label="文物系列" className="series-drawer">
      <div className="series-drawer__inner">
        <header className="series-drawer__head">
          <p className="eyebrow eyebrow--plain">THE FIVE IMPRINTS</p>
          <h2 className="series-drawer__title">文物系列</h2>
          <p className="series-drawer__lead">
            一器一世界。五张卡片，五段被时间保存的故事。
          </p>
        </header>

        <ol className="series-list">
          {artifacts.map((artifact) => {
            const isCurrent = artifact.slug === currentSlug;
            const boundCard = getBoundCard(artifact.slug);
            return (
              <li key={artifact.slug}>
                <button
                  type="button"
                  className={`series-item${isCurrent ? ' is-current' : ''}`}
                  onClick={() => go(artifact.slug)}
                  aria-current={isCurrent ? 'page' : undefined}
                  aria-label={`进入${artifact.name}数字空间${isCurrent ? '，当前正在浏览' : ''}`}
                >
                  <span className="series-item__index">{String(artifact.order).padStart(2, '0')}</span>
                  <span className={`series-item__thumb series-item__thumb--${artifact.contentStatus}`}>
                    <img src={artifact.visual.src} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="series-item__copy">
                    <span className="series-item__name">{artifact.name}</span>
                    <span className="series-item__english">{artifact.englishName}</span>
                    <span className="series-item__meta">
                      <span>{artifact.ip.name} · 数字讲解人</span>
                      <span className={`series-item__status series-item__status--${artifact.contentStatus}`}>
                        {artifact.contentStatus === 'complete' ? '已开放' : '整理中'}
                      </span>
                    </span>
                    {boundCard ? (
                      <span className="series-item__nfc">NFC · {boundCard}</span>
                    ) : null}
                  </span>
                  <span className="series-item__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={1.4} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <footer className="series-drawer__foot">
          <p>同一套视觉与叙事系统，不同的文物与讲解者。</p>
          <p className="series-drawer__foot-en">LIANGZHU · IMPRINTS OF TIME</p>
        </footer>
      </div>
    </Dialog>
  );
}
