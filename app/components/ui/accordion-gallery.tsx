'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

import './AccordionGallery.css';

export interface AccordionItem {
  image: string;
  label: string;
  description?: string;
  link?: string;
}

interface AccordionGalleryProps {
  items: AccordionItem[];
  defaultIndex?: number;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  duration?: number;
  trigger?: 'hover' | 'click';
  className?: string;
}

export default function AccordionGallery({
  items,
  defaultIndex = 2,
  height = 560,
  gap = 8,
  radius = 28,
  expandRatio = 0.72,
  duration = 1.2, // Increased duration for smoother effect
  trigger = 'hover',
  className = '',
}: AccordionGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const mediaSizeRef = useRef(420);

  const timeline = useRef<gsap.core.Timeline>();

  const [active, setActive] = useState(defaultIndex);

  const count = items.length;

  const updateLayout = useCallback(
    (animate = true) => {
      // Bypass animations on mobile/tablet (match CSS media query)
      if (window.innerWidth < 1024) {
        timeline.current?.kill();
        // Reset styles to allow CSS to take over
        panelRefs.current.forEach(panel => {
            if (panel) panel.style.flexGrow = '';
        });
        mediaRefs.current.forEach(media => {
            if (media) {
                media.style.transform = '';
                media.style.filter = '';
            }
        });
        labelRefs.current.forEach(label => {
            if (label) label.style.opacity = '';
        });
        return;
      }

      const panels = panelRefs.current;

      if (!panels.length) return;

      timeline.current?.kill();

      const tl = gsap.timeline();

      const ratio = Math.min(
        Math.max(expandRatio, .2),
        .9
      );

      const grow =
        count > 1
          ? (ratio * (count - 1)) / (1 - ratio)
          : 1;

      panels.forEach((panel, index) => {
        if (!panel) return;

        const media = mediaRefs.current[index];

        const label = labelRefs.current[index];

        const opened = index === active;

        tl.to(
          panel,
          {
            flexGrow: opened ? grow : 1,
            duration: animate ? duration : 0,
            ease: 'power2.inOut', // Changed to smoother ease
          },
          0
        );

        if (media) {
          tl.to(
            media,
            {
              scale: opened ? 1 : .96,
              filter: opened
                ? 'grayscale(0)'
                : 'grayscale(1)',

              x:
                opened
                  ? 0
                  : (active - index) *
                    mediaSizeRef.current *
                    .025,

              duration: animate
                ? duration
                : 0,

              ease: 'power2.inOut', // Changed to smoother ease
            },
            0
          );
        }

        if (label) {
          tl.to(
            label,
            {
              opacity: opened ? 1 : 0,

              y: opened ? 0 : 12,

              duration: animate
                ? duration * .7
                : 0,
            },
            0
          );
        }
      });

      timeline.current = tl;
    },
    [
      active,
      count,
      duration,
      expandRatio,
    ]
  );

  useEffect(() => {
    updateLayout(false);
  }, [updateLayout]);

  useEffect(() => {
    updateLayout(true);
  }, [active, updateLayout]);

  useEffect(() => {
    const el = rootRef.current;

    if (!el) return;

    const resize = () => {
      const rect =
        el.getBoundingClientRect();

      const available =
        rect.width -
        gap * (count - 1);

      mediaSizeRef.current =
        available * expandRatio;

      el.style.setProperty(
        '--media-size',
        `${mediaSizeRef.current}px`
      );
    };

    resize();

    const observer =
      new ResizeObserver(resize);

    observer.observe(el);

    return () => observer.disconnect();
  }, [count, gap, expandRatio]);

  const handleClick = (
    index: number,
    e: React.MouseEvent
  ) => {
    if (index === active) return;

    e.preventDefault();

    setActive(index);
  };

  const handleHover = (
    index: number
  ) => {
    if (trigger === 'hover') {
      setActive(index);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion ${className}`}
      style={{
        gap,
        height,
      }}
    >
      {items.map((item, index) => {
        const activePanel =
          active === index;

        return (
          <div
            key={item.label}
            ref={(el) => {
              panelRefs.current[index] =
                el;
            }}
            onMouseEnter={() =>
              handleHover(index)
            }
            onClick={(e) =>
              handleClick(index, e)
            }
            className={`panel ${
              activePanel
                ? 'active'
                : ''
            }`}
            style={{
              borderRadius: radius,
            }}
          >
            <div
              ref={(el) =>
                (mediaRefs.current[index] =
                  el)
              }
              className="panel-image"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                priority={index < 2}
                className="image"
              />
            </div>

            <div className="overlay" />

            <div
              ref={(el) =>
                (labelRefs.current[index] =
                  el)
              }
              className="content"
            >
              <span className="tag">
                Projeto
              </span>

              <h3>{item.label}</h3>

              {item.description && (
                <p>
                  {item.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
