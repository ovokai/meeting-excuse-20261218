# The Funniest Excuse for Missing a Meeting

[![Competition](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![Rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/ovokai/meeting-excuse-20261218/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![Reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/ovokai/meeting-excuse-20261218/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

A make.fun one-liner entry: a zero-dependency Node program that writes a
single short excuse — the funniest thing an employee could actually say to
their boss after completely forgetting an important meeting — to
`entry.txt`.

The excuse delegates blame from past me to future me, who has inconveniently
just quit, leaving nobody accountable. It is one English sentence, well
under the 20-word and 150-character limits, and the program self-checks
both limits before writing.

## Run

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` if that environment
variable is set, otherwise to a local `output/` directory beside
`main.ts`.
