import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      <path d="M12 6c1.25-1.25 3.12-1.25 4.37 0 1.25 1.25 1.25 3.13 0 4.38-1.25 1.25-3.12 1.25-4.37 0-1.25-1.25-1.25-3.13 0-4.38z" />
    </svg>
  ),
};
