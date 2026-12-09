# TOEFL Core Vocabulary

This workspace contains a curated TOEFL-focused vocabulary dataset.

## Files

- `data/toefl_core_vocabulary.csv`: core academic and high-frequency TOEFL vocabulary.

## CSV Fields

- `word`: English vocabulary item
- `pos`: part of speech
- `zh_meaning`: Chinese meaning
- `en_meaning`: concise English definition
- `example`: original example sentence
- `tags`: topic labels for filtering or study grouping

The dataset is original and curated for study use. It is not copied from any official TOEFL publication.

## Expanded vocabulary library

`data/toefl_core_vocabulary.csv` now combines the original 254 curated TOEFL-focused entries with a deduplicated English Core 3000 list (NGSL + supplementary words + NAWL) for 3,093 unique words. Entries carry Chinese glosses, examples, and source tags; the added dataset also includes POS, IPA, CEFR band, frequency rank, and collocations. Source attribution and license details are in `data/SOURCES.md`.

The current word and study mode are saved in this browser's local storage, so refreshing or reopening the site resumes from the last word on the same browser/device.

This is a broad TOEFL study base, not an ETS-published official word list. ETS's official vocabulary publication is a copyrighted book; its full entries are not copied into this project.

## 发布地址

https://blue-sky-f.github.io/Toefl-practice/
