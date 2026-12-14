"use client";

import { useId } from "react";

type Props = { className?: string; title?: string };

const a11y = (title?: string) =>
  title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const, focusable: "false" as const };

const BOWL = "M14 5h5a7 7 0 0 1 0 14h-5z";
const WORD = "M78 0V-1760H543Q689 -1760 774 -1695Q860 -1630 897 -1510Q934 -1390 934 -1224Q934 -1064 903 -946Q872 -827 792 -762Q713 -697 567 -697H424V0ZM424 -1013H444Q542 -1013 564 -1068Q586 -1123 586 -1230Q586 -1330 564 -1384Q543 -1439 463 -1439H424ZM1038 0 1208 -1760H1805L1972 0H1639L1614 -284H1402L1380 0ZM1427 -565H1587L1510 -1460H1494ZM2539 16Q2298 16 2191 -104Q2085 -224 2085 -486V-658H2433V-438Q2433 -377 2451 -342Q2470 -308 2516 -308Q2564 -308 2582 -336Q2601 -364 2601 -428Q2601 -509 2585 -564Q2569 -618 2529 -668Q2490 -717 2420 -783L2262 -933Q2085 -1100 2085 -1315Q2085 -1540 2189 -1658Q2294 -1776 2492 -1776Q2734 -1776 2835 -1647Q2937 -1518 2937 -1255H2579V-1376Q2579 -1412 2558 -1432Q2538 -1452 2503 -1452Q2461 -1452 2441 -1428Q2422 -1405 2422 -1368Q2422 -1331 2442 -1288Q2462 -1245 2521 -1189L2724 -994Q2785 -936 2836 -872Q2887 -807 2918 -722Q2949 -636 2949 -513Q2949 -265 2857 -124Q2766 16 2539 16ZM3059 0 3229 -1760H3826L3993 0H3660L3635 -284H3423L3401 0ZM3448 -565H3608L3531 -1460H3515ZM4142 0V-1760H4682Q4817 -1760 4886 -1698Q4955 -1637 4978 -1526Q5002 -1416 5002 -1267Q5002 -1123 4965 -1037Q4929 -951 4828 -918Q4911 -901 4944 -836Q4978 -770 4978 -666V0H4631V-689Q4631 -766 4599 -784Q4568 -803 4498 -803V0ZM4500 -1108H4585Q4658 -1108 4658 -1267Q4658 -1370 4642 -1402Q4626 -1434 4582 -1434H4500Z";

export function Mark({ className, title }: Props) {
  const clip = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} {...a11y(title)}>
      <defs>
        <clipPath id={clip}>
          <path d={BOWL} />
        </clipPath>
      </defs>
      <rect width="32" height="32" fill="#141413" />
      <rect x="6" y="5" width="8" height="22" fill="#fbfcf9" />
      <path d={BOWL} fill="#fbfcf9" />
      <g clipPath={`url(#${clip})`}>
        <path d="M14 5h4v14h-4zM22 5h4v14h-4z" fill="#c8282b" />
      </g>
      <path d="M14 19h12l-2 3-2-1.5-2 1.5-2-1.5-2 1.5z" fill="#f2b705" />
    </svg>
  );
}

export function Wordmark({ className, title }: Props) {
  return (
    <svg viewBox="78 -1776 4924 1792" className={className} {...a11y(title)}>
      <path d={WORD} fill="currentColor" />
    </svg>
  );
}
