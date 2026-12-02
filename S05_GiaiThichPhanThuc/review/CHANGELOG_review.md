# S05 report: language review change log (22/11/2026)

**Goal:** make the Vietnamese read like natural human writing, avoiding the patterns on Wikipedia's "Signs of AI writing" page (adapted to Vietnamese in checklist.md), without changing any fact, number, citation or required outline content.

## Files

| What | Where |
|---|---|
| Delivered report (reviewed) | Bao cao Seminar S05 - Giai thich phan thuc.docx; rebuild it with build\build.js |
| First delivered version (before review) | review\delivered_v1_before_review.docx |
| Source before review | review\body_before.js, review\build_before.js |
| Rendered text before, after round 1, after round 2 | review\report_text_before.txt, report_text_after1.txt, report_text_after2.txt |
| Diffs | review\diff_round1.txt (text), diff_round1_bodyjs.txt (source), diff_round2.txt (text) |
| Pattern checklist and entry format | review\checklist.md |
| Every edit with its reason | review\findings_R1.md, R2, R3, E, X1, X2, E2 |
| Edit tool | review\apply_edits.py (OLD must occur once; reports numbers gained or lost) |

## Process

1. **Round 1: three reviewers in parallel**, each checking against the checklist from a different angle:
   - R1: sentence-level patterns, 27 entries.
   - R2: vocabulary and term consistency, 9 entries.
   - R3: structure, repetition and the bold-label policy, 15 entries, some split a/b.
   - E: 6 editor entries taken from the reviewers' general notes.
   - All 60 edits were applied.
2. **Round 2: two cross-checkers.**
   - X1, fact and requirement guard: compared every changed sentence with the papers, the outline and the numbers. It found one wrong claim and one wrong reason, plus two small clarity fixes.
   - X2, fresh reader: read the whole report as the lecturer would and proposed 19 entries.
   - E2: 3 editor entries.
   - 23 edits applied, 3 skipped (X1-01 and X2-05 were merged into E2-01; X2-19 was dropped in favour of X1-02).
3. **Rebuild and checks:**
   - Content is 10 printed pages, within the limit, and the back matter starts on a new page.
   - The zip has no folder entries.
   - creator and lastModifiedBy are both Nguyễn Tuấn Khôi.
   - No AI names appear anywhere in the file.

**Total:** 83 edits. body.js went from 27081 to 26892 characters.

## Patterns removed (main ones)

- **Run-in bold labels.** Bold now stays only on Từ khóa, CH1–CH3, Bước 1–5, the six 3.2 criteria and the appendix subheads.
- **Restated morals.** "Phương án thay đổi nhỏ nhất chưa chắc là lời khuyên dùng được" appeared about four times; it now appears once, in CH3.
- **Analysis tails.** Example: ", làm lộ thiên lệch" became a plain sentence with the bias as the subject.
- **Translated idioms.** Example: "nói về mô hình nhiều hơn là về người nộp".
- **Mirrored sentence pairs and runs of colon/semicolon sentences.**
- **Overuse of "tức".** Also removed the English serial comma before "và" and the leftover "Về …" openers.
- **Term cycling.** One term per concept now: "người nộp", "người lập mô hình", "thay đổi nhỏ nhất", "khả thi", "điểm" = *p*, "phương án" = a candidate.

## Fact fixes found during the review

- **3.3 Wachter.** Removed "Cách tìm này chỉ cần gọi được mô hình". Wachter optimises with ADAM, so the method needs gradients. "Without opening the black box" refers to the person who receives the explanation.
- **3.3 DiCE.** "Tốt không kém LIME" became "tốt hơn LIME trong đa số cấu hình, trừ LendingClub", which is what the paper says (dice_p.txt lines 1041 and 1049).
- **4.2 assumption (c).** Now "*I* = 20 hay *I* = 25", because B = (25; 4; 0) also sits exactly on L3's threshold.
- **Section 6.** The limits note is now its own sentence: one example profile, 20 made-up profiles, a hand-set tree.

## Still open (team decisions, not changed)

- **AI-tool note in 7.2.** The S05 brief asks for a source note on any AI tools used, and 7.2 has none.
- **Slides.** Not made.
- **Yellow placeholders on the cover**, still to fill in:
  - faculty name, lecturer, class code and group number;
  - the two other members' names and student IDs;
  - everyone's part ("phần phụ trách");
  - the month.
  - The university line is also yellow; it only needs checking.

## Reader's verdict after round 2

X2: "Fairly human already. It reads like a careful student report rather than a generated one."

Still visible:
- many "…, nên …" joins and the hedge "chỉ";
- the "claim: explanation" colon;
- one topic sentence per outline point in 5.3 (this comes from the outline).
