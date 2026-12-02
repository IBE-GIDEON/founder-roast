import "server-only";
import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { formatPriceRange } from "./priceFormat";
import { SCORE_KEYS, SCORE_META, type Report } from "./types";
import { scoreColor, SITE_NAME } from "./site";

// Never split words with hyphens.
Font.registerHyphenationCallback((word) => [word]);

/**
 * Built-in PDF Helvetica uses WinAnsi encoding. Normalize symbols and strip astral emojis/unsupported
 * characters from crawled site copy or AI output so PDFs never render garbled glyphs.
 */
function safePdfText(input: string): string {
  return (input || "")
    .replace(/\u20a6/g, "NGN ")
    .replace(/[\u2192\u2794]/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u2194/g, "<->")
    .replace(/[\u2713\u2714\u2705]/g, "[ok]")
    .replace(/[\u2717\u2718\u274c]/g, "[x]")
    .replace(/[\u2605\u2606]/g, "*")
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/\u2260/g, "!=")
    .replace(/[\u200b-\u200f\u2028-\u202f\ufeff]/g, "")
    .replace(/\u00a0/g, " ")
    // Strip surrogate pairs (emojis / astral plane) and control chars except newline/tab.
    .replace(/[\uD800-\uDFFF]/g, "")
    .replace(/[^\x09\x0a\x20-\x7e\u00a1-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac\u2122]/g, "")
    .replace(/  +/g, " ")
    .trim();
}

function clip(input: string, max: number): string {
  const clean = safePdfText(input);
  return clean.length > max ? `${clean.slice(0, max - 3).trimEnd()}...` : clean;
}

function concisePagePath(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./i, "");
    const path = u.pathname === "/" ? "" : u.pathname.replace(/\/+$/, "");
    return clip(`${host}${path}`, 58);
  } catch {
    return clip(rawUrl.replace(/^https?:\/\/(www\.)?/i, ""), 58);
  }
}

const ink = "#0e1116";
const muted = "#5b6474";
const line = "#e6e9ef";
const sky = "#4f8fe6";

