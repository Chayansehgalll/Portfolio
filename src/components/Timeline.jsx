"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="c-space mt-10 md:mt-22 section-spacing" ref={containerRef}>
      <h2 className="text-heading">My Work Experience</h2>
      <div ref={ref} className="relative pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start gap-4 pt-8 sm:gap-6 md:gap-8 md:pt-12"
          >
            <div className="sticky top-40 z-40 flex w-8 shrink-0 self-start md:w-48">
              <div className="absolute -left-[15px] flex size-10 items-center justify-center rounded-full bg-midnight">
                <div className="size-4 rounded-full border border-neutral-700 bg-neutral-800 p-2" />
              </div>
              <p className="hidden pl-8 pt-2 text-sm font-semibold leading-5 text-neutral-400 md:block">
                {item.date}
              </p>
            </div>

            <div className="min-w-0 flex-1 pb-6">
              <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-400 md:hidden">
                {item.date}
              </p>
              <h3 className="text-lg font-semibold leading-snug text-neutral-200 sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-neutral-400">
                {item.job}
              </p>
              <ul className="mt-4 space-y-3">
                {item.contents.map((content, index) => (
                  <li
                    className="flex gap-3 text-sm leading-6 text-neutral-300 sm:text-base"
                    key={index}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] size-1.5 shrink-0 rounded-full bg-aqua"
                    />
                    <span>{content}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-lavender/50 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
