const assert = require("node:assert/strict");
const { rankStreams } = require("./.test-build/src/rankStreams.js");
const { manifests } = require("./.test-build/src/manifest.js");
assert.notEqual(manifests.vf.id, manifests.stfr.id);
const streams = [
  { title: "Film.VFF.720p", url: "vf" },
  { name: "[TB ⚡] Debridio\n1080p", title: "Dune.2021.VOSTFR.FANSUB.1080p\n⚡ 1080p 4.39 GB\n🌐 FR", url: "vo" },
  { title: "Film_VF_STFR", url: "both" },
  { title: "MULTI", language: "fr", subtitles: [{lang:"fr",url:"external"}] },
  { title: "Bonus", tracks: [{type:"subtitle",lang:"fr"}], url: "sub" },
  { title: "Film.4K", audioTracks: ["fra"], url: "audio" }
];
const vf = rankStreams(streams, "vf");
const st = rankStreams(streams, "stfr");
assert.deepEqual(vf.map(s => s.url), ["audio","vf","both"]);
assert.deepEqual(st.map(s => s.url), ["vo","sub","both"]);
assert.equal(st[0].name, "VOSTFR\n1080p");
assert.equal(manifests.stfr.name, "FR Embedded First");
assert.equal(st[0].title, "Dune 2021 FANSUB\n[TB ⚡] Debridio\n4.39 GB");
for (const mode of ["vf", "stfr"]) {
  const input = { title: "Dune.VF.VOSTFR.1080p", description: "4.39 GB", url: "https://example.org/video" };
  const [result] = JSON.parse(JSON.stringify(rankStreams([input], mode)));
  assert.equal(result.title, "Dune\n4.39 GB");
  assert.equal("description" in result, false);
  assert.equal(result.url, input.url);
}
const [bonus] = rankStreams([{
  name: "[TB]\nDebridio\n1080p",
  title: "Dune.Premiere.Partie.2021.BONUS.VOSTFR.BluRay.x264.mkv\n5.43 GB"
}], "stfr");
assert.equal(bonus.title, "Dune Premiere Partie 2021 BONUS\n[TB] Debridio\nBluRay · x264 · 5.43 GB");
assert.equal(st[1].name, "ST FR");
assert.equal(vf[0].name, "VF\n4K");

