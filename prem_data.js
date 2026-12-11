/*
  prem_data.js — Single source of truth for Prem's Math Coach
  ============================================================
  Edit ONLY this file to update scores, skills, and sessions.
  Both index.html and Prems_Math_Coach_Dashboard.html read from it.

  After each unit test:
    1. Update lastUnit + currentUnit
    2. Push a new entry into scores[]
    3. Prepend a new entry into unitLog[]
    4. Adjust skills[] if needed
  That's it — both pages update automatically.
*/

var PREM_DATA = {

  // ── Meta ─────────────────────────────────────────────────────────
  updated:        '11 Dec 2026',
  coachStartDate: '2026-05-14',
  isaDate:        '2027-02-26',

  // ── Competition tests (online HTML, Lessons/Tests) ───────────────
  competitionTests: [
    { id:'COMP-KANG-BEN-2026', source:'Kangaroo Mathematics Thailand', paper:'Benjamin 2026', file:'Tests/Competition_Kangaroo_Benjamin_2026.html', questions:30, tiers:'3/4/5 points', maxScore:150, status:'Sat 6 Dec 2026 (round 2 saved; round 1 not saved) - 78.75/150, key unverified', builtOn:'5 Dec 2026', keySource:'self-derived by Chusaki, unverified', record:'TEST_RECORD_KANG2026.md', scoringScheme:'standard Kangaroo (assumed): start 30, +3/+4/+5, wrong minus a quarter, blank 0', resultsFile:'MATH_COMP_KangarooBenjamin2026_<date>_a<n>.json (save to SelfCheck Results)', score:78.75 }
  ],

  // ── Current state ────────────────────────────────────────────────
  currentUnit: { n:81, topic:'Unit 81: Graphs and tables - read the scale, change, total first, average (holiday unit 2, ISA Statistics)', status:'Paper Pending', buildNote:'Built 11 Dec 2026 per BUILD_PLAN_MATH_U81_Data_ReadTheScale.md v1.0. Lesson Data_Lesson_ReadTheScale.html (about 35 minutes; press Save at the end), then the paper Unit_081_Test_Data_ReadTheScale.docx on a different day (about 40 minutes): 16 questions, Part 1 Q1-12 (pass 10/12), Part 2 Q13-16 (Recall x2, Kangaroo x2, target 3/4), key question Q10. Fix-It on U80 Q1, Q9 and Q13. Gate verify_u81_plan.py --html --docx PASS.' },
  _M8archived: {
    n:'M8', outOf:20, score:18, markedScore:18, pct:90, delta:6, prevScore:12, prevOutOf:20, prevLabel:'M7 (verified)',
    coached: false, independentResult: true, distanceFromClass: 'Cumulative review of Units 70-79 (Shaping Maths 5A Ch.4 Triangles, Ch.5 Ratio, Ch.6 Volume; Ch.6 is the live chapter) plus older ISA skills. Sat alone (header box ticked); time not recorded; total, tier and block lines left blank on the paper',
    patternLabel: 'Milestone 8 &mdash; Units 70&ndash;79 &mdash; 18/20 verified (18 ticks) &mdash; sat alone 5 Dec 2026',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 5/6 &middot; Applied 5/6 &middot; Kangaroo 5/5 &middot; Cycle 8 block 7/9 &middot; Decay probe 6/6.</strong> Both misses are triangles: Q4 (turned triangle, 96, key 48: base &times; height with no &divide; 2) and Q10 (whole first, blank with a "?"). Ratio 3/3, Volume 3/3, Number &amp; Algebra 6/6, Statistics 2/2, Measurement &amp; Geometry 5/7. Full record: TEST_RECORD_M8.md. Observation only.',
    analysisLabel: 'Next: Unit 80 &mdash; Area: whole first (holiday unit 1, built 7 Dec 2026, plan v1.0)',
    analysisInsight: 'U80 is a lesson (about 35 minutes, press Save at the end) then a 16-question paper on a different day (about 40 minutes). Targets: every triangle &divide; 2 and whole first. Key question Q10.',
    qSummary: '<strong>Basic 3/3 | Intermediate 5/6 | Applied 5/6 | Kangaroo 5/5</strong> &mdash; 18/20 (90%) | Block 7/9 | Decay 6/6',
    qBreakdown: [
      { q:'Q1', topic:'right-angled triangle 19 and 6 (Ch.4)', lvl:'w', pass:true, note:'&#10003; 57.' },
      { q:'Q2', topic:'ratio 450 : 270 (Ch.5)', lvl:'w', pass:true, note:'&#10003; 5 : 3.' },
      { q:'Q3', topic:'2 l 45 ml in cm³ (Ch.6)', lvl:'w', pass:true, note:'&#10003; 2045.' },
      { q:'Q4', topic:'turned triangle, BC 12 upright, AD 8 (Ch.4)', lvl:'m', pass:false, note:'&#10007; 96; correct 48 cm². Column: 12 × 8 = 96 (a stroke above the 12). No ÷ 2. Red adult note written beside it: "He cant remember formula".' },
      { q:'Q5', topic:'84 marbles 5 : 7, how many more (Ch.5)', lvl:'m', pass:true, note:'&#10003; 14.' },
      { q:'Q6', topic:'cuboid picture, 7 × 3 × 2 (Ch.6)', lvl:'m', pass:true, note:'&#10003; 42.' },
      { q:'Q7', topic:'average of 13, 9, 17, 11, 20 (decay)', lvl:'m', pass:true, note:'&#10003; 14.' },
      { q:'Q8', topic:'09:47 to 13:15 (decay)', lvl:'m', pass:true, note:'&#10003; 3 h 28 min.' },
      { q:'Q9', topic:'order 0.62, 5/8, 3/5, 0.59 (decay)', lvl:'m', pass:true, note:'&#10003; 0.59, 3/5, 0.62, 5/8.' },
      { q:'Q10', topic:'rectangle 18 × 12, shaded SUR 70, find SUT (Ch.4)', lvl:'h', pass:false, note:'&#10007; blank, a "?" drawn at the answer line; correct 38 cm². Working area holds a heavy blue scribble over earlier writing; nothing readable.' },
      { q:'Q11', topic:'ratio 7 : 4, Ali gives 15, altogether (Ch.5)', lvl:'h', pass:true, note:'&#10003; 110.' },
      { q:'Q12', topic:'tank 35 × 20 × 30, depth 18, l and ml (Ch.6)', lvl:'h', pass:true, note:'&#10003; 8 l 400 ml.' },
      { q:'Q13', topic:'tables pattern 5, 8, 11, 62 people (decay)', lvl:'h', pass:true, note:'&#10003; 20.' },
      { q:'Q14', topic:'T-shirts, fraction Medium (decay)', lvl:'h', pass:true, note:'&#10003; 3/10.' },
      { q:'Q15', topic:'$240, 3/8 then 1/3 of the rest (decay)', lvl:'h', pass:true, note:'&#10003; $100.' },
      { q:'Q16', topic:'Kangaroo: face opposite 3', lvl:'k', pass:true, note:'&#10003; E.' },
      { q:'Q17', topic:'Kangaroo: triangle in 8 × 5 rectangle', lvl:'k', pass:true, note:'&#10003; C.' },
      { q:'Q18', topic:'Kangaroo: boys : girls 4 : 5', lvl:'k', pass:true, note:'&#10003; D.' },
      { q:'Q19', topic:'Kangaroo: 3×3×3 minus 7', lvl:'k', pass:true, note:'&#10003; B.' },
      { q:'Q20', topic:'Kangaroo: five numbers sum 85', lvl:'k', pass:true, note:'&#10003; E.' }
    ]
  },
  lastUnit: {
    n:80, outOf:12, score:10, markedScore:10, pct:83, delta:-1, prevScore:11, prevOutOf:12, prevLabel:'U79 (verified)',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Chapter 4 Area of Triangles plus Ch.5 and Ch.6 recall; the live school chapter was Ch.6 Volume, so off the live chapter. Sat alone (header box ticked). Paper started about 2 minutes after the last lesson save, the same evening (the plan said a different day). Lesson JSON: 17 minutes, finished, 6/6 screens',
    patternLabel: 'Unit 80 &mdash; Area, sat Thu 10 Dec 2026 &mdash; Part 1 10/12 verified (marked 10/12) &middot; Part 2 3/4 &middot; sat alone',
    patternInsight: '<strong>Part 1 10/12 &middot; Part 2 3/4.</strong> Pass 10/12 reached; Part 2 target 3/4 reached. Key question Q10 (whole first) right. Misses: Q1 (210, key 105: no &divide; 2), Q9 (139, key 144: path, two arithmetic slips), Q13 (42, key 30: recall ratio). Basic 2/3 &middot; Intermediate 5/5 &middot; Applied 3/4 &middot; Recall 1/2 &middot; Kangaroo 2/2. Full record: TEST_RECORD_U80.md. Observation only.',
    analysisLabel: 'Next: Unit 81 &mdash; Graphs and tables: read the scale, change, total first, average (holiday unit 2, built 11 Dec 2026, plan v1.0)',
    analysisInsight: 'U81 is a 6-screen lesson (about 35 minutes, press Save at the end) then a 16-question paper on a different day (about 40 minutes). Key question Q10. Fix-It on U80 Q1, Q9 and Q13. Kangaroo Corner: the shared number.',
    qSummary: '<strong>Part 1 10/12 | Part 2 3/4</strong> &mdash; U80',
    qBreakdown: [
      { q:'Part 1', topic:'Area: every triangle &divide; 2, whole first, add or take away, paths', lvl:'m', pass:true, note:'10/12 verified and marked. Misses Q1, Q9.' },
      { q:'Part 2', topic:'Recall + Kangaroo', lvl:'h', pass:true, note:'3/4. Miss Q13.' }
    ]
  },
  _U79archived: {
    n:79, outOf:12, score:11, markedScore:10, pct:92, delta:2, prevScore:9, prevOutOf:12, prevLabel:'U78 (verified)',
    coached: false, independentResult: null, distanceFromClass: 'Shaping Maths 5A Chapter 6 Volume, the live chapter. Provenance not stated (neither header box ticked). Lesson JSON: 12.6 active minutes, finished, 6/6 screens, 9 of 12 You do first try; paper scan file time 18 minutes after the last lesson save',
    patternLabel: 'Unit 79 &mdash; Volume 2, sat 29 Nov 2026 &mdash; Part 1 11/12 verified (marked 10/12) &middot; Part 2 3/4 &middot; provenance not stated',
    patternInsight: '<strong>Part 1 11/12 verified (teacher marked 10/12: Q7 correct but unmarked) &middot; Part 2 3/4.</strong> Pass 10/12 reached; Part 2 target 3/4 reached. Misses: Q4 (36, key 30), Q15 Kangaroo (A, key C). Q12 both answers right; Q8 and Q6 (U78 misses) right. Full record: TEST_RECORD_U79.md. Observation only.',
    analysisLabel: 'Next: Milestone 8 &mdash; Cycle 8 (Units 70&ndash;79) cold block + ISA decay probe + Kangaroo (built 2 Dec 2026, plan v1.0)',
    analysisInsight: 'M8 is test only: 20 questions, 60 minutes, sat alone this weekend. The Kangaroo Benjamin 2026 diagnostic goes on the other weekend day.',
    qSummary: '<strong>Part 1 11/12 (marked 10/12) | Part 2 3/4</strong> &mdash; U79',
    qBreakdown: [
      { q:'Part 1', topic:'Volume 2: floor x floors, how tall, litres and ml', lvl:'m', pass:true, note:'11/12 verified, 10/12 marked. Miss Q4.' },
      { q:'Part 2', topic:'Recall + Kangaroo', lvl:'h', pass:true, note:'3/4. Miss Q15.' }
    ]
  },
  _U78archived: {
    n:78, outOf:12, score:9, markedScore:10, pct:75, delta:3, prevScore:6, prevOutOf:12, prevLabel:'U77',
    coached: false, independentResult: null, distanceFromClass: 'Shaping Maths 5A Chapter 6 Volume, the live chapter. Sat alone (header box ticked); lesson JSON shows the whole lesson done, 13.8 active minutes',
    patternLabel: 'Unit 78 &mdash; Volume 1, scanned 21 Nov 2026 &mdash; Part 1 9/12 verified (marked 10/12) &middot; Part 2 4/4 &middot; sat alone',
    patternInsight: '<strong>Part 1 9/12 verified (teacher marked 10/12) &middot; Part 2 4/4.</strong> Pass 10/12 not reached on the verified count; Part 2 target 3/4 reached. Misses: Q6 side view (the paper had no FRONT or RIGHT marker), Q8 full box (14, key 7), Q12 second answer (120, key 15). Full record: TEST_RECORD_U78.md. Observation only.',
    analysisLabel: 'Next: Unit 79 &mdash; Volume 2: floor x floors, the cube, how tall, litres and ml (built 23 Nov 2026, plan v1.1)',
    analysisInsight: 'U79 is a lesson then a 16-question paper. Chapter 6 Volume, A4 to A6. Every solid picture now carries FRONT and RIGHT markers.',
    qSummary: '<strong>Part 1 9/12 (marked 10/12) | Part 2 4/4</strong> &mdash; U78',
    qBreakdown: [
      { q:'Part 1', topic:'Volume 1: floors, views, nets', lvl:'m', pass:false, note:'9/12 verified, 10/12 marked. Misses Q6, Q8, Q12 second answer.' },
      { q:'Part 2', topic:'Recall + Kangaroo', lvl:'h', pass:true, note:'4/4.' }
    ]
  },
  _U77archived: {
    n:77, outOf:12, score:6, markedScore:6, pct:50, delta:null, prevScore:39, prevOutOf:50, prevLabel:'U76 (50-mark mock, not comparable)',
    coached: false, independentResult: null, distanceFromClass: 'Shaping Maths 5A Chapter 5 Ratio, the day before the school test (Mon 16 Nov). Papers scanned 15 Nov, 21 and 53 minutes at most after the lesson JSON was saved; header provenance blank',
    patternLabel: 'Unit 77 &mdash; Sunday top-up, pinned paper &mdash; Part 1 6/12, Challenge 2/4 (verified = marked) &middot; provenance not stated',
    patternInsight: '<strong>Part 1 6/12 &middot; Challenge 2/4.</strong> DIVIDE LAST 0/5 across both papers. Full record: TEST_RECORD_U77.md. A second, retired Check paper was also sat (not in the plan).',
    analysisLabel: 'Next: Unit 78 &mdash; Volume 1: floor by floor, views, Kangaroo nets (built 16 Nov 2026, plan v1.0)',
    analysisInsight: 'U78 is a 6-screen lesson then a 16-question paper. Chapter 6 Volume; Kangaroo Corner cube nets.',
    qSummary: '<strong>Part 1 6/12 | Challenge 2/4</strong> &mdash; U77 pinned paper',
    qBreakdown: [
      { q:'Part 1', topic:'Ratio habits (pinned paper)', lvl:'m', pass:false, note:'6/12. Ticks on Q1, Q2, Q3, Q4, Q7, Q11.' },
      { q:'Challenge', topic:'Q13 and Q16 right', lvl:'h', pass:true, note:'2/4.' }
    ]
  },
  _U75archived: {
    n:75, outOf:12, score:9, markedScore:9, pct:75, delta:0, prevScore:9, prevOutOf:12, prevLabel:'U74',
    coached: false, independentResult: null, distanceFromClass: 'Shaping Maths 5A Chapter 5 Ratio, Core 1 (Activities 1\u20133), started at school 4 Nov; lesson and test the same day (lesson JSON 11:34\u201312:06 UTC, scan 12:30 UTC on 11 Nov; the plan had them on different days)',
    patternLabel: 'Unit 75 &mdash; Ratio part 1, scanned 11 Nov 2026 &mdash; 9/12 verified (marked 9/12) &middot; provenance not stated (neither &ldquo;I sat this&rdquo; box ticked)',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 3/4 &middot; Recall 3/4.</strong> Pass 10/12 not reached; Recall target 3/4 reached. Key question Q12 (perimeters to areas) right: 81 : 25. Wrong: Q6 (25 : 4 for 4 : 25, area of A written first), Q7 (4 : 7 for 4 : 11, 28 : 49 written, no total), Q10 (8 : 11 for 7 : 4, 4 years ago), Recall Q13 (40 cm for 41 cm&sup2;). Lesson JSON: 11:34&ndash;12:06 UTC, same day as the scan. Header lines (date, lesson finished on, I sat this) left blank. Q8 wording flagged as ambiguous. Full record in TEST_RECORD_U75.md. Observation only.',
    analysisLabel: 'Next: Unit 76 &mdash; Chapter 5 review for the school test (built 11 Nov 2026)',
    analysisInsight: 'U76 is one review lesson (the units method, three amounts, Fix-It for the four U75 slips) and a 50-mark school-format mock. Lesson Thu 12 or Fri 13 Nov, mock Sat 14 Nov, school test Mon 16 Nov.',
    qSummary: '<strong>Basic 3/3 | Intermediate 3/5 | Applied 3/4 | Recall 3/4</strong> &mdash; 9/12 (75%)',
    qBreakdown: [
      { q:'Q1', topic:'Count: plums to pears', lvl:'l', pass:true, note:'&#10003; 11 : 8.' },
      { q:'Q2', topic:'Simplest form 36 : 84', lvl:'l', pass:true, note:'&#10003; 3 : 7.' },
      { q:'Q3', topic:'Missing number 5 : 8 = 35 : ?', lvl:'l', pass:true, note:'&#10003; 56.' },
      { q:'Q4', topic:'Part : total, simplest (boys to pupils)', lvl:'m', pass:true, note:'&#10003; 5 : 9.' },
      { q:'Q5', topic:'Missing number 6 : ? = 42 : 63', lvl:'m', pass:true, note:'&#10003; 9.' },
      { q:'Q6', topic:'Squares: area of B to area of A', lvl:'m', pass:false, note:'&#10007; 25 : 4; correct 4 : 25. Areas 100 and 16 right; A written first.' },
      { q:'Q7', topic:'More than + part : total (Tom to total)', lvl:'m', pass:false, note:'&#10007; 4 : 7; correct 4 : 11. Working 28 : 49; no total written.' },
      { q:'Q8', topic:'Ages in 5 years', lvl:'m', pass:true, note:'&#10003; 3 : 2. Wording flagged ambiguous.' },
      { q:'Q9', topic:'Change (gives 4)', lvl:'h', pass:true, note:'&#10003; 5 : 4.' },
      { q:'Q10', topic:'Ages + more than, 4 years ago', lvl:'h', pass:false, note:'&#10007; 8 : 11; correct 7 : 4.' },
      { q:'Q11', topic:'Perimeter of a rectangle, width to length', lvl:'h', pass:true, note:'&#10003; 4 : 5.' },
      { q:'Q12', topic:'KEY: perimeters 36 and 20, area of A to area of B', lvl:'h', pass:true, note:'&#10003; 81 : 25.' }
    ]
  },
  _U74archived: {
    n:74, outOf:12, score:9, markedScore:9, pct:75, delta:0, prevScore:36, prevOutOf:50, prevLabel:'U73 (50-mark mock, not comparable)',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Chapter 4 (school test sat Wed 4 Nov, result awaited); lesson and test the same day (lesson 12:14-12:29 UTC, scan 13:26 UTC on 2 Nov; the plan had the test on Tue 3 Nov)',
    patternLabel: 'Unit 74 &mdash; Four moves before the school test, scanned 2 Nov 2026 &mdash; 9/12 verified (marked 9/12) &middot; alone ticked',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 4/5 &middot; Applied 2/4.</strong> Pass 10/12 not reached. Key question Q9 (Nina sticker, three squares) wrong: 56, correct 70, the 7 cm square written as 35. Q6 (b) 232 for 222 (14 x 2 written as 38). Q10 (a) 112 - 82 written as 28. Q6 and Q10 are two-part, so each scored 0. Count it 4/4. Lesson JSON: 14.9 min, finished false, only Y1 recorded. Lesson and test the same day. Full record in TEST_RECORD_U74.md. Observation only.',
    analysisLabel: 'Next: Unit 75 &mdash; Ratio, part 1 (built 10 Nov 2026)',
    analysisInsight: 'U75 opens Chapter 5 Ratio: finding a ratio, simplest form, work it out first. Its Fix-It Corner takes the three U74 slips. Lesson one day, test another day.',
    qSummary: '<strong>Basic 3/3 | Intermediate 4/5 | Applied 2/4</strong> &mdash; 9/12 (75%)',
    qBreakdown: [
      { q:'Q1', topic:'Rectangle 19 x 7 minus a white corner triangle', lvl:'l', pass:true, note:'&#10003; 98 cm&sup2;.' },
      { q:'Q2', topic:'Rectangle 12 x 4 plus 3 triangles', lvl:'l', pass:true, note:'&#10003; 78 cm&sup2;.' },
      { q:'Q3', topic:'Fence, perimeter first: find AB', lvl:'l', pass:true, note:'&#10003; 37 (unit written m&sup2; for a length).' },
      { q:'Q4', topic:'Square 24 minus a white triangle', lvl:'m', pass:true, note:'&#10003; 468 cm&sup2;.' },
      { q:'Q5', topic:'Square tile 16, 4 white triangles', lvl:'m', pass:true, note:'&#10003; 184 cm&sup2;.' },
      { q:'Q6', topic:'Fence the other way: (a) CD (b) area (both parts needed)', lvl:'m', pass:false, note:'&#10007; (a) 15 right; (b) 232, correct 222 (14 x 2 as 38). 0 of 1.' },
      { q:'Q7', topic:'Two squares 10 and 4, white triangle under the line', lvl:'m', pass:true, note:'&#10003; 46 cm&sup2;.' },
      { q:'Q8', topic:'Tile 45 x 12 minus 5 triangles', lvl:'m', pass:true, note:'&#10003; 315 cm&sup2;.' },
      { q:'Q9', topic:'Nina sticker: squares 12, 7, 3, piece under the line thrown away (key)', lvl:'h', pass:false, note:'&#10007; 56, correct 70 (7 cm square written as 35).' },
      { q:'Q10', topic:'Farmer Lim field: (a) AB (b) area (both parts needed)', lvl:'h', pass:false, note:'&#10007; (a) 28, correct 30 (112 - 82 slip); (b) 576 right. 0 of 1.' },
      { q:'Q11', topic:'L-shaped garden minus a pond', lvl:'h', pass:true, note:'&#10003; 233 cm&sup2;.' },
      { q:'Q12', topic:'Paper crown: rectangle plus identical triangles', lvl:'h', pass:true, note:'&#10003; 252 cm&sup2;.' }
    ]
  },
  _U73archived: {
    n:73, outOf:50, score:36, markedScore:35.5, pct:72, delta:0, prevScore:9, prevOutOf:12, prevLabel:'U72 (12-mark test, not comparable)',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Chapter 4 in full, the day before the school test prep; lesson and mock the same day (1 h 56 min apart; the plan had the mock on Mon 2 Nov)',
    patternLabel: 'Unit 73 &mdash; Chapter 4 school-format mock, scanned 1 Nov 2026 &mdash; 36/50 verified (35.5 as marked) &middot; alone circled',
    patternInsight: '<strong>A 15/15 &middot; B 11/15 &middot; C 10/20.</strong> Key question C24 (three squares and an unshaded triangle) wrong: 60, correct 52. Every 1-mark question was right (10/10). The marks lost: Q18 (white part added), Q20 (3 triangles counted as 4), Q21 (a) (a question mark), Q23 (432 - 198 slip), Q24. Lesson JSON: 15.3 min, Your turn 7/8 first try; Fix-It FX12 redo and twin both wrong first try (parked).',
    analysisLabel: 'Next: Unit 74 &mdash; four moves before the school test (built 1 Nov 2026)',
    analysisInsight: 'U74 teaches whole first, walk the fence, count it and add back; lesson Mon 2 Nov, test Tue 3 Nov, school test Wed 4 Nov.',
    qSummary: '<strong>A 15/15 | B 11/15 | C 10/20</strong> &mdash; 36/50 (72%)',
    qBreakdown: [
      { q:'A1', topic:'Which line is the height for base QR', lvl:'l', pass:true, note:'&#10003; C.' },
      { q:'A2', topic:'Right-angled 14 x 9: area', lvl:'l', pass:true, note:'&#10003; B, 63 cm&sup2;.' },
      { q:'A3', topic:'Leaning, base 7, outside height 14', lvl:'l', pass:true, note:'&#10003; C, 49 cm&sup2;.' },
      { q:'A4', topic:'Base that goes with height DE', lvl:'l', pass:true, note:'&#10003; B, EF.' },
      { q:'A5', topic:'Base 16, decoy AC 15, height 9', lvl:'l', pass:true, note:'&#10003; D, 72 cm&sup2;.' },
      { q:'A6', topic:'26 x 8 rectangle, half-triangle shaded (2 marks)', lvl:'l', pass:true, note:'&#10003; B, 104 cm&sup2;.' },
      { q:'A7', topic:'Which two of P, Q, R, S have equal areas (2 marks)', lvl:'l', pass:true, note:'&#10003; C, P and Q.' },
      { q:'A8', topic:'D middle of AC, ABC 44: ABD (2 marks)', lvl:'l', pass:true, note:'&#10003; D, 22 cm&sup2;.' },
      { q:'A9', topic:'Square 12 minus a white corner triangle (12, 8) (2 marks)', lvl:'l', pass:true, note:'&#10003; A, 96 cm&sup2;.' },
      { q:'A10', topic:'Rectangle 9 x 6 plus an end triangle (2 marks)', lvl:'l', pass:true, note:'&#10003; C, 66 cm&sup2;.' },
      { q:'B11', topic:'Right-angled 17 x 6', lvl:'m', pass:true, note:'&#10003; 51 cm&sup2;.' },
      { q:'B12', topic:'Leaning, base 18, outside height 5', lvl:'m', pass:true, note:'&#10003; 45 cm&sup2;.' },
      { q:'B13', topic:'Base 25, decoys 15 and 20, height 12', lvl:'m', pass:true, note:'&#10003; 150 cm&sup2;.' },
      { q:'B14', topic:'Three triangles: largest minus smallest', lvl:'m', pass:true, note:'&#10003; 9 cm&sup2;.' },
      { q:'B15', topic:'16 x 7 rectangle, half-triangle', lvl:'m', pass:true, note:'&#10003; 56 cm&sup2;.' },
      { q:'B16', topic:'24 x 9, two triangles on top (2 marks)', lvl:'m', pass:true, note:'&#10003; 108 cm&sup2;.' },
      { q:'B17', topic:'20 x 11 minus two corner triangles (2 marks)', lvl:'m', pass:true, note:'&#10003; 143 cm&sup2;.' },
      { q:'B18', topic:'Square 16 minus a white triangle (16, 10) (2 marks)', lvl:'m', pass:false, note:'&#10007; 128 cm&sup2;; correct 176. In the figure 80 + 48 = 128: the white part was added, not taken away.' },
      { q:'B19', topic:'Triangle (28, 18) minus a square of side 8 (2 marks)', lvl:'m', pass:true, note:'&#10003; 188 cm&sup2;.' },
      { q:'B20', topic:'Logo: square 8 plus 4 triangles (tip 6 out) (2 marks)', lvl:'m', pass:false, note:'&#10007; 136 cm&sup2;; correct 160. Working 72 + 64 = 136: the count of triangles was 3 (72), not 4.' },
      { q:'C21', topic:'(a) AB by perimeter first (b) area of ABCD (3 marks)', lvl:'h', pass:false, note:'&#10007; (a) only a question mark, correct 41 m (b) 288 m&sup2; right. 2 of 3 marks.' },
      { q:'C22', topic:'Two 15 x 8 rectangles, a half-triangle cut out (3 marks)', lvl:'h', pass:true, note:'&#10003; 120 cm&sup2;. Recorded: 120 is one rectangle, so the plan note says not evidence.' },
      { q:'C23', topic:'Tile 36 x 12 minus 3 triangles (12, 11) (4 marks)', lvl:'h', pass:false, note:'&#10007; 244 cm&sup2;; correct 234. 432 - 198 worked with borrows, answer 244: a subtraction slip, and no add back.' },
      { q:'C24', topic:'KEY: three squares (10, 6, 4) and an unshaded triangle (5 marks)', lvl:'h', pass:false, note:'&#10007; 60 cm&sup2;; correct 52. 0 of 5.' },
      { q:'C25', topic:'Base 14, height 10: (a) (b) Ali claim (c) (5 marks)', lvl:'h', pass:true, note:'&#10003; 70, 70, 140. All right.' }
    ]
  },
  _U72archived: {
    n:72, outOf:12, score:9, markedScore:9, pct:75, delta:+1, prevScore:8, prevOutOf:12, prevLabel:'U71',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Ch.4 Unit 4: pick the pair (the base and the height that meets it at a square corner) after a Fix-It Corner; lesson and test the same day',
    patternLabel: 'Unit 72 &mdash; Fix-It Corner, then Pick the Pair, graded 30 Oct 2026 &mdash; Part 1 9/12 verified &middot; Recall 4/4 &middot; alone ticked',
    patternInsight: '<strong>Basic 2/3 &middot; Intermediate 4/5 &middot; Applied 3/4 &middot; Recall 4/4.</strong> Key question Q4 (a leaning triangle with slanted decoys, area given) left with "IDK how 2 do": strike 2 on the leaning reverse, parked (U72_ReviewNote_LeaningReverse.md). Q1: the right pair, but 40 x 9 written as 280, then halved. Q12: divided by the base (12) instead of the shared height (15), giving 7.5. Lesson JSON 30 Oct: 23.2 min, finished, Your turn 1/5 first try and 4 fixed after the lines; Fix-It twins 2/5 first try. Lesson 12:14-12:37 UTC and test scanned 13:14 UTC, the same day. Full record in TEST_RECORD_U72.md. Observation only.',
    analysisLabel: 'Next: Unit 73 &mdash; Chapter 4 review + a 50-mark mock for the school test (built 30 Oct 2026)',
    analysisInsight: 'U73 covers the rest of the school chapter (shaded parts, the half trick, composite figures, perimeter first, equal areas) in one review lesson, then a school-format mock on Monday 2 Nov; school test Wed 4 Nov.',
    qSummary: '<strong>Basic 2/3 | Intermediate 4/5 | Applied 3/4 | Recall 4/4</strong> &mdash; 9/12 (75%)',
    qBreakdown: [
      { q:'R1', topic:'Fractions: 4 2/3 - 1 1/6, then 2/7 of the rest (Recall)', lvl:'l', pass:true, note:'&#10003; 2 1/2 kg.' },
      { q:'R2', topic:'Free items: $4 each, buy 6 get 1 free, 53 stickers (Recall)', lvl:'m', pass:true, note:'&#10003; $184.' },
      { q:'R3', topic:'Sequence 9, 15, 21, 27: the 40th number (Recall)', lvl:'l', pass:true, note:'&#10003; 243.' },
      { q:'R4', topic:'Perimeter 50, length 16: area (Recall)', lvl:'m', pass:true, note:'&#10003; 144 cm&sup2;.' },
      { q:'Q1', topic:'Right-angled at A (40, 9, 41): area', lvl:'w', pass:false, note:'&#10007; 140 cm&sup2;; correct 180. The pair was right; 40 x 9 written as 280 (correct 360), then halved.' },
      { q:'Q2', topic:'Missing height: area 52, base 13', lvl:'w', pass:true, note:'&#10003; 8 cm.' },
      { q:'Q3', topic:'Which line is the height for base PQ', lvl:'w', pass:true, note:'&#10003; c. Margin note: \'What is this?\' at the foot point F.' },
      { q:'Q4', topic:'KEY: leaning triangle, AB 28, decoys 41 and 15, area 126: the height', lvl:'m', pass:false, note:'&#10007; \'IDK how 2 do\'; correct 9 cm. Nothing in the working area (strike 2 on the leaning reverse).' },
      { q:'Q5', topic:'Banner area 112 m&sup2;, height 14: the base', lvl:'m', pass:true, note:'&#10003; 16 m (counted by 14s).' },
      { q:'Q6', topic:'Three triangles (9x8, 11x6, 14x5): largest minus smallest', lvl:'m', pass:true, note:'&#10003; 3 cm&sup2;.' },
      { q:'Q7', topic:'Same height: A base 6 area 27; B base 10', lvl:'m', pass:true, note:'&#10003; 45 cm&sup2;.' },
      { q:'Q8', topic:'Leaning, AB 25, dashed height 24: area', lvl:'m', pass:true, note:'&#10003; 300 cm&sup2;.' },
      { q:'Q9', topic:'Field 90, 120, 150: the path to the long side', lvl:'h', pass:true, note:'&#10003; 72 m.' },
      { q:'Q10', topic:'P 16 x 9; Q same area, base 12; Ben says height 9', lvl:'h', pass:true, note:'&#10003; (a) No (b) 12 cm.' },
      { q:'Q11', topic:'Triangle in a rectangle 22 long, area 110: perimeter', lvl:'h', pass:true, note:'&#10003; 64; unit written cm&sup2; (a perimeter): recorded, not deducted.' },
      { q:'Q12', topic:'Same height: A base 12 area 90; B area 135: how much longer is B\'s base', lvl:'h', pass:false, note:'&#10007; 7.5 m; correct 6 m. Divided 270 by the base 12 instead of the shared height 15 (22.5 - 15).' }
    ]
  },
  _U71archived: {
    n:71, outOf:12, score:8, markedScore:8, pct:67, delta:-1, prevScore:9, prevOutOf:12, prevLabel:'U70',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Ch.4 Unit 4: the missing height or base; lesson 5/5 first try, test the same day',
    patternLabel: 'Unit 71 &mdash; The Missing Height or Base, graded 27 Oct 2026 &mdash; Part 1 8/12 verified &middot; Recall 3/4 &middot; alone ticked',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 2/4 &middot; Recall 3/4.</strong> Key question Q5 (a leaning triangle, area given) left blank with IDK in the working. Q9 (the two bases) blank. Q4 20 m for 10 m (170 / 17 not checked backwards). Q11 (b) 30 for 15: 120 is the box of the box. R2 (free items) $87 for $114. Lesson JSON: 5/5 first try, 5.7 min, finished; the test was scanned about 1.5 hours later, the same day. A same-kind worked example sat above each Your turn, so the lesson read as copying; the test added slanted decoys and bigger numbers. Full record in TEST_RECORD_U71.md. Observation only.',
    analysisLabel: 'Next: Unit 72 &mdash; Fix-It Corner + Pick the Pair (built 27 Oct 2026)',
    analysisInsight: 'U72 opens with the Fix-It Corner on five of these misses, then teaches PICK THE PAIR; the Your-turn items are mixed with no worked example on the page.',
    qSummary: '<strong>Basic 3/3 | Intermediate 3/5 | Applied 2/4 | Recall 3/4</strong> &mdash; 8/12 (67%)',
    qBreakdown: [
      { q:'R1', topic:'Work backwards: 1/4 then 1/3 of the rest (Recall)', lvl:'l', pass:true, note:'&#10003; $84.' },
      { q:'R2', topic:'Free items: $3 each, buy 4 get 1 free, 47 boxes (Recall)', lvl:'m', pass:false, note:'&#10007; $87; correct $114. No working written.' },
      { q:'R3', topic:'Two prices, then months at $45 a month (Recall)', lvl:'l', pass:true, note:'&#10003; 10 months.' },
      { q:'R4', topic:'Leaning triangle, base 9, outside height 16 (Recall)', lvl:'m', pass:true, note:'&#10003; 72 cm&sup2;.' },
      { q:'Q1', topic:'Missing height: area 28, base 8', lvl:'w', pass:true, note:'&#10003; 7 cm.' },
      { q:'Q2', topic:'Missing base: area 44, height 8', lvl:'w', pass:true, note:'&#10003; 11 cm.' },
      { q:'Q3', topic:'Diagram: area 39, height 3, find the base', lvl:'w', pass:true, note:'&#10003; 26 cm.' },
      { q:'Q4', topic:'Missing height: area 85 m&sup2;, base 17 m', lvl:'m', pass:false, note:'&#10007; 20 m; correct 10 m. Working 170 only; 170 / 17 = 10 not checked backwards.' },
      { q:'Q5', topic:'KEY: leaning triangle, slants 34 and 20, base 18, area 144', lvl:'m', pass:false, note:'&#10007; blank; IDK in the working; correct 16 cm.' },
      { q:'Q6', topic:'Table: area, height, base', lvl:'m', pass:true, note:'&#10003; A 33, B 8, C 9.' },
      { q:'Q7', topic:'Same area as a 10 x 8 rectangle, base 16', lvl:'m', pass:true, note:'&#10003; 10 cm.' },
      { q:'Q8', topic:'Missing base: area 21 m&sup2;, height 6 m', lvl:'m', pass:true, note:'&#10003; 7 m.' },
      { q:'Q9', topic:'Right-angled field 30, 40, 50: path to the long side', lvl:'h', pass:false, note:'&#10007; blank; a ? beside the line; correct 24 m.' },
      { q:'Q10', topic:'Triangle in a rectangle 16 long, area 56: perimeter', lvl:'h', pass:true, note:'&#10003; 46 cm.' },
      { q:'Q11', topic:'Same area as P, Q has base 4; Ali claim', lvl:'h', pass:false, note:'&#10007; (a) No right; (b) 30 cm; correct 15 cm. Worked 4 ) 120: 120 is the box of the box.' },
      { q:'Q12', topic:'Base 12, area 48: how much shorter is the height', lvl:'h', pass:true, note:'&#10003; 4 m.' }
    ]
  },
  _U70archived: {
    n:70, outOf:12, score:9, markedScore:9, pct:75, delta:null, prevScore:null, prevOutOf:null, prevLabel:'M7 (different scale)',
    coached: false, independentResult: true, distanceFromClass: 'Shaping Maths 5A Ch.4 Unit 4: Recall 4 and Activity 1 done in class; area pages blank when sat',
    patternLabel: 'Unit 70 &mdash; Base and Height, graded 22 Oct 2026 &mdash; Part 1 9/12 verified &middot; Recall 3/4 &middot; alone ticked',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 3/4 &middot; Recall 3/4.</strong> Key question Q5 wrong (71 for 66; 12 x 11 written as 142, then halved). A slanted side used as a height: 0 of 12. Area units missing: 0 of 12. Three halving misses (Q5, Q7, Q12), two of them with fraction lengths. R4 (work backwards) wrong for the second time. Lesson JSON: 3/5 first try, 6.7 min, not finished; the test was sat 39 minutes after the lesson, the same day. Full record in TEST_RECORD_U70.md. Observation only.',
    analysisLabel: 'Next: Unit 71 &mdash; the missing height or base (built 22 Oct 2026)',
    analysisInsight: 'U71 opens from this record and the school Chapter 4 map: undo the half first, an Answer Check on every question, and a short check-in on working backwards.',
    qSummary: '<strong>Basic 3/3 | Intermediate 3/5 | Applied 3/4 | Recall 3/4</strong> &mdash; 9/12 (75%)',
    qBreakdown: [
      { q:'R1', topic:'Subtract mixed, borrow (Recall)', lvl:'l', pass:true, note:'&#10003; 2 13/24; first try crossed out.' },
      { q:'R2', topic:'Add mixed, carry (Recall)', lvl:'l', pass:true, note:'&#10003; 6 5/24.' },
      { q:'R3', topic:'Left part, then 3/5 of what was left (Recall)', lvl:'m', pass:true, note:'&#10003; 1 1/3 kg after a crossed-out 2 kg.' },
      { q:'R4', topic:'Work backwards, two rounds (Recall)', lvl:'h', pass:false, note:'&#10007; 224; correct 56. 32 x 5 = 160, then x 7/5.' },
      { q:'Q1', topic:'Right-angled triangle 15, 8, 17', lvl:'w', pass:true, note:'&#10003; 60 cm&sup2;.' },
      { q:'Q2', topic:'Base 17, height 4', lvl:'w', pass:true, note:'&#10003; 34 cm&sup2; (68 crossed out).' },
      { q:'Q3', topic:'Which line is the height', lvl:'w', pass:true, note:'&#10003; b.' },
      { q:'Q4', topic:'14, 13, 15 with a 12 cm height', lvl:'m', pass:true, note:'&#10003; 84 cm&sup2;.' },
      { q:'Q5', topic:'KEY: leaning triangle, height 12 outside, base 11', lvl:'m', pass:false, note:'&#10007; 71; correct 66. 12 x 11 written as 142, then halved.' },
      { q:'Q6', topic:'Height is 3/5 of a 20 cm base', lvl:'m', pass:true, note:'&#10003; 120 cm&sup2;.' },
      { q:'Q7', topic:'Base 3 m, height 4 1/2 m', lvl:'m', pass:false, note:'&#10007; 28; correct 6 3/4. x 2 written, then 54 / 2 = 28.' },
      { q:'Q8', topic:'Soil bags, 3 m&sup2; each', lvl:'m', pass:true, note:'&#10003; 7 bags.' },
      { q:'Q9', topic:'Triangle in a 14 x 9 rectangle', lvl:'h', pass:true, note:'&#10003; 63 m&sup2;.' },
      { q:'Q10', topic:'12 x 8 card, area not painted', lvl:'h', pass:true, note:'&#10003; 48 cm&sup2;.' },
      { q:'Q11', topic:'Same base, same height; Ali claim', lvl:'h', pass:true, note:'&#10003; No; one area given (40 cm&sup2;).' },
      { q:'Q12', topic:'Two flags, one triangular, mixed numbers', lvl:'h', pass:false, note:'&#10007; Ben, 1 1/8; correct Amy, 3/8. Triangle flag not halved.' }
    ]
  },
  _M7archived: {
    n:'M7', outOf:20, score:12, markedScore:12, pct:60, delta:0, prevScore:12, prevOutOf:20, prevLabel:'M6 (verified)',
    coached: false, independentResult: null, distanceFromClass: 'Cumulative review, Units 61-69 (Shaping Maths 5A Ch.3 Fractions) \u2014 +0 for Q1-7 and Q10-14; Q9 and Q15 are area (Ch.4, not yet reached in class)',
    patternLabel: 'Milestone 7 \u2014 Units 61\u201369, Fractions \u2014 12/20 verified (12 ticks; header boxes blank) \u2014 sat 19 Oct 2026, the day it was built',
    patternInsight: '<strong>Basic 2/3 &middot; Intermediate 3/6 &middot; Applied 3/6 &middot; Kangaroo 4/5 &middot; Fractions block (Q1\u20137, Q10\u201314) 7/12 &middot; Recall 1/3.</strong> Kangaroo went from 1/5 (M6) to 4/5 on fraction puzzles: Q17\u201320 right, Q16 wrong (A for C). Wrong: Q2 (2 1/2 for 2 7/18), Q5 (3 1/4 for 2 1/4; the sum written as 7 7/12), Q6 (1 9/10 for 1 1/2; first subtraction right, the 2/5 step began from 3/2), Q9 (18 cm, the missing length; area not written), Q10 (96 for 80), Q11 (shoes right, $90 for $50 more), Q15 (4 cm for 8 cm; area 36 right, height line absent). Right: Q1, 3, 4, 7, 8, 12, 13, 14. Independence not recorded on the paper; no provenance box. <strong>Paper defect:</strong> the key page printed the value, not the letter, for Q16\u201320 (an executor bug, fixed). Full record in TEST_RECORD_M7.md. Observation only.',
    analysisLabel: 'Next: Unit 70 &mdash; Chapter 4 opens: Base and Height (built 20 Oct 2026)',
    analysisInsight: 'Plan section 5 rows hit (facts, not a plan): fractions block 7/12 is in the flag-to-Lui row; Q15 wrong is in the half-rectangle row, but the working shows that step intact (72, then 36) and the doubling absent, so the planner moved the reverse formula to U71. Kangaroo 4/5 is in the breakthrough row (Applied Problems radar bumped). The U70 plan runs fractions alongside Chapter 4 (a check-in screen and four fraction Recall questions).',
    qSummary: '<strong>Basic 2/3 | Intermediate 3/6 | Applied 3/6 | Kangaroo 4/5</strong> &mdash; 12/20 (60%) | Fractions block 7/12',
    qBreakdown: [
      { q:'Q1', topic:'Fraction as division (8 &divide; 12)', lvl:'w', pass:true, note:'&#10003; 2/3.' },
      { q:'Q2', topic:'Subtract mixed, unlike bottoms (6 2/9 &minus; 3 5/6)', lvl:'w', pass:false, note:'&#10007; 2 1/2; correct 2 7/18. Both conversions to eighteenths are right; the answer does not follow from them.' },
      { q:'Q3', topic:'Multiply with cancelling (10/21 &times; 14/15)', lvl:'w', pass:true, note:'&#10003; 4/9.' },
      { q:'Q4', topic:'Fraction left &rarr; whole (4/7 given away, 18 left)', lvl:'m', pass:true, note:'&#10003; 42 beads.' },
      { q:'Q5', topic:'Add then subtract mixed numbers', lvl:'m', pass:false, note:'&#10007; 3 1/4 m; correct 2 1/4 m. 3 9/12 + 2 10/12 was written as 7 7/12 (key 6 7/12); the later subtraction is right for that start.' },
      { q:'Q6', topic:'Left part, then 2/5 of what was left', lvl:'m', pass:false, note:'&#10007; 1 9/10 kg; correct 1 1/2 kg. 3 2/3 &minus; 1 1/6 = 2 3/6 right; the 2/5 step began from 3/2 for 2 1/2.' },
      { q:'Q7', topic:'Division to a decimal (17 &divide; 6, 2 d.p.)', lvl:'m', pass:true, note:'&#10003; 2.83 m. Long division shown; a crossed-out entry on the answer line.' },
      { q:'Q8', topic:'Nth term of a +8 pattern (Recall)', lvl:'m', pass:true, note:'&#10003; 491 (59 &times; 8 + 19).' },
      { q:'Q9', topic:'Perimeter to area (Recall)', lvl:'m', pass:false, note:'&#10007; 18 cm; correct 198 cm&sup2;. 18 is the missing length; no working on the page.' },
      { q:'Q10', topic:'Two-stage fraction gone, bar model', lvl:'h', pass:false, note:'&#10007; 96 marbles; correct 80. Bars drawn; 24 &times; 4 = 96.' },
      { q:'Q11', topic:'2/9 of $450 then 3/7 of the rest; compare', lvl:'h', pass:false, note:'&#10007; Shoes, $90; correct the shoes, $50 more. Part one right.' },
      { q:'Q12', topic:'Fraction of a mixed number, two flags', lvl:'h', pass:true, note:'&#10003; Ben, 1/4 kg more.' },
      { q:'Q13', topic:'Fraction of the whole with 10 more girls', lvl:'h', pass:true, note:'&#10003; 40 pupils.' },
      { q:'Q14', topic:'Compare a mixed number and a decimal', lvl:'h', pass:true, note:'&#10003; Mia, 0.03 km further.' },
      { q:'Q15', topic:'Triangle of equal area, find the height (Recall + Ch.4 baseline)', lvl:'h', pass:false, note:'&#10007; 4 cm; correct 8 cm. Area 36 right (72, then 36); the final line is absent; 4 equals 36 &divide; 9.' },
      { q:'Q16', topic:'Kangaroo &mdash; 1/2 of 1/3 vs 1/3 of 1/2', lvl:'k', pass:false, note:'&#10007; A; correct C (both are 10). A red note "10 is A ?" beside it: the printed key showed 10, not the letter C (fixed).' },
      { q:'Q17', topic:'Kangaroo &mdash; cups in a full bottle', lvl:'k', pass:true, note:'&#10003; D (12).' },
      { q:'Q18', topic:'Kangaroo &mdash; 1/2 + 1/6 + 1/12 + 1/20 + 1/30', lvl:'k', pass:true, note:'&#10003; A (5/6); sixtieths shown.' },
      { q:'Q19', topic:'Kangaroo &mdash; half of what is left, three times', lvl:'k', pass:true, note:'&#10003; B (1/8).' },
      { q:'Q20', topic:'Kangaroo &mdash; ribbon in halves, then thirds', lvl:'k', pass:true, note:'&#10003; E (30 cm).' }
    ]
  },
  _U68archived: {
    n:68, outOf:12, score:7, markedScore:null, pct:58, delta:-2, prevScore:9, prevOutOf:12, prevLabel:'U67',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U67, +0 \u2014 Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 68 \u2014 The Left Part, Done Right, graded 17 Oct 2026 \u2014 Part 1 7/12 verified (header reads 5; band marks add to 7) &middot; Recall 3/4 &middot; lesson 2 stars + 3 fixed, 0 swaps (13 min)',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 2/5 &middot; Applied 2/4 &middot; Recall 3/4.</strong> Key question Q1 (3 2/5 &minus; 1 3/4) right, and the subtraction step itself was carried out correctly on every line of working. No swapped answers. The misses are different: three questions gave a different part of the same story (Q6 the left-over for the taken part, Q11(b) the poured amount, Q12(b) a left-over minus the wrong round), Q7 stopped after round 1, and Q4 had two improper &rarr; mixed conversion slips. The right number was in the working on Q6 and Q10. The paper was sat about 64 minutes after the lesson, not the next day. Full record in TEST_RECORD_U68.md. Observation only.',
    analysisLabel: 'Next: Unit 69 &mdash; School-test prep, all of Chapter 3 (built 17 Oct 2026; lesson Sun 18, mock Mon 19, school test Tue 20 Oct)',
    analysisInsight: 'Provenance independent (standing rule); chapter distance +0. Pass bar 10/12 not met (7/12). Paper flags: header Part 1 "5" vs verified 7 (Lui to confirm), Q7 answer read as 2/3 or 7/3, partial date. U69 puts the 4th check (which part does the question ask for?) into every word problem and reviews the whole chapter before the school test.',
    qSummary: '<strong>Basic 3/3 | Intermediate 2/5 | Applied 2/4</strong> &mdash; Part 1 7/12 (58%) | <strong>Recall 3/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Sequences (Unit 25)', lvl:'k', pass:true, note:'&#10003; 209; a vertical multiplication in the working, no formula written although the stem asks for it.' },
      { q:'R2', topic:'Recall: Remainders (Unit 34)', lvl:'k', pass:true, note:'&#10003; 26.' },
      { q:'R3', topic:'Recall: Perimeter &amp; Area (Unit 11)', lvl:'k', pass:false, note:'&#10007; "72 cm"; correct 96 cm&sup2;. Working column empty; unit "cm" for an area.' },
      { q:'R4', topic:'Recall: Fraction of a Set (Unit 61)', lvl:'k', pass:true, note:'&#10003; 16 marbles.' },
      { q:'Q1', topic:'Calculation, different bottoms (3 2/5 &minus; 1 3/4), KEY QUESTION', lvl:'w', pass:true, note:'&#10003; 1 13/20. Both mixed numbers rewritten over 20ths and subtracted as written.' },
      { q:'Q2', topic:'Taken + Left, Fraction Bottle (4 2/3 L, 1/6)', lvl:'w', pass:true, note:'&#10003; (a) 7/9 L, (b) 3 8/9 L.' },
      { q:'Q3', topic:'One-step, told amount (5 3/4 m &minus; 1 1/2 m)', lvl:'w', pass:true, note:'&#10003; 4 1/4 m.' },
      { q:'Q4', topic:'Of &rarr; Of, 5 1/4 kg  &#9733;', lvl:'m', pass:false, note:'&#10007; 2 9/28 kg circled; correct 2 1/4. 63/28 (the correct left-over) is in the working; two improper &rarr; mixed conversions were wrong, and 42/28 was written 92/28.' },
      { q:'Q5', topic:'Told &rarr; Of  &#9733;', lvl:'m', pass:true, note:'&#10003; 3/4 L.' },
      { q:'Q6', topic:'Told &rarr; Of, asks the TAKEN part  &#9733;', lvl:'m', pass:false, note:'&#10007; 1 3/4 kg circled (the left-over); correct 3 1/2 kg. 7/2 is in the working. Whole copied as 5 1/4 for 5 1/2. Right method, other part of the story.' },
      { q:'Q7', topic:'Of &rarr; Told amount  &#9733;', lvl:'m', pass:false, note:'&#10007; "2/3 m"; correct 2 1/3. Working stops after round 1 (5/6); the second round never starts.' },
      { q:'Q8', topic:'Of &rarr; Of, (a)(b)  &#9733;', lvl:'m', pass:true, note:'&#10003; 5/6 L and 1 2/3 L.' },
      { q:'Q9', topic:'Told &rarr; Of, two rounds  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 1 1/3 L.' },
      { q:'Q10', topic:'Of &rarr; Told, asks HOW MUCH MORE  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 1 7/12 kg. The left-over 2 3/6 is in the working but not circled.' },
      { q:'Q11', topic:'Told &rarr; Of, (a) left, (b) HOW MUCH MORE  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; (a) 1 1/6 L right; (b) 2 1/6 L (the amount poured); correct 1 5/6. A two-part question scores 1 only if both parts are right.' },
      { q:'Q12', topic:'Of &rarr; Of, (a) second amount, (b) HOW MUCH MORE  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; (a) 15/41 kg (correct 5/12) and (b) 1 33/72 kg (correct 2 1/12). 5/2 correct in the working but not used in (b); neither in simplest form.' }
    ]
  },
  _U67archived: {
    n:67, outOf:12, score:9, markedScore:null, pct:75, delta:+2, prevScore:7, prevOutOf:12, prevLabel:'U66',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U66, +0 \u2014 Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 67 \u2014 Two-Round Stories, the NEW whole, graded 15 Oct 2026 \u2014 Part 1 9/12 strict (no total written on the paper) &middot; Recall 2/4 &middot; lesson 4 stars + 1 fixed, 0 swaps (33.8 min)',
    patternInsight: '<strong>Basic 1/3 &middot; Intermediate 5/5 &middot; Applied 3/4 &middot; Recall 2/4.</strong> The new-whole idea landed: all five Intermediate stories right and the key question Q9 right. No swapped answers. The slips: three of the four subtractions with different bottoms were wrong (Q1(b), R4, lesson B3), and Q12 had the correct 7/8 in the working but the circled answer was the left-over. The scaffold box was left blank on all 7. The paper was sat about 33 minutes after the lesson (the plan said tomorrow). Full record in TEST_RECORD_U67.md. Observation only.',
    analysisLabel: 'Next: Unit 68 &mdash; The Left Part, Done Right: taking away when the bottoms differ (built 15 Oct 2026)',
    analysisInsight: 'Provenance independent (standing rule); chapter distance +0. Pass bar 10/12 not met (9/12). Paper flags: no Part 1 total, partial date, Q8(a) wording ambiguous. U68 teaches exactly the missing step: make everything improper, give it the same bottoms, then top &minus; top, and re-read what the question asks for.',
    qSummary: '<strong>Basic 1/3 | Intermediate 5/5 | Applied 3/4</strong> &mdash; Part 1 9/12 (75%) | <strong>Recall 2/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:true, note:'&#10003; 17; the 48 and 65 totals side by side in the working.' },
      { q:'R2', topic:'Recall: Ratio (Unit 18)', lvl:'k', pass:true, note:'&#10003; 40, no visible working.' },
      { q:'R3', topic:'Recall: Sequences (Unit 25)', lvl:'k', pass:false, note:'&#10007; one character reading 9; correct 127. No formula in the working although the stem asks for it.' },
      { q:'R4', topic:'Recall: Mixed Numbers (Unit 58)', lvl:'k', pass:false, note:'&#10007; 4 7/12; correct 2 7/12. Three loose fractions, no wholes or signs.' },
      { q:'Q1', topic:'Taken + Left, Fraction Bottle (2 7/9 L, 3/5)', lvl:'w', pass:false, note:'&#10007; (a) 1 2/3 L right; (b) 1 8/9 L, correct 1 1/9. Subtraction with different bottoms (2 7/9 &minus; 1 2/3) was not written. A two-part question scores 1 only if both parts are right.' },
      { q:'Q2', topic:'Of &rarr; Of, Whole Number (45 kg)', lvl:'w', pass:true, note:'&#10003; 12 kg; scaffold box blank.' },
      { q:'Q3', topic:'Told &rarr; Of, Whole Number (50 m)', lvl:'w', pass:false, note:'&#10007; 14 m; correct 18 m. 42 (the left-over) found right, then the second round slipped. Scaffold blank.' },
      { q:'Q4', topic:'Of &rarr; Of, (a)(b)  &#9733;', lvl:'m', pass:true, note:'&#10003; 8 L and 32 L.' },
      { q:'Q5', topic:'Of &rarr; Of, Mixed Number  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 L.' },
      { q:'Q6', topic:'Of &rarr; Told, Mixed Number  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 1/6 kg.' },
      { q:'Q7', topic:'Of &rarr; Of, Asks Round 2  &#9733;', lvl:'m', pass:true, note:'&#10003; 3 1/3 m after several restarts.' },
      { q:'Q8', topic:'Of &rarr; Of, (a)(b)  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 1/8 kg and 1 7/8 kg. Wording of (a) was ambiguous; fixed forward.' },
      { q:'Q9', topic:'Told &rarr; Of, KEY QUESTION  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 2 L. The left-over 21/6 was written and used as the new whole.' },
      { q:'Q10', topic:'Of &rarr; Told  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 4 5/8 L.' },
      { q:'Q11', topic:'Of &rarr; Of, (a)(b)  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 2 2/7 kg and 1 5/7 kg.' },
      { q:'Q12', topic:'Told &rarr; Of, Asks Round 2  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 1 11/24 L, circled; correct 7/8 L. 7/8 is written in the working, then he went on and answered the left-over. Method right, wrong part of the story.' }
    ]
  },
  _U66archived: {
    n:66, outOf:12, score:7, markedScore:null, pct:58, delta:+2, prevScore:5, prevOutOf:12, prevLabel:'U65',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U65, +0 — Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 66 — Taken piece &amp; Left-over piece, graded 13 Oct 2026 — Part 1 7/12 strict (no total written on the paper) &middot; Recall 2/4 &middot; Star Path Set A 6 stars, Set B 6 stars + 2 fixed, code PIECE-66',
    patternInsight: '<strong>Basic 3/3 &middot; Intermediate 4/5 &middot; Applied 0/4 &middot; Recall 2/4.</strong> The one-round stories landed: told, whole-number bottle and fraction-bottle items were right (Q1&ndash;Q3, Q5&ndash;Q8). Q4 had the two correct numbers in each other&rsquo;s boxes (Lui, 13 Oct: wrong is wrong, so 4/5). All three two-round stories (Q9, Q10, Q11) were wrong: the second round never started or the second fraction was subtracted as an amount. Q12(b) right, Q12(a) not credited. Planner note: those two-round stories were never taught or practised in U66, so this is a design fault in the unit, not a strike. The printed WHOLE / Taken / Left-over frame was blank on all 12 questions. Full per-question record in TEST_RECORD_U66.md. Observation only.',
    analysisLabel: 'Next: Unit 67 &mdash; Two-Round Stories, the left-over piece becomes the NEW whole (built 14 Oct 2026)',
    analysisInsight: 'Provenance independent (standing rule); chapter distance +0. Pass bar 10/12 not met. Paper flags: no Part 1 total, band marks &ldquo;4 or 5 ?&rdquo; and &ldquo;0 or 1 ?&rdquo; left unresolved, partial date, Q11 unit missing. U67 teaches exactly the missing step: the left-over piece slides down and becomes the new whole.',
    qSummary: '<strong>Basic 3/3 | Intermediate 4/5 | Applied 0/4</strong> — Part 1 7/12 (58%) | <strong>Recall 2/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Fraction Of A Set (Unit 61)', lvl:'k', pass:true, note:'&#10003; 25, answer only.' },
      { q:'R2', topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:true, note:'&#10003; 20.' },
      { q:'R3', topic:'Recall: Remainders (Unit 34)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 37. Unattempted.' },
      { q:'R4', topic:'Recall: Words To Expression (Unit 59)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 44. Unattempted.' },
      { q:'Q1', topic:'Taken + Left, Whole-Number Bottle (water)', lvl:'w', pass:true, note:'&#10003; 18 L and 9 L, no working.' },
      { q:'Q2', topic:'Left, Told (rope)', lvl:'w', pass:true, note:'&#10003; 29 5/8 m.' },
      { q:'Q3', topic:'Left, Work It Out (rice)', lvl:'w', pass:true, note:'&#10003; 20 kg; the taken piece 15 written in the working column.' },
      { q:'Q4', topic:'Taken + Left, Fraction Bottle (juice)  &#9733;', lvl:'m', pass:false, note:'&#10007; (a) 3/5 L, (b) 1 L; correct (a) 1 L, (b) 3/5 L. Both numbers right but in each other\'s boxes; Lui 13 Oct: wrong is wrong.' },
      { q:'Q5', topic:'Taken, Work It Out (rope)  &#9733;', lvl:'m', pass:true, note:'&#10003; 2 m, cancelled to 2/1 and 1/1.' },
      { q:'Q6', topic:'Left, Told (paint)  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 3/4 L.' },
      { q:'Q7', topic:'Taken + Left, Fraction Bottle (sugar)  &#9733;', lvl:'m', pass:true, note:'&#10003; 2 4/5 kg and 4/5 kg.' },
      { q:'Q8', topic:'Left, Work It Out (cake)  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 kg.' },
      { q:'Q9', topic:'Two Rounds: Take An Amount, Then A Fraction Of The Rest (paint)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 2 1/3 L; correct 1 L. Only the first subtraction (3 1/2 &minus; 1/2 = 3) was written; the second round never started.' },
      { q:'Q10', topic:'Two Rounds: A Fraction, Then A Fraction Of The Rest (milk)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 1 3/4 L; correct 1/2 L. 3/12 and then 8/12 subtracted as amounts.' },
      { q:'Q11', topic:'Area, Then A Fraction Of The Area (field)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 4 17/40, no unit; correct 5 m&sup2;. Area 24/5 found, then 3/8 subtracted from 4 4/5 instead of taking 3/8 of it.' },
      { q:'Q12', topic:'Explain Kai\'s Mistake + A Fraction Of An Amount (juice)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; (b) 2 L correct; (a) &ldquo;He wrote L at the back of 2/5&rdquo; names no subtraction, not credited.' }
    ]
  },
  _U65archived: {
    n:65, outOf:12, score:5, markedScore:5, pct:42, delta:+1, prevScore:4, prevOutOf:12, prevLabel:'U64',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U64, +0 — Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 65 — Fraction of an Amount: Count the Pieces, graded 5 Oct 2026 — Part 1 5/12 (marked 5, re-added 5) &middot; Recall 2/4 &middot; Self-Check 3/5 (ready:false, 1.8 min, saved)',
    patternInsight: '<strong>Basic 2/3 · Intermediate 2/5 · Applied 1/4 · Recall 2/4.</strong> Split by the story&rsquo;s verb: static verbs (is painted, makes, is grass) multiplied correctly 4/4; removal verbs (drinks, cuts off, pours out, uses) had the fraction subtracted as if it were an amount 0/6 (Q1, Q5, Q8, Q11, Q12, and Self-Check Q4); comparison stories (&ldquo;as far as&rdquo;, &ldquo;as many as&rdquo;) 0/3 (Q6 added; Q10 left with &ldquo;X or +&rdquo; circled). Q4 (an amount with a unit) was right. The printed WHOLE / pieces frame was blank on all 12 Part-1 questions and the Self-Check frame blank on all 5. The Self-Check was submitted with ready:false and the test was then sat. Q9 unit written &ldquo;m&rdquo; for m&sup2; (counted correct on value). R2 and R4 were bare &ldquo;?&rdquo;. Full per-question record in TEST_RECORD_U65.md. Observation only.',
    analysisLabel: 'Next: Unit 66 &mdash; Part First (built 5 Oct 2026)',
    analysisInsight: 'Provenance independent (standing rule); chapter distance +0. Pass bar 10/12 not met. Paper flags: partial date; Applied band mark a lone stroke (read as 1); Q9 unit strictness differs from U64 Q9(a). Self-Check JSON present, parses, header score and &ldquo;saved&rdquo; tick match it. U66 replaces the frame with two tap-decisions, replaces the advisory Self-Check with a mastery drill, and scores the decisions separately.',
    qSummary: '<strong>Basic 2/3 | Intermediate 2/5 | Applied 1/4</strong> — Part 1 5/12 (42%) | <strong>Recall 2/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:true, note:'&#10003; 17, answer only.' },
      { q:'R2', topic:'Recall: Remainders (Unit 34)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 29. Unattempted.' },
      { q:'R3', topic:'Recall: Highest Common Factor (Unit 15)', lvl:'k', pass:true, note:'&#10003; 24, after a scribbled-out first figure.' },
      { q:'R4', topic:'Recall: Words to Expression (Unit 59)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 3 &times; (4 + 6) + 5 = 35. Unattempted.' },
      { q:'Q1', topic:'Fraction Of An Amount, "drinks" (milk)', lvl:'w', pass:false, note:'&#10007; 17/30 L; correct 3/10 L. Working 27/30 &minus; 10/30: 1/3 subtracted as an amount.' },
      { q:'Q2', topic:'Fraction Of A Mixed Amount (ribbon)', lvl:'w', pass:true, note:'&#10003; 1 1/2 m, cancelled before multiplying.' },
      { q:'Q3', topic:'Fraction Of A Mixed Amount (rice)', lvl:'w', pass:true, note:'&#10003; 2 1/4 kg, reduced at the end.' },
      { q:'Q4', topic:'An Amount With A Unit, Not "Of" (juice)  &#9733;', lvl:'m', pass:true, note:'&#10003; 3/8 L, answer only.' },
      { q:'Q5', topic:'Left, "cuts off" (rope)  &#9733;', lvl:'m', pass:false, note:'&#10007; 5 1/12 m; correct 4 m. 5 1/3 &rarr; 16/3 correct, then 1/4 subtracted as an amount (64/12 &minus; 3/12).' },
      { q:'Q6', topic:'"As Far As" (swim)  &#9733;', lvl:'m', pass:false, note:'&#10007; 2 19/40 km; correct 1 1/8 km. 1 35/40 + 24/40: the two quantities added.' },
      { q:'Q7', topic:'Fraction Of An Amount (recipe)  &#9733;', lvl:'m', pass:true, note:'&#10003; 1 (unit "cups" not written). Working 8/5 &times; 5/8 = stops without a result.' },
      { q:'Q8', topic:'Left, "pours out" (tank)  &#9733;', lvl:'m', pass:false, note:'&#10007; 4 5/21 L; correct 2 2/3 L. 3/7 written as 9/21 and subtracted as an amount.' },
      { q:'Q9', topic:'Area, Then A Fraction Of The Area (garden)  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 5, value correct; unit written "m" for m&sup2; (counted correct on value). Area 8 found correctly.' },
      { q:'Q10', topic:'"As Many As", Then Altogether (apples)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; "?"; correct 4 1/5 kg. "X or +" circled in the working column; no calculation.' },
      { q:'Q11', topic:'Two Fractions, Changing Wholes (paint)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 2 53/60 L; correct 1 L. Both 1/5 and 2/3 subtracted as amounts.' },
      { q:'Q12', topic:'An Amount, Then A Fraction Of The Rest (water)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 1 1/8 L; correct 1/4 L. First step right (3/4 L subtracted as an amount), then 7/8 subtracted instead of taking 7/8 of 2 L.' }
    ]
  },
  _U64archived: {
    n:64, outOf:12, score:4, markedScore:4, pct:33, delta:-2, prevScore:6, prevOutOf:12, prevLabel:'U63',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U63, +0 — Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 64 — Fraction Word Problems: Which Operation, Of What?, graded 3 Oct 2026 — Part 1 4/12 (marked 4, re-added 4) &middot; Recall 1/4 &middot; Self-Check blank',
    patternInsight: '<strong>Basic 2/3 · Intermediate 2/5 · Applied 0/4 · Recall 1/4.</strong> This was U63\'s one revision and it did not close the gap: the same shape recurred — when a fraction acted on an amount, the working reached for ± instead of ×. Q3 subtracted 3/5 from 3 1/3, Q4 subtracted 1/3, Q7 added 5/6, Q11 subtracted 3/8. Where the correct operation was used (Q1, Q5, Q6, Q9b, Q11\'s area step) the answers were right. Q8 multiplied correctly in step 1 but the answer line carried the 3/8 from the stem. Units missing or written as lowercase l on several answers. Self-Check score line and Recall score line were blank. Strike 2: see U64_ReviewNote_FractionOperationChoice.md. Full per-question record in TEST_RECORD_U64.md. Observation only — the build plan for U65 was written from this result.',
    analysisLabel: 'Next: Unit 65 &mdash; Fraction of an Amount: Count the Pieces (built 3 Oct 2026, third and final version)',
    analysisInsight: 'Provenance independent (standing rule); chapter distance +0. Pass bar 10/12 not met. Paper-defect flags: Q9(a) 4/10 marked wrong on simplest form alone (value correct, so Applied would be 1/4 if credited on value); the compulsory Self-Check line was blank; partial date. U65 replaces the which-operation decision with the count-the-pieces device and prints the same answer frame on every Part-1 question.',
    qSummary: '<strong>Basic 2/3 | Intermediate 2/5 | Applied 0/4</strong> — Part 1 4/12 (33%) | <strong>Recall 1/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:false, note:'&#10007; wrote 24 (after a crossed-out 28 and a scribbled first attempt); correct 25. No working.' },
      { q:'R2', topic:'Recall: Sequences, Find The Term Number (Unit 25)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 17th term. Unattempted despite the prompt asking for the formula.' },
      { q:'R3', topic:'Recall: Divisibility — Largest 3-Digit Multiple of 6 and 15 (Unit 29)', lvl:'k', pass:false, note:'&#10007; bare "?"; correct 990. Fourth consecutive miss on the largest-multiple shape.' },
      { q:'R4', topic:'Recall: Logic, Balance (Unit 35)', lvl:'k', pass:true, note:'&#10003; 36, answer only.' },
      { q:'Q1', topic:'"Of" A Fraction, Word Problem (juice)', lvl:'w', pass:true, note:'&#10003; 1/5 L (lowercase l).' },
      { q:'Q2', topic:'Amount, Take Away (rice)', lvl:'w', pass:true, note:'&#10003; 5/8, unit kg not written.' },
      { q:'Q3', topic:'"Of" A Mixed Amount (rope)', lvl:'w', pass:false, note:'&#10007; wrote 9/15 m; correct 2 m. Working subtracted 3/5 as an amount (3 5/15 &minus; 9/15 = 2 11/15), then the answer line matches neither.' },
      { q:'Q4', topic:'Times Then Take Away, "pours out" trap  &#9733;', lvl:'m', pass:false, note:'&#10007; 3 5/12; correct 2 1/2 L. Rewrote 1/3 as 4/12 and subtracted it as an amount (1/3 treated as 1/3 L). Subtraction itself correct.' },
      { q:'Q5', topic:'Times Not Divide (oil)  &#9733;', lvl:'m', pass:true, note:'&#10003; 9/10 cup, full working, cancelled before multiplying.' },
      { q:'Q6', topic:'Shared Equally, Divide (pizza)  &#9733;', lvl:'m', pass:true, note:'&#10003; 2/5, answer only.' },
      { q:'Q7', topic:'"As Far As" Means Times  &#9733;', lvl:'m', pass:false, note:'&#10007; 3 7/30 km; correct 2 km. 2 2/5 converted correctly, then the fractions were ADDED (12/5 + 5/6).' },
      { q:'Q8', topic:'Of What? (tape)  &#9733;', lvl:'m', pass:false, note:'&#10007; wrote 3/8 m; correct 1 1/2 m. First step right (16/3 &times; 3/4 = 4 m used), then the answer line carries the 3/8 from the question.' },
      { q:'Q9', topic:'Chain Via The Rest, Reverse  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; (a) 4/10 marked wrong (equals 2/5 in value, not in simplest form); (b) 200 tickets correct. Counted wrong because part (a) is marked X (U63 convention).' },
      { q:'Q10', topic:'"As Many As" Plus Reverse  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 90; correct 120. A drawn bar with a brace labelled 30; no calculation written.' },
      { q:'Q11', topic:'Cross-Link Geometry, Garden Area  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 10 1/8 m&sup2;; correct 7 1/2 m&sup2;. Area 12 m&sup2; correct, then 3/8 SUBTRACTED from 12 instead of taking 5/8 of 12.' },
      { q:'Q12', topic:'Three Operation Types, One Story (paint)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; 1/4 l; correct 1/2 L. Two drawn bars, no calculation written.' }
    ]
  },
  _U63archived: {
    n:63, outOf:12, score:6, markedScore:null, pct:50, delta:-4, prevScore:10, prevOutOf:12, prevLabel:'U62',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U62, +0 — Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 63 — Fraction &times; Fraction, graded 28 Sep 2026 — Part 1 6/12 verified (paper\'s own score box left blank) &middot; Recall 2/4',
    patternInsight: 'The paper\'s Part 1 Score field was never filled in, and only correct answers were ticked (no cross on wrong ones) &mdash; this record is the first total of record, independently verified against the pinned answer key question by question. <strong>Basic 2/3 &middot; Intermediate 4/5 &middot; Applied 0/4 &middot; Recall 2/4.</strong> <strong>The multiplication mechanics themselves were 7/7 clean</strong> &mdash; cancelling, improper&times;improper, mixed&times;mixed all landed cold, including Q12\'s operation CHOICE (&times; for both rug areas). <strong>Every miss shares one shape: choosing the wrong operation when a fraction acts on a non-count amount.</strong> Q2 subtracted instead of multiplying ("pours out 2/5 of the juice"); Q8 divided instead of multiplying ("makes only 2/3 of the recipe"); Q9\'s working is fully legible and is the same subtraction-chain shape a third time (4&frac12;&minus;2/3&minus;3/4=3 1/12, correct is &times;then&times;=2&frac14;); Q10 was honestly left blank ("Me no understand???" &mdash; exactly the right thing to write, not a guess) on an "as many pages as" reverse chain; Q11(a) copied a given sub-fraction directly instead of multiplying by the complement (2/5 written, correct 1/4), though Q11(b) still back-solved to the correct 56. Q12 chose the right operation for both rug areas but slipped one times-table fact (7&times;12 written as 72, not 84), tipping the comparison to the wrong rug &mdash; a computation slip, not an operation-choice miss. Q6\'s numeric answer was correct (6) but the unit was written "m" instead of "m&sup2;" for an area question, the second sighting of this exact slip shape after a U62 monitor flag.',
    analysisLabel: 'Next: Unit 64 &mdash; Fraction Word Problems: Which Operation, Of What? (built 28 Sep 2026, U63\'s one revision)',
    analysisInsight: 'Provenance confirmed independent (standing rule from Lui, 28 Sep: Prem always sits alone, not asked again). Chapter distance +0 (Lui confirmed, still Ch.3). The Self-Check was skipped before this paper &mdash; Lui has since made it compulsory, with its score now printed on every test header from U64. This is logged as strike 1 on "fraction word problems, choosing &times;" (U63\'s lessons gave story-translation one worked example against seven test questions &mdash; a planning gap, not a Prem gap). Per the standing two-strike rule, U64 is the ONE revision: if Basic Q1&ndash;3 isn\'t 3/3 on U64, this stops for a Review Note rather than a second rebuild. Full write-up in TEST_RECORD_U63.md, the planner\'s corrections appended to it, and the Executive Summary.',
    qSummary: '<strong>Basic 2/3 | Intermediate 4/5 | Applied 0/4</strong> — Part 1 6/12 (50%) verified | <strong>Recall 2/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:true,  note:'&#10003; 18, after a scratched-out first attempt.' },
      { q:'R2', topic:'Recall: Highest Common Factor (Unit 15)', lvl:'k', pass:true,  note:'&#10003; 12.' },
      { q:'R3', topic:'Recall: Sequences, Find The Term Number (Unit 25)', lvl:'k', pass:false, note:'&#10007; left blank with a "?"; correct 24th term. Decay &mdash; last touched Unit 25.' },
      { q:'R4', topic:'Recall: Divisibility — Largest 3-Digit Multiple of 8 and 14 (Unit 29)', lvl:'k', pass:false, note:'&#10007; no answer written (illegible squiggle only); correct 952. Third miss of this exact habit (U61 936, U62 960, U63 blank) &mdash; becomes a standing band line on future papers rather than a fourth re-teach.' },
      { q:'Q1', topic:'Product of Two Fractions', lvl:'w', pass:true,  note:'&#10003; 10/21.' },
      { q:'Q2', topic:'"Of" A Fraction, Word Problem (jug/juice)', lvl:'w', pass:false, note:'&#10007; wrote 13/30 (subtracted 5/6&minus;2/5); correct 1/3 (=10/30, 2/5 &times; 5/6). Wrong operation &mdash; the subtraction itself was executed correctly.' },
      { q:'Q3', topic:'Overlap Grid (diagram)', lvl:'w', pass:true,  note:'&#10003; 2/15, diagram read correctly.' },
      { q:'Q4', topic:'Cancel First  &#9733;', lvl:'m', pass:true,  note:'&#10003; 4/5, cancelled correctly before multiplying.' },
      { q:'Q5', topic:'Improper &times; Improper, Give As Mixed  &#9733;', lvl:'m', pass:true,  note:'&#10003; 8&frac34;.' },
      { q:'Q6', topic:'Mixed &times; Mixed, Word Problem — Area  &#9733;', lvl:'m', pass:true,  note:'&#10003; 6 (correct magnitude) but wrote unit "m" instead of "m&sup2;" &mdash; recurrence of the U62-flagged length/area unit slip.' },
      { q:'Q7', topic:'Size Sense, Justify  &#9733;', lvl:'m', pass:true,  note:'&#10003; 5/8, correct working shown; written justification ("it ain\'t mixed, Ben") gestures at the reasoning but doesn\'t state it.' },
      { q:'Q8', topic:'"Of" A Fraction, Word Problem (cake recipe)  &#9733;', lvl:'m', pass:false, note:'&#10007; wrote 5&frac58; (divided 3&frac34;&divide;2/3); correct 2&frac12; (&times;2/3). Same wrong-operation shape as Q2.' },
      { q:'Q9', topic:'Chain Three Factors  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 3 1/12 (planner-confirmed legible: 4&frac12;&minus;2/3&minus;3/4, a subtraction chain); correct 2&frac14; (&times;2/3 then &times;3/4). Same wrong-operation shape a third time on this paper.' },
      { q:'Q10',topic:'Withheld Fraction, Reverse  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; left blank, wrote "Me no understand???"; correct 84 pages. An honest flag on the "as many pages as" reverse-ratio phrasing, not a guess.' },
      { q:'Q11',topic:'Chain Via "The Rest", Reverse  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; (a) wrote 2/5 (copied the given sub-fraction; correct 1/4, needs &times;5/8 first); (b) wrote 56, correct &mdash; but the working is too obscured to see the route. Counted as incorrect as a whole since part (a) is the harder reverse step.' },
      { q:'Q12',topic:'Cross-Link Geometry, Compare  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote "Rug A by 1 1/5 m"; correct "Rug B by 1/5 m&sup2;". Planner-confirmed: right operation for both areas, but 7&times;12 was computed as 72 instead of 84 &mdash; one times-table slip, not an operation-choice miss.' }
    ]
  },
  _U62archived: {
    n:62, outOf:12, score:10, markedScore:10, pct:83, delta:8, prevScore:9, prevOutOf:12, prevLabel:'U61',
    coached: false, independentResult: true, distanceFromClass: 'Same chapter as U61, +0 — Shaping Maths 5A Ch.3, Core',
    patternLabel: 'Unit 62 — Mixed Numbers + The Bar Model, graded 24 Sep 2026 — Part 1 10/12 &middot; Recall 3/4 &mdash; both marked totals independently re-verified and confirmed exact',
    patternInsight: 'Marked on the paper: Part 1 10/12, Recall 3/4. Independently re-added and confirmed to match exactly &mdash; no discrepancy found, unlike U60 Q15 and Milestone 6, which both had a marked total that did not match an independent recount. <strong>Basic 3/3 &middot; Intermediate 4/5 &middot; Applied 3/4 &middot; Recall 3/4</strong> (up from 0/4 at U61 &mdash; moving the Recall Round to the FRONT of the paper worked). <strong>The unit\'s own target skill &mdash; converting a division result from improper fraction to mixed number &mdash; appears in some form across 9 of the 12 Part-1 questions, and 8 of those 9 are correct</strong>, with the lone miss (Q8, wrote 15/3 for 4&frac23;, no working shown) an isolated slip rather than a repeat of U61\'s abandon-at-the-conversion pattern, since the identical mechanic landed correctly on Q3, Q4, Q9a and Q10a. Two other misses, both distinct from the unit\'s content: <strong>R3 (divisibility)</strong> repeats the exact error shape of U61\'s R16 &mdash; wrote 960 (a genuine common multiple of 6 and 8, but not the largest 3-digit one; 984 is) &mdash; and <strong>Q11 (fraction of a set, chained with NOT)</strong> has no legible working, wrong (wrote 3, correct 4), new content that tested clean at U61.',
    analysisLabel: 'Next: Unit 63 &mdash; Fraction &times; Fraction (built 24 Sep 2026, Prem\'s own request)',
    analysisInsight: 'Provenance was unconfirmed when this record was first written; Lui has since confirmed the paper was sat fully independently (24 Sep 2026). U63 re-checks U62 Q11\'s exact NOT-chain shape with the working enforced, and probes the stop-at-first-multiple divisibility habit a third time (R4, fresh numbers) &mdash; if it recurs a third time it moves from "finding" to "named habit" in the finish-the-question band rather than triggering a re-teach. The Recall Round stays at the front permanently, now validated across two sittings (0/4 last, 3/4 first). Full write-up in TEST_RECORD_U62.md and the Executive Summary.',
    qSummary: '<strong>Basic 3/3 | Intermediate 4/5 | Applied 3/4</strong> — Part 1 10/12 (83%) | <strong>Recall 3/4</strong>',
    qBreakdown: [
      { q:'R1', topic:'Recall: Average Changes (maintenance)', lvl:'k', pass:true,  note:'&#10003; 20, after a scratched-out first attempt then self-corrected.' },
      { q:'R2', topic:'Recall: Linear Equation, Solve for n (maintenance)', lvl:'k', pass:true,  note:'&#10003; n=8.' },
      { q:'R3', topic:'Recall: Divisibility — Largest 3-Digit Multiple of 24', lvl:'k', pass:false, note:'&#10007; wrote 960; correct 984. 960 is genuinely divisible by both 6 and 8 (working shows the check) but is not the LARGEST 3-digit multiple &mdash; same error shape as U61\'s R16.' },
      { q:'R4', topic:'Recall: Remainders, Simultaneous Congruence (maintenance)', lvl:'k', pass:true,  note:'&#10003; 13.' },
      { q:'Q1', topic:'Division &rarr; Mixed Number (Word Problem)', lvl:'w', pass:true,  note:'&#10003; 8&frac12; m.' },
      { q:'Q2', topic:'Improper &rarr; Mixed Number', lvl:'w', pass:true,  note:'&#10003; 3&frac12;.' },
      { q:'Q3', topic:'Mixed &rarr; Improper Fraction', lvl:'w', pass:true,  note:'&#10003; 11/5.' },
      { q:'Q4', topic:'Division &rarr; Mixed Number (Word Problem)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 2&frac35; m, working shown (13&divide;5 as 13&times;1/5, then converted).' },
      { q:'Q5', topic:'Division &rarr; Mixed Number (Word Problem)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 2&frac12;, no computation shown beyond the answer.' },
      { q:'Q6', topic:'Compare Two Mixed/Improper Values  &#9733;', lvl:'m', pass:true,  note:'&#10003; 3&frac14;, working converts 19/6 to 3&frac16; and compares side-by-side.' },
      { q:'Q7', topic:'Ratio/Bar Model, Find The Whole  &#9733;', lvl:'m', pass:true,  note:'&#10003; 35, no working shown.' },
      { q:'Q8', topic:'Mixed &rarr; Improper Fraction (4&frac23;)  &#9733;', lvl:'m', pass:false, note:'&#10007; wrote 15/3; correct 14/3. No working shown &mdash; numerator off by one. Isolated: the identical mechanic was correct on Q3, Q4, Q9a and Q10a.' },
      { q:'Q9', topic:'Division &rarr; Mixed Number + Interpretation  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; (a) 4&frac56; (b) 4 full boxes, 5 left over &mdash; both parts correct.' },
      { q:'Q10',topic:'Division &rarr; Mixed Number, Then &times;3  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; (a) 5&frac12; m (b) 16&frac12; m &mdash; both parts correct.' },
      { q:'Q11',topic:'Fraction of a Set, Chained with NOT  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 3; correct 4 (3/7 of 28=12 walk, NOT-walk=16, 1/4 of 16=4 by bus). No legible working &mdash; only a faint smudge in the margin. New content that tested clean at U61.' },
      { q:'Q12',topic:'Reverse-Solve For The Whole, Then Divide  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 6&frac34;, extensive messy scratch working converging on 27&divide;4=6&frac34;.' }
    ]
  },
  _U61archived: {
    n:61, outOf:12, score:9, markedScore:null, pct:75, delta:null, prevScore:12, prevOutOf:20, prevLabel:'M6',
    coached: false, independentResult: true, distanceFromClass: 'Opened Cycle 7 against Shaping Maths 5A Ch.3, Core — built without the Ch.3 activity-book pages (Lui chose to proceed without them)',
    patternLabel: 'Unit 61 — Fraction of a Set + Fraction as Division, graded 20 Sep 2026 (paper sat before, marking pass was interrupted) — Part 1 9/12 clean (10/12 at face value) &middot; Recall 0/4',
    patternInsight: 'Both score boxes on the paper were left blank and 6 of 16 questions carried no mark at all &mdash; this record comes from independent verification against each question\'s own printed answer, not from existing ticks. <strong>Basic 3/3 &middot; Intermediate 4/5 at face value (3/5 excluding Q6, tainted &mdash; see below) &middot; Applied 3/4.</strong> Fraction of a set and fraction as division, the two skills this unit actually taught, both tested clean: every fraction-of-a-set question landed (Q1,2,4,7,9,11,12 all correct, including the reverse-then-forward capstone Q12 and the chained-with-NOT Q11), and Q9\'s fraction-as-division chain was fully worked and correct. <strong>The real Part-1 gap is narrower than the raw score suggests: Q5 and Q10 (both "fraction as division, mixed number" / two-part) were abandoned at the exact same step &mdash; Q5\'s working shows a fraction-shaped mark before the "?", consistent with reaching 11/4 and stalling at the improper&rarr;mixed conversion. Q8 (simplify 6/8&rarr;3/4) was correct alongside six hand-drawn circles cut into pieces in the working &mdash; unprompted pictorial reasoning on a question he got right.</strong> Q6 is flagged tainted: this paper printed the pre-fix version ("5/6 of a number is 25&rarr;30"), which duplicated Lesson 1\'s own broken worked example verbatim; his correct 30 cannot be treated as clean evidence for reverse-fraction-of-a-set specifically. <strong>Recall Round: 0/4</strong>, the first sitting of the new scored Recall Round &mdash; Q15 (circular arrangements) used 6! instead of (6&minus;1)!, the third recorded regression on this skill; Q16 (divisibility) found a valid but non-largest common multiple; Q13 and Q14 show scribbled-out working reaching no final answer. The Recall Round was printed LAST, after 12 questions of new material &mdash; a possible fatigue confound, not necessarily decay.',
    analysisLabel: 'Next: Unit 62 &mdash; Mixed Numbers + The Bar Model (built 21 Sep 2026)',
    analysisInsight: 'Two corrections to how this result was first read: (1) an earlier note flagged the source PDF as misnamed; both test PDFs have since been correctly restored/renamed by Lui, so no rename is needed now &mdash; but a real mixup did occur and was fixed, it was not an imagined finding. (2) Provenance (coached vs. independent) was unconfirmed when this record was first written; Lui has since confirmed the paper was sat fully independently. U62 targets exactly the narrowed gap: improper&rarr;mixed-number conversion (not fraction-of-a-set, which is secure) and the Recall Round (moved to print first, to separate decay from fatigue). Circular arrangements retired from the Recall rotation after this third regression (see Review_Note_CircularArrangements.md). Full write-up in TEST_RECORD_U61.md and the Executive Summary.',
    qSummary: '<strong>Basic 3/3 | Intermediate 4/5 (3/5 excl. tainted Q6) | Applied 3/4</strong> — Part 1 9/12 clean (10/12 incl. Q6) | <strong>Recall 0/4</strong>',
    qBreakdown: [
      { q:'Q1', topic:'Fraction of a Set', lvl:'w', pass:true,  note:'&#10003; 12.' },
      { q:'Q2', topic:'Fraction of a Set (Word Problem)', lvl:'w', pass:true,  note:'&#10003; 20.' },
      { q:'Q3', topic:'Fraction as Division', lvl:'w', pass:true,  note:'&#10003; 5/8.' },
      { q:'Q4', topic:'Fraction of a Set — NOT', lvl:'m', pass:true,  note:'&#10003; 27.' },
      { q:'Q5', topic:'Fraction as Division (Mixed Number)  &#9733;', lvl:'m', pass:false, note:'&#10007; illegible + "?"; correct 2&frac34; m. Working carries a fraction-shaped mark before the "?", consistent with reaching 11/4 and stalling at the improper&rarr;mixed conversion &mdash; not a blank non-attempt.' },
      { q:'Q6', topic:'Fraction of a Set — Reverse  &#9733;  (TAINTED)', lvl:'m', pass:true,  note:'&#10003; 30, correct against the pre-fix paper actually printed ("5/6 of a number is 25"). This question duplicated Lesson 1\'s own broken worked example verbatim &mdash; not usable as clean evidence for reverse-fraction-of-a-set.' },
      { q:'Q7', topic:'Fraction of a Set (Chained)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 5, working shown (3/8 of 40=15, then 5) &mdash; correct two-step chain.' },
      { q:'Q8', topic:'Fraction as Division (Simplify)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 3/4 (6/8 simplified) &mdash; six hand-drawn circles cut into pieces in the working, unprompted pictorial reasoning.' },
      { q:'Q9', topic:'Fraction of a Set + Division (Word Problem)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 7, full correct chain shown (56, 3/8 of it, remainder, then 7).' },
      { q:'Q10',topic:'Fraction as Division, Two-Part  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; illegible, no numeric answer; correct (a) 4&frac12; m (b) 9 m. Same abandon-at-conversion shape as Q5.' },
      { q:'Q11',topic:'Fraction of a Set — Chained with NOT  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 3, full correct chain shown (9 wear glasses, 12 do not, 3 of those play piano).' },
      { q:'Q12',topic:'Fraction of a Set — Reverse Then Forward (Capstone)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 28, messy but correct across several scratch lines.' },
      { q:'R13',topic:'Recall: Average Changes (Unit 48)', lvl:'k', pass:false, note:'&#10007; wrote 17, crossed out; correct 36 (sum 90&rarr;126, added 36). No usable working for how 17 was reached.' },
      { q:'R14',topic:'Recall: Equations, Variables Both Sides (Unit 21)', lvl:'k', pass:false, note:'&#10007; "?" over scribbled-out working; correct n=6. Same gave-up shape as Q5/Q10.' },
      { q:'R15',topic:'Recall: Circular Arrangements (Unit 43)', lvl:'k', pass:false, note:'&#10007; wrote 720; correct 120. Used 6! instead of (6&minus;1)!=5! &mdash; the third recorded regression on this exact skill (after M4, M5). Retired from the Recall rotation as a result.' },
      { q:'R16',topic:'Recall: Divisibility (Unit 29)', lvl:'k', pass:false, note:'&#10007; wrote 936; correct 972. 936 is genuinely divisible by both 4 and 9 &mdash; a valid common multiple, just not the LARGEST 3-digit one. Stopped at the first multiple found.' }
    ]
  },
  _M6archived: {
    n:'M6', outOf:20, score:12, markedScore:11, pct:60, delta:null, prevScore:13, prevOutOf:15, prevLabel:'U60 (retest, coached)',
    coached: false, independentResult: true, distanceFromClass: 'Cumulative review, Units 51-60 — mixed old/new material by design',
    patternLabel: 'Milestone 6 — Units 51–60, first tier-split report — 12/20 verified (marked 11/20), independent',
    patternInsight: '<strong>Marking discrepancy (2nd on record, after U60 Q15):</strong> the paper\'s own section subtotals (Basic 3, Intermediate 5, Applied 3, Kangaroo 1) sum to 12, not the 11 written in the score box — a simple addition slip, re-verified question by question. Tier split: <strong>Basic 3/3 (100%) &middot; Intermediate 5/6 (83%) &middot; Applied 3/6 (50%) &middot; Kangaroo 1/5 (20%).</strong> <strong>Headline: Q9 (reverse triangle formula, area=54cm&sup2;/base=12cm&rarr;height) came back correct, clean and uncoached</strong> &mdash; the exact skill that scored 0/5 independently at U60 and only "passed" with Lui coaching on the retest. This is the first real independent evidence the skill transfers solo; the Algebraic-rearrangement depth standard is now marked <strong>VALIDATED</strong>. Every miss on this paper was deferred, decayed, or never-taught &mdash; <strong>zero misses on current school-aligned content</strong> (Q1&ndash;7, Q9, Q10, Q12, Q14 all correct).',
    analysisLabel: 'Next: Unit 61 &mdash; opens Cycle 7 (Shaping Maths 5A Ch.3), gated on activity-book pages from Lui',
    analysisInsight: 'Q13 (U56 Brick 1 probe) and Q15 (U57 probe) were both left blank &mdash; Brick 1\'s "Total Minus Bad" content did not survive its first genuinely independent test, confirming the counting track resets fully whenever it reopens; do not treat it as banked. Kangaroo collapsed from 4/5 (M3) to 1/5: a clock-angle question on untaught material, a fencepost/boundary regression on a previously well-drilled skill (5th-from-left + 9th-from-right, wrote 15 not 13), a genuine new "product of consecutive numbers" misread (searched near 132&divide;2 instead of &radic;132), and a botched 10-item listing count &mdash; only the logic-grid puzzle (Q20) landed cleanly. Refines Cycle 7\'s own premise: Intermediate held at 83%, not the 40% ASMOPSS predicted &mdash; <strong>the real gap is retention of old material under mixed conditions</strong>, which is exactly what the new scored Recall Round (from U61) is built to target. Full write-up in the Executive Summary; build plan is BUILD_PLAN_MATH_U61_Fractions.md.',
    qSummary: '<strong>Basic 3/3 | Intermediate 5/6 | Applied 3/6 | Kangaroo 1/5</strong> — 12/20 (60%) verified, marked 11/20',
    qBreakdown: [
      { q:'Q1', topic:'Fraction of a Set (U58)', lvl:'w', pass:true,  note:'&#10003; 10 (2/9 of 45).' },
      { q:'Q2', topic:'Order of Operations (U59)', lvl:'w', pass:true,  note:'&#10003; 54 (5+(4+3)&sup2;).' },
      { q:'Q3', topic:'Probability (U55)', lvl:'w', pass:true,  note:'&#10003; 1/4 (P(yellow), 3 of 12 marbles).' },
      { q:'Q4', topic:'Direct Area (U60)', lvl:'m', pass:true,  note:'&#10003; 38 m&sup2; (b19,h4).' },
      { q:'Q5', topic:'Floor-by-Floor Volume (U54)', lvl:'m', pass:true,  note:'&#10003; 140 (4 floors of 7&times;5).' },
      { q:'Q6', topic:'Table With A Scale Key (U51)', lvl:'m', pass:true,  note:'&#10003; 10 (Mia 6 blocks vs Theo 4 blocks, &times;5).' },
      { q:'Q7', topic:'PEMDAS Word Problem (U59)', lvl:'m', pass:true,  note:'&#10003; 32 (4&times;7+10&minus;6).' },
      { q:'Q8', topic:'Combinations Backward (U53)', lvl:'m', pass:false, note:'&#10007; wrote 17; correct 18 (C(n,2)=153). No working shown &mdash; reads as an unsupported guess under time pressure, not a forgotten method (this skill was flagged fully secure after U53).' },
      { q:'Q9', topic:'Reverse Triangle Formula (U60)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 9 cm (area54,base12) &mdash; <strong>clean, uncoached, the first independent evidence for the Algebraic-rearrangement depth standard.</strong> Wrote "9 cm&sup2;" (label slip, number correct).' },
      { q:'Q10',topic:'Chained Fraction Word Problem (U58)  &#9733;', lvl:'h', pass:true,  note:'&#10003; 6 (3/5 of 40=24 in art, 1/4 of 24=6 in both).' },
      { q:'Q11',topic:'Two-Skill Chain (U52)  &#9733;', lvl:'h', pass:false, note:'&#10007; blank ("?"); correct 14. No attempt.' },
      { q:'Q12',topic:'Reverse Probability (U55)  &#9733;', lvl:'h', pass:true,  note:'&#10003; 25 (orange = 40&minus;3/8&times;40).' },
      { q:'Q13',topic:'Choose 3 / Total Minus Bad (U56 Brick 1 probe)  &#9733;', lvl:'h', pass:false, note:'&#10007; blank ("?"); correct 100. Brick 1\'s first genuinely independent test &mdash; did not survive.' },
      { q:'Q14',topic:'Digit Puzzle (U51)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 36 (&#9733;+&#9650;=13, &#9733;&minus;&#9650;=5 &rarr; 9,4 &rarr; 9&times;4=36).' },
      { q:'Q15',topic:'Choose 3 / Total Minus Bad (U57 probe)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank ("?"); correct 46. Expected miss &mdash; probes the HELD U57 track, confirmed nothing survived.' },
      { q:'Q16',topic:'Kangaroo — Clock Angle', lvl:'k', pass:false, note:'&#10007; wrote "0&deg; or 360&deg;"; correct 7.5&deg; (3:15). Untaught material.' },
      { q:'Q17',topic:'Kangaroo — Seat Row (Fencepost)', lvl:'k', pass:false, note:'&#10007; working shows 14, wrote 15; correct 13 (5th from left + 9th from right &minus; 1). A boundary-adjustment regression on a previously well-drilled skill.' },
      { q:'Q18',topic:'Kangaroo — Consecutive-Number Product', lvl:'k', pass:false, note:'&#10007; blank ("?"); correct 11 and 12 (product=132). Working shows he searched near 132&divide;2=66 instead of &radic;132&asymp;11.5 &mdash; a genuine new "product" vs "half" misread.' },
      { q:'Q19',topic:'Kangaroo — Triangular Number Pattern', lvl:'k', pass:false, note:'&#10007; wrote 48; correct 55 (10 rows, 1+2+...+10). Botched ad-hoc listing on a 10-item count, some rows repeated/skipped.' },
      { q:'Q20',topic:'Kangaroo — Logic/Deduction', lvl:'k', pass:true,  note:'&#10003; "Mia" &mdash; solved with a clean K/L/M &times; pet elimination grid.' }
    ]
  },
  _U60archived_Retest: {
    n:60, score:13, outOf:15, pct:87, delta:-1, prevScore:14, prevOutOf:15, prevLabel:'U59',
    coached: true, distanceFromClass: 'Lesson content ahead of Prem\'s live class at time of test (pre school-curriculum-pivot backlog)',
    patternLabel: 'U60 — Area of Triangles, Retest — 13/15, but COACHED (not an independent measure)',
    patternInsight: '13/15 (87%) on the rebuilt retest &mdash; Sec A 5/5, Sec B 5/5, Sec C 3/5. <strong>Data-integrity correction (added 11 Sep 2026, per cycle7_plan.md):</strong> this retest was COACHED, not independent &mdash; Lui walked Prem through it and had him fix mistakes on Lesson 2 before/during the attempt, rather than Prem completing it solo. The original write-up (and the Executive Summary entry it came from) described this as a clean independent PASS; that framing was wrong and is corrected here. On the numbers actually written: Section B &mdash; the reverse-the-formula skill (double the area, divide by the known side) that was a total 0/5 non-attempt on the 1st try &mdash; came back a clean 5/5 (Q6,7,8,9,10), and Section A held perfectly (5/5). Section C had two fully-worked, method-correct, single-arithmetic-slip misses at Applied tier: Q12 (rect12&times;7 + tri12&times;4, correct 108, wrote 98 &mdash; slip in the final addition) and Q13 (rect20&times;8&minus;tri9&times;6, correct 133, wrote 132 &mdash; halved 9&times;6 as 28 instead of 27). Prem also showed a strong self-correction habit throughout (wrote the un-halved rectangle value first, crossed it out, wrote the correct halved triangle value) &mdash; a good sign, but not a substitute for an independent result on the one skill this whole retest cycle exists to validate.',
    analysisLabel: 'Next: Milestone 6 (built, verified, ready) &mdash; M6 Q9 is the first genuinely clean, uncoached test of the reverse-triangle-formula skill, then U64',
    analysisInsight: 'Because this result was coached, <strong>the Algebraic-rearrangement depth standard remains UNVALIDATED</strong> &mdash; still believed correct (the lesson revamp\'s logic is sound and Section B\'s working was genuinely strong even under support), but with no clean independent evidence yet. Do not fold Area of Triangles\' reverse-formula skill into spiral maintenance as "confirmed closed" until a solo pass lands. M6 Q9 (the pinned "area=54cm&sup2;, base=12cm, find height" question) is that first clean check; U64 is the second. Per the new standing rule, every future score is logged with whether it was coached, plus the unit\'s distance from Prem\'s live school class. Q12/Q13\'s shared failure shape (correct method, one slipped multiplication/halving step at Applied tier) is a precision note for a future spiral warm-up, not a re-teach trigger. project_chusaki.md and the Executive Summary have been corrected to match this framing (see 11 Sep 2026 entries).',
    qSummary: '<strong>Sec A 5/5 | Sec B 5/5 | Sec C 3/5</strong> — 13/15 (87%) &mdash; <strong>COACHED, not an independent measure</strong>',
    qBreakdown: [
      { q:'Q1', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 36 cm&sup2; (b18,h4) &mdash; wrote 72, crossed out, corrected to 36.' },
      { q:'Q2', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 39 m&sup2; (b13,h6) &mdash; wrote 78, crossed out, corrected to 39.' },
      { q:'Q3', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 33 cm&sup2; (b22,h3) &mdash; wrote 66, crossed out, corrected to 33.' },
      { q:'Q4', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 51 cm&sup2; (b17,h6) &mdash; wrote 102, crossed out, corrected to 51.' },
      { q:'Q5', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 60 cm&sup2; (b24,h5) &mdash; wrote 120, crossed out, corrected to 60.' },
      { q:'Q6', topic:'Reverse — Find Height', lvl:'m', pass:true,  note:'&#10003; 8 cm (area36,base9) &mdash; wrote 16, crossed out, circled corrected 8. Reverse-formula skill: the exact gap this retest cycle targeted.' },
      { q:'Q7', topic:'Reverse — Find Base', lvl:'m', pass:true,  note:'&#10003; 24 cm (area60,height5) &mdash; wrote 48, crossed out, corrected to 24.' },
      { q:'Q8', topic:'Reverse — Find Height  &#9733;', lvl:'m', pass:true,  note:'&#10003; 14 cm (area98,base14) &mdash; wrote 28, crossed out, circled corrected 14.' },
      { q:'Q9', topic:'Composite — Add  &#9733;', lvl:'m', pass:true,  note:'&#10003; 72 m&sup2; (rect9&times;5+tri(9,6)).' },
      { q:'Q10',topic:'Composite — Subtract  &#9733;', lvl:'m', pass:true,  note:'&#10003; 105 cm&sup2; (sq11&times;11&minus;tri(8,4)).' },
      { q:'Q11',topic:'Applied — Reverse Word Problem  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 18 m (sail area99,height11) &mdash; wrote 36, crossed out, circled corrected 18.' },
      { q:'Q12',topic:'Applied — Composite Add  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 98; correct 108 (tent rect12&times;7+tri(12,4)). Both component multiplications (84, 48) shown correctly in working &mdash; slip in the final addition step, not a method failure.' },
      { q:'Q13',topic:'Applied — Composite Subtract  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 132; correct 133 (garden rect20&times;8&minus;tri(9,6)). Rect 160 correct; triangle half computed as 28 instead of 27 &mdash; a one-off halving slip carried through an otherwise-correct subtraction.' },
      { q:'Q14',topic:'Reasoning — Compare  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; "Equal" (triA(6,14)=42, triB(7,12)=42).' },
      { q:'Q15',topic:'Composite Subtract, Capstone  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 142 m&sup2; (banner 18&times;9&minus;2&times;tri(5,4)).' }
    ]
  },
  _U60archived_1stAttempt: {
    n:60, score:8, outOf:15, pct:53, delta:-6, prevScore:14, prevOutOf:15, prevLabel:'U59',
    patternLabel: 'U60 — Area of Triangles, 1st Attempt, NOT PASSED — Lesson 2 rearrangement collapse, revamp + retest in progress',
    patternInsight: '8/15 (53%) independently verified <strong>NOT PASSED</strong> (marked 7/15 on paper &mdash; a Q15 marking discrepancy was found on re-check, see analysis note) &mdash; Sec A 5/5 PERFECT, Sec B 0/5, Sec C 3/5 (verified). Prem&rsquo;s own report going in: "understood nothing at all on Lesson 2." Section A (pure direct-area, Lesson 1) held perfectly. Every single "reverse the formula" question &mdash; Q6, Q7, Q8, Q11, the ONE new idea Lesson 2 was built to teach &mdash; was left as a bare "?", 4 for 4, total non-attempt, not even a guess. Composite-shape questions were mixed: Q9, Q10, Q12 were also "?", but Q13 and Q15 &mdash; both composite-subtract, both framed as concrete real-world scenes (a garden, a banner) &mdash; were answered correctly with the right method. Root cause, confirmed by Lui&rsquo;s own review of the lesson: screen s1 ("Rearranging The Formula") compressed the algebra into two bare lines with no fraction-form derivation and no explanation of WHY moving a term across the equals sign flips its operation &mdash; an under-application of the standing step-by-step-granularity rule on this one screen specifically.',
    analysisLabel: 'Next: Lesson 2 revamped (screen s1 split into a 2-screen fraction-derivation + side-switching-logic sequence, per Lui\'s own worked breakdown) + entirely new 15Q+2-warm-up retest built, zero reuse from either lesson or the original test',
    analysisInsight: 'Marking discrepancy found on Q15: the printed test states the two cut flaps are base 6m/height 5m, giving 130 m&sup2; &mdash; the exact number Prem wrote &mdash; but the paper marked it wrong, most likely graded against an earlier draft answer key (140 m&sup2;, from different flap dimensions) left over from a late duplicate-question fix during the original build. Re-verified by hand against the words actually printed on the page; treating Prem&rsquo;s Q15 as correct raises the real score from 7/15 to 8/15. Lesson 2 screen s1 has been rebuilt into two screens: (1) deriving Area=bh/2 via full fraction form (½&times;b/1&times;h/1 &rarr; (1&times;b&times;h)/(2&times;1&times;1) &rarr; bh/2), then (2) solving backwards for b or h using an explicitly-stated general rule ("whatever crosses the = sign flips its operation") applied one micro-step at a time to both variants. The U60 test has been fully rebuilt from scratch &mdash; entirely new 15 questions plus 2 new warm-ups (Divisibility, Simple Equations), verified via Python and an exhaustive duplicate-pair scan against Lesson 1, the revamped Lesson 2, and the original test (zero collisions), and overwrites Unit_060_Test_AreaOfTriangles.docx in place. Do not fold Area of Triangles into spiral maintenance yet &mdash; retest first. Full write-up in the Executive Summary.',
    qSummary: '<strong>Sec A 5/5 | Sec B 0/5 | Sec C 3/5 (verified)</strong> — 8/15 (53%) NOT PASSED — 1st attempt, retest pending',
    qBreakdown: [
      { q:'Q1', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 42 cm&sup2; (b14,h6).' },
      { q:'Q2', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 45 (b9,h10) &mdash; number correct, unit label written as cm&sup2; instead of m&sup2;.' },
      { q:'Q3', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 40 cm&sup2; (b16,h5).' },
      { q:'Q4', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 44 cm&sup2; (b11,h8).' },
      { q:'Q5', topic:'Direct Area', lvl:'w', pass:true,  note:'&#10003; 90 cm&sup2; (b20,h9).' },
      { q:'Q6', topic:'Reverse — Find Height', lvl:'m', pass:false, note:'&#10007; left as "?" (no attempt); correct 12 cm (area42,base7). Every reverse-formula question was left unanswered &mdash; Lesson 2\'s one new idea never landed.' },
      { q:'Q7', topic:'Reverse — Find Base', lvl:'m', pass:false, note:'&#10007; left as "?" (no attempt); correct 13 cm (area52,height8).' },
      { q:'Q8', topic:'Reverse — Find Height  &#9733;', lvl:'m', pass:false, note:'&#10007; left as "?" (no attempt); correct 6 cm (area45,base15).' },
      { q:'Q9', topic:'Composite — Add  &#9733;', lvl:'m', pass:false, note:'&#10007; left as "?" (no attempt); correct 56 m&sup2; (rect7&times;6+tri(7,4)).' },
      { q:'Q10',topic:'Composite — Subtract  &#9733;', lvl:'m', pass:false, note:'&#10007; left as "?" (no attempt); correct 63 cm&sup2; (sq9&times;9&minus;tri(6,6)).' },
      { q:'Q11',topic:'Applied — Reverse Word Problem  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; left as "?" (no attempt); correct 14 m (sail area84,height12).' },
      { q:'Q12',topic:'Applied — Composite Add  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; left as "?" (no attempt); correct 119 m&sup2; (tent rect14&times;6+tri(14,5)).' },
      { q:'Q13',topic:'Applied — Composite Subtract  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 144 m&sup2; (garden rect18&times;10&minus;tri(8,9)) &mdash; correct, full method shown despite the Section B collapse.' },
      { q:'Q14',topic:'Reasoning — Compare  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; "Equal" (triA(5,16)=40, triB(8,10)=40).' },
      { q:'Q15',topic:'Composite Subtract, Capstone  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 130 m&sup2; (banner 16&times;10&minus;2&times;tri(6,5)) &mdash; correct per the numbers actually printed on the test; originally marked wrong on paper against a stale answer-key draft (140), corrected here after independent re-verification.' }
    ]
  },
  _U59archived: {
    n:59, score:14, outOf:15, pct:93, delta:+10, prevScore:15, prevOutOf:15, prevLabel:'U58',
    patternLabel: 'U59 — Order of Operations (PEMDAS), PASSED — near-perfect debut on mid-cycle-pivoted live-school content',
    patternInsight: '14/15 (93%) <strong>PASSED</strong> &mdash; Sec A 5/5, Sec B 5/5, Sec C 4/5. First attempt at the newly-added PEMDAS unit, pulled forward mid-cycle (27 Aug 2026) after Prem reported studying Order of Operations live at school. Every Basic and Intermediate question landed &mdash; all four exponent questions, the two-separate-brackets question &mdash; and 4 of 5 Hard/Capstone questions landed too, including the area-application transfer question and the four-operation capstone. The single miss, Q11 (3&times;(2+(5&minus;1)&sup2;)=54, wrote 108), has a precise, diagnosable cause: 108 = 3&times;(2+(5&minus;1))&sup2; &mdash; Prem correctly resolved the innermost bracket (5&minus;1=4), but let the exponent&rsquo;s scope drift outward to cover the whole "(2+(5&minus;1))" group instead of applying it only to the sealed "(5&minus;1)&sup2;" unit before adding the 2. A nested-bracket <strong>scoping</strong> error &mdash; he can peel one bracket layer correctly and knows exponents beat addition, but hadn&rsquo;t yet locked onto which bracket group an exponent attaches to at three nesting levels. No working was shown, so this is inferred from the wrong-answer pattern, not confirmed directly. Maps precisely onto Lesson 2&rsquo;s "peel the innermost bracket" widget &mdash; one level deeper than practiced, not a fresh gap.',
    analysisLabel: 'Next: Unit 60 — Area of Triangles (Ch.4), then Milestone 6 fires directly after',
    analysisInsight: 'A standalone extra PEMDAS practice test (Lui&rsquo;s request, docx only, no lesson, 3 Basic/6 Intermediate/6 Applied-Capstone, ASMOPSS-weighted) was built and graded the following day (30 Aug 2026): 13/15 (87%). Two NEW misses, both distinct from Q11&rsquo;s scoping gap: (1) 70&minus;2&times;3&sup3; answered as 70&minus;2&times;3&sup2;=52 &mdash; squared instead of cubed, the first bare &sup3; seen after a run of only &sup2;s; (2) 2&times;(3+(8&minus;5)&sup2;) answered as 2+12=14 &mdash; a plain final-operator misread (&times; read as +), not a scoping error. Encouragingly, that same extra test&rsquo;s own nested-bracket-plus-exponent question was answered correctly, suggesting the original U59 scoping gap may already be closing. Both U58 (100%) and U59 (93%) together (combined 29/30 = 97%) confirm the 27 Aug school-curriculum pivot was the right call. Recommended: fold a bare-&sup3; item and a "read the final operator" item into a future warm-up (not a full lesson); proceed to U60 (Area of Triangles) exactly as planned, with Milestone 6 firing directly after U60. Full write-ups (U58, U59, and the extra practice test) in the Executive Summary.',
    qSummary: '<strong>Sec A 5/5 | Sec B 5/5 | Sec C 4/5</strong> — 14/15 (93%) PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Order of Operations', lvl:'w', pass:true,  note:'&#10003; 24 (9+3&times;5).' },
      { q:'Q2', topic:'Order of Operations', lvl:'w', pass:true,  note:'&#10003; 60 ((9+3)&times;5).' },
      { q:'Q3', topic:'Order of Operations', lvl:'w', pass:true,  note:'&#10003; 8 (24&divide;6&times;2, tied &divide;/&times; left to right).' },
      { q:'Q4', topic:'Order of Operations', lvl:'w', pass:true,  note:'&#10003; 7 (15&minus;2&times;4).' },
      { q:'Q5', topic:'Order of Operations', lvl:'w', pass:true,  note:'&#10003; 6 (30&divide;(2+3)).' },
      { q:'Q6', topic:'Order of Operations (Exponents)', lvl:'m', pass:true,  note:'&#10003; 14 (5+3&sup2;).' },
      { q:'Q7', topic:'Order of Operations (Exponents)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 32 (2&times;4&sup2;).' },
      { q:'Q8', topic:'Order of Operations (Exponents)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 9 ((10&minus;4)&sup2;&divide;4).' },
      { q:'Q9', topic:'Order of Operations (Exponents)  &#9733;', lvl:'m', pass:true,  note:'&#10003; 26 (50&minus;3&times;2&sup3;).' },
      { q:'Q10',topic:'Two Separate Bracket Groups  &#9733;', lvl:'m', pass:true,  note:'&#10003; 20 ((2+3)&times;(6&minus;2)).' },
      { q:'Q11',topic:'Nested Brackets + Exponents  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 108; correct 54 (3&times;(2+(5&minus;1)&sup2;)). 108 = 3&times;(2+(5&minus;1))&sup2; &mdash; a nested-bracket scoping error, applying the exponent to the outer group instead of the sealed innermost unit. No working shown.' },
      { q:'Q12',topic:'Brackets + Exponents  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 15 ((8&minus;3)&sup2;&minus;2&times;(4+1)).' },
      { q:'Q13',topic:'Applied — Area  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 16 cm&sup2; (square tile, side=(6&minus;2)).' },
      { q:'Q14',topic:'Applied — Word Problem  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 17 (3 bags &times; 2&sup2; marbles + 5 extra).' },
      { q:'Q15',topic:'Capstone  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 9 ((3+2)&sup2;&minus;4&times;(7&minus;5)&sup2;) &mdash; full four-operation capstone, correct.' }
    ]
  },
  _U58archived: {
    n:58, score:15, outOf:15, pct:100, delta:+11, prevScore:4, prevOutOf:15, prevLabel:'U57 (HELD)',
    patternLabel: 'U58 — Fractions, Add/Subtract/Multiply, PERFECT SCORE — first attempt, school-curriculum pivot',
    patternInsight: '15/15 (100%) <strong>PERFECT</strong> &mdash; Sec A 5/5, Sec B 5/5, Sec C 5/5. A clean first-attempt perfect score on entirely new content, at Intermediate/Applied density, on the first unit built under the 27 Aug school-curriculum pivot. The three hardest, most ASMOPSS-shaped questions on the paper &mdash; Q11 (chained fraction-of-a-set), Q14 (reverse fraction-of-a-set), and Q15 (capstone multiply-then-subtract with a "does she have enough?" precision check) &mdash; were all answered correctly with working shown throughout. Q11 also carries a small, encouraging tell: Prem annotated the question himself with "(soccer)" next to "football," suggesting careful, engaged reading rather than mechanical pattern-matching. The one blemish is the ungraded W1 warm-up (Vertically Opposite Angles, closed since U20): wrote 228&deg; instead of 132&deg; &mdash; 228=360&minus;132, the reflex angle around the full point, a DIFFERENT wrong answer than U55&rsquo;s 122&deg; (the adjacent/supplementary trap). Two different wrong answers across two exposures to the same closed skill is a stronger decay signal than one slip.',
    analysisLabel: 'Next: Unit 59 — Order of Operations (PEMDAS), built same day, mid-cycle pivot',
    analysisInsight: 'No remediation needed on Fractions &mdash; content closed at full Intermediate/Applied density. Vertically Opposite Angles escalates from "spiral warm-up" to "needs a short re-teach" next time it&rsquo;s due, given the two-different-wrong-answers pattern (122&deg; at U55, 228&deg; here). Digit-overlap fix and the "(numerator&times;numerator)/(denominator&times;denominator)" practical-formula shortcut, added mid-build after Lui flagged the original Case 2 example as confusing, are validated by this result. Full write-up in the Executive Summary.',
    qSummary: '<strong>Sec A 5/5 | Sec B 5/5 | Sec C 5/5</strong> — 15/15 (100%) PERFECT',
    qBreakdown: [
      { q:'Q1', topic:'Add/Subtract Mixed', lvl:'w', pass:true,  note:'&#10003; 5&frac34; (3&frac14;+2&frac12;).' },
      { q:'Q2', topic:'Add/Subtract Mixed', lvl:'w', pass:true,  note:'&#10003; 2&#8532; (6 2/9&minus;3 5/9).' },
      { q:'Q3', topic:'Add/Subtract Mixed', lvl:'w', pass:true,  note:'&#10003; 6&#8322;&frasl;&#8325; (4 3/5+1 4/5).' },
      { q:'Q4', topic:'Add/Subtract Mixed  &#9733;', lvl:'w', pass:true,  note:'&#10003; 6 1/12 (2 5/6+3&frac14;).' },
      { q:'Q5', topic:'Add/Subtract Mixed  &#9733;', lvl:'w', pass:true,  note:'&#10003; 4 7/12 (7&#8531;&minus;2&frac34;).' },
      { q:'Q6', topic:'Multiplying — Fraction of a Set', lvl:'m', pass:true,  note:'&#10003; 12 (2/3 of 18).' },
      { q:'Q7', topic:'Multiplying — Fraction &times; Fraction', lvl:'m', pass:true,  note:'&#10003; 12/35 (3/5&times;4/7).' },
      { q:'Q8', topic:'Multiplying — Mixed &times; Whole  &#9733;', lvl:'m', pass:true,  note:'&#10003; 13&frac12; (4&frac12;&times;3).' },
      { q:'Q9', topic:'Multiplying — Fraction &times; Fraction  &#9733;', lvl:'m', pass:true,  note:'&#10003; 5/12 (5/8&times;2/3, simplest form).' },
      { q:'Q10',topic:'Multiplying — Word Problem  &#9733;', lvl:'m', pass:true,  note:'&#10003; 4&frac12; L (3/4 L &times; 6 bottles).' },
      { q:'Q11',topic:'Chained Fraction of a Set  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 8 (5/8 of 32, then 2/5 play football) &mdash; self-annotated "(soccer)".' },
      { q:'Q12',topic:'Add/Subtract — Word Problem  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 2 m (8&#8521; m ribbon, cut 2&frac12;+3&#8523;).' },
      { q:'Q13',topic:'Multiply — Word Problem  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 18&#8321;&frasl;&#8325; kg (2&#8541; kg &times; 7 shelves).' },
      { q:'Q14',topic:'Reverse Fraction of a Set  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 36 (3/4 of a number is 27).' },
      { q:'Q15',topic:'Capstone — Multiply &amp; Subtract  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; &frac34; cup short (1&frac34;&times;3 cups needed vs 4&frac12; on hand).' }
    ]
  },
  _U57archived: {
    n:57, score:4, outOf:15, pct:27, delta:-6, prevScore:10, prevOutOf:15, prevLabel:'U56 (3rd attempt)',
    patternLabel: 'U57 — Total Minus Bad, Brick 2 Retest (interactive-game rebuild), NOT PASSED — weakest score in the whole arc, HELD 27 Aug 2026',
    patternInsight: '4/15 (27%) <strong>NOT PASSED</strong> &mdash; Sec A 3/5, Sec B 0/5, Sec C 1/5. This is the test built for Brick 2 (multi-case bad + the zero-edge "fewer than needed = write 0" rule), taught via the fully interactive "Bag Sorting Challenge" rebuild. Prem sat this test BEFORE the 27 Aug HELD decision &mdash; this result is the evidence the decision was built on, not a coincidence of timing. <strong>It is the weakest score anywhere in the entire Total Minus Bad arc</strong> (U56 attempts: 7 &rarr; 6 &rarr; 10; this Brick-2 test: 4). Two distinct, genuinely useful findings underneath the low score: (1) the core ALL-minus-BAD framework survives at small scale (Q1, Q2, Q5 all correct), and the standing "finish the exact question" precision habit held even inside an otherwise-collapsed test &mdash; Q14, purpose-built to ask for BAD instead of the usual GOOD, was answered correctly with full working; (2) every zero-edge question (Q6, Q8, Q10, Q12) carries the same margin note in Prem&rsquo;s own hand, "zero edge?" &mdash; he correctly spots the trigger the game taught but never completes the C(2,3)=0 step through to a finished subtraction, and separately, three fully-worked questions (Q4, Q9, Q15) failed on a miscalculated multi-digit product/quotient early in the chain (e.g. Q9&rsquo;s C(17,3) first-step multiplication read 172 instead of 272) &mdash; the same arithmetic-scale ceiling the U42 factorial "staircase" fix solved before, not a conceptual gap.',
    analysisLabel: 'Next: Unit 58 (Fractions, already built) &amp; Unit 59 (PEMDAS, built 27 Aug 2026) &mdash; Brick 2/3 remains HELD, resume later per Lui',
    analysisInsight: 'Per Lui&rsquo;s explicit instruction, this real result was intentionally NOT synced to index.html/prem_data.js/Unit_Test_Log.md immediately after grading (27 Aug 2026) &mdash; it was queued to sync together with the U59 build, which is this update. No new test is being built off this result; it informs a future resumption of the HELD Brick 2/3 track (recommended next steps: a dedicated "finish the zero-edge line" drill; a light arithmetic-scale support table for C(n,3), n=10&ndash;21, mirroring U42&rsquo;s factorial staircase fix; keep at least one BAD-not-GOOD precision question in any future retest). Full write-up in the Executive Summary. Warm-ups (ungraded): W1 (Ratio Substitution) 30g &#10003; correct; W2 (Rectangle Counting, ~7 weeks stale) left blank &mdash; a first, inconclusive sign worth a future check since it&rsquo;s ungraded.',
    qSummary: '<strong>Sec A 3/5 | Sec B 0/5 | Sec C 1/5</strong> — 4/15 (27%) NOT PASSED — weakest score in the Total Minus Bad arc',
    qBreakdown: [
      { q:'Q1', topic:'Not-All-Same (2 colours)', lvl:'w', pass:true,  note:'&#10003; 70.' },
      { q:'Q2', topic:'Not-All-Same (3 colours)', lvl:'w', pass:true,  note:'&#10003; 156.' },
      { q:'Q3', topic:'At-Least-1 (single bad case)', lvl:'w', pass:false, note:'&#10007; blank; correct 164. No attempt.' },
      { q:'Q4', topic:'Not-All-Same (3 colours)', lvl:'w', pass:false, note:'&#10007; wrote 283; correct 333. Fully worked but a multi-digit arithmetic slip early in the chain, not a method failure.' },
      { q:'Q5', topic:'Not-All-Same (2 colours)', lvl:'w', pass:true,  note:'&#10003; 84.' },
      { q:'Q6', topic:'Not-All-Same + zero-edge', lvl:'m', pass:false, note:'&#10007; blank, margin note "zero edge?"; correct 319. Spotted the trigger, never completed the C(2,3)=0 step.' },
      { q:'Q7', topic:'At-Least-1 (single bad case)', lvl:'m', pass:false, note:'&#10007; blank; correct 274. No attempt.' },
      { q:'Q8', topic:'Not-All-Same + zero-edge  &#9733;', lvl:'m', pass:false, note:'&#10007; blank, margin note "zero edge?"; correct 367. Same zero-edge pattern as Q6.' },
      { q:'Q9', topic:'Not-All-Same (3 colours)  &#9733;', lvl:'m', pass:false, note:'&#10007; wrote 170; correct 630. Fully worked, but C(17,3)&rsquo;s first-step multiplication read 172 instead of 272 &mdash; the error cascaded through the rest of the chain.' },
      { q:'Q10',topic:'At-Least-1 (same tray as Q6)  &#9733;', lvl:'m', pass:false, note:'&#10007; blank, margin note "zero edge?"; correct 144. Same zero-edge pattern again.' },
      { q:'Q11',topic:'Not-All-Same (3 colours, no zero)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 894. No attempt.' },
      { q:'Q12',topic:'Not-All-Same, DOUBLE zero-edge  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank, margin note "zero edge x2?"; correct 202. Spotted BOTH triggers, completed neither.' },
      { q:'Q13',topic:'At-Least-1 (single bad case)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 770. No attempt.' },
      { q:'Q14',topic:'Precision trap — asks for BAD, not GOOD  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 89, full supporting working. The one purpose-built "read the exact question" trap on the paper &mdash; correct despite the otherwise-collapsed test.' },
      { q:'Q15',topic:'Capstone — Not-All-Same, FOUR colours  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 372; correct 722. Fully worked, same arithmetic-scale cascade as Q4/Q9.' }
    ]
  },
  _U56archived_3rdAttempt: {
    n:56, score:10, outOf:15, pct:67, delta:-4, prevScore:14, prevOutOf:15, prevLabel:'U55',
    coached: true,
    patternLabel: 'U56 — Choose 3 &amp; Total Minus Bad, 3rd attempt (post Brick 1), NOT PASSED but a big jump — Brick 1 gains were COACHED (not an independent measure)',
    patternInsight: '10/15 (67%) <strong>NOT PASSED</strong>, but a big jump &mdash; Sec A 4/5, Sec B 4/5, Sec C 2/5. Trajectory across three attempts: <strong>7 &rarr; 6 &rarr; 10.</strong> This is Prem&rsquo;s third attempt, taken after Lesson 2 was rebuilt as Brick 1 of 3 (single bad-case only, one context, every worked-example number given its own inline reason). Total Minus Bad went from 0/8 correct (every question left blank on the 2nd attempt) to 4/8 correct this time &mdash; and the split is exactly clean: <strong>every single-bad-case, people-context question Brick 1 taught was answered correctly</strong> (Q7, Q8, Q9, and Q11 &mdash; a bigger-pool version of the same shape), 4 for 4. Every question needing content Brick 1 never taught was left <strong>blank, not guessed at</strong>: Q10 &amp; Q12 need the points-on-a-circle framing (Brick 3), Q13 needs multi-case bad with more than one way to break the rule (Brick 2), and Q15 needs the reverse-capstone structure (Brick 3). Prem correctly recognised unfamiliar territory and left it blank rather than misapplying the method &mdash; the disciplined behaviour the programme has been building since the Confidence Session. New, isolated miss: Q4 (11 hikers, choose 3) wrote 115 instead of 165, no working shown &mdash; given every other Lesson-1-style question (Q1,2,3,5,6, and the hardest, reverse-solved Q14) was correct, this reads as an isolated arithmetic slip, not a method regression. <strong>Data-integrity correction (added 11 Sep 2026, per cycle7_plan.md):</strong> this attempt was COACHED &mdash; Lui explained U56/U57 content twice each around this attempt, and Prem retained almost nothing from those explanations (part of why Brick 3 was ultimately held). The clean 4/4 on Brick-1 content is real on the page, but it is not independent evidence that Brick 1 is durably learned.',
    analysisLabel: 'Next: Unit 57 &mdash; Bricks 2 &amp; 3 built (20 Aug 2026), test rebuilt, remediation continues under the next sequential unit number',
    analysisInsight: 'Following project precedent (remediation always takes the next sequential unit number &mdash; U40&rarr;U41, U49&rarr;U50, U47&rarr;U48, U44&rarr;U45), the remaining Total-Minus-Bad remediation is tracked as <strong>Unit 57</strong> rather than a 4th U56 attempt. Brick 2 (multi-case bad + the "fewer than needed = write 0" edge case) targets Q13. Brick 3 (points/triangles context + reverse-solve/capstone) targets Q10, Q12, and Q15. Both bricks are built and the U57 test is ready, covering only Brick 2/3 content with entirely fresh numbers (none reusing Q4/Q10/Q12/Q13/Q15&rsquo;s seen values) plus 2 spiral-maintenance warm-ups. Q4&rsquo;s slip is a "show your working, even on easy ones" reminder, not a re-teach trigger. <strong>Corrected 11 Sep 2026:</strong> the original write-up called this "about as clean a validation as a lesson redesign can get" and treated Brick 1 as validated &mdash; that overstated it, since the attempt was coached. Brick 1&rsquo;s single-bad-case, people-context skill still needs a genuinely independent check before it is treated as closed.',
    qSummary: '<strong>Sec A 4/5 | Sec B 4/5 | Sec C 2/5</strong> — 10/15 (67%) NOT PASSED (3rd attempt, up from 6/15)',
    qBreakdown: [
      { q:'Q1', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 20.' },
      { q:'Q2', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 56 (crossed out an earlier attempt first, then correct).' },
      { q:'Q3', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 120.' },
      { q:'Q4', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:false, note:'&#10007; wrote 115; correct 165 (11 hikers, choose 3). No working shown &mdash; isolated arithmetic slip, not a method regression given every other Lesson-1 question on the paper was correct.' },
      { q:'Q5', topic:'Choose 3 (Lesson 1, subset)', lvl:'w', pass:true,  note:'&#10003; 35.' },
      { q:'Q6', topic:'Choose 3 (Lesson 1)', lvl:'m', pass:true,  note:'&#10003; 84 (self-corrected en route).' },
      { q:'Q7', topic:'Total Minus Bad, single case (Brick 1)', lvl:'m', pass:true, note:'&#10003; 64.' },
      { q:'Q8', topic:'Total Minus Bad, single case (Brick 1)  &#9733;', lvl:'m', pass:true, note:'&#10003; 25.' },
      { q:'Q9', topic:'Total Minus Bad, single case (Brick 1)  &#9733;', lvl:'m', pass:true, note:'&#10003; 49.' },
      { q:'Q10',topic:'Total Minus Bad, points-on-circle (Brick 3, not yet taught)  &#9733;', lvl:'m', pass:false, note:'&#10007; blank; correct 164. Left blank, not guessed &mdash; content not yet taught.' },
      { q:'Q11',topic:'Total Minus Bad, single case, bigger pool (Brick 1)  &#9733;&#9733;', lvl:'h', pass:true, note:'&#10003; 185.' },
      { q:'Q12',topic:'Total Minus Bad, points-on-circle, 2 bad (Brick 3, not yet taught)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 284. Left blank, not guessed &mdash; content not yet taught.' },
      { q:'Q13',topic:'Total Minus Bad, multi-case colours (Brick 2, not yet taught)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 261. Left blank, not guessed &mdash; content not yet taught.' },
      { q:'Q14',topic:'Reverse Choose 3 (Lesson 1)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 8 (reverse-solved C(n,3)=56 &rarr; n=8).' },
      { q:'Q15',topic:'Capstone — Reverse Total Minus Bad (Brick 3, not yet taught)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct (a) 20 (b) 6. Left blank, not guessed &mdash; content not yet taught.' }
    ]
  },
  _U56archived_2ndAttempt: {
    n:56, score:6, outOf:15, pct:40, delta:-8, prevScore:14, prevOutOf:15, prevLabel:'U55',
    patternLabel: 'U56 — Choose 3 &amp; Total Minus Bad, 2nd attempt, NOT PASSED — a lesson-design failure, not a content gap',
    patternInsight: '6/15 (40%) <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 1/5, Sec C 1/5. This is Prem&rsquo;s SECOND attempt at U56 &mdash; the first scored 7/15, and a separate model ("Opus") then rewrote both lessons for "more detail" in between, expecting that to help. <strong>It made things measurably worse: 7 &rarr; 6.</strong> The cleanest lesson-vs-lesson split seen yet: every question drawing on Lesson 1 (Choose 3) was attempted and correct or a transcription slip (Q1,2,3,5,6,14 all correct; Q4&rsquo;s working shows 504&divide;6=84 correctly worked, then 86 written on the answer line &mdash; a copying slip, not a method failure). Every question drawing on Lesson 2 (Total Minus Bad, in any form) was left <strong>completely blank</strong> &mdash; Q7&ndash;Q13 and Q15, seven questions in a row, zero attempts, zero scratch working. Root cause: the "Opus" revision, meant to fix 7 real lesson-review findings, added 2 interactive labs + an SVG + a 2nd worked example + a multi-bad-case extension, growing the lesson from 9 to 13 screens &mdash; while its worked examples broke arithmetic into bare, unlabeled lines (e.g. "7&times;6=42, 42&times;5=210, 210&divide;6=35") without explaining WHY each number is there, beyond the very first example. Prem: "too many steps to understand and remember." Lui, reading it cold: couldn&rsquo;t follow it either.',
    analysisLabel: 'Next: U56 Lesson 2 rebuilt as Brick 1 of 3 (built 17 Aug 2026); retest once all bricks land',
    analysisInsight: 'Not a retest-as-is situation &mdash; a third cold attempt at the same over-long lesson would just confirm what&rsquo;s already known. Lesson 2 (Total Minus Bad) is being split into 3 short "brick" lessons instead of one long file: Brick 1 (built 17 Aug 2026) covers single bad-case only, one context throughout (boys/girls), re-derives Lesson 1&rsquo;s Choose-3 rule explicitly rather than assuming recall, and gives every number in every worked example its own inline reason, every time. Brick 2 (multi-case bad + the "fewer than needed = write 0" edge case) and Brick 3 (new contexts + reverse/capstone) follow once Brick 1 is confirmed landing. The U56 test itself was also fully rebuilt with 15 entirely new questions + 2 new warm-ups (fresh numbers throughout, since Prem has now seen and been graded on the previous set) &mdash; ready once all 3 bricks are taught. Lesson 1 (Choose 3) does not need to be retaught; it is secure as-is. Q4&rsquo;s transcription slip is a Finish-Line-Check precision note, not a content gap.',
    qSummary: '<strong>Sec A 4/5 | Sec B 1/5 | Sec C 1/5</strong> — 6/15 (40%) NOT PASSED (2nd attempt)',
    qBreakdown: [
      { q:'Q1', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 10 (choose 3 from 5).' },
      { q:'Q2', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 20 (choose 3 from 6).' },
      { q:'Q3', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:true,  note:'&#10003; 35 (choose 3 from 7).' },
      { q:'Q4', topic:'Choose 3 (Lesson 1)', lvl:'w', pass:false, note:'&#10007; wrote 86; correct 84 (choose 3 from 9). Working shows 9&times;8&times;7=504 and a correct long division 504&divide;6=84 right on the page &mdash; then 86 written on the answer line. Pure transcription slip, not a method failure.' },
      { q:'Q5', topic:'Choose 3 (Lesson 1, subset)', lvl:'w', pass:true,  note:'&#10003; 10 (choose 3 from a 5-person subset).' },
      { q:'Q6', topic:'Choose 3 (Lesson 1)', lvl:'m', pass:true,  note:'&#10003; 120 (choose 3 from 10).' },
      { q:'Q7', topic:'Total Minus Bad (Lesson 2)', lvl:'m', pass:false, note:'&#10007; blank; correct 100. No attempt.' },
      { q:'Q8', topic:'Total Minus Bad (Lesson 2)  &#9733;', lvl:'m', pass:false, note:'&#10007; blank; correct 36. No attempt.' },
      { q:'Q9', topic:'Total Minus Bad (Lesson 2)  &#9733;', lvl:'m', pass:false, note:'&#10007; blank; correct 74. No attempt.' },
      { q:'Q10',topic:'Total Minus Bad (Lesson 2)  &#9733;', lvl:'m', pass:false, note:'&#10007; blank; correct 219. No attempt.' },
      { q:'Q11',topic:'Total Minus Bad (Lesson 2)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 145. No attempt.' },
      { q:'Q12',topic:'Total Minus Bad (Lesson 2)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 118. No attempt.' },
      { q:'Q13',topic:'Total Minus Bad, multi-case (Lesson 2)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 205. No attempt.' },
      { q:'Q14',topic:'Reverse Choose 3 (Lesson 1)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 7 (reverse-solved C(n,3)=35 &rarr; n=7) &mdash; the hardest Lesson-1-style question on the paper, correct.' },
      { q:'Q15',topic:'Capstone — Reverse Total Minus Bad (Lesson 2)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct (a) 10 (b) 5. No attempt.' }
    ]
  },
  _U55archived: {
    n:55, score:14, outOf:15, pct:93, delta:+3, prevScore:11, prevOutOf:15, prevLabel:'U54',
    patternLabel: 'U55 — Statistics &amp; Probability I, Chance As A Fraction (Basic), PASSED — strongest score of the U54–U60 arc',
    patternInsight: '14/15 (93%) <strong>PASSED</strong> &mdash; Sec A 5/5 PERFECT, Sec B 5/5 PERFECT, Sec C 4/5. A clean debut for Statistics &amp; Probability, launched from absolute zero just two days earlier: favourable&divide;total, equally-likely outcomes, simplifying, and the "NOT" complement rule were all applied correctly across 13 of 15 questions on the very first probability test Prem has ever sat, including every intermediate-tier question and 4 of 5 hard/capstone questions. The single miss, Q12, is a precise mirror of U54&rsquo;s own Q12 finish-the-question slip &mdash; but in the OPPOSITE direction: U54&rsquo;s Q12 computed a correct count (34) but never converted it to the fraction asked for; U55&rsquo;s Q12 computed a correct fraction (3/10) when the question asked for a whole-number COUNT (3). Two data points now confirm this is a specific, nameable pattern (probability-fraction vs. count confusion), not a one-off. The warm-up split as expected under the spiral-maintenance protocol: W1 (Vertically Opposite Angles, closed U20, ~10 weeks stale) was wrong &mdash; wrote 122&deg; instead of 58&deg;, confusing the vertically-opposite angle with the adjacent/supplementary one &mdash; a clean, low-stakes confirmation that untouched skills decay exactly as predicted, caught on an ungraded warm-up rather than costing real marks. W2 (HCF, closed U15, ~11 weeks stale) was correct.',
    analysisLabel: 'Next: Unit 56 — Art of Counting, Harder Tier: Choose 3 &amp; Multi-Constraint Counting (built 14 Aug 2026)',
    analysisInsight: 'No retest needed &mdash; U55 comfortably passed. Two actions taken directly off this result: (1) the standing finish-the-question infrastructure now names a specific "probability (fraction) vs. count (whole number) — which did the question ask for?" check from U56 onward, since U54 Q12 and U55 Q12 form a confirmed 2-for-2 pattern rather than two unrelated slips; (2) Statistics &amp; Probability is added as the 9th radar skill (skills[], radarCurrent/radarTarget/radarBaseline), seeded from this 14/15 result &mdash; a strong opening baseline, kept conservative below the raw 93% since only 1 of the 3 planned S&amp;P units (U55/U57/U59) is done. Vertically Opposite Angles returns to the spiral-maintenance rotation for a future warm-up &mdash; not urgent (ungraded, caught early), but now confirmed live-decayed rather than merely old. U56 proceeds as planned per the roadmap: Art of Counting at harder tier (Choose-3 combinations extending the mastered choose-2 method, plus Total-Minus-Bad multi-constraint counting bridging directly to U55&rsquo;s freshly-taught P(NOT) rule).',
    qSummary: '<strong>Sec A 5/5 PERFECT | Sec B 5/5 PERFECT | Sec C 4/5</strong> — 14/15 (93%) PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Probability — Fraction', lvl:'w', pass:true,  note:'&#10003; 2/5 (5 marbles, 3 red/2 blue, P(blue)).' },
      { q:'Q2', topic:'Probability — Fraction', lvl:'w', pass:true,  note:'&#10003; 1/6 (6-section spinner, P(land on 4)).' },
      { q:'Q3', topic:'Probability — Simplifying', lvl:'w', pass:true,  note:'&#10003; 2/5 (10 sweets, 4 yellow/6 green, P(yellow) in simplest form).' },
      { q:'Q4', topic:'Probability — Fraction', lvl:'w', pass:true,  note:'&#10003; 1/2 (die, P(even)).' },
      { q:'Q5', topic:'Probability — NOT Complement', lvl:'w', pass:true,  note:'&#10003; 3/8 (8 balls, 5 blue, P(not blue)).' },
      { q:'Q6', topic:'Probability — Simplifying', lvl:'m', pass:true,  note:'&#10003; 5/12 (12 candies, P(orange) in simplest form).' },
      { q:'Q7', topic:'Probability — Fraction', lvl:'m', pass:true,  note:'&#10003; 3/10 (10 cards, P(greater than 7)).' },
      { q:'Q8', topic:'Probability — Comparing', lvl:'m', pass:true,  note:'&#10003; 1/5 (20 marbles, P(blue) minus P(red)).' },
      { q:'Q9', topic:'Probability — NOT Complement', lvl:'m', pass:true,  note:'&#10003; 14/15 (15 tickets, P(not winning)).' },
      { q:'Q10',topic:'Probability — Fraction', lvl:'m', pass:true,  note:'&#10003; 1/3 (die, P(multiple of 3)).' },
      { q:'Q11',topic:'Probability — Reverse (find count)  &#9733;', lvl:'h', pass:true,  note:'&#10003; 8 (24 marbles, P(red)=1/3, find the red count).' },
      { q:'Q12',topic:'Probability — Reverse (find count)  &#9733;', lvl:'h', pass:false, note:'&#10007; wrote 3/10; correct 3 (10 pens, P(black)=2/5, P(blue)=3/10, find the red COUNT). Computed a correct fraction when the question asked for a whole-number count &mdash; the exact mirror of U54 Q12 (which gave a count when a fraction was asked). Confirms a specific, nameable "fraction vs. count" precision pattern, now 2-for-2.' },
      { q:'Q13',topic:'Probability — Reverse (find count)  &#9733;', lvl:'h', pass:true,  note:'&#10003; 8 (18 sweets, P(lemon)=5/9, find the strawberry count).' },
      { q:'Q14',topic:'Probability — Combined Events  &#9733;', lvl:'h', pass:true,  note:'&#10003; 2/5 (numbers 1&ndash;20, P(multiple of 4 OR 5) in simplest form).' },
      { q:'Q15',topic:'Probability — Capstone (Reverse)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; (a) 12 (b) 2/5 (30 marbles, find green count then P(green)) &mdash; exact match on both parts.' }
    ]
  },
  _U54archived: {
    n:54, score:11, outOf:15, pct:73, delta:0, prevScore:11, prevOutOf:15, prevLabel:'U53',
    patternLabel: 'U54 — 3D Spatial Reasoning, Floor by Floor (new method), NOT PASSED — but the method itself is WORKING',
    patternInsight: '11/15 (73%) <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 4/5, Sec C 3/5. The genuinely new floor-by-floor method (reframing a painted box as a stack of 2D grids, counted via Prem&rsquo;s already-proven grid-counting skill) held up well: <strong>11 of the 12 questions testing pure floor-by-floor mechanics were correct</strong>, including both hardest capstones (Q11&rsquo;s four-way count 8/12/6/1, Q15&rsquo;s reverse problem) &mdash; a real turnaround from U49/U50&rsquo;s across-the-board formula failures. The 4 misses split into two different types. Q5 (4&times;4&times;4) is a coverage gap, not a method failure: the first-ever box in the unit with TWO middle floors, never demonstrated in the lesson &mdash; Prem applied the "+0 for middle floor" rule correctly to only one of the two. Q6, Q12, and Q14 are three separate instances of the exact "finish the exact question" pattern the 10 Aug coaching review flagged as the root cause behind ASMOPSS 2026&rsquo;s Intermediate-tier collapse &mdash; already recurring one test later, even with the new standing infrastructure in place: Q6 abandoned blank despite solving a near-identical companion question (Q9) correctly minutes later (confidence dip); Q12 computed the correct raw count (34) but never converted it to the simplified fraction the question explicitly asked for; Q14 derived both correct intermediate values in the working (16, 48) then multiplied instead of added them in the final step.',
    analysisLabel: 'Next: Unit 55 — Statistics &amp; Probability I, Basic (brand-new topic, launches the 9th radar skill, built 12 Aug 2026)',
    analysisInsight: 'This was the first test built under the new post-ASMOPSS coaching protocol (spiral maintenance warm-up + standing finish-the-question grading + tier-awareness). The warm-up (Remainders, closed since U34, untouched 6+ weeks) was answered correctly &mdash; no decay. The finish-the-question infrastructure did NOT yet close the precision gap it was built for; watch whether repetition across U55&ndash;U57 brings it down. No re-teach or retest recommended for the spatial method itself &mdash; it is working. A single 1-question top-up on a 2+-middle-floor box (e.g. 5&times;5&times;5) before spatial content resurfaces (U57+) would close the Q5 coverage gap cheaply. Per the roadmap, U55 proceeds as planned: Statistics &amp; Probability was entirely missing from the original 8-skill rotation and confirmed the weakest ASMOPSS strand both years &mdash; U55 covers chance/likelihood, probability as a favourable&divide;total fraction, equally-likely outcomes, simplifying, and the "NOT" complement rule, plus 2 spiral-maintenance warm-ups (Vertically Opposite Angles, closed U20/~10 weeks stale; HCF, closed U15/~11 weeks stale).',
    qSummary: '<strong>Sec A 4/5 | Sec B 4/5 | Sec C 3/5</strong> — 11/15 (73%) NOT PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Spatial — Painted Cubes', lvl:'w', pass:true,  note:'&#10003; 8 (corners, 3&times;3&times;3).' },
      { q:'Q2', topic:'Spatial — Painted Cubes', lvl:'w', pass:true,  note:'&#10003; 0 (fully hidden, 3&times;3&times;2 — no middle floor).' },
      { q:'Q3', topic:'Spatial — Painted Cubes', lvl:'w', pass:true,  note:'&#10003; 4 (1-face, 4&times;3&times;2).' },
      { q:'Q4', topic:'Spatial — Painted Cubes', lvl:'w', pass:true,  note:'&#10003; 20 (2-face/edges, 5&times;3&times;3).' },
      { q:'Q5', topic:'Spatial — Painted Cubes', lvl:'w', pass:false, note:'&#10007; wrote 4; correct 8 (fully hidden, 4&times;4&times;4). First-ever box with TWO middle floors &mdash; never demonstrated in the lesson. Applied the "+0 for middle floor" rule to only one of the two middle floors, not both. Coverage gap, not a method failure.' },
      { q:'Q6', topic:'Spatial — Painted Cubes', lvl:'m', pass:false, note:'&#10007; blank; correct 2 (1-face minus 2-face, 7&times;4&times;3). Abandoned mid-question &mdash; but Q9, a near-identical difference-of-two-counts question, was solved correctly minutes later. Confidence dip, not a skill gap.' },
      { q:'Q7', topic:'Spatial — Painted Cubes', lvl:'m', pass:true,  note:'&#10003; 28 (at-least-2-faces, 5&times;4&times;2).' },
      { q:'Q8', topic:'Spatial — Painted Cubes  &#9733;', lvl:'m', pass:true,  note:'&#10003; 8 (at-most-1-face, 6&times;3&times;2).' },
      { q:'Q9', topic:'Spatial — Painted Cubes  &#9733;', lvl:'m', pass:true,  note:'&#10003; 19, working shown "28&minus;9=19" (2-face minus hidden, 5&times;5&times;3).' },
      { q:'Q10',topic:'Spatial — Painted Cubes  &#9733;', lvl:'m', pass:true,  note:'&#10003; 1/5, written as a properly-formatted stacked fraction (hidden fraction, 6&times;5&times;4).' },
      { q:'Q11',topic:'Spatial — Painted Cubes  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; all four counts 8, 12, 6, 1 &mdash; correctly sum to 27 (3&times;3&times;3 capstone).' },
      { q:'Q12',topic:'Spatial — Painted Cubes  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 34; correct 17/42 (1-face fraction, 7&times;4&times;3). The raw count (34) was correct but never converted into the SIMPLEST-FORM FRACTION the question explicitly asked for &mdash; a finish-the-exact-question precision miss, not a content gap.' },
      { q:'Q13',topic:'Spatial — Painted Cubes  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 36 (2-face/edges, 8&times;4&times;3).' },
      { q:'Q14',topic:'Spatial — Painted Cubes  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 768; correct 64 (hidden+1-face sum, 6&times;6&times;3). Both intermediate values (16, 48) correctly derived in the working, then multiplied instead of added in the final step.' },
      { q:'Q15',topic:'Spatial — Painted Cubes (Capstone)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; (a) 60 (b) 4 &mdash; reverse capstone, exact match.' }
    ]
  },
  _U53archived: {
    n:53, score:11, outOf:15, pct:73, delta:+2, prevScore:9, prevOutOf:15, prevLabel:'U52',
    patternLabel: 'U53 — Quick-Win Add-Ons: Both Groups Every Time &amp; Double the Total First, NOT PASSED (best since U49)',
    patternInsight: '11/15 (73%) <strong>NOT PASSED</strong>, but the best score since U49 and a clear upward trend (8&rarr;7&rarr;9&rarr;11). Sec A (Circular Double-Repeat) 4/5 &middot; Sec B (Combinations Backward) 5/5 PERFECT &middot; Sec C (Harder &amp; Capstone) 2/5. <strong>Combinations Backward is fully secure &mdash; 7/7 correct everywhere it appeared, including at the &#9733;&#9733; tier.</strong> The circular double/triple-repeat rule is more interesting than the raw score suggests: most misses trace to arithmetic-scale slips or abandoned big-number attempts on a correctly-identified method, not confusion about the rule itself &mdash; including Q13, where Prem correctly extended the 2-group rule to a never-taught 3-group variant, only losing the final answer to one arithmetic slip.',
    analysisLabel: 'Next: Real ASMOPSS 2026 exam (sat 9 Aug 2026, self-graded 50/100 same-day &mdash; OFFICIAL RESULT since confirmed 60.50/100, see below) — see Competitions/ASMOPSS/ for full breakdown, answer key &amp; tier/strand dashboard',
    analysisInsight: 'U53 was the final ASMOPSS-prep unit before the real exam. The real exam confirmed almost question-for-question the gap map this programme had been tracking: every miss traced to harder-tier combinatorics, painted-cube/3D spatial reasoning, or "finish the full question," while every hit landed in the areas called strengths. A full coaching-process review (10 Aug 2026) followed, comparing unit-test vs. real-exam performance &mdash; see coaching-rules memory for the standing rules now in effect (spiral maintenance, standing finish-the-question grading, tier-density practice, Statistics &amp; Probability added to rotation). Programme resumes standard ISA 2027 cadence from U54, targeting 3D spatial reasoning with a genuinely new method (floor-by-floor grid counting, building on Prem&rsquo;s already-proven 2D grid-counting skill instead of the corner/edge/face/inside formulas that failed twice at U49&ndash;U50). <strong>CORRECTION (official result announced, recorded 21 Sep 2026): actual score 60.50/100, not 50/100</strong> &mdash; two of the self-graded misses (Q20 data/arithmetic, Q23 spatial/painted-cube) were actually correct on the official key. Q23 flipping correct means this exam no longer confirms the painted-cube gap as strongly as first thought (U49/U50 still do, independently). Official strand split shows Statistics &amp; Probability as the actual weakest area (44.74%), not spatial reasoning &mdash; see the Executive Summary for the full reconciliation.',
    qSummary: '<strong>Sec A 4/5 | Sec B 5/5 PERFECT | Sec C 2/5</strong> — 11/15 (73%) NOT PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Circular Double-Repeat', lvl:'w', pass:false, note:'&#10007; wrote 360; correct 180. Divided by only ONE repeat group (720&divide;2) instead of both (720&divide;2&divide;2) &mdash; the exact mistake the lesson warned about. First question on the paper.' },
      { q:'Q2', topic:'Circular Double-Repeat', lvl:'w', pass:true,  note:'&#10003; 10080.' },
      { q:'Q3', topic:'Circular Double-Repeat', lvl:'w', pass:true,  note:'&#10003; 7560, full long division shown.' },
      { q:'Q4', topic:'Circular Double-Repeat', lvl:'w', pass:true,  note:'&#10003; 100800.' },
      { q:'Q5', topic:'Circular Double-Repeat', lvl:'w', pass:true,  note:'&#10003; 105 &mdash; recovers immediately after Q1.' },
      { q:'Q6', topic:'Combinations Backward', lvl:'m', pass:true,  note:'&#10003; 5.' },
      { q:'Q7', topic:'Combinations Backward', lvl:'m', pass:true,  note:'&#10003; 6.' },
      { q:'Q8', topic:'Combinations Backward  &#9733;', lvl:'m', pass:true,  note:'&#10003; 13, working shown 78&times;2=156.' },
      { q:'Q9', topic:'Combinations Backward  &#9733;', lvl:'m', pass:true,  note:'&#10003; 14, working shown 91&times;2=182.' },
      { q:'Q10',topic:'Combinations Backward  &#9733;', lvl:'m', pass:true,  note:'&#10003; 15 &mdash; Section B PERFECT, 5/5.' },
      { q:'Q11',topic:'Circular Double-Repeat  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank, self-marked "?"; correct 277200. Attempted 11! by hand, got tangled in the arithmetic, abandoned before dividing.' },
      { q:'Q12',topic:'Combinations Backward  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 16, working shown 120&times;2=240 then 15&times;16=240.' },
      { q:'Q13',topic:'Circular Triple-Repeat  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 30360; correct 45360. Conceptually correct and genuinely novel &mdash; never taught a 3-group case, correctly extended the rule (9!, &divide;2 three times), lost only to one arithmetic slip mid-division.' },
      { q:'Q14',topic:'Combinations Backward  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 17, working shown 136&times;2=272 then verified 16&times;17=272.' },
      { q:'Q15',topic:'Capstone (Backward + Circular)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank, self-marked "?"; correct 3326400. The "double the total" half was completed correctly (n=12, right there in the working); the circular half broke down into abandoned scratch multiplication.' }
    ]
  },
  _U52archived: {
    n:52, score:9, outOf:15, pct:60, delta:+2, prevScore:7, prevOutOf:15, prevLabel:'U51',
    patternLabel: 'U52 — Two-Skill Capstones, Chain What You Already Know, NOT PASSED (improved)',
    patternInsight: '9/15 (60%) <strong>NOT PASSED</strong> &mdash; Sec A (Warm-Up Pairs) 5/5 PERFECT, Sec B (Medium Pairs) 3/5, Sec C (Harder Pairs &amp; Capstone) 1/5. Section A is the headline: a clean sweep across all four baton-pass pairings (circular+repeats, averages+removal, counting+remainder, handshake+algebra) plus an averages-addition variant &mdash; the meta-skill landed on first real exposure. Section B held near the pass line with one diagnosable slip: Q7 reused Q3&rsquo;s stale digit-count (20) instead of recomputing fresh for three digits (wrote 7, correct 8), and Q10 (a brand-new "distributing+remainder" pairing) was left blank. Section C is where it broke down: Q11 and Q12 were both left with a self-marked "?" and an ambiguous final answer (reconciled as both wrong against the score-box total of 9); Q13 wrote 13 instead of 3, likely a copied question-number slip; Q14 wrote 33 instead of 12 &mdash; looks like 66&divide;2 was computed directly instead of solving n(n&minus;1)=132 for n. Q15, the hardest question on the paper (a true 3-skill capstone), was fully correct with clean long-division working shown &mdash; proof the baton-pass method itself still works under maximum pressure, just not consistently yet at the &#9733;&#9733; tier.',
    analysisLabel: 'Next: Unit 53 — Quick-Win Add-Ons: Both Groups, Every Time &amp; Double the Total First (final exam-prep unit, built 7 Aug 2026)',
    analysisInsight: 'Flagged to Lui, who then surfaced two critical pieces of context: Prem had the lesson pages open during both U51 and U52 (open-book), and separately told Lui the U51&ndash;U52 procedures felt "too long." Together these reframe Section A&rsquo;s clean sweep &mdash; it shows he can follow a reference under pressure, not necessarily that the method is fully internalized, and length itself was a real barrier regardless. With 1&ndash;2 days left before the 9 Aug exam, U53 is built around both signals: two short, single-rule "quick win" add-ons (not full multi-step procedures) bolted onto skills Prem already has fast and cold &mdash; circular arrangements (add: divide by EACH repeat group, not just one) and combinations (add: double the total first, then find two consecutive factors) &mdash; chosen directly from U52&rsquo;s diagnosable Section C misses (Q11 only-one-repeat-group, Q14 wrong-shortcut-applied). Recommended: run U53&rsquo;s test closed-book for a truer final signal before Sunday.',
    qSummary: '<strong>Sec A 5/5 PERFECT | Sec B 3/5 | Sec C 1/5</strong> — 9/15 (60%) NOT PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Circular + Repeats', lvl:'w', pass:true,  note:'&#10003; 60.' },
      { q:'Q2', topic:'Averages + Removal', lvl:'w', pass:true,  note:'&#10003; 23.' },
      { q:'Q3', topic:'Counting + Remainder', lvl:'w', pass:true,  note:'&#10003; 9.' },
      { q:'Q4', topic:'Handshake + Algebra', lvl:'w', pass:true,  note:'&#10003; 7.' },
      { q:'Q5', topic:'Averages + Addition', lvl:'w', pass:true,  note:'&#10003; 28.' },
      { q:'Q6', topic:'Circular + Repeats  &#9733;', lvl:'m', pass:true,  note:'&#10003; 420.' },
      { q:'Q7', topic:'Counting + Remainder  &#9733;', lvl:'m', pass:false, note:'&#10007; wrote 7; correct 8. Reused Q3&rsquo;s stale 2-digit count (20) instead of recomputing fresh for 3 digits.' },
      { q:'Q8', topic:'Averages + Removal  &#9733;', lvl:'m', pass:true,  note:'&#10003; 34.' },
      { q:'Q9', topic:'Handshake + Algebra  &#9733;', lvl:'m', pass:true,  note:'&#10003; 10.' },
      { q:'Q10',topic:'Distributing + Remainder  &#9733;', lvl:'m', pass:false, note:'&#10007; blank; correct 4. No attempt on this brand-new pairing.' },
      { q:'Q11',topic:'Circular + Repeats  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; self-marked "?", ambiguous; correct 840. Divided by 24 instead of 48 (only one repeat group, not both).' },
      { q:'Q12',topic:'Averages 2-Step  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; self-marked "?", ambiguous; correct 2. Illegible working, reconciled as wrong via the score-box total.' },
      { q:'Q13',topic:'Counting + Remainder  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 13; correct 3. Likely copied the question number instead of computing the remainder.' },
      { q:'Q14',topic:'Combinations + Algebra  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 33; correct 12. Looks like 66&divide;2 computed directly instead of solving n(n&minus;1)=132.' },
      { q:'Q15',topic:'Capstone (3-Skill Chain)  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 80 &mdash; full correct long-division working shown. The hardest question on the paper, done cleanly.' }
    ]
  },
  _U51archived: {
    n:51, score:7, outOf:15, pct:47, delta:0, prevScore:7, prevOutOf:15, prevLabel:'M5 (normalized)',
    patternLabel: 'U51 — Pictogram/Table Clue-Puzzles & Digit/Symbol Puzzles, NOT PASSED',
    patternInsight: '7/15 (47%) <strong>NOT PASSED</strong> &mdash; Sec A (Pictogram) 3/5, Sec B (Digit Puzzles) 3/5, Sec C (Harder + Capstones) 1/5. Pictogram clue-puzzles landed reasonably for a first exposure (Q3, Q5 both correct, including a 3-clue chain). Digit puzzles split cleanly: "one symbol" and "sum & difference" (Q6, Q7, Q10) solid; column-addition and repeated-digit codes (Q8, Q9) not landing. <strong>Two direct, unprompted notes from Prem:</strong> Q8 &mdash; "Btw, I don&rsquo;t understand UR solution for this" (calm, specific method feedback); Q9 &mdash; "don&rsquo;t use stars looks like this!!!" written across the page margin next to a nonsensical answer and heavy, pressed-hard scribbling &mdash; a visible frustration reaction to the &#9733;&#9733; notation itself. Section C then collapsed: Q11 clean and correct, Q12 solved to the second-to-last step then answered the wrong variable (wrote P=44 instead of finishing to Q=132), and Q13&ndash;Q15 all abandoned completely blank under heavy scratch marks. Reads as a frustration cascade triggered at Q9, distinct from U50&rsquo;s quiet self-doubt (no erased-correct-answers here) and distinct from M5&rsquo;s healthy "IDK" pattern.',
    analysisLabel: 'Next: Unit 52 — Two-Skill Capstones (Reasoning) — built 7 Aug 2026 at Lui\'s request',
    analysisInsight: 'Flagged to Lui rather than auto-retested (see U51 write-up) &mdash; every section fell below the pass bar, which would normally mean a full re-teach, but 2 days remained and there was a live frustration signal to weigh first. Lui chose to proceed with U52 anyway: a single lesson targeting the hardest-tier "capstone" pattern that has been the consistent miss across M4 Round 3 (1/5) and M5 Round 3 (0/5) &mdash; questions that chain two already-mastered skills in one problem (circular+repeats, averages+removal, counting+remainder, handshake formula solved backward via algebra). The lesson teaches ONE new meta-skill (\"solve Skill 1 to a clean number, pass it into Skill 2\") using only content Prem has already passed a real test on, deliberately avoiding both the star-symbol notation (U51\'s trigger) and painted-cube edges/faces (the still-open content gap).',
    qSummary: '<strong>Sec A 3/5 | Sec B 3/5 | Sec C 1/5</strong> — 7/15 (47%) NOT PASSED',
    qBreakdown: [
      { q:'Q1', topic:'Total Minus Known', lvl:'w', pass:false, note:'&#10007; wrote 5; correct 15. No working shown.' },
      { q:'Q2', topic:'Difference Clue', lvl:'w', pass:true,  note:'&#10003; 24.' },
      { q:'Q3', topic:'Ratio + Total', lvl:'w', pass:true,  note:'&#10003; 6.' },
      { q:'Q4', topic:'Chained Clues', lvl:'w', pass:false, note:'&#10007; wrote 7; correct 26. No working shown.' },
      { q:'Q5', topic:'Chained Clues', lvl:'w', pass:true,  note:'&#10003; 49.' },
      { q:'Q6', topic:'One Symbol', lvl:'m', pass:true,  note:'&#10003; 7.' },
      { q:'Q7', topic:'Sum & Difference', lvl:'m', pass:true,  note:'&#10003; 9.' },
      { q:'Q8', topic:'Column Addition  &#9733;', lvl:'m', pass:false, note:'&#10007; blank, "Btw &mdash; I don\'t understand UR solution for this"; correct 4. Direct, calm feedback that the method didn\'t land.' },
      { q:'Q9', topic:'Repeated Digit  &#9733;', lvl:'m', pass:false, note:'&#10007; "ANSWER 33" amid heavy scribbling; correct 3. Margin note "don\'t use stars looks like this!!!" &mdash; a visible frustration reaction to the notation.' },
      { q:'Q10',topic:'Two Unknowns  &#9733;', lvl:'m', pass:true,  note:'&#10003; 5.' },
      { q:'Q11',topic:'5-Category Chain  &#9733;&#9733;', lvl:'h', pass:true,  note:'&#10003; 42 &mdash; the one clean, confident answer in Section C.' },
      { q:'Q12',topic:'Ratio + Difference  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 44; correct 132. Solved to the second-to-last step (P=44) then answered the wrong variable instead of finishing to Q=3&times;44=132.' },
      { q:'Q13',topic:'2-Digit &times;3 Pattern  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 150. No attempt, heavy scribble over the line.' },
      { q:'Q14',topic:'Subtraction  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 2. No attempt, heavy scribble over the line.' },
      { q:'Q15',topic:'Capstone (4-Chain)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 30. No attempt, heavy scribble over the line.' }
    ]
  },
  _M5archived: {
    n:'M5', score:47, outOf:100, pct:47, delta:-10.5, prevScore:57.5, prevOutOf:100, prevLabel:'M4',
    patternLabel: 'Milestone M5 — ASMOPSS-Style Cumulative Review (Units 42–50), Diagnostic Benchmark',
    patternInsight: '<strong>47/100</strong> (Round 1 8/10 &rarr; 20/25 marks &middot; Round 2 6/10 &rarr; 27/45 marks &middot; Round 3 0/5 &rarr; 0/30 marks). Built at Lui&rsquo;s request as a final cumulative check, 3 days before the real exam. <strong>The headline is genuinely good news: the U50 problem did not repeat</strong> &mdash; nowhere on this 25-question paper is there a crossed-out CORRECT answer replaced with a wrong one. Q17 (painted-cube corners) was answered "ALWAYS 8" with a confident drawing, no hesitation. On questions he couldn&rsquo;t solve, Prem wrote an honest "IDK" (Q12, Q18, Q19, Q21) instead of guessing or erasing &mdash; a real, visible behaviour change in exactly the direction the confidence session aimed for. Underneath that good news: a genuine <strong>regression in circular arrangements</strong> (the "subtract 1 first" rule, previously resolved at U43, slipped twice &mdash; Q9, Q22), and honest blanks on previously-resolved reverse-average content (Q18, Q19) that read as fatigue on a long, new-format paper rather than a re-opened gap.',
    analysisLabel: 'Next: Unit 51 — Pictogram/Table Clue-Puzzles &amp; Digit/Symbol Puzzles (final exam-prep unit, built 6 Aug 2026)',
    analysisInsight: 'With 3 days left before the 9 Aug exam, no new lesson or scored retest was recommended off M5 itself (see write-up: protect Prem&rsquo;s state over closing any one remaining gap). Lui approved building U51 to cover the two highest-leverage untaught patterns identified from the real 2023&ndash;2025 ASMOPSS papers: pictogram/table clue-puzzles (100% appearance rate at Q20, always the 6-mark tier, every year) and digit/symbol puzzles &mdash; cryptarithms (2&ndash;3 times every year). Both were on the original U49&ndash;U53 prediction plan (previously slated as U51/U52) and are combined into one unit here given the timeline. Two lessons built from zero (Data Detective method for clue-puzzles; Code-Breaker method for digit puzzles), each with a decision tree, worked examples building basic&rarr;chained/harder, and guided practice. Test: 15Q split Sec A (Pictogram, Q1&ndash;5) / Sec B (Digit Puzzles, Q6&ndash;10) / Sec C (harder + capstones, Q11&ndash;15). Standing watch-items carried forward, not re-taught this unit given the time constraint: circular arrangements&rsquo; (n&minus;1)! rule needs a 30-second verbal reminder before Sunday, not a new lesson (see priorityGaps); painted-cube edges/faces remains the one open content gap, deliberately not touched again so close to the exam.',
    qSummary: '<strong>Round 1 (2.5pt) 8/10 | Round 2 (4.5pt) 6/10 | Round 3 (6pt) 0/5</strong> — 47/100',
    qBreakdown: [
      { q:'Q1', topic:'Arithmetic', lvl:'w', pass:true,  note:'&#10003; 151.' },
      { q:'Q2', topic:'Number Theory — Factorial', lvl:'w', pass:true,  note:'&#10003; 42.' },
      { q:'Q3', topic:'Number Theory — Remainder', lvl:'w', pass:true,  note:'&#10003; 6.' },
      { q:'Q4', topic:'Number Theory — Divisibility', lvl:'w', pass:true,  note:'&#10003; 4.' },
      { q:'Q5', topic:'Sequences', lvl:'w', pass:true,  note:'&#10003; 96 &mdash; wrote "forgot how to do this so imma just list," then hand-listed all 14 terms and landed on the right answer.' },
      { q:'Q6', topic:'Spatial — Solid Block', lvl:'w', pass:true,  note:'&#10003; 90.' },
      { q:'Q7', topic:'Spatial — Filling', lvl:'w', pass:false, note:'&#10007; wrote 5; correct 16. Both the full-cube total and the current-fill sum were miscounted.' },
      { q:'Q8', topic:'Word Problem — Table Reading', lvl:'w', pass:true,  note:'&#10003; 45.' },
      { q:'Q9', topic:'Art of Counting — Circular', lvl:'w', pass:false, note:'&#10007; wrote 720; correct 120. Used 6! instead of (6&minus;1)!=5! &mdash; the "subtract 1 first" rule, resolved at U43, slipping under mixed-review pressure.' },
      { q:'Q10',topic:'Art of Counting — Divisibility Arrangement', lvl:'w', pass:true,  note:'&#10003; 24.' },
      { q:'Q11',topic:'Geometry — Fencepost', lvl:'m', pass:true,  note:'&#10003; 15.' },
      { q:'Q12',topic:'Art of Counting — Repeats (r=4)', lvl:'m', pass:false, note:'&#10007; blank, "also forgot how 2 do"; correct 35. Honest non-attempt, not a guess.' },
      { q:'Q13',topic:'Arithmetic — Average Changes', lvl:'m', pass:true,  note:'&#10003; 22.' },
      { q:'Q14',topic:'Word Problem — Multi-Step Profit', lvl:'m', pass:true,  note:'&#10003; 663 &mdash; full correct chain shown (600&times;1.30=780, 780&times;0.85=663).' },
      { q:'Q15',topic:'Art of Counting — Constrained Listing', lvl:'m', pass:true,  note:'&#10003; 3.' },
      { q:'Q16',topic:'Spatial — Filling', lvl:'m', pass:true,  note:'&#10003; 21.' },
      { q:'Q17',topic:'Spatial — Painted (Corners)', lvl:'m', pass:true,  note:'&#10003; 8 &mdash; wrote "ALWAYS 8" with a confident drawing. No hesitation, no crossing-out.' },
      { q:'Q18',topic:'Arithmetic — Reverse Average', lvl:'m', pass:false, note:'&#10007; "IDK"; correct 13. Previously-resolved (U47 Sec A); reads as fatigue partway through a new, longer paper format, not a re-opened gap.' },
      { q:'Q19',topic:'Arithmetic — Missing Value', lvl:'m', pass:false, note:'&#10007; "IDK"; correct 23. Same family as Q18, same likely cause.' },
      { q:'Q20',topic:'Word Problem — Multi-Step Profit', lvl:'m', pass:false, note:'&#10007; wrote 1450; correct 775. One leg computed correctly (15&times;55=825) but the other used 25&times;25 instead of 25&times;70 &mdash; a misread number, not a wrong method.' },
      { q:'Q21',topic:'Capstone — Averages  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; "idk"; correct 80. Honest non-attempt on the hardest tier\'s first question.' },
      { q:'Q22',topic:'Art of Counting — Circular+Repeats  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; wrote 302400; correct 30240. Same root error as Q9 &mdash; used 10! instead of (10&minus;1)!=9! before dividing by repeats. Confirms this is a real, reproducible regression.' },
      { q:'Q23',topic:'Spatial — Painted (Edges)  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; "IDK"; correct 44. Expected at this tier &mdash; edges/faces is still the live, known gap from U50.' },
      { q:'Q24',topic:'Capstone — Listing + Divisibility  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; blank; correct 48. No attempt.' },
      { q:'Q25',topic:'Capstone — Counting + Algebra  &#9733;&#9733;', lvl:'h', pass:false, note:'&#10007; incomplete ("3S=1L" miswritten); correct 1512. Misread the balance relationship; no final answer reached.' }
    ]
  },
  _M4archived: {
    n:'M4', score:57.5, outOf:100, pct:58, delta:null, prevScore:13, prevOutOf:15, prevLabel:'U41',
    patternLabel: 'Milestone M4 — ASMOPSS-Style Cumulative Review (Units 31–41)',
    patternInsight: '<strong>57.5 / 100</strong> (Round 1 8/10 &rarr; 20/25 marks &middot; Round 2 7/10 &rarr; 31.5/45 marks &middot; Round 3 1/5 &rarr; 6/30 marks). First milestone in the new ASMOPSS-style format &mdash; reported as a diagnostic benchmark, not pass/fail. Rounds 1&ndash;2 held up well (15/20) across 11 units of cumulative review with zero re-teaching. Round 3 (hardest tier) is where the signal is: <strong>NEW finding</strong> &mdash; Q7 &amp; Q13 both used n! instead of (n&minus;1)! for circular arrangements, the "subtract 1 first" rule slipping for the first time (U40&rsquo;s plain-circular Qs were both correct). And the r=4 divisor gap flagged at U41 is confirmed still open: Q22 was a direct stress-test and Prem abandoned it after an arithmetic slip rather than guess. <em>Note on Q21:</em> the page shows a circled "0" for Round 3, but Q21&rsquo;s working and final answer independently check out against the key &mdash; counted correct here (51.5/100 if it should count wrong; diagnosis unaffected either way).',
    analysisLabel: 'Next: Unit 42 — Boundary & Edge-Case Adjustment (first unit of cycle 5)',
    analysisInsight: 'M4&rsquo;s findings were cross-checked against the ASMOPSS 2023 past paper (12/25, analysed the same day): Q17 (a "fencepost" spacing problem, left blank) turned out to be the SAME root habit as M4&rsquo;s circular (n&minus;1)! slip &mdash; a general "boundary adjustment" blind spot, not a circular-arrangements quirk specifically. U42 addresses both together (circular order + fencepost spacing) plus finishes the r=4 divisor gap with a dedicated worked example. Full U42&ndash;U50 gap-closing plan (covering both M4 and ASMOPSS 2023 findings: word-problem clue extraction, reverse averages, irregular 3D visualisation, algebra substitution fluency, composite area, multi-step arithmetic precision) is in the Executive Summary &mdash; the whole sequence stays in ASMOPSS-prep mode until the real 9 Aug 2026 test date passes.',
    qSummary: '<strong>Round 1 (2.5pt) 8/10 | Round 2 (4.5pt) 7/10 | Round 3 (6pt) 1/5</strong> &mdash; 57.5/100',
    qBreakdown: [
      { q:'Q1', topic:'Arithmetic (order of ops)',            lvl:'w', pass:false, note:'&#10007; 184; correct 192. Sum (288) right, then 288&minus;96 subtracted wrong.' },
      { q:'Q2', topic:'Factorial ratio',                      lvl:'w', pass:true,  note:'&#10003; 30.' },
      { q:'Q3', topic:'Remainder',                            lvl:'w', pass:true,  note:'&#10003; 7.' },
      { q:'Q4', topic:'Divisibility',                         lvl:'w', pass:true,  note:'&#10003; 9.' },
      { q:'Q5', topic:'Sequences',                            lvl:'w', pass:true,  note:'&#10003; 107.' },
      { q:'Q6', topic:'Repeats (single pair)',                lvl:'w', pass:true,  note:'&#10003; 60.' },
      { q:'Q7', topic:'Circular (plain)',                     lvl:'w', pass:false, note:'&#10007; 720; correct 120. Used 6! instead of (6&minus;1)!=5! &mdash; NEW gap.' },
      { q:'Q8', topic:'Equation both sides',                  lvl:'w', pass:true,  note:'&#10003; 7 &mdash; annotated "forgot the method, guess &amp; check"; recovered via testing n=5,6,7.' },
      { q:'Q9', topic:'Chaining (ratio only)',                lvl:'w', pass:true,  note:'&#10003; 2.' },
      { q:'Q10',topic:'Perimeter',                            lvl:'w', pass:true,  note:'&#10003; 58.' },
      { q:'Q11',topic:'Chaining (ratio only)',                lvl:'m', pass:true,  note:'&#10003; 3.' },
      { q:'Q12',topic:'Repeats (2 groups)',                   lvl:'m', pass:true,  note:'&#10003; 180.' },
      { q:'Q13',topic:'Circular + repeats',                   lvl:'m', pass:false, note:'&#10007; 2520; correct 360. Same error as Q7 &mdash; used 7! instead of (7&minus;1)!=6!.' },
      { q:'Q14',topic:'Factorial multi-term',                 lvl:'m', pass:true,  note:'&#10003; 816.' },
      { q:'Q15',topic:'Logic — transitivity',                 lvl:'m', pass:true,  note:'&#10003; 43.' },
      { q:'Q16',topic:'Path &amp; frame + cost',               lvl:'m', pass:false, note:'&#10007; ~8500 (scribbled); correct 7200. Inner-rectangle setup + arithmetic both broke down.' },
      { q:'Q17',topic:'Divisibility',                         lvl:'m', pass:true,  note:'&#10003; 9.' },
      { q:'Q18',topic:'Sequences — two-term (backward)',      lvl:'m', pass:false, note:'&#10007; blank; correct 26.' },
      { q:'Q19',topic:'Distributing identical items',         lvl:'m', pass:true,  note:'&#10003; 15.' },
      { q:'Q20',topic:'Listing (3 coins)',                    lvl:'m', pass:true,  note:'&#10003; 11 &mdash; clean case-by-case working (5=0/1/2 &rarr; 6+4+1=11).' },
      { q:'Q21',topic:'Full chain (derive+substitute) ★★',    lvl:'h', pass:true,  note:'&#10003; 12g &mdash; full correct chain shown; page shows a circled "0" for this round, but the working matches the key exactly. See marking note above.' },
      { q:'Q22',topic:'Repeats r=4 (stress-test) ★★',         lvl:'h', pass:false, note:'&#10007; blank; correct 420. Attempted 8!, arithmetic slipped, abandoned &mdash; r=4 gap still open.' },
      { q:'Q23',topic:'Circular + 3 repeat groups ★★',        lvl:'h', pass:false, note:'&#10007; 15425; correct 1680. Working tangled with Q22, no clean (n&minus;1)! start.' },
      { q:'Q24',topic:'Compound remainder puzzle ★★',         lvl:'h', pass:false, note:'&#10007; 367; correct 147. Extensive trial division, didn&rsquo;t converge (367 isn&rsquo;t even &divide;7).' },
      { q:'Q25',topic:'Capstone (counting + algebra) ★★',     lvl:'h', pass:false, note:'&#10007; blank; correct 180. No attempt beyond restating the two given equations.' }
    ]
  },
  _M3archived: {
    n:'M3', score:10, outOf:15, pct:67, delta:-1, prevScore:11,
    patternLabel: 'Milestone M3 (Units 21–30)',
    patternInsight: '<strong>14/20 — ISA 10/15, Kangaroo 4/5.</strong> The headline is the <strong>Kangaroo 4/5 → Applied-Problems strength confirmed</strong>: reverse handshakes (the old M2 gap), units-digit cycles, snail/rate and counting-squares all correct. ISA 10/15 dipped on careless + retention slips under a long mixed paper &mdash; not new concept failure. Two "answer-exactly-what&rsquo;s-asked" errors (Q12 gave 3 not smallest 0; Q19 gave 33 not smallest 13).',
    analysisLabel: 'Next: U31 — Art of Counting II (ASMOPSS prep); pivot to ASMOPSS 2026 (9 Aug)',
    analysisInsight: 'Cycle 3 done. Programme now in ASMOPSS-prep mode (ASMOPSS 2025 diagnostic = 13/25; aim Gold). U31 = on-topic Art of Counting II (close the U30 ÷2-in-disguise gap + figure counting), ASMOPSS-style. From U32: mixed ASMOPSS papers (on-topic rule relaxed for ASMOPSS units). M3 misses to carry as habits: which-piece (Q5 gave border), finish two-term (Q4 blank), ÷6 both checks (Q11), and the "read the EXACT ask" precision (Q12, Q19).',
    qSummary: '<strong>ISA 10/15</strong> | <strong>Kangaroo 4/5 ✦ (Applied strength)</strong> &mdash; Total 14/20 (70%)',
    qBreakdown: [
      { q:'Q1',  topic:'Equation both-sides (U21)',                    lvl:'w', pass:true,  note:'&#10003; n=11.' },
      { q:'Q2',  topic:'Sequence — find term (U22)',                  lvl:'w', pass:true,  note:'&#10003; 69.' },
      { q:'Q3',  topic:'Sequence — find n (U25)',                     lvl:'w', pass:true,  note:'&#10003; 13.' },
      { q:'Q4',  topic:'Sequence — two-term (U30)',                   lvl:'w', pass:false, note:'&#10007; BLANK. Derived coeffs in working but didn&rsquo;t finish &mdash; retention wobble under pressure.' },
      { q:'Q5',  topic:'Path & Frame — carpet inside (U27)',          lvl:'w', pass:false, note:'&#10007; 324 = the BORDER (864&minus;540). Gave wrong piece &mdash; which-piece error resurfaced.' },
      { q:'Q6',  topic:'Path & Frame — path + cost (U28)',            lvl:'m', pass:false, note:'&#10007; ~45,360 (correct ฿25,920). Cost-multiply slip.' },
      { q:'Q7',  topic:'SimEq (U26)',                                 lvl:'m', pass:true,  note:'&#10003; pen $4, book $11.' },
      { q:'Q8',  topic:'Ratio — sharing (U26)',                       lvl:'m', pass:true,  note:'&#10003; 45 & 27.' },
      { q:'Q9',  topic:'Consecutive — middle (U27)',                  lvl:'m', pass:true,  note:'&#10003; 27.' },
      { q:'Q10', topic:'Consecutive — even count (U28)',              lvl:'m', pass:true,  note:'&#10003; 20.' },
      { q:'Q11', topic:'Divisibility by 6 (U29)',                     lvl:'h', pass:false, note:'&#10007; said No (4,932 IS ÷6: even + digit sum 18). Careless.' },
      { q:'Q12', topic:'Divisibility — smallest digit (U29)',         lvl:'h', pass:false, note:'&#10007; gave 3, not the SMALLEST (0). Read-the-exact-ask.' },
      { q:'Q13', topic:'Counting — multiply (U30)',                   lvl:'h', pass:true,  note:'&#10003; 12.' },
      { q:'Q14', topic:'Counting — handshakes (U30)',                 lvl:'h', pass:true,  note:'&#10003; 21. Halved correctly this time.' },
      { q:'Q15', topic:'Ratio — transfer (U26)',                      lvl:'h', pass:true,  note:'&#10003; $63.' },
      { q:'Q16', topic:'Kangaroo — snail climb',                      lvl:'k', pass:true,  note:'&#10003; Day 3.' },
      { q:'Q17', topic:'Kangaroo — reverse handshakes',              lvl:'k', pass:true,  note:'&#10003; 8. <strong>The M2 gap — now solved.</strong>' },
      { q:'Q18', topic:'Kangaroo — units-digit cycle (7⁶)',          lvl:'k', pass:true,  note:'&#10003; 9.' },
      { q:'Q19', topic:'Kangaroo — remainders (smallest)',           lvl:'k', pass:false, note:'&#10007; 33 is valid but not the SMALLEST (13). Read-the-exact-ask.' },
      { q:'Q20', topic:'Kangaroo — counting squares',                lvl:'k', pass:true,  note:'&#10003; 14. <strong>Kangaroo 4/5 → Applied strength.</strong>' }
    ]
  },
    // ── Skills ───────────────────────────────────────────────────────
  // Display order used for skill-bar tables in both pages.
  // achievement % = sum(c) / sum(t) × 100  →  764 / 762 ≈ 100%
  // Statistics & Probability added 14 Aug 2026 (building U56) — 9th skill,
  // was missing from the original rotation. Seeded from U55's real result
  // (14/15, 93%, Basic tier only) but current set conservatively below the
  // raw test % since only 1 of 3 planned units (U55/U57/U59) is done —
  // baseline/current/target will be refined as Applied-tier data (U57,
  // U59) comes in. See coaching-rules memory.
  skills: [
    { name: 'Logic & Reasoning', c: 88, t: 90 },
    { name: 'Number Sense',      c: 88, t: 90 },
    { name: 'Algebra',           c: 99, t: 85 },
    { name: 'Arithmetic',        c: 83, t: 85 },
    { name: 'Geometry',          c: 74, t: 80 },
    { name: 'Counting',          c: 87, t: 85 },
    { name: 'Number Theory',     c: 89, t: 82 },
    { name: 'Applied Problems',  c: 80, t: 80 },
    { name: 'Statistics & Probability', c: 80, t: 85 }
  ],

  // Radar chart axes order: Logic, Geometry, NumSense, Algebra, Counting, Arith, NumTheory, Applied, Statistics & Probability
  // NOTE: dashboard's buildRadar() has its own hardcoded `labels` array that must stay in sync with this order — see Prems_Math_Coach_Dashboard.html.
  radarCurrent:  [88, 74, 88, 99, 87, 83, 89, 80, 80],
  radarTarget:   [90, 85, 90, 85, 80, 85, 82, 80, 85],
  radarBaseline: [80, 68, 85, 75, 20, 45, 35, 15, 20],

  // ── Score history ─────────────────────────────────────────────────
  outOf: 15,
  scores: [
    { n:1, score:6,  delta:null, color:'#a0aec0',                               star:false },
    { n:2, score:12, delta:+6,   color:'#43e97b',                               star:false },
    { n:3, score:9,  delta:-3,   color:'#f6993f',                               star:false },
    { n:4, score:14, delta:+5,   color:'#667eea',                               star:true  },
    { n:5, score:9,  delta:-5,   color:'#f6993f',                               star:false },
    { n:6, score:12, delta:+3,   color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:7, score:10, delta:-2,   color:'linear-gradient(135deg,#667eea,#764ba2)', star:false },
    { n:8, score:9,  delta:-1,   color:'linear-gradient(135deg,#f6993f,#fdcb6e)', star:false },
    { n:9,  score:8,  delta:-1,   color:'linear-gradient(135deg,#f6993f,#fdcb6e)', star:false },
    { n:10, score:15, delta:+7,   color:'linear-gradient(135deg,#43e97b,#667eea)', star:true  },
    { n:'M1', label:'M1', score:14, delta:-1,   color:'linear-gradient(135deg,#4527A0,#7C3AED)', star:false },
    { n:11, score:13, delta:-1,   color:'linear-gradient(135deg,#00838F,#006064)', star:false },
    { n:12, score:10, delta:-3,   color:'linear-gradient(135deg,#1565C0,#0D47A1)', star:false },
    { n:13, score:9,  delta:-1,   color:'linear-gradient(135deg,#006064,#00838F)', star:false },
    { n:14, score:13, delta:+4,   color:'linear-gradient(135deg,#004D40,#00695C)', star:false },
    { n:15, score:15, delta:+2,   color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:true  },
    { n:16, score:15, delta:0,    color:'linear-gradient(135deg,#FFD700,#FFA500)',  star:true  },
    { n:17, score:10, delta:-5,   color:'linear-gradient(135deg,#1565C0,#0D47A1)',  star:false },
    { n:18, score:11, delta:+1,   color:'linear-gradient(135deg,#E65100,#F57C00)',  star:false },
    { n:19, score:11, delta:0,    color:'linear-gradient(135deg,#E65100,#F57C00)',  star:false },
    { n:20, score:11, delta:0,    color:'linear-gradient(135deg,#1565C0,#0D47A1)',  star:false },
    { n:'M2', label:'M2', score:12, delta:+1, color:'linear-gradient(135deg,#311B92,#512DA8)', star:false },
    { n:21, score:15, delta:+3,  color:'linear-gradient(135deg,#FFD700,#FFA500)',  star:true  },
    { n:22, score:7,  delta:-8,  color:'linear-gradient(135deg,#EF5350,#B71C1C)',  star:false },
    { n:23, score:8,  delta:+1,  color:'linear-gradient(135deg,#EF5350,#C62828)',  star:false },
    { n:24, score:9,  delta:+1,  color:'linear-gradient(135deg,#EF5350,#C62828)',  star:false },
    { n:25, score:12, delta:+3,  color:'linear-gradient(135deg,#43e97b,#38f9d7)',  star:false },
    { n:26, score:11, delta:-1,  color:'linear-gradient(135deg,#EF5350,#C62828)',  star:false },
    { n:27, score:11, delta:0,   color:'linear-gradient(135deg,#EF5350,#C62828)',  star:false },
    { n:28, score:13, delta:+2,  color:'linear-gradient(135deg,#43e97b,#38f9d7)',  star:false },
    { n:29, score:12, delta:-1,  color:'linear-gradient(135deg,#43e97b,#38f9d7)',  star:false },
    { n:30, score:11, delta:-1,  color:'linear-gradient(135deg,#EF5350,#C62828)',  star:false },
    { n:'M3', label:'M3', score:10, delta:-1, color:'linear-gradient(135deg,#4527A0,#7C3AED)', star:false },
    { n:31, score:13, delta:+3, color:'linear-gradient(135deg,#FBC02D,#F9A825)', star:false },
    { n:32, score:14, delta:+1, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:33, score:15, delta:+1, color:'linear-gradient(135deg,#FFD700,#FFA500)', star:true },
    { n:34, score:14, delta:-1, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:35, score:13, delta:-1, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:36, score:10, delta:-3, color:'linear-gradient(135deg,#EF5350,#C62828)', star:false },
    { n:37, score:12, delta:+2, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:38, score:14, delta:+2, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:39, score:12, delta:-2, color:'linear-gradient(135deg,#7E57C2,#4527A0)', star:false },
    { n:40, score:8,  delta:-4, color:'linear-gradient(135deg,#EF5350,#B71C1C)', star:false },
    { n:41, score:13, delta:+5, color:'linear-gradient(135deg,#00796B,#004D40)', star:false },
    { n:'M4', label:'M4', score:9, delta:-4, color:'linear-gradient(135deg,#0D47A1,#4A148C)', star:false },
    { n:42, score:7, delta:-2, color:'linear-gradient(135deg,#EF5350,#B71C1C)', star:false },
    { n:43, score:15, delta:+8, color:'linear-gradient(135deg,#FFD700,#FFA500)', star:true },
    { n:44, score:9.5, delta:-5.5, color:'linear-gradient(135deg,#EF5350,#B71C1C)', star:false },
    { n:45, score:13, delta:+3.5, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:46, score:13, delta:0,    color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:47, score:11, delta:-2,   color:'linear-gradient(135deg,#EF5350,#C62828)', star:false },
    { n:48, score:14, delta:+3,   color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:49, score:11, delta:-3,   color:'linear-gradient(135deg,#0277BD,#01579B)', star:false },
    { n:50, score:8,  delta:-3,   color:'linear-gradient(135deg,#EF5350,#B71C1C)', star:false },
    { n:'M5', label:'M5', score:7, delta:-1, color:'linear-gradient(135deg,#0D47A1,#4A148C)', star:false },
    { n:51, score:7,  delta:0,    color:'linear-gradient(135deg,#EF5350,#B71C1C)', star:false },
    { n:52, score:9,  delta:+2,   color:'linear-gradient(135deg,#AD1457,#880E4F)', star:false },
    { n:53, score:11, delta:+2,   color:'linear-gradient(135deg,#F9A825,#F57F17)', star:false },
    { n:54, score:11, delta:0,    color:'linear-gradient(135deg,#EF5350,#C62828)', star:false },
    { n:55, score:14, delta:+3,   color:'linear-gradient(135deg,#6A1B9A,#4A148C)', star:false },
    { n:56, score:10, delta:-4,   color:'linear-gradient(135deg,#EF5350,#C62828)', star:false, coached:true },
    { n:57, score:4,  delta:-6,   color:'linear-gradient(135deg,#B71C1C,#7F0000)', star:false },
    { n:58, score:15, delta:+11,  color:'linear-gradient(135deg,#FFD700,#FFA500)', star:true },
    { n:59, score:14, delta:-1,   color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:60, score:13, delta:-1,   color:'linear-gradient(135deg,#F9A825,#F57F17)', star:false, coached:true },
    { n:'M6', label:'M6', score:11, outOf:15, delta:-2, color:'linear-gradient(135deg,#283593,#1A237E)', star:false },
    { n:61, score:9, outOf:12, delta:null, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:0, recallOutOf:4 },
    { n:62, score:10, outOf:12, delta:+1, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:3, recallOutOf:4 },
    { n:63, score:6, outOf:12, delta:-4, color:'linear-gradient(135deg,#EF5350,#C62828)', star:false, recallScore:2, recallOutOf:4 },
    { n:64, score:4, outOf:12, delta:-2, color:'linear-gradient(135deg,#B71C1C,#7F0000)', star:false, recallScore:1, recallOutOf:4 },
    { n:65, score:5, outOf:12, delta:+1, color:'linear-gradient(135deg,#EF5350,#C62828)', star:false, recallScore:2, recallOutOf:4 },
    { n:66, score:7, outOf:12, delta:+2, color:'linear-gradient(135deg,#F9A825,#F57F17)', star:false, recallScore:2, recallOutOf:4 },
    { n:67, score:9, outOf:12, delta:+2, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:2, recallOutOf:4 },
    { n:68, score:7, outOf:12, delta:-2, color:'linear-gradient(135deg,#F9A825,#F57F17)', star:false, recallScore:3, recallOutOf:4 },
    { n:69, score:15, outOf:16, delta:null, color:'linear-gradient(135deg,#43e97b,#38f9d7)', star:false },
    { n:'M7', label:'M7', score:12, outOf:20, delta:0, color:'linear-gradient(135deg,#283593,#1A237E)', star:false },
    { n:70, score:9, outOf:12, delta:null, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:3, recallOutOf:4 },
    { n:71, score:8, outOf:12, delta:-1, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:3, recallOutOf:4 },
    { n:72, score:9, outOf:12, delta:+1, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:4, recallOutOf:4 },
    { n:74, score:9, outOf:12, delta:null, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false },
    { n:75, score:9, outOf:12, delta:0, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false, recallScore:3, recallOutOf:4 },
    { n:76, score:39, outOf:50, delta:0, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false },
    { n:77, score:6, outOf:12, delta:null, color:'linear-gradient(135deg,#3F51B5,#283593)', star:false },
    { n:78, score:9, outOf:12, delta:3, color:'linear-gradient(135deg,#0277BD,#01579B)', star:false },
    { n:79, score:11, outOf:12, delta:2, color:'linear-gradient(135deg,#0277BD,#01579B)', star:false },
    { n:'M8', label:'M8', score:18, outOf:20, delta:6, color:'linear-gradient(135deg,#283593,#1A237E)', star:false },
    { n:80, score:10, outOf:12, delta:-1, color:'linear-gradient(135deg,#0277BD,#01579B)', star:false, recallScore:3, recallOutOf:4 }
  ],

  // ── Unit log (newest first — renders Dashboard session log) ───────
  unitLog: [
    {
      n: 81,
      badge: 'linear-gradient(135deg,#0277BD,#01579B)',
      title: 'Unit 81 &mdash; Graphs and tables: read the scale &middot; change &middot; total first &middot; average (holiday unit 2)',
      tags: [
        { t:'Built 11 Dec 2026 (plan v1.0)', c:'tblue' },
        { t:'Not yet done', s:'background:#FFF3E0;color:#F57F17;font-weight:700' },
        { t:'Lesson: Fix-It Watch / Together / Twin, then I do / We do / You do', c:'tgreen' },
        { t:'Paper: 16 questions, 6 question pages + key, key Q10', c:'tgreen' },
        { t:'Gates: plan gate --html --docx PASS + lesson driven at 3 widths, 0 errors', c:'tgreen' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U81_Data_ReadTheScale.md v1.0. Fix-It on U80 Q1 (no &divide; 2), Q9 (path arithmetic) and Q13 (ratio before and after); read the scale, change, tables with totals, total first, average and average backwards, Kangaroo Corner the shared number. Lesson first, paper on a different day. The next unit waits for the real result.',
      status: 'live'
    },
    {
      n: 80,
      badge: 'linear-gradient(135deg,#0277BD,#01579B)',
      title: 'Unit 80 &mdash; Area: every triangle &divide; 2 &middot; whole first &middot; add or take away &middot; paths (holiday unit 1)',
      tags: [
        { t:'Built 7 Dec 2026 (plan v1.0)', c:'tblue' },
        { t:'Part 1 10/12 &middot; Part 2 3/4 &middot; sat alone 10 Dec', s:'background:#E3F2FD;color:#01579B;font-weight:700' },
        { t:'Lesson: Fix-It Watch / Together / Twin, then I do / We do / You do', c:'tgreen' },
        { t:'Paper: 16 questions, 5 question pages + key, key Q10', c:'tgreen' },
        { t:'Gates: plan gate --html --docx PASS + lesson driven at 3 widths, 0 errors', c:'tgreen' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U80_Area_WholeFirst.md v1.0. Fix-It on M8 Q4 (turned triangle, no divide by 2), School Test 5 Q24 and Q25(b); whole first (M8 Q10), add or take away, paths, Kangaroo Corner (notch perimeter, point inside a square). Lesson first, paper on a different day. Record: TEST_RECORD_U80.md. Misses Q1 (210, key 105, no &divide; 2), Q9 (path, 139, key 144) and Q13 Recall (42, key 30). Q10 whole first right. Paper sat the same evening as the lesson. Next: Unit 81.',
      status: 'done'
    },
    {
      n: 'M8',
      badge: 'linear-gradient(135deg,#283593,#1A237E)',
      title: 'Milestone 8 &mdash; Units 70&ndash;79: Area of Triangles &middot; Ratio &middot; Volume + ISA decay probe + Kangaroo',
      tags: [
        { t:'Built 2 Dec 2026 (plan v1.0)', c:'tblue' },
        { t:'18/20 verified &middot; sat alone 5 Dec', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Block 7/9 &middot; Decay probe 6/6 &middot; Kangaroo 5/5', c:'tgreen' },
        { t:'Gate: verify_m8_plan.py --docx PASS', c:'tgreen' }
      ],
      note: 'Built from BUILD_PLAN_MATH_M8_Cycle8.md v1.0. Record: TEST_RECORD_M8.md. Both misses are triangles: Q4 (96, key 48) and Q10 (blank). Next: Unit 80.',
      status: 'done'
    },
    {
      n: 79,
      badge: 'linear-gradient(135deg,#0277BD,#01579B)',
      title: 'Unit 79 &mdash; Volume 2: floor x floors &middot; the cube &middot; how tall &middot; litres and ml (Shaping Maths 5A Chapter 6)',
      tags: [
        { t:'Built 23 Nov 2026 (plan v1.1)', c:'tblue' },
        { t:'Part 1 11/12 verified (marked 10/12) &middot; Part 2 3/4 &middot; sat 29 Nov', s:'background:#E3F2FD;color:#01579B;font-weight:700' },
        { t:'Lesson: Fix-It Watch / Together / Twin, then I do / We do / You do', c:'tgreen' },
        { t:'Paper: 16 questions, 4 question pages + key', c:'tgreen' },
        { t:'Gates: plan gate --html PASS + lesson driven at 3 widths, 0 errors', c:'tgreen' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U79_Volume_FloorTimesFloors.md v1.1. Fix-It on U78 Q12, Q8, Q6 and School Test 4 Q19; length x breadth x height, the cube, how tall, litres and ml; Kangaroo Corner number strip. FRONT and RIGHT markers on every solid picture. Record: TEST_RECORD_U79.md. Misses Q4 (36, key 30) and Q15 Kangaroo (A, key C). Next: Milestone 8.',
      status: 'done'
    },
    {
      n: 78,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 78 &mdash; Volume 1: floor by floor &middot; views &middot; Kangaroo: cube nets (Shaping Maths 5A Chapter 6)',
      tags: [
        { t:'Built 16 Nov 2026 (plan v1.0)', c:'tblue' },
        { t:'Part 1 9/12 verified (marked 10/12) &middot; Part 2 4/4 &middot; sat alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'6 screens: I do / We do / You do', c:'tgreen' },
        { t:'Paper: 16 questions (12 + 2 Recall + 2 Kangaroo), key Q12', c:'tgreen' },
        { t:'Gates: plan gate --html PASS + every screen driven and looked at', c:'tgreen' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U78_Volume_CubesAndViews.md v1.0. Fix-It on three School Test 3 slips, floor by floor, front/side/top views, Kangaroo Corner cube nets. Part 1 pass 10/12, Part 2 target 3/4, key question Q12. Record: TEST_RECORD_U78.md. Misses Q6 (side view, no FRONT or RIGHT marker on the paper), Q8 (14, key 7), Q12 second answer (120, key 15).',
      status: 'done'
    },
    {
      n: 77,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 77 &mdash; Sunday: WANT &middot; CHECK BACK &middot; DIVIDE LAST (lesson + paper)',
      tags: [
        { t:'Rebuilt 15 Nov 2026 (plan v1.2)', c:'tblue' },
        { t:'Part 1 6/12 &middot; Challenge 2/4 &middot; provenance not stated', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Lesson Sun 15 Nov &middot; school test Mon 16 Nov', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'6 screens: I do / We do / You do, plain words', c:'tgreen' },
        { t:'Paper: 16 questions (12 + 4 Challenge), key Q12', c:'tgreen' },
        { t:'&rarr; Unit 78', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U77_SundayTopUp_Ch5.md v1.2. The 11 marks lost on the U76 mock sit in three habits: WANT (what the question asks for), CHECK BACK (multiply a simplest form back up), DIVIDE LAST (multiply first, divide once). Taught step by step: I do, We do, You do. Paper: 16 questions, Part 1 pass 10/12, Challenge target 2/4. Monday&rsquo;s school test is the real check. Record: TEST_RECORD_U77.md. DIVIDE LAST 0/5 across both papers.',
      status: 'done'
    },
    {
      n: 76,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 76 &mdash; Chapter 5 Ratio review for the school test: units, three amounts, decimals (Shaping Maths 5A Unit 5)',
      tags: [
        { t:'39/50 verified &mdash; provenance not stated', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'A 13/15 &middot; B 11/15 &middot; C 15/20', c:'torange' },
        { t:'Key C24 5/5', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson and mock the same day', c:'torange' },
        { t:'&rarr; Unit 77', c:'torange' }
      ],
      note: 'Scanned Fri 13 Nov. Marks lost: A6 2, B19 2, B11 1, B14 1, C25 5. Record: TEST_RECORD_U76.md. Built from BUILD_PLAN_MATH_U76_SchoolTestPrep_Ch5.md v1.0.',
      status: 'done'
    },
    {
      n: 75,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 75 &mdash; Ratio, part 1: finding a ratio, simplest form, work it out first (Shaping Maths 5A Unit 5)',
      tags: [
        { t:'9/12 verified &mdash; provenance not stated', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 3/4 &middot; Recall 3/4', c:'torange' },
        { t:'Key Q12 right (81 : 25)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson and test the same day', c:'torange' },
        { t:'&rarr; Unit 76', c:'torange' }
      ],
      note: 'Scanned 11 Nov, pass 10/12 not reached. Q6 25 : 4 for 4 : 25; Q7 4 : 7 for 4 : 11; Q10 8 : 11 for 7 : 4; Recall Q13 40 cm for 41 cm&sup2;. Lesson JSON 11:34&ndash;12:06 UTC, test scanned 12:30 UTC the same day. Record: TEST_RECORD_U75.md. Built from BUILD_PLAN_MATH_U75_Ratio_FindingRatio.md v1.0. Chapter 5 Ratio opens: order, part : total, simplest form, equal ratios, and work it out first. Each idea has a picture route and then the lines. A Fix-It Corner takes the three U74 slips, and the Ratio Card sits on every screen. Lesson and test must be on different days.',
      status: 'done'
    },
    {
      n: 74,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 74 &mdash; Four moves before the school test: whole first, walk the fence, count it, add back (Shaping Maths 5A Unit 4)',
      tags: [
        { t:'9/12 verified &mdash; alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 3/3 &middot; Intermediate 4/5 &middot; Applied 2/4', c:'torange' },
        { t:'Key question Q9 wrong (56, correct 70)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson and test the same day', c:'torange' },
        { t:'&rarr; Unit 75', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U74_WholeFirst_Fence.md v1.0. Test scanned 2 Nov, pass 10/12 not reached. Q9 the 7 cm square written as 35; Q6 (b) 14 x 2 written as 38; Q10 (a) 112 - 82 written as 28; Q6 and Q10 each one part wrong. Count it 4/4. Lesson JSON 14.9 min, not finished, only Y1 recorded. Record: TEST_RECORD_U74.md.',
      status: 'done'
    },
    {
      n: 73,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 73 &mdash; Chapter 4 review for the school test: shaded parts, the half trick, composite figures, perimeter first, equal areas (Shaping Maths 5A Unit 4)',
      tags: [
        { t:'36/50 verified (35.5 as marked) &mdash; alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'A 15/15 &middot; B 11/15 &middot; C 10/20', c:'torange' },
        { t:'Key question C24 wrong (60, correct 52)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson and mock the same day', c:'torange' },
        { t:'&rarr; Unit 74', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U73_SchoolTestPrep_Ch4.md v1.0. One review lesson (6 screens) and a 50-mark school-format mock. Lesson JSON 1 Nov: 15.3 min, finished, Your turn 7/8 first try. Mock scanned 1 Nov: all ten 1-mark questions right; the marks lost sit in Q18, Q20, Q21 (a), Q23 and Q24. Record: TEST_RECORD_U73.md.',
      status: 'done'
    },
    {
      n: 72,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 72 &mdash; Fix-It Corner, then PICK THE PAIR: the base and the height that meets it at a square corner (Shaping Maths 5A Unit 4)',
      tags: [
        { t:'9/12 verified &middot; Recall 4/4 &mdash; alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 2/3 &middot; Intermediate 4/5 &middot; Applied 3/4', c:'torange' },
        { t:'Key question Q4: IDK how 2 do (strike 2, leaning reverse parked)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Fix-It twins 2/5 first try; Your turn 1/5 first try, 4 fixed', c:'torange' },
        { t:'Lesson and test the same day', c:'torange' },
        { t:'&rarr; Unit 73', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U72_FixIt_PickThePair.md v1.0. First Fix-It Corner (five of his U71 misses), then PICK THE PAIR, with Your turn mixed and no worked example on the page. Lesson JSON 30 Oct: 23.2 min, finished. Test scanned 30 Oct 13:14 UTC, 37 minutes after the lesson. Q1 40 x 9 written as 280; Q12 divided by the base instead of the shared height.',
      status: 'done'
    },
    {
      n: 71,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 71 &mdash; The missing height or base of a triangle: undo the half first (Shaping Maths 5A Unit 4)',
      tags: [
        { t:'8/12 verified &middot; Recall 3/4 &mdash; alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 2/4', c:'torange' },
        { t:'Key question Q5 blank (IDK); Q9 blank', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson 5/5 first try, but the test was the same day', c:'torange' },
        { t:'&rarr; Unit 72', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U71_MissingHeight.md v1.0. One idea: undo the half first (box = area x 2), then the missing side = box / the side you know. Lesson JSON 26 Oct: 5/5 first try, 5.7 min, finished. Test scanned 26 Oct 14:59, the same day. Q5 and Q9 (leaning reverse and two bases) were blank on the test.',
      status: 'done'
    },
    {
      n: 70,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 70 &mdash; Base and Height of a triangle: Chapter 4 opens (Shaping Maths 5A Unit 4), with a fractions check-in',
      tags: [
        { t:'9/12 verified &middot; Recall 3/4 &mdash; alone', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 3/3 &middot; Intermediate 3/5 &middot; Applied 3/4', c:'torange' },
        { t:'Key question Q5 wrong (12 x 11 slip, then halved)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Slanted side used as a height: 0 of 12', c:'tgreen' },
        { t:'Sat 39 min after the lesson, same day', c:'torange' },
        { t:'&rarr; Unit 71', c:'torange' }
      ],
      note: 'Built from BUILD_PLAN_MATH_U70_BaseAndHeight.md v1.0, written from M7. One idea: every base has its own height, the line from the opposite corner that meets the base line at a square corner; slanted sides are not heights and the height can be outside the triangle. The area rule is U60\'s. Figures are drawn from the plan coordinates. The lesson nudges (once) if he uses a slanted side, or forgets to halve. The Save button sits alone at the end; the only way back is the X, which warns while anything is unsaved. Fractions run alongside Chapter 4 by default (plan section 9 asks Lui whether to hold Chapter 4 back instead).',
      status: 'done'
    },
    {
      n: 'M7',
      badge: 'linear-gradient(135deg,#283593,#1A237E)',
      title: 'Milestone 7 &mdash; Units 61&ndash;69 Review (ISA-Style + Kangaroo, Fractions, Year 5)',
      tags: [
        { t:'12/20 (60%) verified (12 ticks; header boxes blank)', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 2/3 &middot; Intermediate 3/6 &middot; Applied 3/6 &middot; Kangaroo 4/5', c:'torange' },
        { t:'Fractions block 7/12', c:'torange' },
        { t:'Kangaroo 1/5 &rarr; 4/5 on fraction puzzles', c:'tgreen' },
        { t:'Key page printed values, not letters, for Q16&ndash;20 (fixed)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'&rarr; Unit 70, Chapter 4', c:'torange' }
      ],
      note: 'Sat 19 Oct 2026, the day it was built (the plan said 24&ndash;25 Oct) and the day before the school Chapter 3 test; independence not recorded on the paper. Right: Q1, 3, 4, 7, 8, 12, 13, 14, 17&ndash;20. Wrong: Q2, 5, 6, 9, 10, 11, 15, 16. The fraction misses carry visible working with a slip inside it (Q2, Q5, Q6); Q9, Q10, Q11 and Q15 stop short or use a number that does not match. Recall 1/3. Full record in TEST_RECORD_M7.md.',
      status: 'done'
    },
    {
      n: 69,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 69 &mdash; School-test prep: all of Chapter 3 Fractions (school test Tue 20 Oct)',
      tags: [
        { t:'Mock 15/16 (A 6/6, B 5/6, C 4/4) &mdash; independent', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Key question C1 right', c:'tgreen' },
        { t:'Sat 18 Oct, the same day as the lesson (the plan said Monday)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'Lesson JSON missing: no Save button was visible on the iPad (fixed)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'&rarr; M7', c:'torange' }
      ],
      note: 'Review lesson Fractions_Lesson_ChapterReview.html plus the 16-question mock Unit_069_Mock_Ch3Fractions.docx. B4 was the only miss. The lesson results file was not written because the Save button only appeared after item 8 on his iPad; the page was fixed and the SAVE BUTTON RULE added. Full record in TEST_RECORD_U69.md.',
      status: 'done'
    },
    {
      n: 68,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 68 &mdash; The Left Part, Done Right: taking away when the bottoms differ (Shaping Maths 5A Ch.3, Core)',
      tags: [
                { t:'Part 1: 7/12 (58%) verified', s:'background:#FFF3E0;color:#F57F17;font-weight:700' },
        { t:'Recall: 3/4', c:'torange' },
        { t:'Basic 3/3 &middot; Intermediate 2/5 &middot; Applied 2/4', c:'torange' },
        { t:'Key question Q1 right', c:'tgreen' },
        { t:'Independent', c:'tgreen' },
        { t:'&rarr; Unit 69, school-test prep', c:'torange' },
        { t:'Make everything improper, same bottoms, top &minus; top', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'One lesson + Formula Card (new last-check) + Your turn x5 + Memory Boost', c:'tgreen' },
        { t:'Gates: build + lesson pack + lesson run PASS; plan gate FAIL only on its unsatisfiable compressed-runs counter', c:'tgreen' }
      ],
      note: 'Sat 17 Oct 2026, about 64 minutes after the lesson (the plan said tomorrow). Key question Q1 right and the subtraction step right on every line; no swaps. Three questions gave a different part of the same story (Q6, Q11(b), Q12(b)); Q7 stopped after round 1; Q4 had two improper to mixed slips. Header Part 1 reads 5, the band marks add to 7 (Lui to confirm). Full record in TEST_RECORD_U68.md.',
      status: 'done'
    },
    {
      n: 67,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 67 &mdash; Two-Round Stories: the left-over piece becomes the NEW whole (Shaping Maths 5A Ch.3, Core)',
      tags: [
        { t:'Part 1: 9/12 (75%) strict', s:'background:#FFF3E0;color:#F57F17;font-weight:700' },
        { t:'Recall: 2/4', c:'torange' },
        { t:'Basic 1/3 &middot; Intermediate 5/5 &middot; Applied 3/4', c:'torange' },
        { t:'Key question Q9 right', c:'tgreen' },
        { t:'Independent', c:'tgreen' },
        { t:'&rarr; Unit 68, the left part done right', c:'torange' }
      ],
      note: 'Sat 15 Oct 2026, about 33 minutes after the lesson. The new-whole idea landed. Three of the four subtractions with different bottoms were wrong (Q1(b), R4, lesson B3); Q12 had 7/8 in the working but the circled answer was the left-over; the scaffold box was blank on all 7. No swaps. Full record in TEST_RECORD_U67.md.',
      status: 'done'
    },
    {
      n: 66,
      badge: 'linear-gradient(135deg,#F9A825,#F57F17)',
      title: 'Unit 66 &mdash; Taken piece &amp; Left-over piece: a fraction OF an amount, and what is left (Shaping Maths 5A Ch.3, Core)',
      tags: [
        { t:'Part 1: 7/12 (58%) strict', s:'background:#FFF3E0;color:#F57F17;font-weight:700' },
        { t:'Recall: 2/4', c:'torange' },
        { t:'Basic 3/3 &middot; Intermediate 4/5 &middot; Applied 0/4', c:'torange' },
        { t:'Star Path: Set A 6 stars; Set B 6 stars + 2 fixed; code PIECE-66', c:'tgreen' },
        { t:'Independent', c:'tgreen' },
        { t:'&rarr; Unit 67, the NEW whole', c:'torange' }
      ],
      note: 'Sat 13 Oct 2026. One-round stories landed (Q1&ndash;Q3, Q5&ndash;Q8). Q4 had the two right numbers in each other\'s boxes (Lui: wrong is wrong). All three two-round stories (Q9&ndash;Q11) wrong; Q12(a) not credited. Those stories were never taught in U66, a planner design fault, not a strike. Full record in TEST_RECORD_U66.md.',
      status: 'done'
    },
    {
      n: 65,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Unit 65 &mdash; Fraction of an Amount: Count the Pieces (Shaping Maths 5A Ch.3, Core)',
      tags: [
        { t:'Part 1: 5/12 (42%)', s:'background:#FFEBEE;color:#C62828;font-weight:700' },
        { t:'Recall: 2/4', c:'torange' },
        { t:'Decisions: not measured', c:'torange' },
        { t:'Self-Check 3/5 (ready:false, 1.8 min)', c:'torange' },
        { t:'Independent', c:'tgreen' },
        { t:'Frame blank 17/17', c:'torange' },
        { t:'&rarr; Unit 66, Part First', c:'torange' }
      ],
      note: 'Graded 5 Oct 2026. Basic 2/3, Intermediate 2/5, Applied 1/4, Recall 2/4. Static verbs multiplied 4/4; removal verbs (drinks, cuts off, pours out, uses) had the fraction subtracted 0/6; comparison stories 0/3. The WHOLE / pieces frame was never used (17/17 blank). The Self-Check was saved with ready:false and the test was sat anyway. Full record in TEST_RECORD_U65.md.',
      status: 'done'
    },
    {
      n: 64,
      badge: 'linear-gradient(135deg,#B71C1C,#7F0000)',
      title: 'Unit 64 &mdash; Fraction Word Problems: Which Operation, Of What? (Shaping Maths 5A Ch.3, Core)',
      tags: [
        { t:'Part 1: 4/12 (33%)', s:'background:#FFEBEE;color:#C62828;font-weight:700' },
        { t:'Recall: 1/4', c:'tred' },
        { t:'Independent', c:'tgreen' },
        { t:'Self-Check blank', c:'torange' },
        { t:'Header leak: operations printed on Q2, Q4, Q5, Q6, Q7', c:'torange' },
        { t:'&rarr; Unit 65, Count the Pieces', c:'torange' }
      ],
      note: 'Graded 3 Oct 2026. Basic 2/3, Intermediate 2/5, Applied 0/4, Recall 1/4. Same shape as U63: with a fraction next to an amount, the working reached for subtract or add instead of times (Q3, Q4, Q7, Q11). Strike 2; see U64_ReviewNote_FractionOperationChoice.md. Full record in TEST_RECORD_U64.md.',
      status: 'done'
    },
    {
      n: 62,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 62 &mdash; Mixed Numbers + The Bar Model (Shaping Maths 5A Ch.3, Core)',
      tags: [
        { t:'Built 21 Sep 2026', c:'tblue' },
        { t:'Targets: improper&harr;mixed conversion + Recall Round', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Bar model installed as standing visual', c:'tgreen' },
        { t:'Recall Round moved to front of paper', c:'torange' },
        { t:'Gate: sat independently &mdash; confirmed by Lui', c:'tgreen' }
      ],
      note: 'Built from <code>BUILD_PLAN_MATH_U62_MixedNumbers_BarModel.md</code> straight off U61&rsquo;s real result. U61&rsquo;s Part-1 miss was narrower than the raw score suggested: fraction of a set and fraction as division both tested clean (Q1,2,4,7,9,11,12 all correct); the actual gap was Q5 and Q10, both abandoned at the exact same step &mdash; converting an improper fraction to a mixed number after the division was already done correctly. Two lessons (bar-model basics, then improper&harr;mixed) install the bar model as a manipulable, not illustrative, representation and close that specific gap with two explanation routes each. The Recall Round (0/4 at U61) moves to print FIRST this time, to separate genuine decay from end-of-paper fatigue &mdash; it was last at U61. Circular arrangements retired from the Recall rotation after a third regression (see <code>Review_Note_CircularArrangements.md</code>). Three content-isolation collisions the plan flagged (Lesson 1 practice, two Self-Check questions) were fixed before shipping; the delivery gate (<code>verify_lesson_pack.py</code>) was extended with two new mechanical checks &mdash; a bar-diagram pixel-vs-caption check and a mixed-number top&lt;bottom check &mdash; both validated against a deliberate known-bad input before trusting a real PASS. Ch.3 activity-book pages remain outstanding; built without them per the same standing choice made at U61.',
      status: 'done'
    },
    {
      n: 61,
      badge: 'linear-gradient(135deg,#3F51B5,#283593)',
      title: 'Unit 61 &mdash; Fraction of a Set + Fraction as Division (Cycle 7 opens, Shaping Maths 5A Ch.3)',
      tags: [
        { t:'Part 1: 9/12 clean (10/12 incl. tainted Q6)', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Recall: 0/4 (first sitting)', c:'tred' },
        { t:'Fraction of a set &amp; as division both clean', c:'tgreen' },
        { t:'Gap narrowed to improper&rarr;mixed conversion', c:'torange' },
        { t:'&rarr; Unit 62, Mixed Numbers + The Bar Model', c:'torange' }
      ],
      note: 'Graded 20 Sep 2026 (paper sat before; the marking pass on the physical paper was interrupted &mdash; both score boxes left blank, 6 of 16 questions carried no mark at all). This record comes from independent verification against each question&rsquo;s own printed answer. <strong>Basic 3/3 &middot; Intermediate 4/5 at face value (3/5 excluding Q6, tainted by a pre-fix lesson leak) &middot; Applied 3/4.</strong> The two skills this unit taught both tested clean &mdash; every fraction-of-a-set question landed, including the reverse-then-forward capstone (Q12) and the chained-with-NOT question (Q11). <strong>Q5 and Q10 (fraction as division, mixed number) were both abandoned at the identical step</strong> &mdash; Q5&rsquo;s working shows a fraction-shaped mark before the "?", consistent with reaching 11/4 and stalling at the conversion to a mixed number, not a blank guess. Q8 was correct alongside six hand-drawn circles cut into pieces in the working &mdash; unprompted pictorial reasoning, which U62&rsquo;s bar model builds directly on rather than imposing something new. <strong>Recall Round: 0/4</strong>, first sitting of the new scored format, printed last after 12 questions of new material (a possible fatigue confound). Q15 (circular arrangements) used 6! instead of (6&minus;1)! &mdash; the third recorded regression on this skill, now retired from the rotation. Full write-up in <code>TEST_RECORD_U61.md</code> and the Executive Summary.',
      status: 'done'
    },
    {
      n: 'M6',
      badge: 'linear-gradient(135deg,#283593,#1A237E)',
      title: 'Milestone 6 — Units 51&ndash;60 Review (ISA-Style + Kangaroo Diagnostic, Year 5)',
      tags: [
        { t:'12/20 (60%) verified &mdash; marked 11/20 (addition slip)', s:'background:#E8EAF6;color:#283593;font-weight:700' },
        { t:'Basic 3/3 &middot; Intermediate 5/6 &middot; Applied 3/6 &middot; Kangaroo 1/5', c:'torange' },
        { t:'Q9 clean &amp; uncoached &mdash; depth standard now VALIDATED', c:'tgreen' },
        { t:'Zero misses on current school-aligned content', c:'tgreen' },
        { t:'&rarr; Unit 61, opening Cycle 7', c:'torange' }
      ],
      note: 'First tier-split milestone (Basic/Intermediate/Applied), first 20Q ISA+Kangaroo format since M3. <strong>Marking discrepancy (2nd on record, after U60 Q15):</strong> the paper&rsquo;s own section subtotals (3+5+3+1) sum to 12; the score box read 11 &mdash; a simple addition slip, re-verified question by question. <strong>Headline finding: Q9 (reverse triangle formula, area=54cm&sup2;/base=12cm) came back correct, clean and uncoached</strong> &mdash; the exact skill that scored 0/5 independently at U60 and only "passed" with Lui coaching on the retest. This is the first real independent evidence the skill transfers solo; the Algebraic-rearrangement depth standard is now <strong>VALIDATED</strong> (corrected in coaching_rules.md and cycle7_plan.md). Every miss on this paper was deferred, decayed, or never-taught: Q8 (Combinations Backward, U53, unsupported wrong guess), Q11/Q13/Q15 (all blank &mdash; Two-Skill Chain U52, Choose-3/Total-Minus-Bad U56 Brick 1 probe, U57 probe), and Q16&ndash;Q19 (Kangaroo). <strong>Zero misses on current school-aligned content</strong> (Q1&ndash;7, Q9, Q10, Q12, Q14 all correct). Q13&rsquo;s blank result is a real, independent data point that U56 Brick 1 did not survive &mdash; the counting track resets fully whenever it reopens. Kangaroo collapsed 4/5 (M3) &rarr; 1/5 (M6): a clock-angle question on untaught material, a fencepost/boundary regression on a previously well-drilled skill, a genuine new "product of consecutive numbers" misread, and a botched 10-item listing count &mdash; only the logic-grid puzzle (Q20) landed. Refines Cycle 7&rsquo;s premise: Intermediate held at 83%, not the 40% ASMOPSS predicted &mdash; the real gap is retention of old material under mixed conditions, which the new scored Recall Round (from U61) targets directly. Full write-up in the Executive Summary; build plan is <code>BUILD_PLAN_MATH_U61_Fractions.md</code>.',
      status: 'done'
    },
    {
      n: 60,
      badge: 'linear-gradient(135deg,#BF360C,#8D2B08)',
      title: 'Area of Triangles — Half-Rectangle Rule &amp; Missing Piece (School-Curriculum Pivot)',
      tags: [
        { t:'Retest: 13/15 (87%) — COACHED, not an independent measure', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'1st attempt: 8/15 verified — NOT PASSED', s:'background:#FFEBEE;color:#B71C1C;font-weight:700' },
        { t:'Reverse-formula skill: 5/5 on retest, but under live coaching support', c:'torange' },
        { t:'Lesson 2 revamp: deep fraction-derivation + side-switching logic', c:'tgreen' },
        { t:'U60 CLOSED for now — depth standard UNVALIDATED, M6 Q9 is first clean check', c:'torange' }
      ],
      note: 'Fourth unit in the 27 Aug 2026 school-curriculum pivot (Shaping Maths Ch.4: base &amp; height, finding area), following U58 Fractions (15/15) and U59 PEMDAS (14/15). <strong>1st attempt (graded 3 Sep 2026): 8/15 independently verified, NOT PASSED</strong> &mdash; Sec A 5/5 perfect, Sec B 0/5, Sec C 3/5. Prem: "understood nothing at all on Lesson 2." Every single reverse-formula question (Q6, Q7, Q8, Q11 &mdash; the one new idea Lesson 2 was built to teach) was left as a bare non-attempt. Lui reviewed the lesson directly and found screen s1 ("Rearranging The Formula") compressed the algebra into two bare lines with no fraction-form derivation and no explanation of WHY moving a term across "=" flips its operation &mdash; an under-application of the project&rsquo;s standing step-by-step-granularity rule on this one screen. <strong>Response:</strong> <em>Triangles_Lesson_MissingPieceAndComposite.html</em> screen s1 was rebuilt into two screens using Lui&rsquo;s own worked breakdown, and the U60 test was entirely rebuilt from scratch (all-new 15Q + 2 new warm-ups), verified via Python and an exhaustive duplicate-pair scan (zero collisions). A marking discrepancy was also found and corrected on the original attempt&rsquo;s Q15 &mdash; real score is 8/15, not the 7/15 marked on paper. <strong>Retest (graded 9 Sep 2026): 13/15 (87%)</strong> &mdash; Sec A 5/5, Sec B 5/5 (reverse-formula, the exact 0/5 gap, now clean), Sec C 3/5 (two Applied-tier arithmetic slips, Q12/Q13). <strong>Data-integrity correction (added 11 Sep 2026, per cycle7_plan.md):</strong> this retest was COACHED &mdash; Lui walked Prem through it and had him fix mistakes on Lesson 2 rather than Prem completing it independently. The original write-up and Executive Summary entry called this a clean independent PASS; that was wrong and has been corrected. U60 is closed for the purposes of moving on to Milestone 6, but the Algebraic-rearrangement depth standard itself remains <strong>UNVALIDATED</strong> until a genuinely uncoached result confirms it &mdash; M6 Q9 (pinned: area=54cm&sup2;, base=12cm) is that first clean test, then U64.',
      status: 'done'
    },
    {
      n: 59,
      badge: 'linear-gradient(135deg,#5E35B1,#4527A0)',
      title: 'Order of Operations — PEMDAS (School-Curriculum Pivot)',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED — 1 miss, nested-bracket scoping', s:'background:#E8F5E9;color:#1B5E20;font-weight:700' },
        { t:'2 lessons: The Order Rule, Exponents &amp; Nested Brackets', c:'tgreen' },
        { t:'Scope changed 27 Aug 2026: PEMDAS, not Whole Numbers Recap', c:'tgreen' },
        { t:'15Q test + 2 warm-ups (Balance Scale, Divisibility/LCM)', c:'tgreen' },
        { t:'Extra practice test (30 Aug): 13/15 — 2 new, distinct slips', c:'torange' }
      ],
      note: 'U59 was originally planned as a broad "Whole Numbers Recap (Ch.1&ndash;2)" under the 27 Aug school-curriculum pivot, informed by Prem&rsquo;s 94% school exam. Changed the same day after Prem reported he&rsquo;s currently studying Order of Operations (PEMDAS) at school right now &mdash; U59 was refocused to target that live material directly instead of a general review. Two lessons built from zero (ground rule: brand-new topic, one idea at a time): <em>The Order Rule</em> (Brackets &rarr; Multiply/Divide left-to-right &rarr; Add/Subtract left-to-right, deferring Exponents to Lesson 2; includes a click-through "pick the next step" widget and a predict-then-reveal brackets-change-the-answer widget) and <em>Exponents &amp; Nested Brackets</em> (what an exponent is, the full four-stage ladder, exponents-before-multiply contrast, and innermost-first nested brackets; includes an extended click-through widget with an exponent step and a layer-by-layer "peel the brackets" widget). <strong>Real result (graded 29 Aug 2026): 14/15 (93%) PASSED</strong> &mdash; Sec A 5/5, Sec B 5/5, Sec C 4/5. Single miss Q11, a nested-bracket scoping error (applied the exponent to the wrong bracket group one level too far out) &mdash; see [[lastUnit]] above for full diagnosis. A standalone extra PEMDAS practice test (Lui&rsquo;s request, docx only, no lesson, ASMOPSS-weighted 3/6/6) was graded 30 Aug 2026: 13/15 (87%), with two further, newly-diagnosed, DISTINCT misses (cube-vs-square exponent confusion; a final-operator misread) &mdash; not a repeat of Q11&rsquo;s gap, and encouragingly its own nested-bracket question was answered correctly. Full write-ups (both tests) in the Executive Summary.',
      status: 'done'
    },
    {
      n: 58,
      badge: 'linear-gradient(135deg,#E65100,#BF360C)',
      title: 'Fractions — Add, Subtract &amp; Multiply Mixed Numbers (School-Curriculum Pivot)',
      tags: [
        { t:'15/15 (100%) &#10003; PERFECT SCORE — first attempt', s:'background:#E8F5E9;color:#1B5E20;font-weight:700' },
        { t:'2 lessons: Add/Subtract Mixed Numbers, Multiplying Fractions', c:'tgreen' },
        { t:'Weighted Intermediate/Applied, no reuse from lessons', c:'tgreen' },
        { t:'15Q test + 2 warm-ups (Vert. Opp. Angles, Path &amp; Frame)', c:'tgreen' }
      ],
      note: 'Prem started Year 5 at school; Lui shared his school exam ("Test 1 &ndash; Whole Numbers," 21 Aug 2026, 47/50 = 94%) and the textbook driving it, Shaping Maths Activity Book 5A (Marshall Cavendish). U58&ndash;U62 are redirected to follow this real curriculum: U58 Fractions (Ch.3), U59 Order of Operations/PEMDAS (Ch.2 sub-topic, refined 27 Aug 2026 from an originally-planned Whole Numbers Recap), U60 Area of Triangles (Ch.4) &rarr; M6 (timing unchanged), U61 Ratio (Ch.5), U62 Volume (Ch.6) &mdash; see coaching-rules memory for the full spec. This replaces (defers, not cancels) the previously-planned S&amp;P II / Finish-The-Question Checkpoint / S&amp;P III / Consolidation sequence. Two lessons built: <em>Add &amp; Subtract Mixed Numbers</em> (unlike-denominator common-denominator method, then borrowing/regrouping when the fraction to subtract is bigger than what you have) and <em>Multiplying With Fractions</em> (one unifying "write everything as a fraction, multiply straight across" rule applied to fraction-of-a-set, fraction&times;fraction with an area-model visual, and mixed-number&times;whole reusing Lesson 1&rsquo;s mixed&harr;improper conversion skill). Both lessons include genuine click-driven interactive widgets (a live borrow/regroup simulator; a tap-to-select fraction-of-a-set counter grid; a step-through area-model overlap builder) rather than reveal-text only. <strong>Real result (graded 29 Aug 2026): 15/15 (100%) PERFECT</strong> &mdash; first attempt, full Intermediate/Applied density, including the three hardest questions (chained fraction-of-a-set, reverse fraction-of-a-set, multiply-then-subtract capstone). See [[_U58archived]] above for full breakdown. Fractions&ndash;decimals conversion and fraction-as-division are deliberately deferred to a later slot to keep this unit&rsquo;s scope to one cohesive skill per lesson.',
      status: 'done'
    },
    {
      n: 57,
      badge: 'linear-gradient(135deg,#4A148C,#38096B)',
      title: 'Art of Counting — Total Minus Bad: Multi-Case &amp; Zero-Edge (Brick 2 Retest) — HELD, real result 4/15',
      tags: [
        { t:'4/15 (27%) &#10007; NOT PASSED — weakest score in the arc', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'HELD 27 Aug 2026 — paused, not cancelled', s:'background:#F3E8FF;color:#4A148C;font-weight:700' },
        { t:'Core framework + precision-trap Q14 intact at small scale', c:'tgreen' },
        { t:'Zero-edge recognised (margin notes) but not completed', c:'torange' },
        { t:'&rarr; U58 Fractions + U59 PEMDAS (school-curriculum pivot)', c:'torange' }
      ],
      note: 'Remediation unit, numbered U57 rather than a 4th U56 attempt, following project precedent (U40&rarr;U41, U49&rarr;U50, U47&rarr;U48, U44&rarr;U45). Brick 2 (multi-case bad &mdash; sum several bad cases together + the "fewer than needed = write 0" edge case, Counting_Lesson_MultiConstraint_Brick2.html) targets U56 3rd-attempt Q13 (marbles, not-all-same-colour). First built 20 Aug 2026 in the same worked-example format as Brick 1, but Lui reported it "too hard &amp; confusing" &mdash; hard enough that even an adult reading it cold couldn&rsquo;t follow it. Rebuilt 24 Aug 2026 from scratch as an interactive game ("Bag Sorting Challenge"): Prem sorts real handfuls of a small counter jar by hand first (discovering the zero-edge case himself), THEN meets the Choose-3 shortcut, THEN plays a bigger jar as 5 click-to-reveal scored rounds, THEN predicts-before-reveals the zero-trap and the "not all same vs at least 1" discrimination. Fully built and verified via headless simulation. <strong>Prem sat the real test before the 27 Aug HELD decision &mdash; graded 27 Aug 2026: 4/15 (27%), the weakest score anywhere in the Total Minus Bad arc (7&rarr;6&rarr;10&rarr;4), and the concrete evidence the HELD call was built on.</strong> Full breakdown in the [[lastUnit]] object above and the Executive Summary. Even after two redesigns, this content is still too hard for Prem at this time &mdash; <strong>the whole Brick 2/3 track remains HELD/paused, not cancelled</strong> &mdash; both lesson files and the Brick-2-only test remain built and ready, and the unit resumes (renumbered) whenever Lui says so. U58/U59 onward pivots to Prem&rsquo;s real school curriculum instead (Fractions, PEMDAS, Area of Triangles, Ratio, Volume) &mdash; see the entries above. Per Lui&rsquo;s instruction, this real result was deliberately held back from index.html/prem_data.js/Unit_Test_Log.md until the U59 build (this sync).',
      status: 'held'
    },
    {
      n: 56,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Art of Counting — Choose 3 &amp; Multi-Constraint Counting (Harder Tier)',
      tags: [
        { t:'10/15 (67%) &#10007; NOT PASSED (3rd attempt, up from 6/15)', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'COACHED — not an independent measure (see 11 Sep 2026 correction)', s:'background:#FFF8E1;color:#E65100;font-weight:700' },
        { t:'4/4 correct on Brick-1 content, but under coaching support', c:'torange' },
        { t:'Untaught content (Q10,12,13,15) left blank, not guessed', c:'tgreen' },
        { t:'Trajectory: 7 &rarr; 6 &rarr; 10', c:'torange' },
        { t:'&rarr; Bricks 2 &amp; 3 built as Unit 57 (Brick 3 later HELD)', c:'torange' }
      ],
      note: '10/15 (67%) &#10007; <strong>NOT PASSED</strong>, but a big jump &mdash; Sec A 4/5, Sec B 4/5, Sec C 2/5. Prem&rsquo;s 3rd attempt at U56, taken after Lesson 2 was rebuilt as Brick 1 of 3. Trajectory across three attempts: 7&rarr;6&rarr;10. Total Minus Bad went from 0/8 (every question blank on the 2nd attempt) to 4/8 correct &mdash; and the split is exactly clean: every single-bad-case, people-context question Brick 1 taught (Q7, Q8, Q9, Q11 &mdash; a bigger-pool version of the same shape) was answered correctly, 4/4. Every question needing content Brick 1 never taught (Q10 &amp; Q12 need points-on-a-circle, Q13 needs multi-case bad, Q15 needs the reverse-capstone) was left blank, not guessed at &mdash; Prem correctly recognised unfamiliar territory rather than misapplying the method. New isolated miss: Q4 (11 hikers, choose 3) wrote 115 not 165, no working shown &mdash; reads as an arithmetic slip given every other Lesson-1 question was correct. &rarr; Following project precedent, the remaining remediation (Bricks 2 &amp; 3, targeting Q10/Q12/Q13/Q15) is built and numbered Unit 57 rather than a 4th U56 attempt. <strong>Data-integrity correction (added 11 Sep 2026, per cycle7_plan.md):</strong> this attempt was COACHED &mdash; Lui explained U56/U57 content twice each around this attempt and Prem retained almost nothing from those explanations (part of why Brick 3 was later held). The 4/4 on Brick-1 content shown above is real on the page but is not independent evidence Brick 1 is durably learned; the original write-up calling this "Brick 1 validated" overstated it.',
      status: 'done'
    },
    {
      n: 55,
      badge: 'linear-gradient(135deg,#2E7D32,#1B5E20)',
      title: 'Statistics &amp; Probability I — Chance As A Fraction (Basic)',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED', s:'background:#f0fff4;color:#2f855a;font-weight:700' },
        { t:'Sec A 5/5 PERFECT &middot; Sec B 5/5 PERFECT &middot; Sec C 4/5', c:'tgreen' },
        { t:'1 miss: fraction-vs-count precision (mirrors U54 Q12)', c:'torange' },
        { t:'&rarr; U56 Art of Counting, harder tier', c:'torange' }
      ],
      note: '14/15 &#10003; <strong>PASSED</strong> &mdash; Sec A 5/5 PERFECT, Sec B 5/5 PERFECT, Sec C 4/5. Strongest score of the entire U54&ndash;U60 arc so far, and a clean debut for Statistics &amp; Probability &mdash; a topic launched from absolute zero just two days earlier. Favourable&divide;total, equally-likely outcomes, simplifying, and the "NOT" complement rule were all applied correctly across 13 of 15 questions on the very first probability test Prem has ever sat, including every intermediate-tier question and 4 of 5 hard/capstone questions. The single miss (Q12) is a precise mirror of U54&rsquo;s own Q12 slip, but in the opposite direction: U54 gave a count when a fraction was asked; U55 gave a fraction (3/10) when a whole-number count (3) was asked &mdash; now a confirmed 2-for-2 "fraction vs. count" precision pattern, not a one-off. The warm-up split as predicted: W1 (Vertically Opposite Angles, ~10 weeks stale) was wrong (122&deg; instead of 58&deg;, confusing vertically-opposite with adjacent/supplementary) &mdash; a clean, low-stakes confirmation the spiral-maintenance protocol is surfacing real decay before it costs real marks. W2 (HCF, ~11 weeks stale) was correct. No retest needed. Full breakdown in the Executive Summary.',
      status: 'done'
    },
    {
      n: 54,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: '3D Spatial Reasoning — Painted Cubes, Floor by Floor (new method)',
      tags: [
        { t:'11/15 (73%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Method WORKS — 11/12 pure-mechanics Qs correct', c:'tgreen' },
        { t:'4 misses: 1 coverage gap + 3 precision slips', c:'torange' },
        { t:'&rarr; U55 Statistics &amp; Probability I (new radar skill)', c:'torange' }
      ],
      note: '11/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 4/5, Sec C 3/5. The genuinely new floor-by-floor method held up well: 11 of the 12 questions testing pure floor-by-floor mechanics were correct, including both hardest capstones (Q11&rsquo;s four-way count, Q15&rsquo;s reverse problem) &mdash; a real turnaround from U49/U50&rsquo;s across-the-board formula failures. Q5 (4&times;4&times;4, the first-ever two-middle-floor box, never demonstrated in the lesson) is a narrow coverage gap, not a method failure. Q6, Q12, and Q14 are three separate instances of the "finish the exact question" pattern the 10 Aug coaching review flagged as the root cause behind ASMOPSS 2026&rsquo;s Intermediate-tier collapse &mdash; recurring one test later even with the new standing infrastructure in place: Q6 abandoned blank despite solving a near-identical companion question (Q9) correctly minutes later; Q12 computed the correct raw count (34) but never converted it to the simplified fraction asked for; Q14 derived both correct intermediate values then multiplied instead of added them. The spiral-maintenance warm-up (Remainders, 6+ weeks stale) was answered correctly — no decay. Full breakdown in the Executive Summary.',
      status: 'done'
    },
    {
      n: 53,
      badge: 'linear-gradient(135deg,#F9A825,#F57F17)',
      title: 'Quick-Win Add-Ons — Circular Double-Repeats & Backward Combinations (Art of Counting)',
      tags: [
        { t:'11/15 (73%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Best score since U49 — clear upward trend', c:'tgreen' },
        { t:'Sec B 5/5 PERFECT — Combinations Backward locked', c:'tgreen' },
        { t:'&rarr; Real ASMOPSS 2026 exam, sat 9 Aug (official: 60.50/100)', c:'torange' }
      ],
      note: '11/15 &#10007; <strong>NOT PASSED</strong>, but the best score since U49 (8&rarr;7&rarr;9&rarr;11 trend) &mdash; Sec A 4/5, Sec B 5/5 PERFECT, Sec C 2/5. Combinations Backward is fully secure: every appearance on the paper (7 questions across all 3 tiers) was correct, doubling step shown every time. Circular Double/Triple-Repeat is more solid than the score suggests &mdash; most misses were arithmetic-scale slips or abandoned big-number attempts on a correctly-identified method, not rule confusion, including Q13 where Prem correctly extended the 2-group rule to a never-taught 3-group case and only lost the answer to one mid-division slip. This was the final ASMOPSS-prep unit; the real exam followed the next day (9 Aug), self-graded 50/100 same-day &mdash; see Competitions/ASMOPSS/ for the full breakdown, answer key, and tier/strand dashboard. A full coaching-process review followed (10 Aug 2026); see coaching-rules memory and the U54 entry above. <strong>OFFICIAL RESULT (announced, recorded 21 Sep 2026): 60.50/100</strong> &mdash; T-score 66.11, percentile 92.08, rank 303/3,941 nationally. Two self-graded misses (Q20, Q23) were actually correct; official strand split names Statistics &amp; Probability the real weak spot (44.74%), not spatial reasoning. Full reconciliation in the Executive Summary.',
      status: 'done'
    },
    {
      n: 52,
      badge: 'linear-gradient(135deg,#AD1457,#880E4F)',
      title: 'Two-Skill Capstones — Chain What You Already Know (Reasoning)',
      tags: [
        { t:'9/15 (60%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 5/5 PERFECT — baton-pass method landed', c:'tgreen' },
        { t:'Sec C 1/5 — hardest tier still breaking down', c:'tred' },
        { t:'&rarr; U53 short quick-win add-ons (open-book caveat)', c:'torange' }
      ],
      note: '9/15 &#10007; <strong>NOT PASSED</strong> (improved from U51\'s 7/15) &mdash; Sec A 5/5 PERFECT, Sec B 3/5, Sec C 1/5. Section A was a clean sweep across all four baton-pass pairings plus an averages-addition variant. Section B held near the pass line, with one diagnosable slip (Q7 reused a stale digit-count) and one blank on a brand-new pairing (Q10). Section C broke down: Q11/Q12 ambiguous "?" marks (both reconciled as wrong), Q13 likely a copied question-number, Q14 used the wrong shortcut (66&divide;2 instead of solving n(n&minus;1)=132) &mdash; but Q15, the hardest question on the paper, was fully correct with clean working. Lui then revealed the test was open-book (lessons open during testing) and that Prem found the procedures too long &mdash; reframing Section A\'s sweep as reference-following under pressure, not necessarily full internalization. &rarr; U53, redesigned as short single-rule add-ons, recommended closed-book.',
      status: 'done'
    },
    {
      n: 51,
      badge: 'linear-gradient(135deg,#6A1B9A,#4A148C)',
      title: 'Pictogram/Table Clue-Puzzles &amp; Digit/Symbol Puzzles (Problem Solving &middot; Number Theory)',
      tags: [
        { t:'7/15 (47%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 3/5 — pictogram landed OK first exposure', c:'tgreen' },
        { t:'NEW: frustration reaction to ★★ notation (Q9)', c:'tred' },
        { t:'&rarr; U52 Two-Skill Capstones (no retest built)', c:'torange' }
      ],
      note: '7/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 3/5, Sec B 3/5, Sec C 1/5. Pictogram clue-puzzles landed reasonably on first exposure. Digit puzzles split: symbol/sum-difference solid, column-addition/repeated-digit not landing, with direct written feedback ("I don\'t understand UR solution for this," Q8). Q9 shows a visible frustration reaction to the &#9733;&#9733; notation ("don\'t use stars looks like this!!!", heavy scribbling) &mdash; distinct from U50\'s quiet self-doubt and M5\'s healthy "IDK" pattern. Section C then collapsed: Q11 clean, Q12 solved to the wrong final variable, Q13&ndash;15 all abandoned blank. Flagged to Lui rather than auto-retested (every section failed the bar, but 2 days remained and a frustration signal needed weighing first). Lui chose to proceed to U52 anyway.',
      status: 'done'
    },
    {
      n: 'M5',
      badge: 'linear-gradient(135deg,#0D47A1,#4A148C)',
      title: 'ASMOPSS-Style Cumulative Review (Units 42–50) — Diagnostic Benchmark',
      tags: [
        { t:'47/100 &mdash; Diagnostic benchmark', s:'background:#fff8e1;color:#8d6e00;font-weight:700' },
        { t:'Confidence session VALIDATED — zero overwrites', c:'tgreen' },
        { t:'Honest "IDK" over guessing/erasing', c:'tgreen' },
        { t:'Circular (n−1)! regressed again — light fix only', c:'torange' }
      ],
      note: '47/100 (Round 1 8/10 &middot; Round 2 6/10 &middot; Round 3 0/5) &mdash; built at Lui\'s request as a final cumulative check, 3 days before the real exam. The headline is genuinely good news: the U50 overwriting problem did NOT repeat anywhere across 25 questions &mdash; Q17 (painted-cube corners) was answered "ALWAYS 8" with a confident drawing, no hesitation. When Prem didn\'t know something, he wrote an honest "IDK" (Q12, Q18, Q19, Q21) instead of guessing or erasing &mdash; exactly the behaviour change the confidence session aimed for. Underneath: circular arrangements\' "subtract 1 first" rule (resolved at U43) slipped twice more (Q9, Q22), confirming a real, reproducible regression specific to long mixed-topic papers, not a re-opened content gap &mdash; needs a 30-second verbal reminder before Sunday, not a new lesson. Q18/Q19\'s blanks on previously-resolved content read as fatigue on a new, longer paper format. &rarr; U51, built directly off this result.',
      status: 'done'
    },
    {
      n: 50,
      badge: 'linear-gradient(135deg,#EF5350,#B71C1C)',
      title: 'Targeted Retest — Painted Cube Puzzles (Spatial Reasoning)',
      tags: [
        { t:'8/15 (53%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 5/5 — basics held', c:'tgreen' },
        { t:'NEW: overwriting correct answers (Q6, Q8)', c:'tred' },
        { t:'&rarr; Confidence Session (non-scored), then M5', c:'torange' }
      ],
      note: '8/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 5/5, Sec B 2/5, Sec C 1/5 (worse than U49\'s 2/5). Two separate problems: the edges/faces content gap is still not landing despite the new unifying-model re-teach (Prem wrote "confusing method" on Q7), and &mdash; more concerning &mdash; on Q6 and Q8 the working shows the FULLY CORRECT calculation, then Prem crossed it out and wrote something else. A self-doubt pattern, not a knowledge gap, and new this cycle. Flagged to Lui rather than auto-retested given 3 days to the exam and two different problems at play; Lui chose a non-scored Confidence Session over a third retest attempt. Confidence_Session_TrustYourFirstAnswer.html built and later validated at M5 (zero recurrence across 25 questions).',
      status: 'done'
    },
    {
      n: 49,
      badge: 'linear-gradient(135deg,#0277BD,#01579B)',
      title: '3D Visualization — Cube Counting, Filling &amp; Painting (Spatial Reasoning)',
      tags: [
        { t:'11/15 (73%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec B 5/5 PERFECT — footprints &amp; filling', c:'tgreen' },
        { t:'Sec C 2/5 — "too many methods to remember"', c:'tred' },
        { t:'&rarr; U50 targeted retest, Sec C only', c:'torange' }
      ],
      note: '11/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 5/5 PERFECT, Sec C 2/5. Solid blocks and footprint/filling reasoning landed well, including the harder Sec B capstone. Sec A\'s lone miss (Q4) was a "forgot to double the second layer" slip inside otherwise correct working. Sec C is the real gap: corners (Q11) and hidden/0-faces (Q14) were both correct, but Q12 (edges), Q13 (faces), and the capstone Q15 were all left "forgot how 2 do." Prem told Lui directly why: too many separate solving methods to remember for the edge/face counts. &rarr; U50, a targeted retest of Section C re-taught with ONE unifying model instead of 4 separate formulas.',
      status: 'done'
    },
    {
      n: 48,
      badge: 'linear-gradient(135deg,#EF6C00,#E65100)',
      title: 'Targeted Retest — When The Average Changes (Arithmetic)',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec A 5/5 + Sec B 5/5 — both perfect', c:'tgreen' },
        { t:'Sec C 4/5 — one multiplication slip', c:'torange' },
        { t:'Average-changes arc CLOSED', c:'tgreen' }
      ],
      note: '14/15 &#10003; <strong>PASSED</strong> &mdash; Sec A 5/5, Sec B 5/5, Sec C 4/5. Both top-up habits fully transferred: every question shows labelled BEFORE/AFTER totals before subtracting, and U47\'s exact failure modes (Q12 subtraction slip, Q13 tangled AFTER total) do not recur anywhere. The lone miss (Q11) is new and narrower: totals were labelled correctly, but 48&times;7 was hand-multiplied as 326 instead of 336 &mdash; a one-off multiplication slip, not a tracking-habit failure. &rarr; U49, resuming the original rotation with a prediction-driven final stretch (U49&ndash;U53 + 1 mock test) before the 9 Aug exam.',
      status: 'done'
    },
    {
      n: 47,
      badge: 'linear-gradient(135deg,#EF6C00,#E65100)',
      title: 'Reverse Averages &amp; Missing-Value Arithmetic (Arithmetic)',
      tags: [
        { t:'11/15 (73%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 4/5 + Sec B 4/5 — both pass', c:'tgreen' },
        { t:'Sec C 3/5 — before/after totals gap', c:'tred' },
        { t:'&rarr; U48 targeted retest, Sec C only', c:'torange' }
      ],
      note: '11/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 4/5, Sec C 3/5. Sections A and B both individually clear the pass bar, and every miss in them is a clean arithmetic slip inside correctly-applied working (Q4: wrote 235, correct 225; Q9: wrote 82, correct 102). Section C is the real gap: Q12 computed both BEFORE and AFTER totals correctly but subtracted them wrong (wrote 14, correct 16) &mdash; a setup/labelling slip; Q13 went wrong a step earlier, computing the AFTER total itself incorrectly (wrote 13, correct 27) &mdash; a procedural error. The capstone Q15, mirroring the exact ASMOPSS 2023 Q12 pattern, was correct. &rarr; U48, a targeted retest of Section C only.',
      status: 'done'
    },
    {
      n: 46,
      badge: 'linear-gradient(135deg,#00796B,#004D40)',
      title: 'Constrained Listing &amp; Divisibility Arrangements (Art of Counting)',
      tags: [
        { t:'13/15 (87%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec B 8/8 PERFECT', c:'tgreen' },
        { t:'Sec A 5/7 — 2 untested variants', c:'torange' },
        { t:'Both ASMOPSS 2023 gaps closed', c:'tgreen' }
      ],
      note: '13/15 &#10003; <strong>PASSED</strong> &mdash; Sec A 5/7, Sec B 8/8 PERFECT. Divisibility Arrangements (Sec B) is fully mastered on first real exposure, including the trick capstone (Q15, correctly reasoned to 0). Constrained Listing (Sec A) held at 5/7 &mdash; both misses were untested variants, not a method breakdown: Q6 was the first 3-coin-type listing question (lesson only taught 2 coin types), Q4 was the first upper-bound-only rule with no "at least one of each" anchor (left blank). &rarr; Both Art of Counting gaps from the ASMOPSS 2023 diagnostic (Q19, Q25) now closed or substantially improved &mdash; no retest needed. &rarr; U47, resuming the original rotation.',
      status: 'done'
    },
    {
      n: 45,
      badge: 'linear-gradient(135deg,#3949AB,#1A237E)',
      title: 'Targeted Retest — Table Reading &amp; Discount/Profit (Word Problem Decoding)',
      tags: [
        { t:'13/15 (87%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec B 8/8 PERFECT', c:'tgreen' },
        { t:'Sec A 5/7 — 2 arithmetic slips', c:'torange' },
        { t:'Word-problem cluster CLOSED', c:'tgreen' }
      ],
      note: '13/15 &#10003; <strong>PASSED</strong> &mdash; Sec A 5/7, Sec B 8/8. Both new habits show real progress: "Finish Line Check" fixed the exact U44 Q15 failure (both multi-item capstones this time, Q14 &times;5 and Q15 &times;4, were correctly carried through to the final total); "Compare Before You Choose" also landed clean (both pack-optimization questions used the best per-unit rate). A narrower piece stayed partial: on three "state X, and by how much" questions (Q9, Q12, Q15), the right number was computed &mdash; visible in the working, sometimes circled &mdash; but not always carried onto the Answer line; only Q13 gave the complete two-part answer. Section A\'s two misses (Q1, Q6) were computation slips inside a correctly-applied method, not comparison failures. &rarr; The word-problem decoding cluster from the ASMOPSS 2023 diagnostic is now fully closed. &rarr; U46, resuming the original rotation.',
      status: 'done'
    },
    {
      n: 44,
      badge: 'linear-gradient(135deg,#EF5350,#B71C1C)',
      title: 'Word Problem Decoding — Clue Extraction, Tables &amp; Multi-Step Profit',
      tags: [
        { t:'9.5/15 (63%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 4/5 — clue identification landing', c:'tgreen' },
        { t:'Sec B 3.5/5 + Sec C 2/5 — chains not finished', c:'tred' },
        { t:'&rarr; U45 targeted retest, Sec B+C', c:'torange' }
      ],
      note: '9.5/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 4/5, Sec B 3.5/5, Sec C 2/5. The Clue Board\'s fact/option-identification half is landing well: Section A held at 4/5 (Q3\'s miss honestly flagged as unsolved, not guessed), and Section B\'s Q7 &amp; Q9 both name the CORRECT cheaper option even when the final number is off. The real signal is Q15: working shows the exact two-step markup-then-discount chain executed perfectly for one book (180&times;1.4=252, 252&times;0.75=189, matching the expected sub-calculation exactly), then simply stops &mdash; no &times;3 for the three books, no profit-check answer. A finishing/completeness gap, not a formula gap. Q8 is a narrower, separate miss: didn\'t compare combinations before picking one in a table-optimization question. Working was mostly skipped in Sections B/C, which likely compounded both. &rarr; U45, targeted retest of Sec B+C with two new habits built in.',
      status: 'done'
    },
    {
      n: 43,
      badge: 'linear-gradient(135deg,#FFD700,#FFA500)',
      title: 'Circular + Repeats — Targeted Retest (Efficient Factorial Building)',
      tags: [
        { t:'15/15 &#127775; PERFECT (verified)', s:'background:#fffde7;color:#F57F17;font-weight:700' },
        { t:'Sec B 5/5 — U42 collapse CLOSED', c:'tgreen' },
        { t:'Sec C 5/5 — full staircase to 8! solid', c:'tgreen' },
        { t:'Marked 14/15 — Q5 tick likely missed', c:'torange' }
      ],
      note: 'Marked 14/15 (93%), <strong>independently verified 15/15 &#127775; PERFECT</strong> — Q5 (answer 20, correct per the key) is missing its checkmark on the marked sheet, reading as a grading oversight rather than a Prem error. Both of U42\'s findings are fully closed: Section B (which collapsed to 1/5 with three literal "?" marks) came back flawless, including the two hardest questions (Q7=360, Q8=120) computed cleanly with no abandonment. Section C (the full staircase to 8!=40,320) also 5/5 — Q15\'s capstone shows a complete, correct staircase reusing values already built for Q12&ndash;14, plus a self-caught correction on Q10 (crossed out an initial attempt before writing the final answer). The staircase technique fully transferred and even generalised beyond what was explicitly drilled. &rarr; U44, resuming the original rotation.',
      status: 'done'
    },
    {
      n: 42,
      badge: 'linear-gradient(135deg,#EF5350,#B71C1C)',
      title: 'Circular Order &amp; High Repeats · Fencepost Spacing (Boundary Adjustment)',
      tags: [
        { t:'7/15 (47%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec C (new topic) BEST: 3/5', c:'tgreen' },
        { t:'Sec B collapsed: 1/5 — big numbers, not concept', c:'tred' },
        { t:'&rarr; U43 targeted retest, Sec B only', c:'torange' }
      ],
      note: '7/15 &#10007; <strong>NOT PASSED</strong> &mdash; Sec A 3/5, Sec B 1/5, Sec C 3/5. The real story: Section C, a brand-new topic taught from zero this unit, actually did BEST — the boundary-adjustment habit U42 was built to instil is genuinely landing (Q15 shows Prem drawing 9 dots around a loop to correctly work out a statue count before attempting the harder arrangement math). Section B is what collapsed, and it\'s a computation-scale problem, not a conceptual one: three of its five questions (Q7, Q8, Q10) needed 8!=40,320 computed by hand and were abandoned outright with a literal "?" on the page, while the one question with a smaller base (n=7&rarr;6!=720) was solved cleanly. Q4 is a separate, narrower slip: fully correct long division shown, but the wrong digit was transcribed onto the answer line. &rarr; U43 fixes the arithmetic-execution gap directly, then retests Section B only.',
      status: 'done'
    },
    {
      n: 'M4',
      badge: 'linear-gradient(135deg,#0D47A1,#4A148C)',
      title: 'ASMOPSS-Style Cumulative Review (Units 31–41)',
      tags: [
        { t:'57.5/100 &mdash; Diagnostic benchmark', s:'background:#fff8e1;color:#8d6e00;font-weight:700' },
        { t:'Rounds 1&ndash;2: 15/20 solid', c:'tgreen' },
        { t:'NEW: circular (n−1)! slipping', c:'tred' },
        { t:'r=4 divisor gap CONFIRMED still open', c:'torange' }
      ],
      note: '57.5/100 (Round 1 8/10 &middot; Round 2 7/10 &middot; Round 3 1/5) &mdash; first milestone in the new ASMOPSS-style format. Rounds 1&ndash;2 held up well across 11 units of cumulative review with zero re-teaching. Round 3 is where the signal is: NEW finding &mdash; Q7 &amp; Q13 both used n! instead of (n&minus;1)! for circular arrangements (U40&rsquo;s plain-circular Qs were both correct three days earlier). The r=4 divisor gap from U41 is confirmed still open: Q22 directly stress-tested it and Prem abandoned it after an arithmetic slip. Q21&rsquo;s marking is flagged as ambiguous (page shows a circled "0" but the working matches the key exactly — counted correct here; 51.5/100 either way doesn&rsquo;t change the diagnosis). Cross-checked the same day against the ASMOPSS 2023 past paper (12/25) &mdash; the circular gap and the paper&rsquo;s Q17 fencepost miss turned out to be the same root "boundary adjustment" habit. &rarr; U42.',
      status: 'done'
    },
    {
      n: 41,
      badge: 'linear-gradient(135deg,#00796B,#004D40)',
      title: 'Permutations with Repeats — Targeted Retest (Art of Counting)',
      tags: [
        { t:'13/15 (87%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec A 5/5 + Sec B 5/5 ✦ PERFECT', c:'tgreen' },
        { t:'Sec C 3/5 — new r=4 divisor gap', c:'torange' },
        { t:'One-question-behind pattern CLOSED', c:'tgreen' }
      ],
      note: '13/15 &#10003; <strong>PASSED</strong>. Sec B (the exact skill that scored 0/5 on U40) came back a perfect 5/5 &mdash; the precision top-up lesson (arrangements &ne; unique letters, check-before-you-write habit) fully resolved the one-question-behind answer-shifting pattern. Sec C 3/5: Q14 (TENNESSEE, E&times;4) and Q15 (3-group beads) both missed for the same new reason &mdash; divided by the repeat COUNT instead of its FACTORIAL (r=4 had never been drilled in either lesson). Method and structure were correct throughout; only one substituted value was wrong. &rarr; Milestone M4, with a light stress-test of the r=4 gap folded in.',
      status: 'done'
    },
    {
      n: 40,
      badge: 'linear-gradient(135deg,#4527A0,#00796B)',
      title: 'Chaining Two Clues (Algebra) &amp; Arrangements: Repeats &amp; Circles (Art of Counting)',
      tags: [
        { t:'8/15 (53%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 4/5 + Sec C 4/5 — both pass', c:'tgreen' },
        { t:'Sec B 0/5 — one-question-behind pattern', c:'tred' },
        { t:'&rarr; U41 targeted retest, Sec B only', c:'torange' }
      ],
      note: '8/15 &#10007; <strong>NOT PASSED</strong> &mdash; the rebuilt Chaining lesson (Unit 21 equation method) worked: Sec A 4/5, with the lone miss (Q3) a "wrong variable reported" precision slip, not a chaining failure. Circular arrangements landed well first-exposure at 4/5. Section B (Repeats) is the story: Q7&ndash;Q9 each show the PRECEDING question&rsquo;s correct answer with matching correct working &mdash; the formula was applied right, just recorded one question late, three times running. Q6 (unique-letter count instead of arrangements) may be what triggered it. Drove U41: a targeted Section-B-only retest with a precision-focused top-up lesson, not a full re-teach.',
      status: 'done'
    },
    {
      n: 39,
      badge: 'linear-gradient(135deg,#4527A0,#7E57C2)',
      title: 'Balance Scales: Ratios &amp; Substitution Chains (Algebraic Thinking)',
      tags: [
        { t:'12/15 (80%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec A 5/5 + Sec B 5/5', c:'tgreen' },
        { t:'Sec C 2/5 — chain breaks under pressure', c:'tred' },
        { t:'Q13-15: illegible/incomplete working', c:'torange' }
      ],
      note: '12/15 &#10003; <strong>PASSED</strong> &mdash; Sections A and B a clean 10/10 (cancelling to a ratio, then ratio&rarr;real weight, across ten fruit pairs). Section C splits in two: Q11 &amp; Q12 (Clue 1 given outright, just substitute) both correct, incl. genuine multi-line algebra on Q12. Q13&ndash;Q15 (derive Clue 1 by cancelling FIRST, then chain into a second clue) all came back illegible or incomplete &mdash; the first real test of combining two mastered skills in one question, and it broke down under the old fixed 2-row working space. Directly drove two new standing rules: the U40 chain warm-up, and the 3-empty-row spacing rule.',
      status: 'done'
    },
    {
      n: 38,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Distributing Identical Items (Stars and Bars) &amp; Listing: Three Coins',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Both NEW topics — near-perfect first try', c:'tgreen' },
        { t:'Distribute 6/7 + Listing 7/7', c:'tgreen' },
        { t:'Q12: 2-vs-3-group mix-up', c:'torange' }
      ],
      note: '14/15 &#10003; <strong>PASSED</strong> &mdash; strongest score of the current run, and BOTH topics were brand new (not a retest). Every distributing question (Q1, Q3, Q4, Q5, Q11, Q15) and every 3-variable listing question (Q6&ndash;Q10, Q13, Q14) came back correct, including a coin-set never seen in the lessons (2¢/3¢/5¢, Q14) and the hardest Section C numbers (n=20&rarr;171). Second confirming case for the interactive-visual blueprint (first for a retest at U37, now for genuinely new material). Lone miss Q12: applied the 3-group "choose 2 gaps" formula to a plain 2-group problem (15 sweets, 2 jars), getting 91 instead of 14 &mdash; a "count the groups first" formula-discrimination slip, not a gap in either method.',
      status: 'done'
    },
    {
      n: 37,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Rectangle Counting Retest &amp; Listing: Answer Extraction',
      tags: [
        { t:'12/15 (80%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Interactive-visual redesign WORKED', c:'tgreen' },
        { t:'Listing Sec B 5/5 &#10003;', c:'tgreen' },
        { t:'New: 3-coin listing + squares tally', c:'torange' }
      ],
      note: '12/15 &#10003; <strong>PASSED</strong> &mdash; targeted retest cleared after U36\'s 10/15 fail. Both lessons were rebuilt with click-to-explore interactive visuals (tap a rectangle size to see every spot it fits; live-rebuilding listing tables; toggle grids for order-matters vs not) &mdash; this is the direct before/after evidence for the new coaching rule (see Interactive-Visual Blueprint). Rectangle-counting solid across 4 grid shapes (Q1, Q3, Q4, Q5, Q11); Listing Section B came back a perfect 5/5. Two new, narrower slips: Q2 correct working (3×10=30) but wrote 19 on the line (transcription only); Q13 (first-ever 3-coin listing, he asked to be taught the method) and Q15 (squares-tally miscounted by one category) are both a step harder than anything U36 tested, not repeats of the old gap.',
      status: 'done'
    },
    {
      n: 36,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Figure Counting &amp; Systematic Listing',
      tags: [
        { t:'10/15 (67%) &#10007; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Squares SOLID (Q1, Q3 ✓)', c:'tgreen' },
        { t:'Rectangles — asymmetric grids ✗', c:'tred' },
        { t:'Listing — answer-extraction slips ✗', c:'tred' }
      ],
      note: '10/15 &#10007; <strong>NOT PASSED</strong> — first fail since U31, steepest drop of the ASMOPSS arc (15&rarr;14&rarr;13&rarr;10). Squares are solid (Q1, Q3 both correct) but rectangles broke down on asymmetric/composite grids: Q4 (2×3 grid, gave 19 not 18), Q5 (1×5 strip, gave 13 not 15), Q15 ("NOT squares", gave 48 not 70) — every Section A working column was left BLANK. Two Section B misses were answer-extraction slips, not listing failures: Q6 listed the digit-sum-5 numbers perfectly then wrote the LAST value (50) instead of the COUNT (5); Q9 used a full arrangement (5!=120) instead of the choose-2 pairs method (10) — a skill already locked at U32. Section C (hardest ★★ mix) was his best section, 4/5. → U37 targeted retest: rectangle-counting generalisation + listing answer-extraction, no full unit repeat.',
      status: 'done'
    },
    {
      n: 35,
      badge: 'linear-gradient(135deg,#4527A0,#7E57C2)',
      title: 'Logic &amp; Deduction — Grids &amp; Balance Scales',
      tags: [
        { t:'13/15 (87%) &#10003; PASSED — CLOSED-BOOK', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'"IDK" freeze CLOSED — 0 freezes', c:'tgreen' },
        { t:'Balance scales 5/5 ✦ strength', c:'tgreen' },
        { t:'Q1 careless · Q15 wording', c:'torange' }
      ],
      note: '13/15 &#10003; <strong>PASSED CLOSED-BOOK</strong> — the 2025-paper "IDK" freeze is CLOSED. Built for the two questions Prem froze on (Mastermind grid Q13, balance-scale Q18); on U35 he made a <strong>structured first move on every question</strong> (grids, order columns, balance chains, trade diagrams, see-saw sketches) and wrote <strong>zero "IDK"s</strong>. Balance scales a strength: Sec B 5/5 ✦ + Q13 (transitivity, multi-step trades, see-saw compare). The hard double-negative grid Q11 solved cleanly. Two misses, both old habits not logic: Q1 (easiest grid — gave Yo-Yo not Ball, a rushed first-question slip) and Q15 (5 balls — right concept "the unweighed ball is heavier" but answered "the middle" instead of "the one left off the scale"). → U36 figure counting + systematic listing.',
      status: 'done'
    },
    {
      n: 34,
      badge: 'linear-gradient(135deg,#00695C,#00897B)',
      title: 'Number Theory — Remainders &amp; Digit Problems',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED — CLOSED-BOOK', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Remainders 7/7 across the test', c:'tgreen' },
        { t:'NT cluster CLOSED (U33+U34)', c:'tgreen' },
        { t:'Q13: range/completeness slip', c:'torange' }
      ],
      note: '14/15 &#10003; <strong>PASSED CLOSED-BOOK</strong> — number-theory cluster now closed across two units (U33 15/15 + U34 14/15). <strong>Remainders 7/7 across the whole test</strong> (Sec A 5/5 + Q11 + Q15), every two-clue puzzle by systematic listing — the exact 2025 Q21 gap (he had 64, answer 16) closed. Digit sums 5/5. Only miss Q13 "how many from 1–50 have digit sum 7?": gave 4 (16,25,34,43), <strong>missed the single-digit 7</strong> — a range/completeness slip (method was perfect for the 2-digit ones; he started at the tens). Same family as U29 Q13 "list ALL" and the M3 precision misses. One-line habit: "check the FULL range — count single-digit numbers when it starts below 10."',
      status: 'done'
    },
    {
      n: 33,
      badge: 'linear-gradient(135deg,#FFD700,#FFA500)',
      title: 'Number Theory — Factorials &amp; The Last Digit Trick',
      tags: [
        { t:'15/15 (100%) &#127775; PERFECT — CLOSED-BOOK', s:'background:#fffde7;color:#F57F17;font-weight:700' },
        { t:'Sec A 5/5 + B 5/5 + C 5/5', c:'tgreen' },
        { t:'7! &amp; 8! never taught — method mastered', c:'tgreen' },
        { t:'Highest-return ASMOPSS gap CLOSED', c:'tgreen' }
      ],
      note: '15/15 &#127775; <strong>PERFECT, CLOSED-BOOK</strong> — first perfect of the ASMOPSS arc, and the biggest 2025-paper gap (factorials Q22, last-digits Q11) is now CLOSED. <strong>Sec A used 7! and 8!, never taught</strong> (lessons stopped at 6!) — he computed them from the rule (8!=8×5040=40320), proving METHOD not memorisation. Sec B 5/5 incl. the ×0→0 trap and 9³; Sec C 5/5 incl. power-cycles (2,4,8,6 / 4,6) and the three-term 6!+5!−4!. Watch-point (light): self-corrected 3 +/− wobbles in multi-term factorials (Q5, Q12, Q14) — finals all right, but reading the exact operation under time is the standing habit to drill.',
      status: 'done'
    },
    {
      n: 32,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Counting — The Two Moves (Multiply &amp; Pairs) · simplified re-do',
      tags: [
        { t:'14/15 (93%) &#10003; PASSED — CLOSED-BOOK', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec A 5/5 + Sec B 5/5', c:'tgreen' },
        { t:'Overload fixed', c:'tgreen' }
      ],
      note: '14/15 &#10003; <strong>PASSED CLOSED-BOOK</strong> — big jump from the open-book U31. The simplified "one decision (does order matter?) + 2 moves" approach fixed the overload, validating the fresh/one-idea-at-a-time ground rule. Sec A 5/5 (incl. Q4 1st&2nd=12, the over-multiply type), Sec B 5/5 (pairs halved right). Only miss: Q11 (1st&2nd of 6 — worked out 30, then wrongly halved to 15). One tiny reminder fixes it. Counting core = his.',
      status: 'done'
    },
    {
      n: 31,
      badge: 'linear-gradient(135deg,#FBC02D,#F9A825)',
      title: 'Art of Counting II &middot; Pairs, Disguises &amp; Figures (ASMOPSS prep)',
      tags: [
        { t:'13/15 — OPEN-BOOK (2nd round)', s:'background:#fff8e1;color:#8d6e00;font-weight:700' },
        { t:'1st round: confused A&amp;B', c:'torange' },
        { t:'"too many concepts"', c:'torange' }
      ],
      note: '13/15 but <strong>2nd attempt with lessons OPEN</strong> — not a clean measure. 1st (closed-book) round: confused on Sec A &amp; B; Prem said "too many concepts to remember." The 2 lessons carried ~8 moves at once → overload. Even open-book, 2 misses were wrong-move (Q4 60≠30 over-multiplied; Q14 36≠32 over-applied ÷2). Good news within it: lines/games/diagonals ÷2 came right (incl. self-correcting "I forgot ÷2"). Fix: U32 re-does counting with ONE decision + 2 moves only, from zero.',
      status: 'done'
    },
    {
      n: 'M3',
      badge: 'linear-gradient(135deg,#4527A0,#7C3AED)',
      title: 'Milestone 03 &middot; Units 21–30 (ISA + Kangaroo)',
      tags: [
        { t:'14/20 (70%)', s:'background:#f3e9ff;color:#4527A0;font-weight:700' },
        { t:'ISA 10/15', c:'torange' },
        { t:'<strong>Kangaroo 4/5 ✦ Applied strength</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' }
      ],
      note: 'M3 = 14/20. <strong>Kangaroo 4/5 — applied reasoning is now a confirmed strength</strong>: reverse handshakes (old M2 gap solved), units-digit cycle, snail/rate, counting squares all ✓; only Q19 ✗ (gave 33, not the smallest 13). ISA 10/15 dipped on careless + retention slips under a long mixed paper: Q4 two-term blank, Q5 which-piece (gave border), Q6 cost arithmetic, Q11 ÷6 (said No), Q12 not-smallest. Concepts hold in units; precision/retention slip under mixed pressure — exactly what ASMOPSS timed practice hardens.',
      status: 'done'
    },
    {
      n: 30,
      badge: 'linear-gradient(135deg,#6A1B9A,#1565C0)',
      title: 'Art of Counting &middot; Sequences: Two-Term Novel Pairs',
      tags: [
        { t:'11/15 (73%) &#10145; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'<strong>Sec C 5/5 &mdash; Sequences CLOSED</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Art of Counting 6/10', c:'torange' }
      ],
      note: '11/15 &mdash; below bar, but <strong>Section C closes the last arc gap: sequences two-term NOVEL pairs 5/5</strong> (was 0/3 at U25), each coefficient derived fresh with T<sub>p</sub>=a+(p&minus;1)d. Art of Counting (new) 6/10: the &divide;2-for-pairs is unstable in disguise &mdash; halved for "handshakes"/"pair" (Q6, Q10 &#10003;) but not "lines"/"games" (Q7, Q8 &#10007;); diagonals (Q9) and repeats-multiply (Q2) slipped. Lui: proceed to M3, develop Art of Counting in cycle 4 (U31+).',
      status: 'done'
    },
    {
      n: 29,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Divisibility Rules &middot; Divisibility in Problems',
      tags: [
        { t:'12/15 (80%) &#10003; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'<strong>Sec A 5/5 + Sec B 5/5</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Divisibility 12/13 &#10003;', c:'tgreen' },
        { t:'Sec C: 2 blank maintenance Qs', c:'torange' }
      ],
      note: '12/15 (80%) &#10003; PASSED. <strong>Divisibility mastered in one unit</strong> &mdash; A 5/5, B 5/5, plus Q11 &amp; Q12 = 12/13 on pure divisibility. Both lessons worked. The Sec C drop is the two off-topic maintenance Qs (Q14 Path &amp; Frame, Q15 even-count): Prem left both BLANK and wrote "is this the right topic?" &mdash; he can do them, he just didn&rsquo;t think they belonged. <strong>Rule set (Lui): unit tests now 100% on their own lessons, no maintenance/review &mdash; retention only at milestones.</strong> Lone real gap: Q13 "list ALL" completeness (gave 0,4,8; missed 2,6).',
      status: 'done'
    },
    {
      n: 28,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Path &amp; Frame Final Re-test &middot; Consecutive Even Counts',
      tags: [
        { t:'13/15 (87%) &#11014; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Sec A 4/5 &#10003; GATE CLEARED', c:'tgreen' },
        { t:'<strong>Sec B 5/5 even-count</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Path &amp; Frame CLOSED &#10003;', c:'tgreen' }
      ],
      note: '13/15 (87%) &#10003; PASSED &mdash; first pass since U25. <strong>Path &amp; Frame CLOSED</strong>: Sec A 4/5, gate cleared on the 3rd attempt. Which-piece fixed (Q3 ring correct; Q2 took the middle). <strong>Even-count n-method MASTERED 6/6</strong> (Sec B 5/5 + Q12) &mdash; from 0/2 at U27 in one lesson. The two misses are careless only: Q2 subtracted 6 not 4 (2&times;width slip), Q14 cost &times;price multiply slipped. &rarr; U29 new topic (Divisibility) with light maintenance + desk checklist.',
      status: 'done'
    },
    {
      n: 27,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Path &amp; Frame Re-test &middot; Consecutive Integers',
      tags: [
        { t:'11/15 (73%) &#10145; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 3/5 &#10007; (which-piece + cost)', c:'torange' },
        { t:'Direction FIXED &#10003;', c:'tgreen' },
        { t:'Odd-count middle trick 7/7 &#10003;', c:'tgreen' }
      ],
      note: 'U27: 11/15. Sec A Path &amp; Frame 3/5 &mdash; gate still open, BUT direction concept now fixed (every shrink correct; Q5 inside+cost perfect). The two A-misses changed: Q3 gave the border when asked for the carpet (right maths, wrong piece), Q4 cost arithmetic (204&times;180 not 276&times;150). Consecutive: odd-count middle trick LOCKED 7/7 incl. all compounds; both misses (Q8 "I still don&rsquo;t know", Q13 listing) are the even-count four-number method. &rarr; U28 closes which-piece + even-count.',
      status: 'done'
    },
    {
      n: 26,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Consolidation &middot; Path &amp; Frame &middot; SimEq &middot; Ratio Transfer',
      tags: [
        { t:'11/15 (73%) &#10145; NOT PASSED', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 3/5 &#10007; (below 4/5)', c:'torange' },
        { t:'Sec B 4/5 &#10003;', c:'tgreen' },
        { t:'Sec C 4/5 &#10003;', c:'tgreen' }
      ],
      note: 'U26: 11/15 &mdash; Section A (Path &amp; Frame) 3/5 fails the 4/5 per-section bar; B (SimEq) and C (Ratio Transfer) both 4/5 &#10003;. Every standard-form Q correct; the 4 misses are all extra-step / direction-flip variants: Q4 border INSIDE (subtract), Q5 cost extension, Q10 multiply-first SimEq (apple blank), Q14 addition ratio (blank). Big win: SimEq (M2 Q7 blank) &amp; Ratio Transfer (M2 Q12 blank) both closed &mdash; 4/5 each in fresh contexts. Path &amp; Frame direction is the lone holdout &rarr; U27 Section A re-test.',
      status: 'done'
    },
    {
      n: 25,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Sequences &middot; +1 Rule Lock &middot; Two-Term Harder',
      tags: [
        { t:'12/15 (80%) &#11014; PASSED', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'<strong>Sec B 5/5 PERFECT</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Find n 3/3 &#10003;', c:'tgreen' },
        { t:'Back-calc fixed &#10003;', c:'tgreen' },
        { t:'Q12 Q13 novel pairs &#10007;', c:'torange' }
      ],
      note: '12/15 (80%) &#127775; PASSED &mdash; sequences arc closed (7&rarr;8&rarr;9&rarr;12). Sec B 5/5: Find n 3/3 with +1 rule, Q9 trap avoided, Q10 &#10003;. Back-calc T&#8321; fixed (Q3+Q14). Zero listing &mdash; first time ever. Misses: Q5 (no working), Q12/Q13 (novel two-term pairs T&#8323;+T&#8326;, T&#8324;+T&#8327;; trained T&#8323;+T&#8325; 2/2 &#10003;). Pocket Map credited. Daily coefficient drills + M3 re-check.',
      status: 'done'
    },
    {
      n: 24,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Sequences &middot; Gap-Thinking Method &middot; Two-Term',
      tags: [
        { t:'9/15 (60%) &#10145;', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 4/5', c:'torange' },
        { t:'<strong>Q10 Find n &#10003; BREAKTHROUGH</strong>', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Q11 off-by-1 &#10007;', c:'torange' },
        { t:'Q13 Q14 Q15 &#10007;', c:'torange' }
      ],
      note: '9/15 (60%) &mdash; Sec A 4/5 (Q3 decreasing slip). <strong>Q10 &#10003; BREAKTHROUGH</strong>: first correct Find n in 3 attempts &mdash; Gap Method (75&minus;3)&divide;6+1=13 &#10003;. Q11 &#10007; forgot +1 (got T&#8321;&#8326; not T&#8321;&#8327;). Q9 &#10007; inequality off-by-one. Q12 &#10003; simple two-term (a=15). Q13 &#10007; T&#8323;+T&#8326; wrong coefficient. Q14 &#10007; used a+4d not a+3d. Q15 &#10007; &ldquo;Idk a??? why&rdquo;. Formula still not written. U25 continues sequences.',
      status: 'done'
    },
    {
      n: 23,
      badge: 'linear-gradient(135deg,#EF5350,#C62828)',
      title: 'Sequences Formula &middot; All Question Types',
      tags: [
        { t:'8/15 (53%) &#10145;', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 4/5', c:'tgreen' },
        { t:'Q10 Q11 blank &#10007;', c:'torange' },
        { t:'Gap method &#10003;', c:'tgreen' }
      ],
      note: '8/15 (53%) &mdash; Sec A 4/5: Q4 counting error (123 not 113). Sec B: Q6 Q7 Q8 Q9 &#10003; (gap method types solid). Q10 Q11 blank (find n: &ldquo;don&rsquo;t understand formula!!!&rdquo; self-note). Q12 &#10007; wrong setup. Q13 Q14 Q15 blank. U24 uses gap-thinking approach (Distance&divide;d+1) bridging from Prem&rsquo;s strength.',
      status: 'done'
    },
    {
      n: 22,
      badge: 'linear-gradient(135deg,#EF5350,#B71C1C)',
      title: 'Sequences Formula &middot; Deep Drill',
      tags: [
        { t:'7/15 (47%) &#10007;', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'Sec A 5/5 &#10003;', c:'tgreen' },
        { t:'Find n blank &#10007;', c:'torange' },
        { t:'Two-term listing &#10007;', c:'torange' }
      ],
      note: '7/15 (47%) — Sec A 5/5 direct formula solid. Sec B: Q8 Q9 inequality &#10003;. Q6 Q7 Q13 T&#8321; miscalc (jump-count error). Q10 Q11 blank — find n concept never seen. Q12 Q15 listing fallback — two-term algebra not known. Q14 inequality from given term wrong. U23 targets all gaps.',
      status: 'done'
    },
    {
      n: 21,
      badge: 'linear-gradient(135deg,#FFD700,#FFA500)',
      title: 'Equation Solving &middot; Variables on Both Sides',
      tags: [
        { t:'15/15 &#127775; PERFECT', s:'background:#fffde7;color:#F57F17;font-weight:700' },
        { t:'Sec A 5/5 &#10003;', c:'tgreen' },
        { t:'Sec B 10/10 &#10003;', c:'tgreen' },
        { t:'Full method shown &#10003;', c:'tgreen' }
      ],
      note: '15/15 &#127775; PERFECT &mdash; first perfect on a fundamental gap unit. Sec A 5/5: bracket expansion correct (Q4 2n+12=26 &#10003;, Q5 5(n&minus;1)=20 &#10003;). Sec B 10/10: all variables-on-both-sides solved with full working &mdash; n-terms left, numbers right, divide. Q15 &#9733;&#9733; (bracket+both-sides): 5n&minus;15=3n+13 &rarr; 2n=28 &#10003;. Genuine method, not guessing. Mastery standard: PASSED.',
      status: 'done'
    },
    {
      n: 'M2',
      badge: 'linear-gradient(135deg,#311B92,#512DA8)',
      title: 'Milestone 02 &mdash; Cumulative Review Units 11&ndash;20',
      tags: [
        { t:'12/15 ISA &#127775;', c:'tgreen' },
        { t:'Kangaroo 4/5 &#127775; BREAKTHROUGH', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Q2 Frame &#10007;', c:'torange' },
        { t:'Q7 SimEq blank &#10007;', c:'torange' },
        { t:'Q12 Ratio Transfer blank &#10007;', c:'torange' }
      ],
      note: 'Milestone 02 &mdash; Units 11&ndash;20. ISA 12/15 (80%): strengths HCF/LCM, Sequences, Bar Model, Angles. Gaps: Path&amp;Frame direction re-emerged (Q2), SimEq skipped (Q7), Ratio Transfer blank (Q12). Kangaroo 4/5 &#127775; &mdash; Applied Problems radar breakthrough: bumped to 72. Q17 handshakes &#10007; used factorials not C(n,2). Applied Problems: 4/5 threshold crossed. U21: equation solving both sides.',
      status: 'done'
    },
    {
      n: 20,
      badge: 'linear-gradient(135deg,#1565C0,#0D47A1)',
      title: 'Vertically Opposite Angles &middot; Advanced Angle Algebra',
      tags: [
        { t:'11/15 &#10145;', c:'torange' },
        { t:'Basic Angles 10/10 &#10003;', c:'tgreen' },
        { t:'Q13 Q14 Q15 blank &#10007;', s:'background:#fff5f5;color:#c53030' }
      ],
      note: 'Sec A 5/5: vert-opp rule firing (Q2 &#10003; 63/117 both pairs). Sec B: Q6&ndash;Q8 &#10003; Q10&ndash;Q11 &#10003;. Q9 &#10007; supplementary pair wrong (42&#176; not 132&#176;). Q12 &#10007; arithmetic slip (118&#176; not 108&#176;, working correct). Q13 Q14 Q15 blank &mdash; all require variables on both sides of equation. Core algebraic gap confirmed. U21: equation solving fundamentals.',
      status: 'done'
    },
    {
      n: 19,
      badge: 'linear-gradient(135deg,#E65100,#F57C00)',
      title: 'Sequences Final &middot; Angles',
      tags: [
        { t:'11/15 &#10145;', c:'torange' },
        { t:'Sequences 5/5 &#127775;', c:'tgreen' },
        { t:'Angles 6/10', c:'torange' },
        { t:'Q9 Q13 Q14 Q15 blank &#10007;', s:'background:#fff5f5;color:#c53030' }
      ],
      note: 'Sec A Sequences 5/5 &#127775; PERFECT &mdash; all 3 U18 gaps closed (inequality rounding &#10003;, two-conditions &#10003;, jump-count &#10003;). Sec B Angles debut: Q6&ndash;Q8 &#10003;, Q10&ndash;Q12 &#10003;. Q9 blank (vert-opp basic &mdash; rule not firing). Q13 blank (vert-opp + algebra). Q14 started but abandoned (quad algebra, setup visible). Q15 blank (isosceles + algebra). U20: vert-opp drill + advanced angle algebra.',
      status: 'done'
    },
    {
      n: 18,
      badge: 'linear-gradient(135deg,#E65100,#F57C00)',
      title: 'Sequences Jump Drill &middot; Ratio Advanced (Before &amp; After)',
      tags: [
        { t:'11/15 &#11014;', c:'torange' },
        { t:'Sequences 3/5', c:'torange' },
        { t:'Seq Challenge 3/5', c:'torange' },
        { t:'Ratio Advanced 5/5 &#127775;', c:'tgreen' }
      ],
      note: 'Sec A 3/5: Q4 jump-count error (divided by 5 pos instead of 4 gaps). Q5 off-by-one on inequality rounding (n&gt;8.5 &rarr; rounded to 8 not 9). Sec B 3/5: Q6 arithmetic slip on T&#8322;&#8320; (method correct, d correct). Q10 blank &mdash; two-conditions 2a+36=54 type not attempted. Sec C Ratio Advanced 5/5 &#127775; PERFECT &mdash; complete turnaround from U17 Q15 blank: ages &#10003;, transfer &#10003; (Q15). Ratio fully mastered. U19: inequality rounding + two-conditions + Angles debut.',
      status: 'done'
    },
    {
      n: 17,
      badge: 'linear-gradient(135deg,#1565C0,#0D47A1)',
      title: 'Sequences Formula &middot; Ratio &amp; Proportion',
      tags: [
        { t:'10/15 &#11015;', c:'torange' },
        { t:'Sequences 4/5', c:'torange' },
        { t:'Mixed 3/5', c:'torange' },
        { t:'Ratio 3/5', c:'torange' }
      ],
      note: 'New topic dip (expected). Sequences: formula still not used under pressure; Q5 &#10007; jump-count error (&#247;2 not &#247;3); Q6 &#10007; listed 16 steps and got 99 (correct 105) &mdash; exactly why formula matters. Ratio debut solid: Q9&ndash;Q14 all correct including Type C give-and-equal and remove-items. Q15&#9733;&#9733; ages ratio-change left blank. U18: jump-drill + ratio-change ages.',
      status: 'done'
    },
    {
      n: 16,
      badge: 'linear-gradient(135deg,#FFD700,#FFA500)',
      title: 'Bar Model Algebra &middot; SimEq Two-Variable &middot; Sequences',
      tags: [
        { t:'15/15 &#127775;', c:'tgreen' },
        { t:'Bar Model 5/5 &#127775;', c:'tgreen' },
        { t:'SimEq 5/5 &#127775;', c:'tpurple' },
        { t:'Sequences 5/5 &#9888;', c:'torange' }
      ],
      note: '3rd perfect score in programme. Sec A: bar model word problems 5/5, multi-condition algebra &#10003;. Sec B: SimEq equation method confirmed solid &mdash; all 5 by bracket expansion, no guessing. Sec C: 5/5 &#10003; BUT all solved by listing terms manually, not using formula. Prem left note to coach: &ldquo;Don&rsquo;t understand the formula, so I just list it down.&rdquo; U17 Lesson 1 = formula rebuild.',
      status: 'done'
    },
    {
      n: 15,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Geometry: Frame Trap &middot; Art of Counting: Kangaroo Count &middot; Number Theory: HCF Three-Item',
      tags: [
        { t:'15/15 &#127775; PERFECT', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Frame Trap 5/5 &#10003;', c:'tgreen' },
        { t:'Kangaroo 5/5 &#10003;', c:'tgreen' },
        { t:'HCF Three-Item 5/5 &#10003;', c:'tgreen' }
      ],
      note: '2nd perfect score &mdash; first since U10. Sec A Frame Trap 5/5: 4-consecutive-miss streak broken. Frame-given-outer variant locked after dedicated visual lesson. Q5&#9733;&#9733; correct (832 cm&sup2;; minor slip 836 self-corrected). Sec B Kangaroo Count 5/5: units digit period-4 cycle &#10003;. Staircase Fibonacci &#10003; (M1 Q19 6! error resolved). Consecutive integers &#10003;. Sec C HCF Three-Item 5/5: Q11&ndash;Q14 &#10003;. Q15&#9733;&#9733; &#10003; &mdash; U14 Q9&#9733; abandoned blank fully resolved.',
      status: 'done'
    },
    {
      n: 14,
      badge: 'linear-gradient(135deg,#004D40,#00695C)',
      title: 'Geometry: Path &amp; Frame Visual Method &middot; HCF Applied &middot; SimEq Extended',
      tags: [
        { t:'13/15 &#11014;', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Path&amp;Frame 4/5 &#10003;', c:'tgreen' },
        { t:'Q3 frame &#10007; (3rd)', c:'torange' },
        { t:'HCF 4/5 &#10003;', c:'tgreen' },
        { t:'SimEq 5/5 &#127775;', c:'tgreen' }
      ],
      note: 'Visual draw-first method: PathFrame jumped 1/5&#8594;4/5. Q3 frame still wrong &mdash; outer/inner trap persists for 3rd unit: given outer 40&times;28 cm, 4 cm border, student added outward (correct: outer 1120, inner 640, frame=480). Q6 HCF rope blank (36 m+48 m, HCF=12 m) &mdash; likely attention skip, all other HCF correct. SimEq Extended 5/5 PERFECT including Q15&#9733;&#9733; three-person problem (Ben=40).',
      status: 'done'
    },
    {
      n: 13,
      badge: 'linear-gradient(135deg,#006064,#00838F)',
      title: 'Geometry: Path &amp; Frame Intensive &middot; LCM Scheduling &middot; Simultaneous Equations Intro',
      tags: [
        { t:'9/15 &#11015;', s:'background:#fff3cd;color:#856404;font-weight:700' },
        { t:'Path&amp;Frame 1/5 &#10007;', s:'background:#fff5f5;color:#c53030;font-weight:700' },
        { t:'LCM 4/5 &#10003;', c:'tgreen' },
        { t:'SimEq 4/5 &#10003;', c:'tgreen' }
      ],
      note: 'Path &amp; Frame still 1/5 despite intensive drill: Q1 inner path wrong formula chain (got 372, correct 153). Q3 reversed outer/inner &mdash; treated given outer dims 26&times;20 as inner, added border to get 312 (correct 240). Q4 used &times;3 not &times;2 &mdash; subtracted 3m three times instead of twice, got (20&minus;9)&sup2;=121 (correct path=204). Q5 blank. Only Q2 outer concrete correct. LCM scheduling solid 4/5 &mdash; Q7 only miss: three-bus LCM gave 1400 (2 PM) instead of 8:00 AM. SimEq debut strong 4/5 &mdash; Q13 only miss: gave notebook price $2.60 instead of book $6.60.',
      status: 'done'
    },
    {
      n: 12,
      badge: 'linear-gradient(135deg,#1565C0,#0D47A1)',
      title: 'HCF &amp; LCM &middot; Path &amp; Frame Problems &middot; Multi-Step Word Problems',
      tags: [
        { t:'10/15', s:'background:#fff3cd;color:#856404;font-weight:700' },
        { t:'HCF&amp;LCM 4/5', c:'tgreen' },
        { t:'Path formula 2/5 &#10007;', c:'torange' },
        { t:'Q4 blank &#10007;', c:'torange' },
        { t:'Q15 blank &#10007;', c:'torange' }
      ],
      note: 'Path formula still misfiring: Q6 inner area &#10007; (subtracted width once per side &rarr; 21 instead of 72), Q7 inside path &#10007; (used outside formula &rarr; 46 instead of 68), Q9 outside path &#10007; (added width once &rarr; 126 instead of 270). Q10&#9733; outside path &#10003; (750 &#10003;). Two blanks: Q4 HCF word problem and Q15&#9733;&#9733; ratio+cost. HCF&amp;LCM pure computation solid (Q1&ndash;Q3 &#10003;, Q5 LCM buses &#10003;). Sec C structured multi-step strong: Q11&ndash;Q14 all &#10003; including Q14&#9733; fraction remaining.',
      status: 'done'
    },
    {
      n: 11,
      badge: 'linear-gradient(135deg,#00838F,#006064)',
      title: 'Geometry: Perimeter &amp; Area &middot; Both-Ends All Types &middot; Patterns &amp; Sequences',
      tags: [
        { t:'13/15', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Both-Ends 5/5 &#10003;', c:'tgreen' },
        { t:'Patterns 4/5', c:'tgreen' },
        { t:'Q14 find-1st-term &#10007;', c:'torange' },
        { t:'Q5 outside path &#10007;', c:'torange' }
      ],
      note: 'Both-Ends all types locked: Q7 either-end &#10003; (was M1 miss &mdash; now automatic). Q10 2&times;7!=10&thinsp;080 &#10003; (full 7! computed). Patterns 4/5: Q11&ndash;Q13 &#10003;, Q15&#9733; &#10003;. Q14&#10007; find 1st term: wrote 2 &mdash; T&#8321;=41&minus;5&times;8=1 (subtracted from 42 not 41). Geometry 4/5: Q1&ndash;Q4 all clean. Q5&#9733; outside path &#10007; &mdash; used 32&times;22=704 instead of 34&times;24=816 (added path width once per side only). Rule to cement: outside path &rarr; each dimension gets +2&times;path width.',
      status: 'done'
    },
    {
      n: 'M1',
      badge: 'linear-gradient(135deg,#4527A0,#7C3AED)',
      title: 'Milestone Test 1 &middot; Units 1&ndash;10 Comprehensive Review',
      tags: [
        { t:'14/15 ISA &#9733;', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Q7 slip (Both-Ends &times;2)', c:'torange' },
        { t:'2/5 Kangaroo', s:'background:#EDE7F6;color:#4527A0' },
        { t:'Applied: developing', s:'background:#EDE7F6;color:#4527A0' }
      ],
      note: 'ISA 14/15: Sec A 5/5 &#10003; (prime fact solid, trigger firing every Q), Sec C 5/5 &#10003; (Q15&#9733; $280 &#10003;). Sec B 4/5 &mdash; Q7 &#10007; Both-Ends 1-person: wrote 4!=24, forgot &times;2 (same regression from U8; got it right 3&times; in U10). Kangaroo 2/5: Q16 &#10003; (digit puzzle, verified 74&minus;47=27), Q17 &#10003; (grid squares, drew and counted). Q18 &#10007; blank (tried listing 16&ndash;20=90, no algebraic shortcut). Q19 &#10007; used 6! (staircase paths &#8800; permutation). Q20 &#10007; blank (units digit cycle not known).',
      status: 'done'
    },
    {
      n: 10,
      badge: 'linear-gradient(135deg,#43e97b,#667eea)',
      title: 'Prime Fact Recipe &middot; Both-Ends Fixed &middot; Fraction Direction Two-Step',
      tags: [
        { t:'15/15 &#127775; PERFECT', s:'background:#f0fff4;color:#276749;font-weight:700' },
        { t:'Prime Fact 5/5 &#10003;', c:'tgreen' },
        { t:'Both-Ends 5/5 &#10003;', c:'tgreen' },
        { t:'Fraction Dir 5/5 &#10003;', c:'tgreen' }
      ],
      note: 'First perfect score. Sec A: 5/5 &mdash; prime fact trigger finally fired after 5 blank units; factor trees drawn on every Q. Sec B: 5/5 &mdash; &times;2 swap rule applied on all both-ends formats including fixed ends (Q8, Q9, Q10). Sec C: 5/5 &mdash; Q12 two-step fraction correct (was wrong in U9). Q15 &#9733; hard two-step correct (kept 1/2, 112&times;2=224).',
      status: 'done'
    },
    {
      n: 9,
      badge: 'linear-gradient(135deg,#9B59B6,#6C3483)',
      title: 'Pre-Scan Protocol &middot; Ratio Basics &middot; Fraction Direction &amp; Both-Ends',
      tags: [
        { t:'8/15 &#11015;', c:'torange' },
        { t:'Prime Fact 1/5 &#128683;', s:'background:#fff5f5;color:#c53030' },
        { t:'Ratio 4/5 &#11014;', c:'tgreen' },
        { t:'Mixed 3/5', c:'torange' }
      ],
      note: 'Sec A: 1/5 &mdash; Q1/Q2/Q4/Q5 blank (trigger still not firing, 5th unit, pre-scan box on page &mdash; ignored). Q3 &#10003; (factor count 16). Sec B: 4/5 &mdash; Ratio first exposure strong. Q8 wrong = slip (halved 1-part twice). Sec C: 3/5 &mdash; Q11 &#10003; fraction dir. Q12 &#10007; two-step fraction (96 wrong, correct 56). Q13 &#10003; both-ends either. Q14 &#10007; both-ends fixed (forgot &times;2). Q15 &#10003; work-backwards.',
      status: 'done'
    },
    {
      n: 8,
      badge: 'linear-gradient(135deg,#f6993f,#f59e0b)',
      title: 'Prime Fact Reflex &middot; Factor Enumeration &middot; Double-Constraint Perms',
      tags: [
        { t:'9/15 &#11015;', c:'torange' },
        { t:'Prime Fact 0/5 &#128683;', s:'background:#fff5f5;color:#c53030' },
        { t:'Perms 4/5', c:'tpurple' },
        { t:'Algebra 3/5', c:'torange' }
      ],
      note: 'Sec A: 2/5 &mdash; Q1 blank (trigger still not firing, 4th unit). Q2/Q3 blank. Q4/Q5 correct (factor pairs + enumeration FIXED). Sec B: 4/5 &mdash; Q7 wrong (both-ends logic + 6! missed). Sec C: 3/5 &mdash; Q13 fraction reversal (&frac23; gap), Q14 blank (ratio not taught).',
      status: 'done'
    },
    {
      n: 7,
      badge: 'linear-gradient(135deg,#667eea,#764ba2)',
      title: 'Prime Factorisation Standalone &middot; Fix &amp; Remove &middot; Algebra',
      tags: [
        { t:'10/15 &#11015;', c:'torange' },
        { t:'Prime Fact 1/5', s:'background:#fff0f0;color:#c53030' },
        { t:'Fix&amp;Remove 4/5', c:'tpurple' },
        { t:'Algebra 5/5 &#127775;', c:'tpurple' }
      ],
      note: 'Q1/Q2/Q3 blank (trigger not firing). Q4 correct (84 &#10003;). Q5 incomplete (missed factor 40). Fix &amp; Remove 4/5. Algebra 5/5 perfect.',
      status: 'done'
    },
    {
      n: 6,
      badge: 'linear-gradient(135deg,#43e97b,#38f9d7)',
      title: 'Partial Permutations &middot; Prime Factorisation &middot; Algebra',
      tags: [
        { t:'12/15 &#11014;', c:'tgreen' },
        { t:'Partial Perms 4/5', c:'tpurple' },
        { t:'Prime Fact 3/5', c:'torange' },
        { t:'Algebra 5/5 &#127775;', c:'tpurple' }
      ],
      note: 'Partial perms fixed (2/5&#8594;4/5). Factor tree trigger gap persists (Q6/Q7 blank, Q8&ndash;Q10 correct). All 3 challenge Qs correct.',
      status: 'done'
    },
    {
      n: 5,
      badge: 'linear-gradient(135deg,#f6993f,#fdcb6e)',
      title: 'Factorials &amp; Permutations &middot; LCM &middot; Algebraic Thinking',
      tags: [
        { t:'9/15', c:'torange' },
        { t:'Factorial 2/5', s:'background:#fff5f5;color:#c53030' },
        { t:'LCM 3/5', c:'torange' },
        { t:'Algebra 4/5', c:'tgreen' }
      ],
      note: 'Partial permutations not grasped &mdash; full n! on all Qs. Q7 &amp; Q8 blank.',
      status: 'done'
    },
    {
      n: 4,
      badge: '#667eea',
      title: 'Counting (positions fix) &middot; Algebra (work backwards) &middot; Fractions',
      tags: [
        { t:'14/15 &#127775;', c:'tpurple' },
        { t:'Algebra 5/5', c:'tpurple' },
        { t:'Arith 5/5', c:'tgreen' }
      ],
      note: 'Q5 miss = direct bridge to factorial (3&times;2&times;1)',
      status: 'done'
    },
    {
      n: 3,
      badge: '#f6993f',
      title: 'Algebra &middot; Arithmetic &middot; Counting (deeper)',
      tags: [
        { t:'9/15', c:'torange' },
        { t:'Arith: 0 slips', c:'tgreen' },
        { t:'Counting: 1/5', s:'background:#fff5f5;color:#c53030' }
      ],
      note: 'Counting drop = positions vs options misconception (fixed in U4)',
      status: 'done'
    },
    {
      n: 2,
      badge: '#43e97b',
      title: 'Algebra &middot; Arithmetic &middot; Counting',
      tags: [
        { t:'12/15 &#11014;', c:'tgreen' },
        { t:'Algebra 5/5 &#127775;', c:'tpurple' }
      ],
      note: 'Keyword underlining habit adopted &mdash; Q7 &amp; Q9 both correct',
      status: 'done'
    },
    {
      n: 1,
      badge: '#a0aec0',
      title: 'Counting &middot; Arithmetic &middot; Number Theory',
      tags: [
        { t:'6/15', c:'tgreen' },
        { t:'Both challenges &#10003;', c:'tpurple' }
      ],
      note: 'LCM blank. Factorial not yet known. Strong on challenge logic.',
      status: 'done'
    }
  ],

  // ── Priority gaps (rendered in Overview + Results) ────────────────
  priorityGaps: [
    {
      label:     'Path & Frame — RESOLVED in U28 (CLOSED after 3-test slump)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U28 Sec A 4/5 &mdash; gate cleared. Direction fixed, which-piece fixed (Q3 ring &#10003;; Q2 took the middle), cost shown correct (Q4, Q5). The lone Sec A miss (Q2 384 vs 468) was a 2&times;width slip (subtracted 6 not 4), not conceptual. The three-test Path &amp; Frame wall (M2&rarr;U26&rarr;U27) is down.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Consecutive Integers — RESOLVED (odd + even both locked)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'Odd-count middle trick LOCKED 7/7 (U27, all compounds). Even-count n-method MASTERED 6/6 (U28 Sec B 5/5 + Q12) &mdash; from 0/2 to perfect in one lesson. Whole topic closed.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'Cost-multiply / arithmetic care — MONITOR (careless, not conceptual)',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'Two U28 misses were careless steps inside correct methods: Q14 the &times;price multiply slipped (฿24,500 vs ฿39,600), Q2 the 2&times;width subtraction (&minus;6 not &minus;4). No concept gap. Fix = 60-second desk checklist (area &times; exact price; border width w &rarr; subtract 2w) + 1&ndash;2 maintenance Qs per test, not a lesson.',
      fillClass: 'g2', fillPct: 75
    },
    {
      label:     'Number Theory: Divisibility — STRONG (U29); tidy "list ALL" completeness',
      pill:      'ps', pillText: 'Strong &#10003;',
      score:     'U29: A 5/5, B 5/5, plus Q11 &amp; Q12 = 12/13 on pure divisibility. Rules (2,3,4,5,6,9,10), missing-digit, largest/smallest, "by both" all landed. Only tidy-up: Q13 "list ALL digits" &mdash; gave 0,4,8, missed 2,6 (enumerate every candidate systematically). 5-min drill, not a lesson.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Sequences: Two-Term NOVEL Pairs — RESOLVED at U30 (last arc gap closed)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U30 Section C 5/5 across five all-novel pairs (T&#8322;+T&#8325;, T&#8323;+T&#8327;, T&#8322;+T&#8326;, T&#8324;+T&#8328;, T&#8323;+T&#8326;). Each coefficient derived fresh with T<sub>p</sub>=a+(p&minus;1)d &mdash; no memorised-chunk errors. The gap that opened the sequences arc (0/3 at U25) is closed. M3 confirms.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'Counting core (multiply + pairs ÷2) — RESOLVED at U32 (closed-book)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U32 14/15 PASSED closed-book after the simplified 2-move re-do (was open-book/overloaded at U31). Multiply 5/5, pairs ÷2 5/5. Lone miss Q11: "1st & 2nd of 6" — worked out 30 then wrongly halved to 15. Tiny standing reminder: "1st & 2nd / a row → multiply, never halve". Deferred (later simple unit): diagonals, figure-counting, repeats.',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Number Theory: factorials + last-digits — RESOLVED at U33 (PERFECT, method mastered)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U33 15/15 closed-book — the biggest 2025-paper gap (factorials Q22, last-digits Q11) is closed. <strong>Sec A used 7! &amp; 8!, never taught</strong>, computed from the rule (8!=8×5040=40320) — method, not memorisation. Last-digit trick solid across products, the ×0→0 trap, and power-cycles (2,4,8,6 / 4,6). Watch lightly: reading the exact +/− in multi-term factorials (3 self-corrected wobbles, all finals right).',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'Number Theory: remainders + digit problems — RESOLVED at U34',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U34 14/15 closed-book. <strong>Remainders 7/7 across the test</strong> (the 2025 Q21 gap — he had 64, answer 16 — closed) by the systematic-list method; digit sums 5/5. The number-theory cluster is now closed across two units (U33 15/15 + U34 14/15). Lone slip Q13 (1–50 digit sum 7 → gave 4, missed the single-digit 7): a range/completeness habit, not a method gap.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Logic &amp; Deduction (grids, balance scales) — RESOLVED at U35 (the "IDK" freeze is CLOSED)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U35 13/15 closed-book. The two 2025 freezes (Mastermind grid Q13, balance-scale Q18) are gone: Prem made a <strong>structured first move on every question</strong> and wrote <strong>zero "IDK"s</strong>. Balance scales a strength (Sec B 5/5 ✦ + Q13). Hard double-negative grid Q11 solved cleanly. The 2 misses were old habits, not logic: Q1 rushed-first-question slip, Q15 wording ("the middle" vs "the one off the scale").',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Rectangle-counting (any grid) + Listing answer-extraction — RESOLVED at U37',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U37 12/15 PASSED — the U36 fail is closed. Rectangle-counting solid across 4 different grid shapes (Q1, Q3, Q4, Q5, Q11); listing Section B came back a perfect 5/5. Interactive-visual lessons (tap-to-explore widgets) are credited for the jump — now the standing blueprint for teaching any brand-new concept. Lone repeat-family slip: Q2 had correct working but the wrong number was copied to the answer line (transcription only).',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Three-value listing (e.g. 3 coin denominations) — RESOLVED at U38 (7/7)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U38 Section B + the two Section C listing Qs: 7/7 on 3-variable coin-ways listing, including a coin-set (2¢/3¢/5¢, Q14) never shown in the lessons. The block-by-block table method (sweep the biggest value, solve the leftover with the familiar 2-value method, add every block) fully generalised on first real exposure — the U37 Q13 gap is closed.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'Counting multiple sizes precisely (e.g. squares-by-size tally) — MONITOR',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'U37 Q15: correctly reused the "total &minus; squares" strategy but under-counted the squares tally by one category (39 instead of 40) on a bigger grid with more sizes to track. Not a method gap — a precision habit (tally each size in its own row before adding). Light watch-point, not a full lesson.',
      fillClass: 'g2', fillPct: 65
    },
    {
      label:     'Distributing identical items ("stars and bars") — RESOLVED at U38 (6/7)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'Flagged independently by the ASMOPSS 2024 past-paper diagnostic (Q25: 8 sweets to 6 friends, scored 224 vs correct 21 — a completely different method, consistent with never having seen the topic). U38 L1\'s "stars and gaps" picture (restricted to 2&ndash;3 groups, reusing the choose-2 move) landed 6/7 on first real exposure — Q1, Q2, Q3, Q4, Q5, Q11, Q15 all correct. The one miss (Q12) was a formula-discrimination slip, not a gap in the method — see the new "count the groups first" entry below.',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Chaining two mastered skills in ONE question — RESOLVED at U40 (Sec A 4/5)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U39 Section C had scored 0/3 on deriving-then-chaining. U40 rebuilt the skill as a full standalone lesson around the Unit 21 equation method (sort matching letters to one side, substitute, multiply back) &mdash; Sec A came back 4/5, with Q1, Q2, Q4 (multiply-back), Q5 (hardest chain) all clean. The lone miss (Q3) was a "wrong variable reported" precision slip with fully correct working, not a chaining breakdown. The equation-method rebuild is credited and the chaining gap is closed.',
      fillClass: 'gs', fillPct: 85
    },
    {
      label:     'Permutations with Repeats — "one question behind" tracking slip — RESOLVED at U41 (Sec B 5/5 ✦)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U40 Section B scored 0/5 with a clear pattern: Q7, Q8, Q9 each showed the PRECEDING question&rsquo;s correct value, with working that computed the previous word&rsquo;s factorial correctly, just recorded one question late. A precision top-up lesson (Counting_Lesson_RepeatsPrecisionRetest.html) targeted exactly this via a matching-game habit drill and an interactive "arrangements &ne; unique letters" contrast widget. U41 Section B came back a PERFECT 5/5 &mdash; zero instances of the shift pattern, zero unique-letter confusion. Fully closed.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'Permutations with Repeats — dividing by r instead of r! at r=4 — ACTIVE (confirmed still open at M4; U42 targets it)',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'First flagged at U41 (Q14 TENNESSEE, Q15 9-beads) &mdash; both missed by dividing by the raw repeat COUNT instead of its FACTORIAL (4 instead of 4!=24). M4 Q22 directly stress-tested it again: Prem abandoned the question after an arithmetic slip rather than guess, confirming the gap has NOT closed through informal exposure alone. Every repeat group handled before U41 was r=2 or r=3 (both drilled and memorised); r=4 has never had a dedicated worked example. U42 Lesson 1 fixes this directly with a full r=4 deep-dive (building 4!=24 explicitly next to 2!=2, 3!=6) plus a combined circular+r=4 capstone.',
      fillClass: 'g2', fillPct: 60
    },
    {
      label:     'Hand-computing large factorials (8!, 9!) under pressure — RESOLVED at U43',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U42 Section B collapsed to 1/5 on this exact issue (Q7, Q8, Q10 all literal "?" marks, needing 8!=40,320 by hand). U43\'s staircase lesson ("build UP from the last factorial, never restart from scratch") plus a paced retest (only 1 of 15 questions at n=9/8!-scale) fixed it completely: Sec B and Sec C both came back 5/5, including every 7!/8!-scale question (Q7, Q12, Q13, Q14, Q15). Prem even reused his own staircase values across questions (Q12&rsquo;s 5,040 reused in Q13, Q14, Q15) &mdash; the technique generalised beyond what was explicitly drilled.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     '"Trust your own working" — answer line doesn\'t match own correct working — RESOLVED at U43',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U42 Q4: the long division for 5040÷6 is completely correct on the page (48, remainder 24, 24÷6=4, remainder 0) but the final answer written was 860, not 840 &mdash; a transcription slip, not a division error. U43 folded in an explicit "copy your last working line onto the answer line" checklist step. Q10\'s working shows the habit taking hold and then some &mdash; a self-caught correction (crossed out an initial attempt before writing the final, correct answer) rather than just a passive copy-check.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Circular arrangements — "subtract 1 first" slipping — RESOLVED at U43',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'M4 Q7 &amp; Q13 both used n! instead of (n&minus;1)! for circular arrangements under mixed-review pressure, and the ASMOPSS 2023 paper showed the same root "boundary adjustment" habit in a different topic (Q17, fencepost). U42\'s Lesson 1 addressed it directly, and U43\'s full 15/15 (independently verified) confirms it held under a dedicated retest &mdash; every one of the 15 questions correctly applied (n&minus;1)! before dividing by repeats, with zero n!-instead-of-(n&minus;1)! slips anywhere.',
      fillClass: 'gs', fillPct: 92
    },
    {
      label:     'ASMOPSS 2023 diagnostic (12/25) — word-problem clue extraction &amp; systematic listing RESOLVED (U44/U45, U46); reverse averages RESOLVED (U47+U48); 3D visualization IN PROGRESS (U49 NOT PASSED &rarr; U50 targeted retest)',
      pill:      'p2', pillText: 'In Progress &#9654;',
      score:     'Analysed 14 Jul 2026 alongside M4. Weakest cluster: word-problem clue extraction (Q6, Q9, Q10 &mdash; table-reading, age-chain, discount/profit, 2/6 correct) &rarr; U44 (9.5/15, 63%, NOT PASSED) &rarr; U45 targeted retest of Sec B+C (13/15, 87%, PASSED) &mdash; cluster CLOSED. Systematic listing &amp; constrained counting (ASMOPSS Q19, Q25) &rarr; U46 (13/15, 87%, PASSED) &mdash; CLOSED. Clean untaught content gap: reverse-engineering an average (Q12, blank) &rarr; U47 (11/15, 73%, NOT PASSED, Sec C only) &rarr; U48 targeted retest of Sec C (14/15, 93%, PASSED) &mdash; arc CLOSED. Spatial reasoning is inconsistent in a useful way: cube-filling/footprints are fine but painted-cube classification (edges/faces) broke down &rarr; U49 (11/15, 73%, NOT PASSED: Sec A 4/5, Sec B 5/5 PERFECT, Sec C 2/5) &mdash; Prem directly flagged the cause: "too many solving methods to remember" for the edge/face counts &rarr; U50 targeted retest of Section C only, re-taught with ONE unifying model (corner/edge/face/inside as the 4 physical parts of a box) instead of 4 separate formulas.',
      fillClass: 'g2', fillPct: 74
    },
    {
      label:     '2026 exam prediction — final-week plan built from 2023–2025 real ASMOPSS papers; revised four times as results came in, now U53 with 1–2 days left',
      pill:      'p2', pillText: 'In Progress &#9654;',
      score:     'Analysed 31 Jul 2026. Read all three real ASMOPSS G4 Set-B papers (2023, 2024, 2025) and catalogued all 75 questions by topic. Original plan: U49 3D Visualization, U50 Digit &amp; Symbol Puzzles, U51 Pictogram Clue-Puzzles, U52 Composite Area, U53 Precision Drill, +1 mock test. <strong>Revised 2 Aug</strong> after U49 Sec C NOT PASSED: U50 became a targeted Painted Cube retest. <strong>Revised 6 Aug</strong> after U50\'s retest also NOT PASSED (plus a confidence issue) and Lui requested diagnostic Milestone M5: U51 combined both remaining puzzle topics into one final exam-prep unit, with nothing planned after it. <strong>Revised again 7 Aug</strong> after U51 also came back NOT PASSED (7/15, plus a new frustration signal at Q9): Lui chose to proceed with U52 anyway, a meta-skill lesson (two-skill capstones) built off M4/M5\'s Round-3 finding. <strong>Revised a fourth time, still 7 Aug</strong>, after U52 (9/15, improved but NOT PASSED) and after Lui revealed U51&ndash;U52 were both open-book and that Prem found the procedures too long: U53 abandons the "full new procedure" format entirely in favour of two short single-rule add-ons bolted onto already-fast skills, targeting U52\'s two diagnosable Section C misses, recommended closed-book.',
      fillClass: 'g2', fillPct: 88
    },
    {
      label:     'Painted-cube 3D spatial reasoning — floor-by-floor method WORKS (U54 11/12 pure-mechanics Qs correct); remaining gap is precision, not method',
      pill:      'p2', pillText: 'In Progress &#9654;',
      score:     'U49 Sec C 2/5 &rarr; U50 retest WORSE (Sec C 1/5, "confusing method") &rarr; real exam Q23 also wrong &mdash; two same-framing formula attempts had failed. U54\'s genuinely different method (Spatial_Lesson_FloorByFloorGridCount.html, reframing a box as a stack of 2D grids counted via Prem\'s already-proven grid-counting skill) landed: 11 of 12 pure floor-by-floor mechanics questions correct, including both hardest capstones (Q11 all-four-counts, Q15 reverse problem). U54 scored 11/15 (73%) NOT PASSED, but the 4 misses are a different, better profile &mdash; see the "finish the exact question" entry below for 3 of them (Q6, Q12, Q14); Q5 (4&times;4&times;4, the first-ever TWO-middle-floor box) is a narrow lesson-coverage gap, not a method failure &mdash; a single top-up question before U57\'s spatial-adjacent content should close it.',
      fillClass: 'g2', fillPct: 68
    },
    {
      label:     '"Finish the exact question" — recurring precision gap, now confirmed a 3rd+ time (U54 Q6/Q12/Q14) — standing scored infrastructure since 10 Aug coaching review',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'U54, the first test built under the new standing "finish the question" protocol, still produced 3 precision misses out of 4 total: Q6 abandoned blank on a two-count-then-subtract question despite solving a near-identical companion question (Q9) correctly minutes later (confidence dip, not a skill gap); Q12 computed the correct raw count (34) but never converted it into the SIMPLEST-FORM FRACTION the question explicitly asked for; Q14 derived both correct intermediate values (16, 48) in the working, then combined them with &times; instead of + in the final step. Confirms the 10 Aug coaching-process review\'s root-cause finding is still live even with the new infrastructure in place from unit one &mdash; the instruction line alone isn\'t sufficient, watch closely whether repetition across U55&ndash;U57 closes it.',
      fillClass: 'g2', fillPct: 55
    },
    {
      label:     'Two-skill "capstone" questions — hardest-tier miss (M4 Round 3 1/5, M5 Round 3 0/5) — IMPROVED at U52 (Sec A 5/5 PERFECT) but Sec C still 1/5; open-book caveat applies',
      pill:      'p2', pillText: 'In Progress &#9654;',
      score:     'Every Round-3 miss on both milestones was a question chaining two already-mastered skills in one problem. U52 (Reasoning_Lesson_TwoSkillCapstones.html) taught the "baton-pass" meta-skill and Section A came back a PERFECT 5/5 across all four pairings &mdash; genuine first-exposure progress. But the &#9733;&#9733; tier (Sec C) still scored only 1/5, and Lui subsequently revealed the test was open-book, which tempers how much of Section A\'s sweep to credit as independent recall versus successful reference-following. Not re-taught at U53 (painted-cube-style third attempt risk); instead carried forward as a verbal-reminder watch-item for exam day.',
      fillClass: 'g2', fillPct: 55
    },
    {
      label:     'Circular double-repeat (dividing by only ONE group) &amp; combinations solve-backward (wrong shortcut) — ACTIVE, U53 targets both directly',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'Both drawn directly from U52\'s two clearest diagnosable Section C misses: Q11 divided by only one repeat group\'s factorial instead of both (840 vs the correct answer after dividing by both), and Q14 applied a direct shortcut (66&divide;2=33) instead of solving n(n&minus;1)=132 for n (correct 12). U53 fixes each with a single bolted-on rule to an already-fast skill rather than a new procedure: "count every repeat group, divide by EACH one\'s factorial" and "double the total first, then find two consecutive factors." Built short (5 screens each) per Prem\'s direct "too long" feedback on U51&ndash;U52.',
      fillClass: 'g2', fillPct: 45
    },
    {
      label:     'Open-book testing on U51–U52 — coaching-process note, not a Prem gap',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'Lui allowed Prem to have the lesson pages open during both the U51 and U52 unit tests. This is not how the real ASMOPSS exam works (closed-book), so U51/U52 results &mdash; especially U52\'s Section A 5/5 sweep &mdash; likely overstate independent, unaided recall to some degree. U53\'s test is recommended closed-book for a truer final read before Sunday. Flagged here so this context isn\'t lost when comparing U51&ndash;U52 scores against earlier closed-book units.',
      fillClass: 'g2', fillPct: 50
    },
    {
      label:     'Visible frustration reaction to notation/symbols under test pressure — NEW (U51, Q9) — distinct from U50\'s self-doubt and M5\'s healthy "IDK"',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'U51 Q9: margin note "don\'t use stars looks like this!!!" written across the page, next to a nonsensical "ANSWER 33" and heavy, pressed-hard scribbling &mdash; the &#9733;&#9733; symbol notation itself appears to have triggered real in-the-moment distress. Section C (Q13&ndash;15) was then abandoned completely, blank under scratch marks, immediately after this question &mdash; reads as a frustration cascade, not a confidence/self-doubt pattern (no correct answers were erased, unlike U50) and not a healthy non-attempt (unlike M5\'s calm "IDK"s). U52 deliberately avoids reusing the &#9733;&#9733; notation. Needs a direct, gentle conversation with Prem (the star complaint was fair — notation, not maths) rather than a lesson fix.',
      fillClass: 'g2', fillPct: 30
    },
    {
      label:     'Digit-puzzle column-addition & repeated-digit codes — ACTIVE (new content, U51 Sec B split: symbol/sum-difference solid, this half not landing)',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'U51 Q6, Q7, Q10 (single symbol; sum & difference; two unknowns) all correct on first exposure. Q8 (column addition, expand-as-10&times;tens+units) left blank with direct feedback: "Btw, I don\'t understand UR solution for this." Q9 (repeated-digit codes) triggered the notation-frustration reaction above. Genuinely narrower than the whole digit-puzzle topic &mdash; the algebraic "solve for the unknown" half of the skill works; the "decode a 2-digit template" half doesn\'t yet. Not touched again before the exam given time constraints; a candidate for a very short, calm re-explanation after Sunday if it resurfaces.',
      fillClass: 'g2', fillPct: 35
    },
    {
      label:     'Overwriting correct answers under test pressure — NEW (U50), RESOLVED (validated at M5)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U50 Q6 &amp; Q8: working showed the fully correct calculation (8+8+4=20; 12+0+0=12), then Prem crossed out his own correct answer and wrote something else &mdash; a self-doubt pattern under test pressure, distinct from any content gap and new this cycle. Lui chose a non-scored Confidence Session (Confidence_Session_TrustYourFirstAnswer.html) over a third content retest: showed Prem his own Q6/Q8 evidence, had him redo those exact questions, taught "only change an answer for a wrong NUMBER, never a feeling," then built quick wins on mastered content. <strong>Validated at Milestone M5</strong> (25 questions, 3 days later): zero instances of the overwriting pattern anywhere. When unsure, Prem wrote honest "IDK" instead of guessing or erasing (Q12, Q18, Q19, Q21) &mdash; the target behaviour change fully held.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Circular arrangements (n−1)! rule — regresses specifically under milestone/mixed-topic conditions (M4 6 Jul, M5 6 Aug); holds fine on isolated unit tests (U43 15/15)',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'M4 Q7/Q13 and M5 Q9/Q22 all used plain n! instead of (n&minus;1)! for circular arrangements &mdash; the identical slip, twice, a month apart, both times on a long mixed-topic milestone. U43\'s dedicated retest (isolated to this one topic) came back independently-verified 15/15 with zero such slips, and that held again as recently as U43 itself. The pattern is now clear and specific: the rule is solid when it\'s the ONLY thing being tested, and slips only under long, mixed-topic conditions. Fix is a 30-second verbal "circle &rarr; subtract 1 FIRST" reminder before any mixed paper (including the real ASMOPSS exam), not another dedicated lesson.',
      fillClass: 'g2', fillPct: 65
    },
    {
      label:     'Averages & missing-value arithmetic — Sec A/B core methods RESOLVED at U47 (4/5 + 4/5)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U47 Sec A (averages, reversing to a total) and Sec B (finding one missing value) both individually cleared the 4/5 pass bar on genuinely new content. Every miss in either section (Q4, Q9) was a clean arithmetic slip inside correctly-applied working, not a method gap. Core reverse-averages skill is landing on first real exposure.',
      fillClass: 'gs', fillPct: 85
    },
    {
      label:     'Labelling BEFORE/AFTER totals — RESOLVED at U48',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U47 Q12: both the BEFORE total and the AFTER total were computed correctly in the working, but the final subtraction between them was wrong — the two totals were never clearly separated/labelled before subtracting. U48\'s top-up lesson drilled writing BEFORE and AFTER as two explicit labelled lines before any subtraction, and it fully transferred: U48 Sec C 4/5, with every question showing clearly labelled BEFORE/AFTER lines and zero recurrence of this habit.',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Computing the AFTER total when the average changes — RESOLVED at U48',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U47 Q13: the AFTER total itself was computed incorrectly (wrote 13, correct 27) — one step earlier than the Q12 labelling slip, and a procedural error rather than a simple subtraction mistake. U48\'s top-up lesson rebuilt the new-average × new-count step explicitly, plus a check-by-adding-back habit — U48\'s lone miss (Q11) was a one-off 48×7 multiplication slip, not a recurrence of this AFTER-total procedure. Arc CLOSED.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     '"Finish the chain, answer every part" — multi-step completion & multi-part questions — RESOLVED at U45 (multiply-through fixed); narrower sub-issue carries forward as monitor',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U44 Q15 showed the exact two-step markup-then-discount chain executed perfectly for one book, then simply stopping &mdash; no &times;3, no profit-check. U45\'s "Finish Line Check" habit fixed exactly this: both multi-item capstones (Q14 &times;5, Q15 &times;4) were correctly carried through to the final total. The core "keep computing until the chain is finished" gap is closed &mdash; see the narrower "assemble every part onto the Answer line" entry below for what\'s still open.',
      fillClass: 'gs', fillPct: 85
    },
    {
      label:     'Assemble EVERY required part onto the Answer line (not just in the working) — MONITOR (new, U45)',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'U45 Q9, Q12, Q15: the correct number was computed &mdash; visible in the working, sometimes even circled &mdash; but the Answer line itself only carried PART of what was asked (e.g. Q9 wrote just "20%", missing the &#3647;70 profit figure also computed correctly in the working). Only Q13 assembled the full two-part answer. Narrower than the U44 chain-finishing gap: the math is done correctly, it just doesn\'t all make it onto the answer line. Light habit reminder before the next multi-part question set, not a dedicated lesson.',
      fillClass: 'g2', fillPct: 60
    },
    {
      label:     'Table optimization — compare combinations before choosing — RESOLVED at U45',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U44 Q8 used the first valid combination (4&times;10-packs) instead of checking the better per-unit rate (2&times;20-packs). U45\'s "Compare Before You Choose" habit fixed it directly: both pack-optimization questions (Q4 marker packs, Q5 pencil packs) used the best-per-unit-rate approach correctly, including on Q5\'s harder 3-pack-size numbers. Fully closed.',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Arithmetic care on larger 3-digit additions/comparisons — MONITOR (new, U45)',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'U45 Q6: correctly set up and compared two service totals, but a large addition error (Service B totalled as 1614 instead of 1014) flipped which option looked cheaper &mdash; the COMPARE method itself ("pick the smaller total") was followed correctly on his own (wrong) numbers. Q1 (no working shown) may be the same family. Not a method gap; a 1&ndash;2 maintenance question next time this shape appears, not a dedicated lesson.',
      fillClass: 'g2', fillPct: 65
    },
    {
      label:     '"Count the groups first" — 2-group vs 3-group formula mix-up — MONITOR (new, U38)',
      pill:      'p2', pillText: 'Monitor &#128992;',
      score:     'U38 Q12: a plain 2-group distribute (15 sweets, 2 jars &rarr; answer is just gaps=14) got the fancier 3-group "choose 2 of the gaps" formula applied instead ((14&times;13)&divide;2=91) &mdash; the same move he correctly used one question earlier on the harder-flagged Q11. Both easier 2-group Qs (Q1, Q2) were fine, suggesting the ★★ "harder" framing pulled him toward the more complex-looking tool without re-checking the group count. Quick habit fix, not a re-teach: state "2 groups → gaps. 3 groups → choose 2 of the gaps" before computing.',
      fillClass: 'g2', fillPct: 55
    },
    {
      label:     'Precision: answer EXACTLY &amp; clearly what is asked (smallest / which / name it right)',
      pill:      'p2', pillText: 'ACTIVE &#128308;',
      score:     'M3 Q12 (gave 3, not the SMALLEST 0) and Q19 (gave 33, not smallest 13); U35 Q15 (had the right ball but wrote "the middle" instead of "the one off the scale", not accepted); and U40 Q3 (fully correct chain derivation, but reported the SHELL&rsquo;s weight when the question asked for the PEBBLE&rsquo;s). Same family: finds the right idea but returns the wrong specific one, or names it vaguely. Cheap lost marks; critical for competition. Fix: standing "re-read the exact ask, then name the answer by what makes it special" habit, baked into every ASMOPSS unit.',
      fillClass: 'g2', fillPct: 62
    },
    {
      label:     'Applied Problems / Kangaroo reasoning — STRENGTH (M2 4/5, M3 4/5)',
      pill:      'ps', pillText: 'Strength &#10003;',
      score:     'M3 Kangaroo 4/5: reverse handshakes (old M2 gap), units-digit cycles, snail/rate, counting squares all correct. Applied reasoning is now reliable &mdash; a real asset going into ASMOPSS. Keep feeding harder applied/contest problems.',
      fillClass: 'gs', fillPct: 80
    },
    {
      label:     'Sequences: Find n (+1 Rule) — RESOLVED in U25',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U25 Find n 3/3 &#10003; (Q6 Q7 Q8) with Distance&divide;d+1 chain written every time. Q9 boundary trap avoided (T&#8321;&#8324;=100 excluded). Q10 last-above-zero &#10003;. From &ldquo;WHAT IS N TH?&rdquo; (U22/U23) to perfect in two weeks. Pocket Map credited.',
      fillClass: 'gs', fillPct: 95
    },
    {
      label:     'Sequences: Back-calc T₁ ((n−1)d) — RESOLVED in U25',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'The n&times;d error that survived U22, U23 and U24: U25 Q3 &#10003; (a=19&minus;3&times;4=7) and Q14 &#9733;&#9733; &#10003; (T&#8321;=19, T&#8321;&#8322;=63). Both back-calcs correct with (n&minus;1) coefficient. Zero term-listing anywhere on the U25 paper &mdash; first time ever.',
      fillClass: 'gs', fillPct: 95
    },
    {
      label:     'Geometry: Angles (Vert-Opp, Quad Algebra) — RESOLVED in U20',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U19 gaps (Q9 Q13 vert-opp blank, Q14 Q15 quad/isosceles algebra blank) all targeted in U20. Angles scored well in U20/U21. Vert-opp rule and quad algebra now firing.',
      fillClass: 'gs', fillPct: 90
    },
    {
      label:     'Ratio Changes (before/after, ages) — RESOLVED in U18',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U18 Sec C 5/5 &#127775; PERFECT. All k-method types correct: add &#10003;, remove &#10003;, ages &#10003; (Q12), transfer &#10003; (Q15). Complete turnaround from U17 Q15 blank.',
      fillClass: 'gs', fillPct: 97
    },
    {
      label:     'SimEq Two-Variable / Ratio Transfer — RESOLVED in U26 (M2 blanks closed)',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'The two M2 blank gaps, both closed at U26. SimEq (M2 Q7 blank) &rarr; 4/5 across four fresh contexts (pencils, burgers, books, stickers); only the multiply-first type (Q10) left incomplete &mdash; scaled correctly, didn&rsquo;t back-substitute. Ratio Transfer (M2 Q12 blank) &rarr; 4/5 incl. the hardest conserved-total transfer (Q15 &#10003;); only the addition type (Q14) blank. Recognition now fires in unfamiliar contexts.',
      fillClass: 'gs', fillPct: 88
    },
    {
      label:     'Geometry: frame outer/inner trap — RESOLVED in U15',
      pill:      'ps', pillText: 'Resolved &#10003;',
      score:     'U15 Frame Trap 5/5 &#10003;: all five frame problems correct including Q5&#9733;&#9733; hardest variant. The frame-given-outer trap that caused 4 consecutive misses in U11–U14 is now fully resolved.',
      fillClass: 'gs', fillPct: 97
    },
    {
      label:     'Applied Problems — Kangaroo instinct developing',
      pill:      'p2', pillText: 'Improving &#128992;',
      score:     'U15 Kangaroo Count 5/5 &#10003;: units digit cycles (period-4 rule), staircase paths (Fibonacci), consecutive integers all correct. M1 Kangaroo gaps Q18/Q19/Q20 directly addressed. Applied instinct is growing.',
      fillClass: 'g2', fillPct: 62
    },
    {
      label:     'Both-Ends &times;2 rule — RESOLVED in U11',
      pill:      'ps', pillText: 'Solid &#10003;',
      score:     'U11 Both-Ends 5/5 &#10003;: Q7 either-end 2&times;5!=240 &#10003; (exact M1 miss type — now locked). All three both-ends types are fully automatic.',
      fillClass: 'gs', fillPct: 98
    },
    {
      label:     'Prime Fact trigger — RESOLVED &amp; holding',
      pill:      'ps', pillText: 'Solid &#10003;',
      score:     'M1 Sec A 5/5 &#10003;. Factor trees on every question. U10 5/5. U15 HCF 5/5 &#10003;. Trigger fully automatic across 5+ units.',
      fillClass: 'gs', fillPct: 97
    },
    {
      label:     'Fraction direction two-step — RESOLVED &amp; holding',
      pill:      'ps', pillText: 'Solid &#10003;',
      score:     'M1 Q9 &#10003;, Q13 &#10003;, Q15&#9733; &#10003;. All fraction direction types solid. Bar model method consistent.',
      fillClass: 'gs', fillPct: 97
    }
  ],
  radarLegendUnit: 'U39'

};

// ── Computed helpers ──────────────────────────────────────────────────
PREM_DATA.skillSum    = function() { return this.skills.reduce(function(s,k){ return s+k.c; }, 0); };
PREM_DATA.targetSum   = function() { return this.skills.reduce(function(s,k){ return s+k.t; }, 0); };
PREM_DATA.achievement = function() { return Math.round(this.skillSum() / this.targetSum() * 100); };
PREM_DATA.skillColor  = function(c, t) {
  var r = c / t;
  return r >= 1 ? '#43e97b' : r >= 0.85 ? '#f6993f' : '#fc4e4e';
};

// ── Render: unit status badge (topbar) ───────────────────────────────
PREM_DATA.renderUnitBadge = function(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var cu = this.currentUnit;
  el.textContent = 'Unit ' + cu.n + ' — ' + cu.status;
  el.className = el.className.replace(/\btb-orange\b|\btb-green\b/g, '').trim();
  el.className += (cu.status === 'Test Pending') ? ' tb-orange' : ' tb-green';
};

// ── Render: skill bars ────────────────────────────────────────────────
// showGap=true: dashboard style (adds gap column); false: index style
PREM_DATA.renderSkillBars = function(containerId, showGap) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var html = '';
  this.skills.forEach(function(s) {
    var col = PREM_DATA.skillColor(s.c, s.t);
    var w   = Math.min(100, Math.round(s.c / s.t * 100));
    var gap = s.t - s.c;
    var gapStyle = gap > 0
      ? (gap > 15 ? 'color:#c53030' : 'color:#f6993f')
      : 'color:#43e97b';
    html += '<div class="skill-row">';
    html += '<div class="skill-name">' + s.name + '</div>';
    html += '<div class="skill-track"><div class="skill-fill" style="width:' + w + '%;background:' + col + '"></div></div>';
    if (showGap) {
      html += '<div class="skill-pct">' + s.c + '</div>';
      html += '<div class="skill-gap" style="' + gapStyle + '">' + (gap > 0 ? '+' + gap : '&#10003;') + '</div>';
    } else {
      html += '<span class="skill-pct">' + s.c + '</span>';
    }
    html += '</div>';
  });
  el.innerHTML = html;
};

// ── Render: achievement % bar (3 element ids) ─────────────────────────
PREM_DATA.renderAchievement = function(pctId, barId, labelId) {
  var pct = this.achievement();
  var p = document.getElementById(pctId);
  var b = document.getElementById(barId);
  var l = document.getElementById(labelId);
  if (p) p.textContent = pct + '%';
  if (b) b.style.width  = pct + '%';
  if (l) l.textContent  = 'vs Top 5% target · ' + pct + '% achieved';
};

// ── Render: score line chart (SVG) ───────────────────────────────────
PREM_DATA.renderScoreChart = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var scores = this.scores;
  var outOf  = this.outOf;
  var n = scores.length;

  // ── Layout ──────────────────────────────────────────────────────────
  var W=600, H=190, ml=26, mr=36, mt=16, mb=32;
  var cw = W-ml-mr, ch = H-mt-mb;

  function px(i)     { return ml + (i/(n-1))*cw; }
  function py(score) { return mt + ch - (score/outOf)*ch; }

  // ── Rolling 3-unit average ──────────────────────────────────────────
  var avg = scores.map(function(_,i) {
    var s2=Math.max(0,i-2), sum=0, cnt=0;
    for(var j=s2;j<=i;j++){ sum+=scores[j].score; cnt++; }
    return sum/cnt;
  });

  // ── SVG open ────────────────────────────────────────────────────────
  var s = '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;display:block;overflow:visible" xmlns="http://www.w3.org/2000/svg">';

  // ── Grid lines + Y labels ───────────────────────────────────────────
  [0,3,6,9,12,15].forEach(function(v) {
    var y=py(v), isKey=(v===12||v===14);
    s += '<line x1="'+ml+'" y1="'+y+'" x2="'+(W-mr)+'" y2="'+y+'" stroke="'+(isKey?'transparent':'#f0f0f0')+'" stroke-width="1"/>';
    s += '<text x="'+(ml-4)+'" y="'+(y+3)+'" text-anchor="end" font-size="8" fill="#bbb">'+v+'</text>';
  });

  // ── Reference lines ─────────────────────────────────────────────────
  // 80% mastery = 12/15 (revised 12 Jun 2026, was 87% = 13/15)
  var y80=py(12);
  s += '<line x1="'+ml+'" y1="'+y80+'" x2="'+(W-mr)+'" y2="'+y80+'" stroke="#f6993f" stroke-width="1.2" stroke-dasharray="5,3" opacity="0.9"/>';
  s += '<text x="'+(W-mr+3)+'" y="'+(y80+4)+'" font-size="8.5" fill="#f6993f" font-weight="700">80%</text>';
  // 93% top-5% = ~14/15
  var y93=py(14);
  s += '<line x1="'+ml+'" y1="'+y93+'" x2="'+(W-mr)+'" y2="'+y93+'" stroke="#43e97b" stroke-width="1.2" stroke-dasharray="5,3" opacity="0.9"/>';
  s += '<text x="'+(W-mr+3)+'" y="'+(y93+4)+'" font-size="8.5" fill="#43e97b" font-weight="700">93%</text>';

  // ── Fill under main line ─────────────────────────────────────────────
  var fp = 'M'+px(0)+','+py(scores[0].score);
  scores.forEach(function(sc,i){ fp += ' L'+px(i)+','+py(sc.score); });
  fp += ' L'+px(n-1)+','+(mt+ch)+' L'+px(0)+','+(mt+ch)+' Z';
  s += '<path d="'+fp+'" fill="rgba(102,126,234,0.07)"/>';

  // ── Rolling average line ─────────────────────────────────────────────
  var ap = avg.map(function(v,i){ return px(i)+','+py(v); }).join(' ');
  s += '<polyline points="'+ap+'" fill="none" stroke="#c4b5fd" stroke-width="1.5" stroke-dasharray="4,2" opacity="0.55"/>';

  // ── Main line ────────────────────────────────────────────────────────
  var lp = scores.map(function(sc,i){ return px(i)+','+py(sc.score); }).join(' ');
  s += '<polyline points="'+lp+'" fill="none" stroke="#667eea" stroke-width="2.2"/>';

  // ── Data points ──────────────────────────────────────────────────────
  scores.forEach(function(sc, i) {
    var x=px(i), y=py(sc.score);
    var isM = sc.label && /^M/.test(sc.label);
    var isP = sc.score === outOf;
    var lbl = sc.label || ('U'+sc.n);
    var dlTxt = sc.delta===null ? '—' : (sc.delta>0?'+'+sc.delta:String(sc.delta));
    var tip   = lbl+'|'+sc.score+'/'+outOf+' ('+Math.round(sc.score/outOf*100)+'%)|'+dlTxt;

    // Marker
    if (isM) {
      var d=5.5;
      s += '<polygon points="'+x+','+(y-d)+' '+(x+d)+','+y+' '+x+','+(y+d)+' '+(x-d)+','+y+'" fill="#4527A0" stroke="white" stroke-width="1.5"/>';
    } else if (isP) {
      s += '<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="#FFD700" stroke="white" stroke-width="1.5"/>';
      s += '<text x="'+x+'" y="'+(y-9)+'" text-anchor="middle" font-size="9" fill="#c8a000">&#9733;</text>';
    } else {
      var fill = sc.score>=13 ? '#43e97b' : (sc.score>=11 ? '#667eea' : (sc.score>=9 ? '#f6993f' : '#fc4e4e'));
      s += '<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+fill+'" stroke="white" stroke-width="1.5"/>';
    }

    // X-axis label: show every 2nd, always milestones + perfect
    if (isM || isP || i===0 || i===n-1 || i%3===0) {
      s += '<text x="'+x+'" y="'+(mt+ch+13)+'" text-anchor="middle" font-size="7.5" fill="'+(isM?'#4527A0':'#718096')+'" font-weight="'+(isM||isP?'700':'400')+'">'+lbl+'</text>';
    }

    // Invisible hover target
    s += '<circle cx="'+x+'" cy="'+y+'" r="11" fill="transparent" class="sc-pt" data-tip="'+tip+'" style="cursor:pointer"/>';
  });

  // ── Legend ───────────────────────────────────────────────────────────
  var ly = H-4;
  s += '<circle cx="'+(ml)+'" cy="'+ly+'" r="3.5" fill="#667eea"/>';
  s += '<text x="'+(ml+7)+'" y="'+(ly+3)+'" font-size="7.5" fill="#718096">Unit</text>';
  s += '<polygon points="'+(ml+42)+','+(ly-4)+' '+(ml+46)+','+ly+' '+(ml+42)+','+(ly+4)+' '+(ml+38)+','+ly+'" fill="#4527A0"/>';
  s += '<text x="'+(ml+50)+'" y="'+(ly+3)+'" font-size="7.5" fill="#718096">Milestone</text>';
  s += '<circle cx="'+(ml+100)+'" cy="'+ly+'" r="3.5" fill="#FFD700"/>';
  s += '<text x="'+(ml+107)+'" y="'+(ly+3)+'" font-size="7.5" fill="#718096">Perfect</text>';
  s += '<line x1="'+(ml+148)+'" y1="'+ly+'" x2="'+(ml+163)+'" y2="'+ly+'" stroke="#c4b5fd" stroke-width="1.5" stroke-dasharray="4,2"/>';
  s += '<text x="'+(ml+167)+'" y="'+(ly+3)+'" font-size="7.5" fill="#718096">3-unit avg</text>';

  s += '</svg>';

  // ── Tooltip ──────────────────────────────────────────────────────────
  s += '<div id="sc-tip" style="display:none;position:absolute;background:#1a1a2e;color:#fff;padding:6px 11px;border-radius:8px;font-size:11px;pointer-events:none;z-index:99;white-space:nowrap;box-shadow:0 3px 12px rgba(0,0,0,0.25);line-height:1.6"></div>';

  el.style.position = 'relative';
  el.innerHTML = s;

  // ── Hover events ─────────────────────────────────────────────────────
  var tip = document.getElementById('sc-tip');
  el.querySelectorAll('.sc-pt').forEach(function(dot) {
    dot.addEventListener('mouseenter', function(e) {
      var p = this.dataset.tip.split('|');
      var dl = p[2];
      var dlHtml = dl==='—' ? '' : ('&nbsp;&nbsp;<span style="color:'+(dl.charAt(0)==='+' ? '#43e97b':'#f6993f')+'">'+dl+'</span>');
      tip.innerHTML = '<strong>'+p[0]+'</strong>&nbsp;&nbsp;'+p[1]+dlHtml;
      var r = el.getBoundingClientRect();
      var ex = e.clientX-r.left, ey = e.clientY-r.top;
      var tw = 160;
      tip.style.left = Math.min(Math.max(0,ex-tw/2), el.offsetWidth-tw-4)+'px';
      tip.style.top  = Math.max(0, ey-42)+'px';
      tip.style.display='block';
    });
    dot.addEventListener('mouseleave', function(){ tip.style.display='none'; });
  });
};

// ── Render: session log ───────────────────────────────────────────────
PREM_DATA.renderSessionLog = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var html = '';
  this.unitLog.forEach(function(u) {
    var pad = u.n < 10 ? '0' + u.n : '' + u.n;
    var statusHtml = u.status === 'pending'
      ? '<span class="sstatus" style="background:#fff5e6;color:#c05621;border:1px solid #fbd38d">&#9201; Pending</span>'
      : u.status === 'held'
      ? '<span class="sstatus" style="background:#F3E8FF;color:#4A148C;border:1px solid #CE93D8">&#10074;&#10074; Held</span>'
      : '<span class="sstatus sdone">&#10003; Done</span>';
    var tagsHtml = '';
    u.tags.forEach(function(tg) {
      var cls = tg.c ? ' class="tag ' + tg.c + '"' : ' class="tag"';
      var sty = tg.s ? ' style="' + tg.s + '"' : '';
      tagsHtml += '<span' + cls + sty + '>' + tg.t + '</span>';
    });
    html += '<div class="session-item">';
    html += '<div class="ut-badge" style="background:' + u.badge + '"><div class="ut">UT</div>' + pad + '</div>';
    html += '<div class="session-body">';
    html += '<strong>' + u.title + '</strong>';
    html += '<div class="tags">' + tagsHtml + '</div>';
    html += '<div class="snote">' + u.note + '</div>';
    html += '</div>';
    html += statusHtml;
    html += '</div>';
  });
  el.innerHTML = html;
};

// ── Render: skill summary footer text ─────────────────────────────────
PREM_DATA.renderSkillSummary = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var cs = this.skillSum();
  var ts = this.targetSum();
  var pct = this.achievement();
  el.innerHTML = 'Current sum ' + cs + ' &nbsp;|&nbsp; Target sum ' + ts + ' &nbsp;|&nbsp; <strong>' + pct + '% to top 5%</strong>';
};

// ── Render: hero stat boxes 1–3 ───────────────────────────────────────
// Updates the dynamic sub-text (box 1) and full content of boxes 2 & 3.
PREM_DATA.renderHero = function() {
  var u = this.lastUnit;
  var c = this.currentUnit;
  var pct = this.achievement();
  var hasDelta = (u.delta !== null && u.delta !== undefined);
  var deltaColor = (hasDelta && u.delta <= 0) ? '#f6993f' : '#43e97b';
  var deltaSign  = (hasDelta && u.delta < 0)  ? '−'  : '+';
  var deltaArr   = (hasDelta && u.delta < 0)  ? '⬇'  : '⬆';
  var unitWord   = (typeof u.n === 'string' && u.n.charAt(0) === 'M') ? 'Milestone ' : 'Unit ';
  var prevLbl    = u.prevLabel || ('Unit ' + (u.n - 1));

  // Box 1 — skill % sub text
  var b1s = document.getElementById('dash-hero-skill-sub');
  if (b1s) b1s.textContent = 'Stable after ' + unitWord + u.n + ' — ' + pct + '%';

  // Box 2 — last unit score
  var b2v = document.getElementById('dash-hero-score-val');
  var b2l = document.getElementById('dash-hero-score-lbl');
  var b2s = document.getElementById('dash-hero-score-sub');
  if (b2v) { b2v.textContent = u.score + ' / ' + u.outOf; b2v.style.color = deltaColor; }
  if (b2l) b2l.textContent = 'Last ' + unitWord.toLowerCase() + 'score (' + unitWord + u.n + ')';
  if (b2s) {
    if (hasDelta) {
      b2s.textContent = deltaArr + ' ' + deltaSign + Math.abs(u.delta) + ' from ' + prevLbl + ' (' + u.prevScore + '/' + (u.prevOutOf || 15) + ')';
      b2s.style.color = deltaColor;
    } else {
      b2s.textContent = 'vs ' + prevLbl + ': ' + u.prevScore + '/' + (u.prevOutOf || 15) + ' (different scale — not directly comparable)';
      b2s.style.color = '#a0aec0';
    }
  }

  // Box 3 — units completed
  var b3v = document.getElementById('dash-hero-units-val');
  var b3s = document.getElementById('dash-hero-units-sub');
  if (b3v) b3v.textContent = u.n;
  if (b3s) { b3s.textContent = 'U' + c.n + ' — ' + c.status.toLowerCase(); b3s.style.color = '#a0aec0'; }

  // Radar legend unit label
  var rlu = document.getElementById('dash-radar-legend-unit');
  if (rlu) rlu.textContent = 'Now (' + this.radarLegendUnit + ')';
};

// ── Render: overview pattern insight box ──────────────────────────────
PREM_DATA.renderPatternInsight = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var u = this.lastUnit;
  el.innerHTML = '<div class="insight-lbl il-orange">&#128269; ' + u.patternLabel + '</div><p>' + u.patternInsight + '</p>';
};

// ── Render: priority gaps card ────────────────────────────────────────
PREM_DATA.renderPriorityGaps = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var gaps = this.priorityGaps;
  var html = '';
  gaps.forEach(function(g, i) {
    var mb = (i === gaps.length - 1) ? 'margin-bottom:0' : '';
    html += '<div class="gap-item" style="' + mb + '">';
    html += '<div class="gap-header"><span class="gap-label">' + g.label + '</span><span class="gpill ' + g.pill + '">' + g.pillText + '</span></div>';
    html += '<div class="gap-score">' + g.score + '</div>';
    html += '<div class="gap-bar"><div class="gap-fill ' + g.fillClass + '" style="width:' + g.fillPct + '%"></div></div>';
    html += '</div>';
  });
  el.innerHTML = html;
};

// ── Render: Q breakdown table + summary bar ───────────────────────────
PREM_DATA.renderQBreakdown = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var u = this.lastUnit;
  if (!u.qBreakdown || !u.qBreakdown.length) return;
  var lvlClass = { w:'lw', m:'lm', h:'lh', k:'lh' };
  var lvlText  = { w:'Warm', m:'Med', h:'Hard', k:'Kangaroo' };
  var html = '';
  // Card header
  var unitWord = (typeof u.n === 'string' && u.n.charAt(0) === 'M') ? 'Milestone ' : 'Unit ';
  html += '<div class="card-hd"><span class="dot" style="background:#f6993f"></span>' + unitWord + u.n + ' &mdash; Question Breakdown (' + u.score + '/' + u.outOf + ' &middot; ' + u.pct + '%)</div>';
  // Summary bar
  if (u.qSummary) {
    html += '<div style="background:#fff8e1;border:1px solid #fbd38d;border-radius:8px;padding:9px 12px;margin-bottom:12px;font-size:11px;color:#744210">' + u.qSummary + '</div>';
  }
  // Table
  html += '<table class="q-table"><tr><th>Q</th><th>Topic</th><th>Lvl</th><th>Result</th><th>Note</th></tr>';
  u.qBreakdown.forEach(function(q) {
    var lc  = lvlClass[q.lvl] || 'lm';
    var lt  = lvlText[q.lvl]  || q.lvl;
    var res = q.pass ? '<td class="q-pass">&#10003;</td>' : '<td class="q-fail">&#10007;</td>';
    html += '<tr><td>' + q.q + '</td><td>' + q.topic + '</td><td><span class="' + lc + '">' + lt + '</span></td>' + res + '<td>' + q.note + '</td></tr>';
  });
  html += '</table>';
  el.innerHTML = html;
};

// ── Render: results analysis insight box ──────────────────────────────
PREM_DATA.renderAnalysisInsight = function(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var u = this.lastUnit;
  el.innerHTML = '<div class="insight-lbl il-orange">&#128269; ' + u.analysisLabel + '</div><p>' + u.analysisInsight + '</p>';
};
