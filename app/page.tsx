"use client";


import { useState } from "react";
import Link from "next/link";
import { tours } from "@/app/data/tours";

export default function Page() {
  const [season, setSeason] = useState("すべて");

  const filtered =
    season === "すべて"
      ? tours
      : tours.filter((t) => t.seasons.includes(season));

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <h1>観光を、関係に変える</h1>
          <p>ゆっくりずむ中川｜自然・食・地域をつなぐ体験</p>
        </div>
      </section>

      <section className="intro">
        <h2>ゆっくりずむ中川</h2>
        <p>
          中川町の自然や季節の変化、地域の暮らしにふれながら、
          その土地の魅力をゆっくり味わう体験をご案内します。
        </p>
      </section>

      <section className="filter-area">
        {["すべて", "春", "夏", "秋", "冬"].map((s) => (
          <button
            key={s}
            className={season === s ? "filter-btn active" : "filter-btn"}
            onClick={() => setSeason(s)}
          >
            {s}
          </button>
        ))}
      </section>

      <section className="cards">
        {filtered.map((t) => (
          <article className="card" key={t.slug}>
            <img src={t.img} alt={t.title} className="card-image" />

            <div className="card-body">
              <p className="card-season">{t.seasons.join("・")}</p>
              <h3>{t.title}</h3>
              <p className="card-desc">{t.desc}</p>
              <p>⏱ {t.time}</p>
              <p>💰 {t.price}</p>

              <Link href={`/tours/${t.slug}`} className="detail-btn">
                詳細を見る
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="contact">
        <h2>お問い合わせ</h2>
        <p>メール：info@yukkureism.com</p>
        <p>ゆっくりずむ中川</p>
        <p>所在地：北海道中川町</p>
      </section>
    </main>
  );
}