const s = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 64, paddingHorizontal: 48, fontFamily: "Helvetica", fontSize: 10.5, color: ink, lineHeight: 1.5 },
  cover: { padding: 0, fontFamily: "Helvetica", color: ink },
  coverSky: { backgroundColor: "#8fb9ef", height: 250, paddingHorizontal: 48, paddingTop: 40, position: "relative" },
  brand: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: "#ffffff", letterSpacing: 0.4 },
  coverTitle: { fontSize: 26, fontFamily: "Helvetica-Bold", color: "#ffffff", marginTop: 32, lineHeight: 1.15 },
  coverSub: { fontSize: 11.5, color: "#eef4fd", marginTop: 8 },
  scoreCard: { marginHorizontal: 48, marginTop: -56, backgroundColor: "#ffffff", borderRadius: 12, padding: 20, borderWidth: 1, borderColor: line, flexDirection: "row", alignItems: "center" },
  bigScore: { fontSize: 52, fontFamily: "Helvetica-Bold", lineHeight: 1 },
  bigScoreOf: { fontSize: 12, color: muted, marginTop: 4 },
  verdict: { fontSize: 14.5, fontFamily: "Helvetica-Bold", marginBottom: 5 },
  roast: { fontSize: 10.5, color: "#30363f", fontFamily: "Helvetica-Oblique", lineHeight: 1.45 },
  grid: { flexDirection: "row", marginHorizontal: 48, marginTop: 16, gap: 6 },
  gridItem: { flex: 1, borderWidth: 1, borderColor: line, borderRadius: 8, padding: 9, backgroundColor: "#ffffff" },
  gridLabel: { fontSize: 7.5, color: muted, textTransform: "uppercase", letterSpacing: 0.6 },
  gridScore: { fontSize: 20, fontFamily: "Helvetica-Bold", marginTop: 3 },
  gridHook: { fontSize: 7.5, color: muted, marginTop: 5, lineHeight: 1.3 },
  bar: { height: 3, backgroundColor: "#eef1f5", borderRadius: 2, marginTop: 5 },
  table: { borderWidth: 1, borderColor: line, borderRadius: 8, marginBottom: 14, overflow: "hidden" },
  tableHead: { flexDirection: "row", backgroundColor: "#fafbfc", borderBottomWidth: 1, borderBottomColor: line, paddingVertical: 6, paddingHorizontal: 8 },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: line, paddingVertical: 6, paddingHorizontal: 8, alignItems: "center" },
  tableRowYou: { backgroundColor: "#f5f9ff" },
  th: { fontSize: 7.5, color: muted, fontFamily: "Helvetica-Bold", textTransform: "uppercase", letterSpacing: 0.5 },
  td: { fontSize: 8.5, color: "#30363f", paddingRight: 6 },
  h2: { fontSize: 18, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  h3: { fontSize: 12.5, fontFamily: "Helvetica-Bold", marginTop: 14, marginBottom: 6 },
  eyebrow: { fontSize: 9, color: sky, fontFamily: "Helvetica-Bold", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 },
  p: { color: "#30363f", marginBottom: 6 },
  bullet: { flexDirection: "row", marginBottom: 5 },
  dot: { width: 14, color: muted },
  section: { marginBottom: 26 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderBottomWidth: 1, borderBottomColor: line, paddingBottom: 8, marginBottom: 10 },
  pill: { fontSize: 8.5, paddingVertical: 2, paddingHorizontal: 7, borderRadius: 8, backgroundColor: "#eef4fd", color: "#2c5fa8", marginLeft: 6 },
  growth: { borderWidth: 1, borderColor: line, borderRadius: 10, padding: 14, marginBottom: 10 },
  rewriteBox: { borderWidth: 1, borderColor: "#cfe0f7", backgroundColor: "#f5f9ff", borderRadius: 12, padding: 22, marginTop: 8 },
  rwHeadline: { fontSize: 22, fontFamily: "Helvetica-Bold", lineHeight: 1.2 },
  rwSub: { fontSize: 12, color: "#3b4250", marginTop: 8 },
  rwCtas: { flexDirection: "row", marginTop: 14, gap: 8 },
  ctaDark: { backgroundColor: ink, color: "#fff", paddingVertical: 7, paddingHorizontal: 14, borderRadius: 14, fontSize: 10, fontFamily: "Helvetica-Bold" },
  ctaLight: { borderWidth: 1, borderColor: "#c5cfdd", paddingVertical: 7, paddingHorizontal: 14, borderRadius: 14, fontSize: 10 },
  vpRow: { flexDirection: "row", gap: 10, marginTop: 14 },
  vp: { flex: 1, backgroundColor: "#ffffff", borderRadius: 8, padding: 12, borderWidth: 1, borderColor: line },
  footer: { position: "absolute", bottom: 26, left: 48, right: 48, flexDirection: "row", justifyContent: "space-between", fontSize: 8.5, color: "#98a1b0" },
  watermark: { position: "absolute", top: 380, left: 40, right: 40, textAlign: "center", fontSize: 54, color: "#f1f4f8", fontFamily: "Helvetica-Bold", transform: "rotate(-28deg)" },
});

function Bullets({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((t, i) => (
        <View key={i} style={s.bullet}>
          <Text style={s.dot}>•</Text>
          <Text style={{ flex: 1, color: "#30363f" }}>{safePdfText(t)}</Text>
        </View>
      ))}
    </View>
  );
}

function Footer({ host, domain }: { host: string; domain: string }) {
  return (
    <View style={s.footer} fixed>
      <Text>
        {SITE_NAME} · {safePdfText(host)}
      </Text>
      <Text>{safePdfText(domain)}</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
    </View>
  );
}

