import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { gsap, REDUCED_MOTION_QUERY } from '../../lib/gsap';

interface WordRevealProps {
  /** Plain text string to split word-by-word. */
  text?: string;
  /** Rich React content (e.g. headings with <br /> or accent <span>s). */
  children?: ReactNode;
  className?: string;
  wordClassName?: string;
  /** Delay between each word in milliseconds. */
  staggerMs?: number;
  /** Initial delay before the first word starts in milliseconds. */
  baseDelayMs?: number;
  /** Animation mode: word-by-word (default) or smooth line/block reveal. */
  mode?: 'word' | 'line';
  /** If true, animates immediately on mount instead of waiting for ScrollTrigger. */
  immediate?: boolean;
  /** Optional key to replay the animation when dynamic content changes. */
  resetKey?: string | number;
  /** Semantic HTML tag to render. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

function wrapWordsInNode(
  node: ReactNode,
  wordClassName: string,
  inheritedClassName = '',
  keyPrefix = 'wr'
): ReactNode {
  if (typeof node === 'string') {
    const tokens = node.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (!token) return null;
      if (/^\s+$/.test(token)) {
        return token;
      }
      return (
        <span
          key={`${keyPrefix}-${idx}`}
          data-wr-word="true"
          className={`inline-block will-change-[transform,opacity,filter] ${inheritedClassName} ${wordClassName}`.trim()}
        >
          {token}
        </span>
      );
    });
  }

  if (typeof node === 'number') {
    return (
      <span
        key={keyPrefix}
        data-wr-word="true"
        className={`inline-block will-change-[transform,opacity,filter] ${inheritedClassName} ${wordClassName}`.trim()}
      >
        {node}
      </span>
    );
  }

  if (!isValidElement(node)) {
    return node;
  }

  const element = node as ReactElement<{
    className?: string;
    children?: ReactNode;
  }>;

  if (typeof element.type === 'string' && element.type === 'br') {
    return element;
  }

  // If this is an inline accent span (e.g. .lavender-accent with background-clip: text),
  // pass its className down to each word span so WebKit/Blink clips the gradient cleanly per word.
  const elClass = element.props.className ?? '';
  const isAccent = elClass.includes('lavender-accent');

  if (isAccent) {
    const nextChildren = Children.map(element.props.children, (child, i) =>
      wrapWordsInNode(child, wordClassName, elClass, `${keyPrefix}-a${i}`)
    );
    return <span key={keyPrefix}>{nextChildren}</span>;
  }

  const nextChildren = Children.map(element.props.children, (child, i) =>
    wrapWordsInNode(child, wordClassName, inheritedClassName, `${keyPrefix}-c${i}`)
  );

  return cloneElement(element, { key: keyPrefix }, nextChildren);
}

/**
 * GSAP ScrollTrigger text reveal component.
 * Animates headings and paragraphs word-by-word (or as a single line block)
 * with smooth fade-in, slight upward movement, and blur-to-crisp transition
 * while preserving exact typography, gradients, and layout.
 */
export default function WordReveal({
  text,
  children,
  className = '',
  wordClassName = '',
  staggerMs = 42,
  baseDelayMs = 0,
  mode = 'word',
  immediate = false,
  resetKey,
  as: Tag = 'div',
}: WordRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  const renderedContent = useMemo(() => {
    const source = text !== undefined ? text : children;
    if (mode === 'line') {
      return (
        <span
          data-wr-word="true"
          className={`inline-block will-change-[transform,opacity,filter] ${wordClassName}`.trim()}
        >
          {source}
        </span>
      );
    }
    return Children.map(source, (child, i) =>
      wrapWordsInNode(child, wordClassName, '', `wr-${i}`)
    );
  }, [text, children, mode, wordClassName]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: '(prefers-reduced-motion: no-preference)',
        reduceMotion: REDUCED_MOTION_QUERY,
      },
      (context) => {
        const targets = el.querySelectorAll<HTMLElement>('[data-wr-word="true"]');
        if (!targets.length) return;

        if (context.conditions?.reduceMotion) {
          gsap.set(targets, {
            opacity: 1,
            y: 0,
            clearProps: 'filter,transform',
          });
          return;
        }

        const isParagraph = Tag === 'p';
        const useBlur = !isParagraph && targets.length <= 12;
        const duration = mode === 'line' ? 0.65 : isParagraph ? 0.52 : 0.62;
        const yOffset = mode === 'line' ? 14 : isParagraph ? 10 : 16;

        const animationVars: gsap.TweenVars = {
          opacity: 1,
          y: 0,
          ...(useBlur ? { filter: 'blur(0px)' } : {}),
          duration,
          delay: baseDelayMs / 1000,
          stagger: mode === 'line' ? 0 : (isParagraph ? Math.min(staggerMs, 14) : Math.min(staggerMs, 38)) / 1000,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'filter,willChange,transform',
        };

        if (!immediate) {
          animationVars.scrollTrigger = {
            trigger: el,
            start: 'top 92%',
            once: true,
          };
        }

        gsap.fromTo(
          targets,
          {
            opacity: 0,
            y: yOffset,
            ...(useBlur ? { filter: 'blur(3px)' } : {}),
          },
          animationVars
        );
      },
      el
    );

    return () => mm.revert();
  }, [staggerMs, baseDelayMs, mode, immediate, resetKey, text, Tag]);

  return (
    <Tag ref={containerRef as never} className={className}>
      {renderedContent}
    </Tag>
  );
}
