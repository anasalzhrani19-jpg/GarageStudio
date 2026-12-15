import type { Language } from '../content/homepageContent';

interface HandwrittenStudioMarkProps {
  lang: Language;
  className?: string;
}

export function HandwrittenStudioMark({
  lang,
  className = 'h-auto w-[92px] sm:w-[104px]',
}: HandwrittenStudioMarkProps) {
  if (lang === 'ar') {
    return (
      <svg
        viewBox="0 0 156 80"
        className={className}
        fill="none"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="4.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Line 1: ستوديو */}
          <path d="M 146 21 C 145 27, 139 28, 137 21 C 136 27, 130 28, 128 21 C 127 27, 122 28, 118 27" />
          <path d="M 118 27 C 115 27, 113 24, 112 19 C 111 25, 107 27, 101 27" />
          <circle cx="109" cy="12" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="116" cy="12" r="2.3" fill="currentColor" stroke="none" />
          <path d="M 101 27 C 96 27, 92 25, 93 19 C 94 14, 101 15, 101 21 C 101 28, 93 34, 86 35" />
          <path d="M 79 18 C 84 21, 84 26, 78 27 L 69 27" />
          <path d="M 62 20 C 61 25, 57 27, 50 27" />
          <circle cx="54" cy="34" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="61" cy="34" r="2.3" fill="currentColor" stroke="none" />
          <path d="M 50 27 C 44 27, 40 25, 41 19 C 42 14, 49 15, 49 21 C 49 28, 41 34, 34 35" />

          {/* Line 2: جراج */}
          <path d="M 126 50 C 131 48, 137 49, 138 53 L 116 57" />
          <circle cx="126" cy="65" r="2.4" fill="currentColor" stroke="none" />
          <path d="M 116 57 L 112 57 C 109 62, 105 68, 97 70" />
          <path d="M 91 44 L 91 58" />
          <path d="M 79 50 C 84 48, 88 49, 89 53 L 69 55 C 64 58, 65 68, 74 71 C 82 73, 87 68, 86 63" />
          <circle cx="77" cy="63" r="2.4" fill="currentColor" stroke="none" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 156 80"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="4.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Line 1: GaRaGe */}
        <path d="M 27 14 C 22 8, 12 10, 9 20 C 7 29, 13 35, 22 33 C 27 32, 29 26, 27 23 L 19 23" />
        <path d="M 35 19 C 39 15, 47 16, 47 22 L 47 33" />
        <path d="M 47 23 C 42 20, 34 23, 34 29 C 34 34, 42 35, 47 30" />
        <path d="M 55 12 L 54 33" />
        <path d="M 55 12 C 66 10, 71 15, 69 20 C 67 24, 59 24, 55 24 L 69 34" />
        <path d="M 76 19 C 80 15, 88 16, 88 22 L 88 34" />
        <path d="M 88 24 C 83 21, 75 23, 75 29 C 75 34, 83 35, 88 30" />
        <path d="M 114 14 C 109 8, 99 10, 96 20 C 94 29, 100 35, 109 33 C 114 32, 116 26, 114 23 L 106 23" />
        <path d="M 122 25 L 137 23 C 138 17, 132 15, 127 17 C 122 19, 121 29, 127 33 C 132 35, 137 32, 139 29" />

        {/* Line 2: studio */}
        <path d="M 23 52 C 20 48, 12 49, 11 53 C 10 58, 24 57, 23 63 C 22 68, 13 69, 10 65" />
        <path d="M 35 43 L 35 62 C 35 67, 39 68, 43 66" />
        <path d="M 29 50 L 42 49" />
        <path d="M 48 52 L 48 62 C 48 68, 57 69, 62 63" />
        <path d="M 62 52 L 62 67" />
        <path d="M 84 42 L 84 67" />
        <path d="M 84 54 C 78 50, 69 52, 69 60 C 69 66, 77 69, 84 64" />
        <path d="M 93 52 L 93 67" />
        <circle cx="93" cy="44" r="2.6" fill="currentColor" stroke="none" />
        <path d="M 110 51 C 103 51, 101 57, 102 62 C 103 67, 112 68, 117 63 C 119 58, 117 51, 110 51 Z" />
      </g>
    </svg>
  );
}

