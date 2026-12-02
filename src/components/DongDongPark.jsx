import styled, { keyframes } from 'styled-components';
import BalloonIcon from '../assets/img/dongdongpark.png';

// 气球轻轻上下飘（和中国传统色网站的入口一致）
const Float = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(-5deg);
  }
  50% {
    transform: translateY(-3px) rotate(5deg);
  }
`;

const StyledWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.3em;
  line-height: 1.6;
  > a {
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    font-weight: bold;
    text-decoration: none;
    strong {
      color: inherit;
      font-weight: bold;
    }
    .badge {
      display: block;
      animation: ${Float} 3s ease-in-out infinite;
    }
    img {
      display: block;
      width: 1.5em;
      height: 1.5em;
      border-radius: 0.35em;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
      transition: transform 0.25s ease;
    }
    &:hover,
    &:focus-visible {
      text-decoration: underline;
      .badge {
        animation-play-state: paused;
      }
      img {
        transform: scale(1.15);
      }
    }
  }
  > small {
    font-size: 1em;
    opacity: 0.75;
  }
  /* 窄屏只留「最新力作：动动乐园」，免得页脚挤成好几行 */
  @media (max-width: 480px) {
    > small {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    > a .badge {
      animation: none;
    }
  }
`;

const TEXT = {
  zh: {
    label: '最新力作：',
    name: '动动乐园',
    desc: '摄像头体感小游戏',
    href: 'https://dongdongpark.com/zh',
  },
  en: {
    label: 'Latest work:',
    name: 'DongDong Park',
    desc: 'webcam motion games for kids',
    href: 'https://dongdongpark.com/',
  },
};

// 链接文字只用品牌名（见 motion-games/docs/外链清单.md）
export default function DongDongPark({ lang = 'zh', className }) {
  const t = TEXT[lang] || TEXT.zh;
  return (
    <StyledWrapper className={className}>
      {t.label}
      <a href={t.href} target="_blank" rel="noopener">
        <i className="badge">
          <img src={BalloonIcon} alt="" width="24" height="24" />
        </i>
        <strong>{t.name}</strong>
      </a>
      <small>· {t.desc}</small>
    </StyledWrapper>
  );
}
