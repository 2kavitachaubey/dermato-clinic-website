import React, { useEffect, useRef, useState } from "react";

const Counter = ({ target, suffix = "", duration = 1000 }) => {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);

  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;

    const speed = duration / target;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= target) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [start, target, duration]);

  return (
    <strong ref={counterRef}>
      {count}
      {suffix}
    </strong>
  );
};

export default Counter;