export function HandwrittenClientsMark({
  lang,
  className = 'h-16 w-auto sm:h-20 md:h-[88px]',
}: HandwrittenStudioMarkProps) {
  if (lang === 'ar') {
    return (
      <svg
        viewBox="0 0 162 80"
        className={className}
        fill="none"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="4.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Line 1 (nudged right): عملاء */}
          <path d="M 149 17 C 143 13, 136 17, 139 23 C 141 26, 146 26, 150 24 L 132 26" />
          <path d="M 132 26 C 129 20, 121 20, 121 26 C 121 31, 129 31, 131 26 L 113 26" />
          <path d="M 113 26 L 102 11" />
          <path d="M 111 10 L 98 26 C 102 28, 109 27, 113 25" />
          <path d="M 89 18 C 83 16, 80 20, 85 23 L 78 26" />

          {/* Line 2 (nudged left): قراج */}
          <path d="M 98 56 C 92 56, 91 48, 98 48 C 104 48, 105 55, 98 57 L 84 57" />
          <circle cx="94" cy="41.5" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="101" cy="41.5" r="2.3" fill="currentColor" stroke="none" />
          <path d="M 84 57 C 80 62, 75 68, 67 70" />
          <path d="M 60 44 L 60 58" />
          <path d="M 47 50 C 52 48, 56 49, 57 53 L 37 55 C 32 58, 33 68, 42 71 C 50 73, 55 68, 54 63" />
          <circle cx="45" cy="63" r="2.4" fill="currentColor" stroke="none" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 166 78"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="4.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Line 1 (nudged left): GaRaGe */}
        <path d="M 27 14 C 22 8, 12 10, 9 20 C 7 29, 13 35, 22 33 C 27 32, 29 26, 27 23 L 19 23" />
        <path d="M 35 19 C 39 15, 47 16, 47 22 L 47 33" />
        <path d="M 47 23 C 42 20, 34 23, 34 29 C 34 34, 42 35, 47 30" />
        <path d="M 55 12 L 54 33" />
        <path d="M 55 12 C 66 10, 71 15, 69 20 C 67 24, 59 24, 55 24 L 69 34" />
        <path d="M 76 19 C 80 15, 88 16, 88 22 L 88 34" />
        <path d="M 88 24 C 83 21, 75 23, 75 29 C 75 34, 83 35, 88 30" />
        <path d="M 114 14 C 109 8, 99 10, 96 20 C 94 29, 100 35, 109 33 C 114 32, 116 26, 114 23 L 106 23" />
        <path d="M 122 25 L 137 23 C 138 17, 132 15, 127 17 C 122 19, 121 29, 127 33 C 132 35, 137 32, 139 29" />

        {/* Line 2 (nudged right): clients */}
        <path d="M 50 54 C 46 50, 37 51, 36 59 C 36 66, 44 68, 50 64" />
        <path d="M 58 42 L 58 67" />
        <path d="M 67 52 L 67 67" />
        <circle cx="67" cy="44" r="2.6" fill="currentColor" stroke="none" />
        <path d="M 77 59 L 91 57 C 92 52, 86 50, 81 52 C 76 54, 76 63, 82 67 C 87 68, 91 65, 93 63" />
        <path d="M 101 52 L 101 67" />
        <path d="M 101 56 C 105 50, 115 51, 115 57 L 115 67" />
        <path d="M 128 43 L 128 62 C 128 67, 132 68, 136 66" />
        <path d="M 122 50 L 135 49" />
        <path d="M 154 53 C 151 49, 143 50, 142 54 C 141 59, 155 58, 154 64 C 153 69, 144 70, 141 66" />
      </g>
    </svg>
  );
}
