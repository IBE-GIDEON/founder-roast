import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getRecheck, upToDate } from "@/lib/recheck";
import { getReport } from "@/lib/reports";
import { scoreColor, watermarkHost } from "@/lib/site";
import { SCORE_KEYS, type ScoreKey } from "@/lib/types";

export const runtime = "nodejs";

let fontsCache: { name: string; data: Buffer; weight: 400 | 600 | 800; style: "normal" }[] | null = null;
async function fonts() {
  if (fontsCache) return fontsCache;
  const dir = path.join(process.cwd(), "assets", "fonts");
  const load = async (w: 400 | 600 | 800) => ({ name: "Inter", data: await readFile(path.join(dir, `inter-${w}.woff`)), weight: w, style: "normal" as const });
  try {
    const loaded = await Promise.all([load(400), load(600), load(800)]);
    fontsCache = loaded;
    return loaded;
  } catch {
    return [];
  }
}

/** Cloud silhouette from overlapping discs with top-lit shading (the OG renderer has no blur filter). */
function Puff({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // [left, top, diameter] as fractions of w / h
  const bumps: [number, number, number][] = [
    [0.0, 0.45, 0.32],
    [0.14, 0.18, 0.42],
    [0.36, 0.0, 0.5],
    [0.6, 0.22, 0.38],
    [0.76, 0.42, 0.3],
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", opacity: 0.92 }}>
      {bumps.map(([l, t, d], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: l * w,
            top: t * h,
            width: d * w,
            height: d * w,
            borderRadius: "50%",
            background: "linear-gradient(180deg, #ffffff 0%, #ffffff 55%, #e3ecf8 100%)",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: w * 0.04,
          top: h * 0.62,
          width: w * 0.94,
          height: h * 0.5,
          borderRadius: h,
          background: "linear-gradient(180deg, #ffffff 0%, #e8eff9 100%)",
        }}
      />
    </div>
  );
}

const SHORT_LABEL: Record<ScoreKey, string> = {
  design: "Design",
  trust: "Trust",
  positioning: "Positioning",
  revenue: "Revenue",
};

/** 1200×630 roast card: used as the og:image and as the downloadable image for X/LinkedIn posts. Watermarked. */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const r = await getReport(id);
  if (!r) return new Response("Not found", { status: 404 });

  const host = watermarkHost(req);
  const passed = await upToDate(r.id).catch(() => null);
  const fixRecheck = passed ? await getRecheck(passed.id).catch(() => null) : null;
  const glowUp = !!(fixRecheck && fixRecheck.allClear);
  const afterOverall = glowUp ? Math.max(r.overall, fixRecheck.after.overall) : r.overall;
  const overallGain = afterOverall - r.overall;

  const color = scoreColor(afterOverall);
  const verdict = r.verdict.length > 56 ? r.verdict.slice(0, 53).trimEnd() + "…" : r.verdict;
  const roast = r.roast.length > 148 ? r.roast.slice(0, 145).trimEnd() + "…" : r.roast;
  const firstBlindSpot = r.blindSpots?.[0]?.title
    ? r.blindSpots[0].title.length > 68
      ? r.blindSpots[0].title.slice(0, 65).trimEnd() + "…"
      : r.blindSpots[0].title
    : null;
  const subScores = SCORE_KEYS.map((k) => {
    const before = r.scores[k].score;
    const after = glowUp ? Math.max(before, fixRecheck.after.scores[k]) : before;
    return { key: k, label: SHORT_LABEL[k], score: after, delta: after - before };
  });
  const lowestSub = [...subScores].sort((a, b) => a.score - b.score)[0];
  const leakKey = !glowUp && lowestSub && lowestSub.score < 70 ? lowestSub.key : null;
  const fixedCount = glowUp ? fixRecheck.items.filter((i) => i.status === "fixed").length : 0;
  const totalCount = glowUp ? fixRecheck.items.length : 0;
  const fixedDate = glowUp
    ? new Date(fixRecheck.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";
  const download = new URL(req.url).searchParams.get("download") === "1";

  const img = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: glowUp
            ? "linear-gradient(180deg, #4c8ee4 0%, #7bb5ee 48%, #c7e8dc 100%)"
            : "linear-gradient(180deg, #6a9fe6 0%, #8cb8ef 45%, #c9ddf6 100%)",
          fontFamily: "Inter",
        }}
      >
        {/* soft clouds */}
        <Puff x={-90} y={470} w={480} h={230} />
        <Puff x={300} y={510} w={520} h={220} />
        <Puff x={760} y={455} w={520} h={250} />
        <Puff x={980} y={-70} w={300} h={150} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "36px 56px 28px 56px", width: "100%", height: "100%" }}>
          {/* top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "rgba(14,17,22,0.78)", fontWeight: 600 }}>
              <div
                style={{
                  display: "flex",
                  width: 13,
                  height: 13,
                  borderRadius: 7,
                  background: glowUp ? "#12b76a" : "#ff5a1f",
                  marginRight: 11,
                }}
              />
              {glowUp ? `${r.domain} fixed their roast` : `${r.domain} got roasted`}
            </div>
            {glowUp ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#ecfdf3",
                  border: "1.5px solid #abefc6",
                  color: "#067647",
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 0.6,
                  padding: "6px 15px",
                  borderRadius: 999,
                }}
              >
                FIXED &amp; VERIFIED
              </div>
            ) : r.category ? (
              <div
                style={{
                  display: "flex",
                  background: "rgba(255,255,255,0.68)",
                  color: "#0e1116",
                  fontSize: 16,
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                {r.category.length > 32 ? r.category.slice(0, 29).trimEnd() + "…" : r.category}
              </div>
            ) : (
              <div style={{ display: "flex" }} />
            )}
          </div>

          {/* main card */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background: "rgba(255,255,255,0.97)",
              borderRadius: 28,
              boxShadow: "0 30px 60px -20px rgba(30,70,140,0.45)",
              overflow: "hidden",
              width: "100%",
            }}
          >
            {/* upper verdict + score */}
            <div style={{ display: "flex", padding: "30px 40px 26px 40px", alignItems: "center" }}>
              {glowUp ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 256, marginRight: 32 }}>
                  <div
                    style={{
                      display: "flex",
                      background: "#ecfdf3",
                      border: "1px solid #abefc6",
                      color: "#067647",
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 0.6,
                      padding: "4px 12px",
                      borderRadius: 999,
                      marginBottom: 10,
                    }}
                  >
                    {overallGain > 0 ? `UP +${overallGain} POINTS` : "ALL CLEAR"}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline" }}>
                    <div style={{ display: "flex", fontSize: 42, fontWeight: 700, color: "#98a1b0", lineHeight: 1 }}>{r.overall}</div>
                    <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#12b76a", marginLeft: 10, marginRight: 10 }}>→</div>
                    <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color, lineHeight: 1, letterSpacing: -4 }}>{afterOverall}</div>
                  </div>
                  <div style={{ display: "flex", fontSize: 19, color: "#5b6474", marginTop: 6 }}>out of 100</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 204, marginRight: 34 }}>
                  <div style={{ display: "flex", fontSize: 126, fontWeight: 800, color, lineHeight: 1, letterSpacing: -5 }}>{r.overall}</div>
                  <div style={{ display: "flex", fontSize: 20, color: "#98a1b0", marginTop: 6 }}>out of 100</div>
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", flex: 1, borderLeft: "2px solid #e6e9ef", paddingLeft: 34 }}>
                <div style={{ display: "flex", fontSize: 36, fontWeight: 800, color: "#0e1116", letterSpacing: -0.8, lineHeight: 1.12 }}>
                  {glowUp ? `Fixed! ${r.overall} → ${afterOverall}/100` : verdict}
                </div>
                <div style={{ display: "flex", fontSize: 22, color: "#30363f", marginTop: 14, lineHeight: 1.38 }}>
                  {glowUp
                    ? `${r.domain} cleared its Fix Check on ${fixedDate} — up from “${verdict}”.`
                    : `“${roast}”`}
                </div>
              </div>
            </div>

            {/* bottom strip: 4 sub-score pills + blind spot / fix check verified banner */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "1.5px solid #e6e9ef",
                background: "#fafbfc",
                padding: "18px 40px 20px 40px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                {subScores.map((s, idx) => {
                  const isLeak = leakKey === s.key;
                  const c = scoreColor(s.score);
                  return (
                    <div
                      key={s.key}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        background: isLeak ? "#fffbfa" : "#ffffff",
                        border: isLeak ? "1.5px solid #fecdca" : "1.5px solid #e6e9ef",
                        borderRadius: 999,
                        padding: "7px 15px",
                        marginRight: idx < subScores.length - 1 ? 10 : 0,
                      }}
                    >
                      <div style={{ display: "flex", width: 9, height: 9, borderRadius: 5, background: c, marginRight: 8 }} />
                      <div style={{ display: "flex", fontSize: 16, fontWeight: 600, color: isLeak ? "#b42318" : "#5b6474", marginRight: 7 }}>
                        {s.label}
                      </div>
                      <div style={{ display: "flex", fontSize: 18, fontWeight: 800, color: c }}>{s.score}</div>
                      {s.delta > 0 && (
                        <div
                          style={{
                            display: "flex",
                            marginLeft: 7,
                            background: "#ecfdf3",
                            color: "#067647",
                            fontSize: 14,
                            fontWeight: 800,
                            padding: "2px 7px",
                            borderRadius: 999,
                          }}
                        >
                          +{s.delta}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {glowUp ? (
                <div style={{ display: "flex", alignItems: "center", marginTop: 14 }}>
                  <div
                    style={{
                      display: "flex",
                      background: "#ecfdf3",
                      border: "1px solid #abefc6",
                      color: "#067647",
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: 0.8,
                      padding: "5px 10px",
                      borderRadius: 6,
                      marginRight: 12,
                    }}
                  >
                    FIX CHECK PASSED
                  </div>
                  <div style={{ display: "flex", fontSize: 19, fontWeight: 600, color: "#0e1116" }}>
                    {totalCount > 0
                      ? `${fixedCount} of ${totalCount} original findings verified fixed`
                      : `Verified up to date on ${fixedDate}`}
                  </div>
                </div>
              ) : (
                firstBlindSpot && (
                  <div style={{ display: "flex", alignItems: "center", marginTop: 14 }}>
                    <div
                      style={{
                        display: "flex",
                        background: "#fef3f2",
                        border: "1px solid #fecdca",
                        color: "#b42318",
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 0.8,
                        padding: "5px 10px",
                        borderRadius: 6,
                        marginRight: 12,
                      }}
                    >
                      BLIND SPOT #1
                    </div>
                    <div style={{ display: "flex", fontSize: 19, fontWeight: 600, color: "#0e1116" }}>{firstBlindSpot}</div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* footer row + watermark */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", fontSize: 19, fontWeight: 600, color: "rgba(14,17,22,0.68)" }}>
              {glowUp ? "See the before & after landing page teardown →" : "Full teardown, competitor gaps & hero rewrite →"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#0e1116",
                color: "white",
                fontSize: 21,
                fontWeight: 600,
                padding: "10px 20px",
                borderRadius: 999,
              }}
            >
              <div style={{ display: "flex", width: 11, height: 11, borderRadius: 6, background: glowUp ? "#12b76a" : "#ff5a1f", marginRight: 10 }} />
              Roast yours at {host}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() },
  );

  const headers = new Headers(img.headers);
  headers.set("Cache-Control", "public, max-age=300, s-maxage=600");
  const safeDomain = r.domain.replace(/[^a-z0-9.-]/gi, "-");
  if (download) headers.set("Content-Disposition", `attachment; filename="roast-${safeDomain}.png"`);
  return new Response(img.body, { status: 200, headers });
}
