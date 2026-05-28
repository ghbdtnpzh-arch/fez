import { CSSProperties, useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

interface MenuItemData {
  text: string;
  image: string;
  id: string;
}

interface FlowingMenuProps {
  items: MenuItemData[];
  activeId: string;
  onSelect: (id: string) => void;
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
  activeGlow?: string;
}

export default function FlowingMenu({
  items = [],
  activeId,
  onSelect,
  speed = 15,
  textColor = '#fff',
  bgColor = 'transparent',
  marqueeBgColor = '#fff',
  marqueeTextColor = '#120F17',
  borderColor = 'rgba(255,255,255,0.1)',
  activeGlow,
}: FlowingMenuProps) {
  return (
    <div className="flowing-menu-wrap" style={{ backgroundColor: bgColor }}>
      <nav className="flowing-menu">
        {items.map((item, idx) => (
          <MenuItem
            key={item.id}
            {...item}
            isFirst={idx === 0}
            isActive={item.id === activeId}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
            activeGlow={activeGlow}
            onSelect={onSelect}
          />
        ))}
      </nav>
      <style>{`
        .flowing-menu-wrap {
          width: 100%;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid ${borderColor};
          backdrop-filter: blur(12px);
        }
        .flowing-menu {
          display: flex;
          flex-direction: row;
          margin: 0;
          padding: 0;
          height: 70px;
        }
        @media (max-width: 640px) {
          .flowing-menu {
            height: 56px;
          }
        }
        .flowing-menu-item {
          flex: 1;
          position: relative;
          overflow: hidden;
          text-align: center;
        }
        .flowing-menu-item + .flowing-menu-item {
          border-left: 1px solid ${borderColor};
        }
        .flowing-menu-item-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 100%;
          width: 100%;
          position: relative;
          cursor: pointer;
          text-transform: uppercase;
          white-space: nowrap;
          font-weight: 700;
          font-size: clamp(14px, 2.5vw, 20px);
          letter-spacing: 0.08em;
          background: none;
          border: none;
          padding: 0 16px;
          color: var(--flow-text-color);
          text-shadow: 0 0 18px var(--flow-text-glow);
          opacity: 1;
          transition: opacity 0.35s ease, text-shadow 0.3s;
          z-index: 2;
        }
        .flowing-menu-item:hover .flowing-menu-item-btn {
          opacity: 0;
        }
        .flowing-menu-item-btn:focus:not(:focus-visible) {
          outline: none;
        }
        .flowing-marquee {
          position: absolute;
          top: 0;
          left: 0;
          overflow: hidden;
          width: 100%;
          height: 100%;
          pointer-events: none;
          transform: translate3d(0, 101%, 0);
          z-index: 1;
        }
        .flowing-marquee-inner-wrap {
          height: 100%;
          width: 100%;
          overflow: hidden;
        }
        .flowing-marquee-inner {
          display: flex;
          align-items: center;
          position: relative;
          height: 100%;
          width: fit-content;
          will-change: transform;
        }
        .flowing-marquee-part {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .flowing-marquee-part span {
          white-space: nowrap;
          text-transform: uppercase;
          font-weight: 600;
          font-size: clamp(14px, 2.5vw, 20px);
          line-height: 1;
          padding: 0 1vw;
          letter-spacing: 0.08em;
        }
        .flowing-marquee-img {
          width: 80px;
          height: 36px;
          margin: 0 1.5vw;
          border-radius: 20px;
          background-size: cover;
          background-position: 50% 50%;
          flex-shrink: 0;
        }
        @media (max-width: 640px) {
          .flowing-marquee-img {
            width: 50px;
            height: 24px;
            margin: 0 1vw;
          }
        }
      `}</style>
    </div>
  );
}

interface MenuItemProps extends MenuItemData {
  isFirst: boolean;
  isActive: boolean;
  speed: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
  activeGlow?: string;
  onSelect: (id: string) => void;
}

function MenuItem({
  text,
  image,
  id,
  isActive,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  activeGlow,
  onSelect,
}: MenuItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(6);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const findClosestEdge = (mouseX: number, mouseY: number, width: number, height: number) => {
    const topDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topDist < bottomDist ? 'top' : 'bottom';
  };

  useEffect(() => {
    const calc = () => {
      if (!marqueeInnerRef.current) return;
      const part = marqueeInnerRef.current.querySelector('.flowing-marquee-part');
      if (!part) return;
      const contentWidth = (part as HTMLElement).offsetWidth;
      const viewportWidth = window.innerWidth;
      const needed = Math.ceil(viewportWidth / Math.max(contentWidth, 1)) + 2;
      setRepetitions(Math.max(6, needed));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [text, image]);

  useEffect(() => {
    const setup = () => {
      if (!marqueeInnerRef.current) return;
      const part = marqueeInnerRef.current.querySelector('.flowing-marquee-part');
      if (!part) return;
      const contentWidth = (part as HTMLElement).offsetWidth;
      if (contentWidth === 0) return;
      animationRef.current?.kill();
      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
      });
    };
    const timer = setTimeout(setup, 50);
    return () => {
      clearTimeout(timer);
      animationRef.current?.kill();
    };
  }, [text, image, repetitions, speed]);

  const handleMouseEnter = useCallback((ev: React.MouseEvent) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);
    gsap.timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' }, 0);
  }, []);

  const handleMouseLeave = useCallback((ev: React.MouseEvent) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);
    gsap.timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0);
  }, []);

  const itemStyle = {
    '--flow-text-color': isActive ? '#ffffff' : textColor,
    '--flow-hover-text-color': marqueeTextColor,
    '--flow-text-glow': isActive ? marqueeBgColor : 'transparent',
    background: isActive
      ? `linear-gradient(135deg, ${marqueeBgColor}22, rgba(255,255,255,0.03))`
      : 'transparent',
    boxShadow: isActive && activeGlow
      ? `inset 0 -2px 0 ${marqueeBgColor}, inset 0 0 28px ${marqueeBgColor}12, 0 0 20px ${activeGlow}`
      : 'none',
    transition: 'background 0.4s, box-shadow 0.4s',
  } as CSSProperties;

  return (
    <div
      className="flowing-menu-item"
      ref={itemRef}
      style={itemStyle}
    >
      <button
        className="flowing-menu-item-btn"
        onClick={() => onSelect(id)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {text}
      </button>
      <div className="flowing-marquee" ref={marqueeRef} style={{ backgroundColor: marqueeBgColor }}>
        <div className="flowing-marquee-inner-wrap">
          <div className="flowing-marquee-inner" ref={marqueeInnerRef} aria-hidden="true">
            {Array.from({ length: repetitions }).map((_, idx) => (
              <div className="flowing-marquee-part" key={idx} style={{ color: marqueeTextColor }}>
                <span>{text}</span>
                {image && (
                  <div
                    className="flowing-marquee-img"
                    style={{ backgroundImage: `url(${image})` }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
