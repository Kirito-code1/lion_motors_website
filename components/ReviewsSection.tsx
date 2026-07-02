"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export interface Review {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
}

interface ReviewsSectionProps {
  reviews: Review[];
  vehicleName?: string;
}

export default function ReviewsSection({ reviews, vehicleName }: ReviewsSectionProps) {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

  return (
    <div className="border border-line bg-steel/40 rounded-lg p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="eyebrow mb-2">Отзывы</p>
          <h3 className="font-display uppercase text-2xl">
            {vehicleName ? `Отзывы о ${vehicleName}` : "Отзывы клиентов"}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="text-gold text-lg">★</span>
            ))}
          </div>
          <span className="font-mono text-sm text-mute">({reviews.length})</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {displayedReviews.map((review) => (
          <div key={review.id} className="border border-line bg-steel-2 p-5 rounded">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-display">
                  {review.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="font-medium text-paper">{review.name}</div>
                  <div className="text-xs text-mute">{review.vehicle}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={star <= review.rating ? "text-gold" : "text-mute"}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <div className="text-xs text-mute font-mono">{review.date}</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-paper-dim leading-relaxed">{review.text}</p>
          </div>
        ))}
      </div>

      {reviews.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-6 w-full btn-outline justify-center"
        >
          {showAll ? "Свернуть" : "Показать все отзывы"}
        </button>
      )}
    </div>
  );
}
