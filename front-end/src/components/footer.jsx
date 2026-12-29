
import { useEffect, useState } from "react";
import "../styles/footer.css";

import { BsQuote, BsStarFill } from "react-icons/bs";

const reviews = [
  [
    "Sameer understood what we needed",
    "and made the whole process simple.",
    "Great to work with.",
  ],
  [
    "Really happy with how the website",
    "turned out. Everything works smoothly.",
    "Would work together again.",
  ],
  [
    "He was quick to understand the idea",
    "and turn it into something usable.",
    "Great communication.",
  ],
  [
    "Clean design, smooth functionality,",
    "and attention to the small details.",
    "Exactly what we needed.",
  ],
  [
    "Working with Sameer was easy.",
    "He took feedback seriously and",
    "delivered what we discussed.",
  ],
  [
    "Sameer brought our vision to life",
    "with a clean and modern design.",
    "Highly recommended.",
  ],
  [
    "Very professional throughout",
    "the entire development process.",
    "Excellent experience.",
  ],
  [
    "Great attention to detail and",
    "a strong understanding of design.",
    "Definitely recommend him.",
  ],
  [
    "The website looks amazing and",
    "works exactly as we expected.",
    "Really impressive work.",
  ],
  [
    "Reliable, creative, and easy to work with.",
    "He delivered a great solution",
    "and exceeded our expectations.",
  ],
];

export default function Footer() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [animation, setAnimation] = useState("enter");

  useEffect(() => {
    let timer;

    if (animation === "enter") {
      timer = setTimeout(() => {
        setAnimation("hold");
      }, 2200);
    }

    else if (animation === "hold") {
      timer = setTimeout(() => {
        setAnimation("exit");
      }, 5500);
    }

    else if (animation === "exit") {
      timer = setTimeout(() => {
        setReviewIndex((prev) => (prev + 1) % reviews.length);
        setAnimation("enter");
      }, 2200);
    }

    return () => clearTimeout(timer);
  }, [animation]);

  return (
    <div className="z-20 w-full h-[20%] flex justify-between">

      <section className="w-1/2 sec-left flex flex-col justify-center">

        <BsQuote size={60} />

        <div
          className={`review-wrapper ${animation}`}
          aria-live="polite"
        >
          {reviews[reviewIndex].map((line, index) => (
            <span
              key={`${reviewIndex}-${index}`}
              className="review-line"
              style={{ "--line-index": index }}
            >
              {line}
            </span>
          ))}
        </div>

      </section>

      <section className="kodchasan text-[20px] w-1/2 sec-right flex flex-col justify-center items-end text-white">

        <div className="flex gap-1 text-yellow-400">
          {[1, 2, 3, 4, 5].map((star) => (
            <BsStarFill key={star} size={20} />
          ))}
        </div>

        <span className="kochasan text-[30px]">
          +3 Years of
        </span>

        <span>
          Experience
        </span>

      </section>

    </div>
  );
}
