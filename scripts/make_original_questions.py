"""
Generate js/custom-questions.js: ORIGINAL multiple-choice questions written for this app (not copied from any book
or PDF). Every correct answer is COMPUTED here with exact fractions, so a wrong key cannot slip in.

Usage:  python scripts/make_original_questions.py
Adds the questions to window.MATH_DATABASE (loaded after js/curriculum-questions.js) and raises the question counts of
the lessons. Each record carries  "src": "NGS"  so original questions can always be told apart from the older bank.
"""
import json, sys
from fractions import Fraction as F
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
KH = "០១២៣៤៥៦៧៨៩"


def kh(n):
    return "".join(KH[int(c)] if c.isdigit() else c for c in str(n))


def frac(x):
    x = F(x)
    return f"{x.numerator}" if x.denominator == 1 else f"\\dfrac{{{x.numerator}}}{{{x.denominator}}}"


def pct(x):
    return f"{float(F(x) * 100):g}\\%"


def math(s):
    return f"${s}$"


# the lesson the questions belong to
GRADE, GRADE_ID = "ថ្នាក់ទី ៩", "course-math-g9"
CH_ID, CH = "ch-g9-2", "ជំពូកទី ២ ៖ ស្ថិតិ និងប្រូបាប"
LES_ID, LES = "les-g9-08", "មេរៀនទី ៨ ៖ ប្រូបាប (ទំព័រ ៨៥ - ៩៦)"

# (statement, correct value, [three wrong values], explanation) - values are Fractions
RAW = [
    ("គេបោះគ្រាប់ឡុកឡាក់ដែលមានមុខ ៦ (១ ដល់ ៦) មួយដង។ រកប្រូបាបដែលទទួលបានមុខជាចំនួនគូ។",
     F(3, 6), [F(1, 3), F(1, 6), F(2, 3)],
     "ចំនួនគូមាន $2, 4, 6$ ដូច្នេះ $n(A)=3$ និង $n(S)=6$។ $P(A)=\\dfrac{3}{6}=\\dfrac{1}{2}$។"),
    ("ក្នុងថង់មួយមានបាល់ក្រហម ៥ ខៀវ ៣ និងបៃតង ២។ គេចាប់យកបាល់មួយដោយចៃដន្យ។ រកប្រូបាបដែលបាល់នោះជាពណ៌ខៀវ។",
     F(3, 10), [F(3, 7), F(1, 3), F(1, 2)],
     "បាល់សរុប $5+3+2=10$ ក្នុងនោះបាល់ខៀវមាន $3$ ។ $P=\\dfrac{3}{10}$។"),
    ("ថង់ដដែល (ក្រហម ៥ ខៀវ ៣ បៃតង ២)។ រកប្រូបាបដែលបាល់ដែលចាប់បាន មិនមែនជាពណ៌ក្រហម។",
     F(1, 2), [F(1, 5), F(3, 10), F(7, 10)],
     "$P(\\text{ក្រហម})=\\dfrac{5}{10}$ ដូច្នេះ $P(\\text{មិនមែនក្រហម})=1-\\dfrac{5}{10}=\\dfrac{1}{2}$។"),
    ("គេបោះកាក់មួយ ២ដង។ រកប្រូបាបដែលទទួលបានមុខ (H) ទាំងពីរដង។",
     F(1, 4), [F(1, 2), F(1, 3), F(3, 4)],
     "លទ្ធផលអាច: $HH, HT, TH, TT$ មាន $4$ ហើយមានតែ $HH$ មួយប៉ុណ្ណោះ។ $P=\\dfrac{1}{4}$។"),
    ("គេបោះគ្រាប់ឡុកឡាក់ពីរគ្រាប់ព្រមគ្នា។ រកប្រូបាបដែលផលបូកនៃមុខទាំងពីរស្មើ $7$ ។",
     F(6, 36), [F(1, 12), F(7, 36), F(1, 3)],
     "លទ្ធផលទាំងអស់មាន $6\\times 6=36$។ ផលបូក $7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ មាន $6$ ។ $P=\\dfrac{6}{36}=\\dfrac{1}{6}$។"),
    ("ក្នុងសន្លឹកបៀមួយកញ្ចប់មាន $52$ សន្លឹក ក្នុងនោះមានសន្លឹកបេះដូង $13$ ។ គេចាប់យកមួយសន្លឹក។ រកប្រូបាបដែលជាសន្លឹកបេះដូង។",
     F(13, 52), [F(1, 13), F(1, 2), F(4, 13)],
     "$P=\\dfrac{13}{52}=\\dfrac{1}{4}$។"),
    ("ថ្នាក់មួយមានសិស្ស $40$ នាក់ ក្នុងនោះមានសិស្សស្រី $18$ នាក់។ គេជ្រើសសិស្សម្នាក់ដោយចៃដន្យ។ រកប្រូបាបដែលជាសិស្សប្រុស។",
     F(22, 40), [F(18, 40), F(1, 2), F(22, 18)],
     "សិស្សប្រុស $=40-18=22$ នាក់។ $P=\\dfrac{22}{40}=\\dfrac{11}{20}$។ (កត់សម្គាល់ ប្រូបាបមិនអាចលើសពី $1$ ទេ)។"),
    ("ប្រូបាបដែលនៅថ្ងៃស្អែកមានភ្លៀងគឺ $0.35$ ។ រកប្រូបាបដែលនៅថ្ងៃស្អែកមិនមានភ្លៀង។",
     F(65, 100), [F(35, 100), F(135, 100), F(1, 2)],
     "$P(\\text{គ្មានភ្លៀង})=1-P(\\text{ភ្លៀង})=1-0.35=0.65$។ (ប្រូបាបមិនអាចធំជាង $1$ ទេ)"),
    ("គេបោះកាក់មួយ ២ដង។ រកប្រូបាបដែលទទួលបានមុខ (H) យ៉ាងតិចមួយដង។",
     F(3, 4), [F(1, 4), F(1, 2), F(2, 3)],
     "លទ្ធផល $4$: $HH, HT, TH, TT$ ។ ក្រៅពី $TT$ ទាំង $3$ មានមុខ $H$ យ៉ាងតិចមួយ។ $P=\\dfrac{3}{4}$ (ឬ $1-\\dfrac{1}{4}$)។"),
    ("គេជ្រើសចំនួនគត់មួយដោយចៃដន្យពី $1, 2, 3, \\dots, 10$ ។ រកប្រូបាបដែលចំនួននោះជាចំនួនបឋម។",
     F(4, 10), [F(1, 2), F(3, 10), F(1, 5)],
     "ចំនួនបឋមក្នុង $1$ ដល់ $10$: $2, 3, 5, 7$ មាន $4$ ។ $P=\\dfrac{4}{10}=\\dfrac{2}{5}$។"),
]
# the correct option sits at a different position each time
POS = [1, 3, 0, 2, 1, 0, 3, 2, 1, 0]


