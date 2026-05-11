import { useEffect, useState, ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, duration = 1000, className = "" }: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-opacity ease-out ${className} ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

interface AnimatedHeadingProps {
  text: string;
  className?: string;
}

export function AnimatedHeading({ text, className = "" }: AnimatedHeadingProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const lines = text.split('\n');
  const initialDelay = 200;
  const charDelay = 30;
  const animationDuration = 500;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, initialDelay);
    return () => clearTimeout(timer);
  }, []);

  let globalCharCount = 0;

  return (
    <h1 className={className} style={{ letterSpacing: '-0.04em' }}>
      {lines.map((line, lineIndex) => {
        const chars = Array.from(line);
        const lineElement = (
          <span key={lineIndex} className="block overflow-hidden">
            {chars.map((char, charIndex) => {
              const delay = globalCharCount * charDelay;
              globalCharCount++;
              
              return (
                <span
                  key={charIndex}
                  className="inline-block transition-all ease-out"
                  style={{
                    display: 'inline-block',
                    whiteSpace: 'pre',
                    opacity: isAnimating ? 1 : 0,
                    transform: isAnimating ? 'translateX(0)' : 'translateX(-18px)',
                    transitionDuration: `${animationDuration}ms`,
                    transitionDelay: `${delay}ms`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
          </span>
        );
        return lineElement;
      })}
    </h1>
  );
}
