// 가족 캐릭터 그림 (디디가 직접 그린 그림, 바깥 파일 없이 이 안에서 그려요)
// 2026-12 다시 그림: 보험 수첩 테마에 맞춘 "도장 스티커" 모양. 남색 잉크 테두리 + 수첩 색.
// 저장값(id: mom, dad, …)은 그대로라서 예전에 고른 캐릭터도 이어져요.
(function () {
  const INK = "#1E2F57", SKIN = "#F7D5B5", CHEEK = "#F2A28F", W = 1.4;
  const line = `stroke="${INK}" stroke-width="${W}" stroke-linejoin="round" stroke-linecap="round"`;
  // 도장처럼 둥근 바탕 + 안쪽 테두리
  const wrap = (bg, inner) =>
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    `<circle cx="32" cy="32" r="32" fill="${bg}"/><circle cx="32" cy="32" r="29.5" fill="none" stroke="${INK}" stroke-opacity=".16" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>` +
    `<clipPath id="avclip"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#avclip)">${inner}</g></svg>`;
  const eyes = (y = 32, gap = 5) => `<circle cx="${32 - gap}" cy="${y}" r="1.7" fill="${INK}"/><circle cx="${32 + gap}" cy="${y}" r="1.7" fill="${INK}"/>`;
  const cheeks = (y = 35.5, gap = 8.5) => `<ellipse cx="${32 - gap}" cy="${y}" rx="2.4" ry="1.6" fill="${CHEEK}" opacity=".7"/><ellipse cx="${32 + gap}" cy="${y}" rx="2.4" ry="1.6" fill="${CHEEK}" opacity=".7"/>`;
  const smile = (y = 36.2) => `<path d="M29.4 ${y}q2.6 2.6 5.2 0" fill="none" ${line}/>`;
  const glasses = `<g fill="none" ${line}><circle cx="27" cy="32" r="3.9"/><circle cx="37" cy="32" r="3.9"/><path d="M30.9 32h2.2"/></g>`;
  const body = (shirt, extra = "") => `<path d="M13 64c0-10 8.5-15.5 19-15.5S51 54 51 64z" fill="${shirt}" ${line}/><path d="M28.5 45.5h7v4.5q-3.5 2.4-7 0z" fill="${SKIN}" ${line}/>${extra}`;
  const head = () => `<circle cx="18.8" cy="32.5" r="3" fill="${SKIN}" ${line}/><circle cx="45.2" cy="32.5" r="3" fill="${SKIN}" ${line}/><circle cx="32" cy="31" r="13.2" fill="${SKIN}" ${line}/>`;
  const happy = (y = 32, gap = 5) => `<path d="M${30 - gap - 0.2} ${y + 0.6}q2.2-2.6 4.4 0M${34 + gap - 4.2} ${y + 0.6}q2.2-2.6 4.4 0" fill="none" ${line}/>`;
  const lashEyes = (y = 32, gap = 5) => eyes(y, gap) + `<path d="M${32 - gap - 1.6} ${y - 0.6}l-1.6-.2M${32 + gap + 1.6} ${y - 0.6}l1.6-.2" ${line}/>`;
  const sparkle = (y = 32, gap = 5.2) => `<circle cx="${32 - gap}" cy="${y}" r="2.3" fill="${INK}"/><circle cx="${32 + gap}" cy="${y}" r="2.3" fill="${INK}"/><circle cx="${32 - gap + 0.8}" cy="${y - 0.8}" r=".8" fill="#fff"/><circle cx="${32 + gap + 0.8}" cy="${y - 0.8}" r=".8" fill="#fff"/>`;
  const squareGlasses = `<g fill="none" ${line}><rect x="22.6" y="28.6" width="8.4" height="6.6" rx="1.6"/><rect x="33" y="28.6" width="8.4" height="6.6" rx="1.6"/><path d="M31 31.4h2"/></g>`;
  const person = ({ bg, shirt, back = "", front = "", acc = "", bodyExtra = "", face }) =>
    wrap(bg, back + body(shirt, bodyExtra) + head() + front + (face || eyes() + cheeks() + smile()) + acc);

  const BROWN = "#7A4B33", DARK = "#33251E", GREY = "#CFCBD6";
  const A = {
    mom: { label: "엄마", svg: person({
      bg: "#FCE4DA", shirt: "#E8775F",
      back: `<path d="M16.5 32c0-19 31-19 31 0v14.5q0 3-3 3h-25q-3 0-3-3z" fill="${BROWN}" ${line}/>`,
      front: `<path d="M18.8 28.5c1.5-12 25-13 26.4 0-7-1-13-4-15.5-8-2 4-5.5 6.8-10.9 8z" fill="${BROWN}" ${line}/>`,
      acc: `<circle cx="18.8" cy="37" r="1.3" fill="#E9B949"/><circle cx="45.2" cy="37" r="1.3" fill="#E9B949"/>`,
      bodyExtra: `<path d="M25 50.5q7 5 14 0" fill="none" ${line}/>` }) },
    dad: { label: "아빠", svg: person({
      bg: "#DCE7F6", shirt: "#8DB3E2",
      front: `<path d="M18.8 28c-1-13 26.4-14.5 26.4-1-2.5-4-7-6-12.5-6-6 0-10.5 2.5-13.9 7z" fill="${DARK}" ${line}/>`,
      bodyExtra: `<path d="M26 49l6 5 6-5" fill="none" ${line}/><path d="M32 54l-2 10h4z" fill="${INK}"/>` }) },
    grandma: { label: "할머니", svg: person({
      bg: "#ECE6F7", shirt: "#B9A6E0",
      back: `<circle cx="32" cy="14.5" r="6" fill="${GREY}" ${line}/>`,
      front: `<path d="M18.8 30c0-15.5 26.4-15.5 26.4 0-5-5.5-21.4-5.5-26.4 0z" fill="${GREY}" ${line}/>`,
      acc: glasses + `<path d="M24 54.5h16" stroke="#fff" stroke-width="1.8" stroke-dasharray="1.8 2.2" stroke-linecap="round"/>` }) },
    grandpa: { label: "할아버지", svg: person({
      bg: "#DDF0E6", shirt: "#6FB59A",
      front: `<path d="M19.2 34c-1.2-6 .3-10 3.3-11.5l.6 11zM44.8 34c1.2-6-.3-10-3.3-11.5l-.6 11z" fill="${GREY}" ${line}/>`,
      face: eyes() + cheeks() + `<path d="M26.8 36.8q5.2-3 10.4 0-5.2 2-10.4 0z" fill="${GREY}" ${line}/>`,
      acc: glasses + `<path d="M28 49.5v6M36 49.5v6" ${line}/>` }) },
    girl: { label: "딸", svg: person({
      bg: "#FCF0CC", shirt: "#E9B949",
      back: `<circle cx="14.8" cy="27.5" r="5.6" fill="${BROWN}" ${line}/><circle cx="49.2" cy="27.5" r="5.6" fill="${BROWN}" ${line}/>`,
      front: `<path d="M18.8 29.5c0-14 26.4-14 26.4 0-4-3.5-8-4.5-10-7.5-3 3.8-11 4.8-16.4 7.5z" fill="${BROWN}" ${line}/>`,
      acc: `<path d="M17.5 21.5l-4.5-3v6zM17.5 21.5l4.5-3v6z" fill="#E8775F" ${line}/><path d="M46.5 21.5l-4.5-3v6zM46.5 21.5l4.5-3v6z" fill="#E8775F" ${line}/>` }) },
    boy: { label: "아들", svg: person({
      bg: "#DCEFEC", shirt: "#5FA8A0",
      front: `<path d="M18.8 28.5l1.2-8.5 4.8 2.8 3.6-6.3 3.8 4.6 4.6-5.4 1.8 6.6 4.6-.8v7c-6-5-18.4-6-24.4 0z" fill="${DARK}" ${line}/>`,
      bodyExtra: `<path d="M16 57.5h32" stroke="#fff" stroke-width="2.4"/>` }) },
    baby: { label: "아기", svg: wrap("#FFF4C9",
      body("#FFE38A", `<path d="M25.5 49q6.5 6 13 0" fill="#fff" ${line}/>`) + head() +
      `<path d="M31 17.8c-3.5-4.5 3.5-7.5 4.5-3" fill="none" ${line}/>` +
      eyes(32, 5) + cheeks(36.2) + `<circle cx="32" cy="38.4" r="2.3" fill="#E8775F" ${line}/>`) },
    me: { label: "나", svg: person({
      bg: "#E3E9F6", shirt: "#2E4A86",
      back: `<path d="M17 33c0-20.5 30-20.5 30 0v6q0 2.5-2.5 2.5h-25Q17 41.5 17 39z" fill="#4A3428" ${line}/>`,
      front: `<path d="M18.8 29c2-12 24.4-13 26.4 0-8.5-2.5-10.5-5.5-11.5-8.5-2 3.8-7.5 6.5-14.9 8.5z" fill="#4A3428" ${line}/>`,
      bodyExtra: `<circle cx="32" cy="57" r="1.5" fill="#E9B949"/>` }) },
    chicmom: { label: "쉬크한 엄마", svg: person({
      bg: "#E6E3EE", shirt: "#1E2F57",
      back: `<path d="M17 33c0-20 30-20 30 0v6.5q0 2-2 2H19q-2 0-2-2z" fill="#2B211C" ${line}/>`,
      front: `<path d="M18.8 31c0-15 24-17 26.4-3.5-6-1-12.5-3.6-15.6-7.5-1 5-5.5 9-10.8 11z" fill="#2B211C" ${line}/>`,
      face: lashEyes() + cheeks() + `<path d="M29.2 36.6q1.4-1 2.8-.3 1.4-.7 2.8.3-1.4 2.2-2.8 2.2t-2.8-2.2z" fill="#C9302C" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`,
      acc: `<circle cx="18.8" cy="37.4" r="2" fill="none" stroke="#E9B949" stroke-width="1.3"/><circle cx="45.2" cy="37.4" r="2" fill="none" stroke="#E9B949" stroke-width="1.3"/>`,
      bodyExtra: `<path d="M26 48.6q6 3 12 0v3.4q-6 2.6-12 0z" fill="#1E2F57" ${line}/>` }) },
    glassdad: { label: "안경 쓴 아빠", svg: person({
      bg: "#DCE7F6", shirt: "#7E8FB5",
      front: `<path d="M18.8 28.5c-.5-13 26.4-14 26.4-.5-3-2.5-6-5.5-9-6.5-1 2-8 3-17.4 7z" fill="${DARK}" ${line}/>`,
      face: eyes() + cheeks(37) + smile(37),
      acc: squareGlasses,
      bodyExtra: `<path d="M26 49l6 5.5 6-5.5" fill="#fff" ${line}/><path d="M32 54.5V64" ${line}/><circle cx="32" cy="58.5" r=".9" fill="${INK}"/>` }) },
    unnie: { label: "머리 긴 언니", svg: person({
      bg: "#F6E3EC", shirt: "#B98AC9",
      back: `<path d="M16.5 31c0-19.5 31-19.5 31 0v18h-31z" fill="#5A3A28" ${line}/>`,
      bodyExtra: `<path d="M17 44h6.4v15.5q-3.2 2-6.4 0zM40.6 44H47v15.5q-3.2 2-6.4 0z" fill="#5A3A28" ${line}/>`,
      front: `<path d="M18.8 30c0-15.5 26.4-15.5 26.4 0-3-4.5-6-7-13.2-7.5-7.2.5-10.2 3-13.2 7.5z" fill="#5A3A28" ${line}/>`,
      face: lashEyes() + cheeks() + smile(),
      acc: `<path d="M19.6 22.6q12.4-8.6 24.8 0" fill="none" stroke="#E8775F" stroke-width="2.6" stroke-linecap="round"/>` }) },
    sister: { label: "귀여운 여동생", svg: person({
      bg: "#FCF0CC", shirt: "#F2A28F",
      back: `<circle cx="20.5" cy="17.5" r="4.6" fill="${BROWN}" ${line}/><circle cx="43.5" cy="17.5" r="4.6" fill="${BROWN}" ${line}/><path d="M17.2 34c0-21 29.6-21 29.6 0v5H17.2z" fill="${BROWN}" ${line}/>`,
      front: `<path d="M18.8 29.5c0-14.5 26.4-14.5 26.4 0h-3.2l-1.2-3.2-1.6 3.2h-3.4l-1.2-3.4-1.4 3.4h-3.4l-1.2-3.4-1.4 3.4h-3.4l-1.4-3.2-1.2 3.2z" fill="${BROWN}" ${line}/>`,
      face: sparkle(33) + cheeks(37) + `<path d="M30.4 37.6q1.6 1.8 3.2 0" fill="none" ${line}/>`,
      acc: `<path d="M41.5 20.5l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="#E9B949" ${line}/>` }) },
    kindgrandpa: { label: "인자한 할아버지", svg: person({
      bg: "#DDF0E6", shirt: "#B07D55",
      front: `<path d="M19.2 33.5c-1.4-6.5.4-11 3.6-12.5l.8 11zM44.8 33.5c1.4-6.5-.4-11-3.6-12.5l-.8 11z" fill="#F2F0F5" ${line}/>`,
      face: happy(31.5) + `<path d="M24.5 27.6q2.5-1.6 5 0M34.5 27.6q2.5-1.6 5 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` + cheeks(35.5) +
        smile(35.8) + `<path d="M27 40.2q5 7 10 0-5 1.6-10 0z" fill="#DCD8E2" ${line}/>`,
      bodyExtra: `<path d="M32 48.5V64" ${line}/><circle cx="34.4" cy="54" r=".9" fill="${INK}"/><circle cx="34.4" cy="59" r=".9" fill="${INK}"/>` }) },
    kindgrandma: { label: "인자한 할머니", svg: person({
      bg: "#ECE6F7", shirt: "#E8775F",
      back: `<g fill="${GREY}" ${line}><circle cx="20" cy="24" r="4.4"/><circle cx="25.5" cy="18.6" r="4.6"/><circle cx="32" cy="16.6" r="4.8"/><circle cx="38.5" cy="18.6" r="4.6"/><circle cx="44" cy="24" r="4.4"/></g>`,
      front: `<path d="M18.8 30c0-14 26.4-14 26.4 0-4-4-8-5-13.2-5s-9.2 1-13.2 5z" fill="${GREY}" ${line}/>`,
      face: happy(32) + cheeks(36) + smile(36.4),
      bodyExtra: `<g fill="#FFFDF5" stroke="${INK}" stroke-width=".8"><circle cx="25.6" cy="50.6" r="1.4"/><circle cx="28.6" cy="52.4" r="1.4"/><circle cx="32" cy="53" r="1.4"/><circle cx="35.4" cy="52.4" r="1.4"/><circle cx="38.4" cy="50.6" r="1.4"/></g>` }) },
    dog: { label: "강아지", svg: wrap("#FBEAD7",
      `<path d="M15 23c-3.5 8-1.5 18 4.5 18.5L21.5 24z" fill="#8A5A3B" ${line}/><path d="M49 23c3.5 8 1.5 18-4.5 18.5L42.5 24z" fill="#8A5A3B" ${line}/>` +
      `<ellipse cx="32" cy="35" rx="14.5" ry="13.5" fill="#E0B48A" ${line}/><ellipse cx="32" cy="40.5" rx="7.5" ry="5.6" fill="#FFF1E2" ${line}/>` +
      eyes(32, 6) + `<ellipse cx="32" cy="37.6" rx="2.6" ry="1.9" fill="${INK}"/><path d="M29.6 41.4q2.4 2 4.8 0" fill="none" ${line}/>`) },
    cat: { label: "고양이", svg: wrap("#FFE9D2",
      `<path d="M18.5 27l-2.5-14 11.5 7zM45.5 27l2.5-14-11.5 7z" fill="#F0A35E" ${line}/>` +
      `<ellipse cx="32" cy="35" rx="15" ry="13.2" fill="#F5B877" ${line}/>` + eyes(33, 6) + cheeks(37.8) +
      `<path d="M30.6 36.6h2.8L32 38z" fill="#E8775F"/><path d="M32 38q-1.7 2.3-3.4 1M32 38q1.7 2.3 3.4 1" fill="none" ${line}/>` +
      `<path d="M13.5 35h7M13.8 39l7-1.4M50.5 35h-7M50.2 39l-7-1.4" stroke="${INK}" stroke-width=".9" stroke-linecap="round"/>`) },
    rabbit: { label: "토끼", svg: wrap("#F2ECFF",
      `<ellipse cx="25" cy="15" rx="4.6" ry="11.5" fill="#fff" ${line}/><ellipse cx="39" cy="15" rx="4.6" ry="11.5" fill="#fff" ${line}/>` +
      `<ellipse cx="25" cy="16" rx="1.9" ry="7.5" fill="#F7C4CF"/><ellipse cx="39" cy="16" rx="1.9" ry="7.5" fill="#F7C4CF"/>` +
      `<ellipse cx="32" cy="38" rx="14.5" ry="12.6" fill="#fff" ${line}/>` + eyes(36, 6) + cheeks(41) +
      `<path d="M30.6 39.8h2.8L32 41.2z" fill="#E8775F"/><path d="M32 41.2q-1.5 2-2.9.8M32 41.2q1.5 2 2.9.8" fill="none" ${line}/>`) },
    bear: { label: "곰", svg: wrap("#F3E6DA",
      `<circle cx="19.5" cy="22" r="5.8" fill="#9B6A43" ${line}/><circle cx="44.5" cy="22" r="5.8" fill="#9B6A43" ${line}/>` +
      `<circle cx="19.5" cy="22" r="2.6" fill="#E0B48A"/><circle cx="44.5" cy="22" r="2.6" fill="#E0B48A"/>` +
      `<circle cx="32" cy="35" r="14.5" fill="#9B6A43" ${line}/><ellipse cx="32" cy="40" rx="7" ry="5.4" fill="#E0B48A" ${line}/>` + eyes(32, 6) +
      `<ellipse cx="32" cy="37.8" rx="2.5" ry="1.8" fill="${INK}"/><path d="M29.8 41.4q2.2 1.8 4.4 0" fill="none" ${line}/>`) },
    house: { label: "우리집", svg: wrap("#E4F0FB",
      `<path d="M43.5 15h5v11h-5z" fill="#C9583F" ${line}/>` +
      `<path d="M11.5 32.5L32 14l20.5 18.5z" fill="#E8775F" ${line}/>` +
      `<rect x="16.5" y="31" width="31" height="23" rx="2.5" fill="#FFFDF5" ${line}/>` +
      `<path d="M28 54V45a4.5 4.5 0 0 1 9 0v9z" fill="${INK}"/><circle cx="34.6" cy="49" r=".9" fill="#E9B949"/>` +
      `<rect x="20" y="38" width="6" height="6" rx="1.2" fill="#BFD8F2" ${line}/><rect x="38" y="38" width="6" height="6" rx="1.2" fill="#BFD8F2" ${line}/>` +
      `<path d="M8.5 54.5h47" stroke="#6FB59A" stroke-width="3" stroke-linecap="round"/>`) },
    car: { label: "자동차", svg: wrap("#FCF0CC",
      `<path d="M10.5 43c0-5 3-8 7-8l5-9q1.3-2.8 4.5-2.8h10q3.2 0 4.5 2.8l5 9c4 0 7 3 7 8v3.5q0 2.5-2.5 2.5h-38q-2.5 0-2.5-2.5z" fill="#E9B949" ${line}/>` +
      `<path d="M25 27h6.5v8H21.2zM34.5 27H39l3.8 8h-8.3z" fill="#BFD8F2" ${line}/>` +
      `<circle cx="20.5" cy="49.5" r="5.2" fill="${INK}"/><circle cx="20.5" cy="49.5" r="2" fill="#FFFDF5"/><circle cx="43.5" cy="49.5" r="5.2" fill="${INK}"/><circle cx="43.5" cy="49.5" r="2" fill="#FFFDF5"/>` +
      `<circle cx="14.2" cy="41" r="2" fill="#FFFDF5" ${line}/><circle cx="49.8" cy="41" r="2" fill="#FFFDF5" ${line}/>` +
      `<path d="M28 41.5q4 2.6 8 0" fill="none" ${line}/>`) },
  };
  // 예전에 고른 이모지 캐릭터는 같은 뜻의 그림으로 바꿔요
  const OLD = { "👩": "mom", "👨": "dad", "👵": "grandma", "👴": "grandpa", "👧": "girl", "👦": "boy", "👶": "baby",
    "🧑": "me", "🙂": "me", "😎": "me", "🐶": "dog", "🐾": "dog", "🐱": "cat", "🐰": "rabbit", "🐻": "bear",
    "🏠": "house", "🏡": "house", "🚗": "car", "🚙": "car", "🛵": "car" };
  window.AVATARS = A;
  window.avatarId = (v) => (A[v] ? v : OLD[v] || null);
})();
