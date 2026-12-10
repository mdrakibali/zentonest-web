import type { ReactElement } from "react";

import type { INDUSTRIES } from "@/constants/industries.constant";

type IndustryIconName = (typeof INDUSTRIES)[number]["icon"];

const artwork = {
  travel: (
    <>
      <path d="M4 3h24v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V3Z" opacity=".45" />
      <path d="M7 11h18v15h3v3h-9V18a3 3 0 0 0-6 0v11H4v-3h3V11Z" />
    </>
  ),
  media: (
    <>
      <path d="M4 13h24v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V13Z" opacity=".45" />
      <path d="m4 7 4-1-2 6-4 1 2-6Zm6-1 4-1-2 6-4 1 2-6Zm6-1 4-1-2 6-4 1 2-6Zm6-1 4-1 1 5-7 2 2-6ZM5 15h5l-3 5H4l1-5Zm7 0h5l-3 5H9l3-5Zm7 0h5l-3 5h-5l3-5Zm7 0h2v5h-5l3-5Z" />
    </>
  ),
  logistics: (
    <>
      <path
        d="M3 15 6 7h13l8 8v7H3v-7Zm7-6-2 5h5V9h-3Zm6 0v5h7l-5-5h-2Z"
        fillRule="evenodd"
        opacity=".45"
      />
      <path d="M2 17h28v5a2 2 0 0 1-2 2h-2a4 4 0 0 0-8 0h-5a4 4 0 0 0-8 0H4a2 2 0 0 1-2-2v-5Z" />
      <circle cx="9" cy="24" r="2.5" />
      <circle cx="22" cy="24" r="2.5" />
    </>
  ),
  energy: (
    <>
      <rect x="26" y="12" width="4" height="8" rx="1.5" opacity=".45" />
      <path
        d="M5 7h20a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3Zm11 3-5 7h4l-1 5 6-8h-4l1-4h-1Z"
        fillRule="evenodd"
      />
    </>
  ),
  mortgage: (
    <>
      <path d="M4 13 14 4a3 3 0 0 1 4 0l10 9v13a3 3 0 0 1-3 3h-4V18a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v11H7a3 3 0 0 1-3-3V13Z" />
      <rect x="14" y="19" width="4" height="10" rx="1" opacity=".45" />
    </>
  ),
  food: (
    <>
      <path d="M8 2c3 0 5 3.4 5 7 0 2.8-1.4 4.8-3.5 5.5V29a1.5 1.5 0 0 1-3 0V14.5C4.4 13.8 3 11.8 3 9c0-3.6 2-7 5-7Z" />
      <path
        d="M20 2c3.7 1.2 6 7 6 14v2h-5v11a1.5 1.5 0 0 1-3 0V4a2 2 0 0 1 2-2Z"
        opacity=".45"
      />
    </>
  ),
  automotive: (
    <>
      <path
        d="M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26Zm0 4a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z"
        fillRule="evenodd"
      />
      <path
        d="m8 12 6 1.6a3 3 0 0 1 4 0l6-1.6v3l-5.2 2.4L18 25h-4l-.8-7.6L8 15v-3Z"
        opacity=".45"
      />
    </>
  ),
  sports: (
    <>
      <path
        d="M3 14c4 4 22 4 26 0v7c0 2.4-4.6 4.6-10 5v-5h-6v5c-5.4-.4-10-2.6-10-5v-7Z"
        opacity=".45"
      />
      <path d="M4 10c2-1.7 5.2-2.8 9-3v4l-5 2-4-3Zm11-3c3.2-.1 6.8.4 9 1.5l-3 3.5-6-1V7Zm11 2.4c1.6.8 2.5 1.6 2.5 2.6 0 1.2-1.5 2.4-4.4 3.2l-1.6-2 3.5-3.8ZM3 12l3.2 2.4L5 16c-1.7-.7-2.5-1.5-2.5-2.5 0-.6.2-1 .5-1.5Zm7 2 5-1 5 .8 2 2.1c-4 .7-8.8.7-12.5-.1L10 14Z" />
    </>
  ),
  finance: (
    <>
      <path
        d="m16 3 12 8H4l12-8ZM5 15h3v8H5zm9 0h4v8h-4zm10 0h3v8h-3z"
        opacity=".45"
      />
      <path d="M4 12h24v3H4zM3 25h26v4H3z" />
    </>
  ),
  banking: (
    <>
      <path d="M5 6h22a2 2 0 0 1 2 2v4H3V8a2 2 0 0 1 2-2Z" />
      <path
        d="M3 15h26v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8Zm5 4v3h7v-3H8Zm10 0v3h4v-3h-4Z"
        fillRule="evenodd"
        opacity=".45"
      />
    </>
  ),
  aviation: (
    <>
      <path
        d="M13 12 5 17v4l8-3 3-2 3 2 8 3v-4l-8-5h-6ZM9 26l5-4h4l5 4v2l-7-2-7 2v-2Z"
        opacity=".45"
      />
      <path d="M16 2c2 0 3.4 2.6 3.4 6.3L18 25a2 2 0 0 1-4 0L12.6 8.3C12.6 4.6 14 2 16 2Z" />
    </>
  ),
  construction: (
    <>
      <path
        d="M8 4h14a3 3 0 0 1 3 3v17H7V7a3 3 0 0 1 1-3Zm3 5v3h3V9h-3Zm7 0v3h3V9h-3Zm-7 6v3h3v-3h-3Zm7 0v3h3v-3h-3Z"
        fillRule="evenodd"
        opacity=".45"
      />
      <rect x="4" y="26" width="24" height="3" rx="1.5" />
    </>
  ),
  education: (
    <>
      <circle cx="16" cy="7" r="4" opacity=".45" />
      <path
        d="M5 10c4.6.3 7.6 2.1 10 5v14c-2.6-2.7-6-4.2-10-4.8V10Zm3 6v2.5l4 2v-2.4L8 16Zm19-6v14.2c-4 .6-7.4 2.1-10 4.8V15c2.4-2.9 5.4-4.7 10-5Z"
        fillRule="evenodd"
      />
    </>
  ),
  oil: (
    <>
      <path d="m3 11 6-6 2 2-6 6a1.4 1.4 0 1 1-2-2Z" opacity=".45" />
      <path
        d="M12 7a4 4 0 0 1 3-1h5l-4 4h-7l3-3Zm8 4 4-4 4 4v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-9l4-4h9l4-4-1 3Zm-3 7c-1.2 1.9-3 3.7-3 5.1a3 3 0 1 0 6 0c0-1.4-1.8-3.2-3-5.1Z"
        fillRule="evenodd"
      />
    </>
  ),
  fintech: (
    <>
      <path d="M10 3h12l-3 5h-6l-3-5Z" />
      <path
        d="M12 10h8l5.5 7a8 8 0 0 1-6.3 13h-6.4a8 8 0 0 1-6.3-13l5.5-7Z"
        opacity=".5"
      />
      <path
        d="M19 17c-.7-.8-1.8-1.2-3-1.2-1.5 0-2.6.8-2.6 1.9 0 2.9 5.4 1.4 5.4 4.2 0 1.2-1.1 2-2.8 2-1.3 0-2.4-.5-3.2-1.4m3.2-8v10.7"
        fill="none"
        stroke="var(--card)"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </>
  ),
  realEstate: (
    <>
      <path
        d="M5 10h8v14H5V10Zm3 3v3h2v-3H8Zm0 5v3h2v-3H8Zm7-13h12v19H15V5Zm3 4v3h2V9h-2Zm5 0v3h2V9h-2Zm-5 6v3h2v-3h-2Zm5 0v3h2v-3h-2Zm-4 5v4h4v-4h-4Z"
        fillRule="evenodd"
        opacity=".45"
      />
      <rect x="3" y="26" width="26" height="3" rx="1.5" />
    </>
  ),
  health: (
    <>
      <path
        d="M3 18h6l2.3-4.1 4 7.1a1 1 0 0 0 1.8-.1l3.6-7.7L23 18h6c-2.7 4.6-7.5 7.9-13 11-5.5-3.1-10.3-6.4-13-11Z"
        opacity=".45"
      />
      <path d="M2 13a7.5 7.5 0 0 1 14-4 7.5 7.5 0 0 1 14 4c0 1-.2 2-.5 3h-5.1l-2.8-5.3a1 1 0 0 0-1.8.1l-3.7 7.6-3.9-6.9a1 1 0 0 0-1.8 0l-2.6 4.5H2.5c-.3-1-.5-2-.5-3Z" />
    </>
  ),
  retail: (
    <>
      <path
        d="M11 14V8a5 5 0 0 1 10 0v6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
        opacity=".55"
      />
      <path
        d="M7 11h2v4a3 3 0 1 0 6 0v-4h2v4a3 3 0 0 0 6 0v-4h2l3 14a3.3 3.3 0 0 1-3.2 4H7.2A3.3 3.3 0 0 1 4 25l3-14Zm5 11v2h8v-2h-8Z"
        fillRule="evenodd"
      />
    </>
  ),
} satisfies Record<IndustryIconName, ReactElement>;

export function IndustryIcon({ name }: { name: IndustryIconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="currentColor"
      className="size-8 shrink-0 text-success"
    >
      {artwork[name]}
    </svg>
  );
}