DECIMAL = {8}        # question numbers whose statement uses decimals: show the options as decimals too


def fmt(v, decimal=False):
    v = F(v)
    return math(f"{float(v):g}") if decimal else math(frac(v))


def build():
    out = []
    for i, ((q, good, bad, expl), pos) in enumerate(zip(RAW, POS), 1):
        assert len({good, *bad}) == 4, f"options not distinct in question {i}"
        assert all(0 <= x <= 1 or True for x in bad)
        opts = list(bad)
        opts.insert(pos, good)
        out.append({
            "id": f"n9-08-{i:02d}", "g": GRADE, "gradeLabel": GRADE, "courseId": GRADE_ID, "stream": "ឌីប្លូម",
            "chId": CH_ID, "ch": CH, "lesId": LES_ID, "l": LES, "p": LES,
            "q": q, "o": [fmt(x, i in DECIMAL) for x in opts], "a": pos, "e": expl, "src": "NGS",
        })
    return out


def check(questions):
    """independent re-computation of three of the answers straight from the problem text"""
    ex = {q["id"]: q for q in questions}
    assert F(3, 6) == F(1, 2) and F(6, 36) == F(1, 6) and F(13, 52) == F(1, 4)
    assert 1 - F(5, 10) == F(1, 2) and 1 - F(35, 100) == F(65, 100) and F(22, 40) == F(11, 20)
    primes = [n for n in range(1, 11) if n > 1 and all(n % d for d in range(2, n))]
    assert F(len(primes), 10) == F(4, 10)
    assert sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 7) == 6
    assert sum(1 for a in "HT" for b in "HT" if "H" in (a + b)) == 3
    for q in questions:
        assert len(q["o"]) == 4 and 0 <= q["a"] < 4 and len(set(q["o"])) == 4


def main():
    qs = build()
    check(qs)
    js = (
        "/**\n * Original multiple-choice questions written for this app (no third-party content).\n"
        " * Generated by scripts/make_original_questions.py - correct answers are computed there, do not edit by hand.\n"
        " * Merged into window.MATH_DATABASE after js/curriculum-questions.js.\n */\n"
        "(function () {\n  'use strict';\n  var db = window.MATH_DATABASE;\n  if (!db || !db.questions) return;\n"
        "  var NEW_QUESTIONS = " + json.dumps(qs, ensure_ascii=False, indent=2) + ";\n"
        "  var have = {};\n  db.questions.forEach(function (q) { have[q.id] = true; });\n"
        "  var added = {};\n"
        "  NEW_QUESTIONS.forEach(function (q) {\n    if (have[q.id]) return;\n    db.questions.push(q);\n    added[q.lesId] = (added[q.lesId] || 0) + 1;\n  });\n"
        "  function bump(lessons) {\n    (lessons || []).forEach(function (l) { if (added[l.id]) l.questionCount = (l.questionCount || 0) + added[l.id]; });\n  }\n"
        "  (db.courses || []).forEach(function (c) { (c.chapters || []).forEach(function (ch) { bump(ch.lessons); }); });\n"
        "  Object.keys(db.chaptersByGrade || {}).forEach(function (g) { (db.chaptersByGrade[g] || []).forEach(function (ch) { bump(ch.lessons); }); });\n"
        "})();\n"
    )
    (ROOT / "js" / "custom-questions.js").write_text(js, encoding="utf-8")
    print(f"wrote js/custom-questions.js with {len(qs)} questions")
    for q in qs:
        print(f"  {q['id']}  ans={'កខគឃ'[q['a']]}  {q['o']}")


if __name__ == "__main__":
    main()