function ReportPdf({ r, host }: { r: Report; host: string }) {
  const date = new Date(r.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const pages = r.site.pagesCrawled.slice(0, 4).map(concisePagePath);
  const extraPagesCount = Math.max(0, r.site.pagesCrawled.length - pages.length);
  const coverScores: { key: string; label: string; score: number; hook: string }[] = [
    ...SCORE_KEYS.map((k) => ({
      key: k,
      label: SCORE_META[k].label,
      score: r.scores[k].score,
      hook: r.scores[k].hook || "",
    })),
    ...(r.idea
      ? [{ key: "idea", label: "Idea", score: r.idea.score, hook: r.idea.verdict }]
      : []),
  ];
  const compWithSignals = r.competitors.filter((c) => c.signals);
  const showPageVsPage = !!(r.selfSignals && compWithSignals.length > 0);

  return (
    <Document title={`${SITE_NAME}: ${safePdfText(r.domain)}`} author={SITE_NAME} subject="Landing page roast">
      {/* Cover */}
      <Page size="A4" style={s.cover}>
        <View style={s.coverSky}>
          <Text style={s.brand}>{SITE_NAME.toUpperCase()}</Text>
          <Text style={s.coverTitle}>The full roast of{"\n"}{clip(r.domain, 42)}</Text>
          <Text style={s.coverSub}>
            {clip(r.company, 40)} · {date}
          </Text>
        </View>
        <View style={s.scoreCard}>
          <View style={{ width: 112 }}>
            <Text style={[s.bigScore, { color: scoreColor(r.overall) }]}>{r.overall}</Text>
            <Text style={s.bigScoreOf}>overall / 100</Text>
          </View>
          <View style={{ flex: 1, paddingLeft: 14, borderLeftWidth: 1, borderLeftColor: line }}>
            <Text style={s.verdict}>{clip(r.verdict, 80)}</Text>
            <Text style={s.roast}>“{clip(r.roast, 190)}”</Text>
          </View>
        </View>
        <View style={s.grid}>
          {coverScores.map((c) => (
            <View key={c.key} style={s.gridItem}>
              <Text style={s.gridLabel}>{c.label}</Text>
              <Text style={[s.gridScore, { color: scoreColor(c.score) }]}>{c.score}</Text>
              <View style={s.bar}>
                <View style={{ height: 3, borderRadius: 2, width: `${c.score}%`, backgroundColor: scoreColor(c.score) }} />
              </View>
              {c.hook ? <Text style={s.gridHook}>{clip(c.hook, 50)}</Text> : null}
            </View>
          ))}
        </View>
        <View style={{ marginHorizontal: 48, marginTop: 18 }}>
          <Text style={s.eyebrow}>What they do</Text>
          <Text style={[s.p, { fontSize: 10 }]}>{clip(r.oneLiner, 150)}</Text>
          <Text style={[s.eyebrow, { marginTop: 10 }]}>Pages analysed</Text>
          <Text style={[s.p, { fontSize: 9, color: muted, lineHeight: 1.45 }]}>
            {pages.join("\n")}
            {extraPagesCount > 0 ? `\n+ ${extraPagesCount} more` : ""}
          </Text>
        </View>
        <Footer host={host} domain={r.domain} />
      </Page>

      {/* Blind spots + competitors */}
      <Page size="A4" style={s.page}>
        <Text style={s.watermark} fixed>
          {safePdfText(host)}
        </Text>
        <Text style={s.eyebrow}>Part 1</Text>
        <Text style={[s.h2, { marginBottom: 14 }]}>Blind spots</Text>
        {r.blindSpots.map((b, i) => (
          <View key={i} style={s.growth} wrap={false}>
            <Text style={{ fontSize: 12.5, fontFamily: "Helvetica-Bold", marginBottom: 6 }}>
              {i + 1}. {safePdfText(b.title)}
            </Text>
            <Text style={[s.p, { color: muted }]}>Evidence: {safePdfText(b.evidence)}</Text>
            <Text style={s.p}>Fix: {safePdfText(b.fix)}</Text>
          </View>
        ))}
        {r.competitors.length > 0 && (
          <View>
            <Text style={[s.eyebrow, { marginTop: 16 }]}>Part 2</Text>
            <Text style={[s.h2, { marginBottom: 12 }]}>You vs. your competitors</Text>
            {showPageVsPage && r.selfSignals && (
              <View style={s.table} wrap={false}>
                <View style={s.tableHead}>
                  <Text style={[s.th, { flex: 1.6 }]}>Page vs page · Site</Text>
                  <Text style={[s.th, { flex: 1.3 }]}>Prices shown</Text>
                  <Text style={[s.th, { flex: 0.7 }]}>Free</Text>
                  <Text style={[s.th, { flex: 0.85 }]}>Proof</Text>
                  <Text style={[s.th, { flex: 1.3 }]}>Main button</Text>
                </View>
                {[
                  { name: `You (${r.domain})`, sig: r.selfSignals, you: true, pricingUnreadable: false },
                  ...compWithSignals.map((c) => ({ name: c.name, sig: c.signals!, you: false, pricingUnreadable: !!c.pricingUnreadable })),
                ].map((row, idx, arr) => {
                  const priceStr = row.pricingUnreadable
                    ? "Pricing page not readable"
                    : formatPriceRange(row.sig.pricing, row.sig.freeOffer, row.sig.hasPricingPage) ?? "-";
                  const isLast = idx === arr.length - 1;
                  return (
                    <View
                      key={`${row.you ? "you" : "comp"}-${idx}-${row.name}`}
                      style={[
                        s.tableRow,
                        ...(row.you ? [s.tableRowYou] : []),
                        ...(isLast ? [{ borderBottomWidth: 0 }] : []),
                      ]}
                    >
                      <Text style={[s.td, { flex: 1.6, fontFamily: row.you ? "Helvetica-Bold" : "Helvetica", color: ink }]}>
                        {clip(row.name, 28)}
                      </Text>
                      <Text style={[s.td, { flex: 1.3 }]}>{clip(priceStr, 26)}</Text>
                      <Text style={[s.td, { flex: 0.7, color: row.sig.freeOffer ? "#067647" : muted }]}>
                        {row.sig.freeOffer ? "Yes" : "No"}
                      </Text>
                      <Text style={[s.td, { flex: 0.85 }]}>{row.sig.proof ? `${row.sig.proof} signals` : "-"}</Text>
                      <Text style={[s.td, { flex: 1.3, paddingRight: 0 }]}>
                        {row.sig.primaryCta ? clip(row.sig.primaryCta, 24) : "-"}
                      </Text>
                    </View>
                  );
                })}
              </View>
            )}
            {r.competitors.map((c) => {
              const ins = r.comparison.find((x) => x.domain === c.domain);
              const readLabel = (c.pagesRead && c.pagesRead.length ? c.pagesRead : ["/"])
                .map((p) => (p === "/" ? "homepage" : p))
                .join(" + ");
              return (
                <View key={c.domain} style={s.growth} wrap={false}>
                  <Text style={{ fontSize: 12.5, fontFamily: "Helvetica-Bold" }}>
                    {safePdfText(c.name)} <Text style={{ color: muted, fontFamily: "Helvetica", fontSize: 10 }}>· {safePdfText(c.domain)}</Text>
                  </Text>
                  <Text style={{ fontSize: 8, color: muted, marginTop: 2 }}>
                    {`Checked ${readLabel}${c.pricingUnreadable ? " · Pricing page not readable" : ""}`}
                  </Text>
                  <Text style={[s.p, { color: muted, marginTop: 3 }]}>Their headline: “{safePdfText(c.headline)}”</Text>
                  {ins?.whyWinning ? <Text style={[s.p, { marginTop: 3 }]}>Why they&apos;re winning: {safePdfText(ins.whyWinning)}</Text> : null}
                  {ins && (
                    <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
                      {[
                        ["They do better", ins.theyDoBetter],
                        ["Where you win", ins.youDoBetter],
                        ["Steal this", ins.steal],
                      ].map(([k, v]) => (
                        <View key={k} style={{ flex: 1 }}>
                          <Text style={{ fontSize: 8, color: muted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>{k}</Text>
                          <Text style={{ fontSize: 9.5, color: "#30363f" }}>{safePdfText(v)}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                  {ins?.userComplaints && ins.userComplaints.length > 0 && (
                    <View style={{ marginTop: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: line }}>
                      <Text style={{ fontSize: 8, color: "#b42318", fontFamily: "Helvetica-Bold", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>
                        What users hate about them
                      </Text>
                      <Bullets
                        items={ins.userComplaints.map((u) => {
                          let host = "";
                          if (u.sourceUrl) {
                            try {
                              host = new URL(u.sourceUrl).hostname.replace(/^www\./i, "");
                            } catch {}
                          }
                          return host ? `${u.complaint} (${host})` : u.complaint;
                        })}
                      />
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
        <Footer host={host} domain={r.domain} />
      </Page>

      {/* The business: idea, features, graveyard */}
      {(r.idea || r.features || (r.graveyard?.length ?? 0) > 0 || (r.categoryTraps?.length ?? 0) > 0) && (
        <Page size="A4" style={s.page}>
          <Text style={s.watermark} fixed>
            {safePdfText(host)}
          </Text>
          <Text style={s.eyebrow}>Part 3</Text>
          <Text style={[s.h2, { marginBottom: 14 }]}>The business</Text>
          {r.idea && (
            <View style={s.growth} wrap={false}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
                <Text style={{ fontSize: 13, fontFamily: "Helvetica-Bold", flex: 1 }}>The idea: {safePdfText(r.idea.verdict)}</Text>
                <Text style={{ fontSize: 18, fontFamily: "Helvetica-Bold", color: scoreColor(r.idea.score) }}>{r.idea.score}</Text>
              </View>
              <Text style={[s.p, { color: muted }]}>{safePdfText(r.idea.summary)}</Text>
              {(
                [
                  ["Problem", r.idea.problem],
                  ["Timing", r.idea.timing],
                  ["Money", r.idea.money],
                  ["Moat", r.idea.moat],
                  ["Distribution", r.idea.distribution],
                ] as const
              )
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <Text key={k} style={s.p}>
                    <Text style={{ fontFamily: "Helvetica-Bold" }}>{k}: </Text>
                    {safePdfText(v)}
                  </Text>
                ))}
              {r.idea.hardQuestion ? (
                <Text style={[s.p, { marginTop: 4 }]}>
                  <Text style={{ fontFamily: "Helvetica-Bold" }}>The investor question: </Text>
                  {safePdfText(r.idea.hardQuestion)}
                </Text>
              ) : null}
              {r.idea.risks.length > 0 && <Bullets items={r.idea.risks} />}
            </View>
          )}
          {r.features && (
            <View style={s.growth} wrap={false}>
              <Text style={{ fontSize: 13, fontFamily: "Helvetica-Bold", marginBottom: 6 }}>Features</Text>
              <Text style={s.p}>
                <Text style={{ fontFamily: "Helvetica-Bold" }}>You offer: </Text>
                {r.features.yours.map(safePdfText).join(", ")}
              </Text>
              {r.features.unique.length > 0 && (
                <Text style={s.p}>
                  <Text style={{ fontFamily: "Helvetica-Bold" }}>Only you: </Text>
                  {r.features.unique.map(safePdfText).join(", ")}
                </Text>
              )}
              {r.features.gaps.map((g, i) => (
                <Text key={`${i}-${g.feature}`} style={s.p}>
                  <Text style={{ fontFamily: "Helvetica-Bold" }}>Gap: {safePdfText(g.feature)}</Text> ({g.who.map(safePdfText).join(", ")}). {safePdfText(g.why)}
                </Text>
              ))}
            </View>
          )}
          {(r.graveyard?.length ?? 0) > 0 ? (
            <View>
              <Text style={{ fontSize: 13, fontFamily: "Helvetica-Bold", marginTop: 6, marginBottom: 8 }}>The graveyard</Text>
              {r.graveyard!.map((g, i) => (
                <View key={`${i}-${g.name}`} style={s.growth} wrap={false}>
                  <Text style={{ fontSize: 12, fontFamily: "Helvetica-Bold" }}>
                    {safePdfText(g.name)} <Text style={{ color: muted, fontFamily: "Helvetica", fontSize: 10 }}>{safePdfText(g.years)}</Text>
                  </Text>
                  <Text style={[s.p, { color: muted }]}>{safePdfText(g.what)}</Text>
                  <Text style={s.p}>What went wrong: {safePdfText(g.whyFailed)}</Text>
                  <Text style={s.p}>Don&apos;t repeat it: {safePdfText(g.lesson)}</Text>
                </View>
              ))}
              <Text style={{ fontSize: 8.5, color: muted }}>Based on public reporting about these companies.</Text>
            </View>
          ) : (r.categoryTraps?.length ?? 0) > 0 ? (
            <View>
              <Text style={{ fontSize: 13, fontFamily: "Helvetica-Bold", marginTop: 6, marginBottom: 8 }}>Category failure traps</Text>
              {r.categoryTraps!.map((t, i) => (
                <View key={`${i}-${t.pattern}`} style={s.growth} wrap={false}>
                  <Text style={{ fontSize: 12, fontFamily: "Helvetica-Bold" }}>{safePdfText(t.pattern)}</Text>
                  <Text style={s.p}>Why it kills startups here: {safePdfText(t.whyItKills)}</Text>
                  <Text style={s.p}>How to avoid it: {safePdfText(t.howToAvoid)}</Text>
                </View>
              ))}
            </View>
          ) : null}
          <Footer host={host} domain={r.domain} />
        </Page>
      )}

      {/* Scores */}
      <Page size="A4" style={s.page}>
        <Text style={s.watermark} fixed>
          {safePdfText(host)}
        </Text>
        <Text style={s.eyebrow}>Part 4</Text>
        <Text style={[s.h2, { marginBottom: 18 }]}>The four scores</Text>
        {r.visualAudit && (
          <View style={s.growth} wrap={false}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <Text style={{ fontSize: 12.5, fontFamily: "Helvetica-Bold" }}>Visual inspection (1440x900 &amp; 390x844)</Text>
              <Text style={s.pill}>CTA above fold: {r.visualAudit.ctaVisibleWithoutScroll ? "Yes" : "No"}</Text>
            </View>
            <Text style={s.p}>{safePdfText(r.visualAudit.aboveFoldVerdict)}</Text>
            {(r.visualAudit.mobileIssues.length > 0 || r.visualAudit.visualFixes.length > 0) && (
              <View style={{ flexDirection: "row", gap: 16 }}>
                <View style={{ flex: 1 }}>
                  <Text style={s.h3}>Mobile issues</Text>
                  <Bullets items={r.visualAudit.mobileIssues.length ? r.visualAudit.mobileIssues : ["No major layout issues spotted on mobile."]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.h3}>Visual fixes</Text>
                  <Bullets items={r.visualAudit.visualFixes} />
                </View>
              </View>
            )}
          </View>
        )}
        {SCORE_KEYS.map((k) => {
          const sc = r.scores[k];
          return (
            <View key={k} style={s.section}>
              <View style={s.sectionHead} wrap={false}>
                <View>
                  <Text style={{ fontSize: 14, fontFamily: "Helvetica-Bold" }}>{SCORE_META[k].label}</Text>
                  <Text style={{ fontSize: 9, color: muted }}>{SCORE_META[k].blurb}</Text>
                </View>
                <Text style={{ fontSize: 22, fontFamily: "Helvetica-Bold", color: scoreColor(sc.score) }}>{sc.score}</Text>
              </View>
              <Text style={s.p}>{safePdfText(sc.summary)}</Text>
              <View style={{ flexDirection: "row", gap: 16 }}>
                <View style={{ flex: 1 }}>
                  <Text style={s.h3}>What&apos;s hurting you</Text>
                  <Bullets items={sc.issues} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.h3}>Fix it this week</Text>
                  <Bullets items={sc.fixes} />
                </View>
              </View>
            </View>
          );
        })}
        <Footer host={host} domain={r.domain} />
      </Page>

      {/* Buyer objections */}
      {(r.objections?.length ?? 0) > 0 && (
        <Page size="A4" style={s.page}>
          <Text style={s.watermark} fixed>
            {safePdfText(host)}
          </Text>
          <Text style={s.eyebrow}>Part 5</Text>
          <Text style={[s.h2, { marginBottom: 14 }]}>Buyer objections</Text>
          <Text style={[s.p, { color: muted, marginBottom: 14 }]}>
            The skeptical questions visitors ask on {safePdfText(r.domain)} that your page currently leaves unanswered — and exact copy to neutralize each one.
          </Text>
          {r.objections!.map((o, i) => (
            <View key={`${i}-${o.objection}`} style={s.growth} wrap={false}>
              <Text style={{ fontSize: 12, fontFamily: "Helvetica-Bold", marginBottom: 5 }}>
                {i + 1}. “{safePdfText(o.objection)}”
              </Text>
              <Text style={[s.p, { color: muted }]}>
                <Text style={{ fontFamily: "Helvetica-Bold", color: ink }}>Why they think it: </Text>
                {safePdfText(o.whyTheyThinkIt)}
              </Text>
              <View style={{ marginTop: 4, padding: 10, borderRadius: 6, backgroundColor: "#f5f9ff", borderWidth: 1, borderColor: "#cfe0f7" }}>
                <Text style={{ fontSize: 8, color: "#2c5fa8", fontFamily: "Helvetica-Bold", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>
                  Suggested copy to add
                </Text>
                <Text style={{ fontSize: 10, color: ink }}>{safePdfText(o.suggestedCopy)}</Text>
              </View>
            </View>
          ))}
          <Footer host={host} domain={r.domain} />
        </Page>
      )}

      {/* Growth */}
      <Page size="A4" style={s.page}>
        <Text style={s.watermark} fixed>
          {safePdfText(host)}
        </Text>
        <Text style={s.eyebrow}>Part {(r.objections?.length ?? 0) > 0 ? 6 : 5}</Text>
        <Text style={[s.h2, { marginBottom: 18 }]}>Growth plan</Text>
        {r.growth.map((g, i) => (
          <View key={i} style={s.growth} wrap={false}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
              <Text style={{ fontSize: 12, fontFamily: "Helvetica-Bold", flex: 1 }}>
                {i + 1}. {safePdfText(g.title)}
              </Text>
              <Text style={s.pill}>Impact: {g.impact}</Text>
              <Text style={s.pill}>Effort: {g.effort}</Text>
            </View>
            <Text style={s.p}>{safePdfText(g.detail)}</Text>
          </View>
        ))}
        <Footer host={host} domain={r.domain} />
      </Page>

      {/* Rewrite */}
      <Page size="A4" style={s.page}>
        <Text style={s.watermark} fixed>
          {safePdfText(host)}
        </Text>
        <Text style={s.eyebrow}>Part {(r.objections?.length ?? 0) > 0 ? 7 : 6}</Text>
        <Text style={s.h2}>Landing page rewrite</Text>
        <Text style={[s.p, { color: muted }]}>Copy you can paste into your hero today. Replace anything in [brackets] with your real numbers.</Text>
        <View style={s.rewriteBox}>
          {r.rewrite.headline ? <Text style={s.rwHeadline}>{safePdfText(r.rewrite.headline)}</Text> : null}
          {r.rewrite.subheadline ? <Text style={s.rwSub}>{safePdfText(r.rewrite.subheadline)}</Text> : null}
          {(r.rewrite.primaryCta || r.rewrite.secondaryCta) && (
            <View style={s.rwCtas}>
              {r.rewrite.primaryCta ? <Text style={s.ctaDark}>{safePdfText(r.rewrite.primaryCta)}</Text> : null}
              {r.rewrite.secondaryCta ? <Text style={s.ctaLight}>{safePdfText(r.rewrite.secondaryCta)}</Text> : null}
            </View>
          )}
          {r.rewrite.proofLine ? <Text style={{ fontSize: 9.5, color: muted, marginTop: 12 }}>{safePdfText(r.rewrite.proofLine)}</Text> : null}
          {r.rewrite.valueProps.length > 0 && (
            <View style={s.vpRow}>
              {r.rewrite.valueProps.map((v, i) => (
                <View key={i} style={s.vp}>
                  <Text style={{ fontFamily: "Helvetica-Bold", marginBottom: 4 }}>{safePdfText(v.title)}</Text>
                  <Text style={{ color: "#3b4250", fontSize: 9.5 }}>{safePdfText(v.body)}</Text>
                </View>
              ))}
            </View>
          )}
          {r.rewrite.closingLine ? <Text style={{ marginTop: 18, fontSize: 13, fontFamily: "Helvetica-Bold" }}>{safePdfText(r.rewrite.closingLine)}</Text> : null}
        </View>
        <View style={{ marginTop: 28, padding: 16, borderRadius: 10, backgroundColor: "#0e1116" }}>
          <Text style={{ color: "#ffffff", fontFamily: "Helvetica-Bold", fontSize: 12 }}>Fixed it? Run a fix check.</Text>
          <Text style={{ color: "#aab3c2", fontSize: 10, marginTop: 4 }}>
            Ship the changes, then open your private report link on {safePdfText(host)} to verify each original finding. Clear them all and get half back.
          </Text>
        </View>
        <Footer host={host} domain={r.domain} />
      </Page>
    </Document>
  );
}

export function renderReportPdf(r: Report, host: string): Promise<Buffer> {
  return renderToBuffer(<ReportPdf r={r} host={host} />);
}
