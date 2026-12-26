import { Suspense, useEffect, useRef, useState } from "react";

// Loads a section's code only when it is close to the screen
export default function LazySection({ id, children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The id is always present, so navbar links work before loading
  return (
    <section id={id} ref={ref}>
      {show && <Suspense fallback={<p>Loading...</p>}>{children}</Suspense>}
    </section>
  );
}
