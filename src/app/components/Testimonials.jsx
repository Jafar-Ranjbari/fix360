import React from 'react';
import { SITE } from '../lib/site';

export default function Testimonials({
  comments = [],
  cityName = SITE.primaryCity,
  serviceName = 'Wrench24',
}) {
  const formatText = (text) => {
    if (!text) return '';
    return text
      .replace(/\[cityName\]/g, cityName)
      .replace(/\[serviceName\]/g, serviceName);
  };

  return (
    <section
      className="py-16 bg-gradient-to-b from-white to-gray-50"
      aria-labelledby="testimonials-heading"
      dir="ltr"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <header className="text-center mb-12">
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
          >
            Asiakaskokemukset — {serviceName}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {comments.length} asiakkaan kokemuksia {serviceName}-palvelusta {cityName}ssa
          </p>
        </header>

        <div className="space-y-8 mb-16">
          {comments.map((comment, index) => (
            <div key={comment.id || index} className="space-y-4">
              <article className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-bold text-gray-950 text-lg">{comment.name}</p>
                    <p className="text-sm text-gray-500">
                      {cityName}{comment.vehicle ? ` • ${comment.vehicle}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(comment.rating || 5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <div className="mb-4 flex justify-between items-center">
                  <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {comment.service || serviceName}
                  </span>
                  <time className="text-xs text-gray-500">{comment.date}</time>
                </div>

                <blockquote className="text-gray-700 leading-relaxed text-sm">
                  <p>{formatText(comment.text)}</p>
                </blockquote>
              </article>

              {comment.replies &&
                comment.replies.map((reply) => (
                  <div key={reply.id} className="ml-6 md:ml-12 space-y-4">
                    <article className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            Wrench24-vastaus
                          </span>
                          <p className="font-bold text-blue-900 text-sm">{reply.name}</p>
                        </div>
                        <time className="text-[11px] text-gray-400">{reply.date}</time>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{reply.text}</p>
                    </article>
                  </div>
                ))}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-2">Jaa kokemuksesi</h3>
            <p className="text-blue-100">
              Palautteesi auttaa meitä parantamaan {serviceName}-palvelua.
            </p>
          </div>

          <div className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nimi</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="esim. Matti Virtanen"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Auton malli (valinnainen)
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="esim. Toyota Corolla"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Arvosana</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="5">⭐⭐⭐⭐⭐ Erinomainen</option>
                  <option value="4">⭐⭐⭐⭐ Hyvä</option>
                  <option value="3">⭐⭐⭐ Kohtalainen</option>
                  <option value="2">⭐⭐ Heikko</option>
                  <option value="1">⭐ Huono</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kommentti</label>
                <textarea
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder={`Kerro kokemuksestasi ${serviceName}-palvelusta...`}
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Lähetä palaute
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
