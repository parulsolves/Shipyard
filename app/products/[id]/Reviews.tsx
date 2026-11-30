"use client";

import { useState } from "react";

const sampleReviews = [
  { name: "Aarav", rating: 5, text: "Exactly as described. Great quality." },
  { name: "Meera", rating: 4, text: "Very comfortable, shipping was fast." },
  { name: "Rohan", rating: 5, text: "Worth every rupee. Would buy again." },
  { name: "Sara", rating: 3, text: "Good, but I expected a bit more." },
];

export default function Reviews({ productId }: { productId: string }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? sampleReviews : sampleReviews.slice(0, 2);
  const average =
    sampleReviews.reduce((sum, r) => sum + r.rating, 0) / sampleReviews.length;

  return (
    <section className="reviews" data-product={productId}>
      <h2>Customer reviews ({average.toFixed(1)} / 5)</h2>
      <ul>
        {visible.map((r) => (
          <li key={r.name}>
            <strong>{r.name}</strong> {"★".repeat(r.rating)}
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
      <button onClick={() => setShowAll(!showAll)}>
        {showAll ? "Show fewer" : "Show all reviews"}
      </button>
    </section>
  );
}