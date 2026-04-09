import { tours } from "@/app/data/tours";

export default async function TourDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const tour = tours.find((t) => t.slug === slug);

  if (!tour) {
    return <div>ツアーが見つかりません</div>;
  }

  return (
    <main style={{ padding: "40px" }}>
      <h1>{tour.title}</h1>

      <img
        src={tour.img}
        alt={tour.title}
        style={{
          width: "100%",
          maxWidth: "700px",
          borderRadius: "12px",
          display: "block",
          marginBottom: "20px",
        }}
      />

      <p style={{ marginBottom: "16px" }}>{tour.detail}</p>
      <p>時間：{tour.time}</p>
      <p>料金：{tour.price}</p>
    </main>
  );
}