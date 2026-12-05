import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

function BasePixelSvg({
  size = 18,
  children,
  className = "",
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-crisp shrink-0 ${className}`}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconGitHub(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M5 1h6v1h2v2h1v6h-1v2h-2v3H9v-3H7v3H5v-3H3v-2H2V4h1V2h2V1zm0 2H4v1H3v5h1v2h2V9h4v2h2V9h1V4h-1V3H5zm0 3h2v2H5V6zm4 0h2v2H9V6z"
      />
    </BasePixelSvg>
  );
}

export function IconLinkedIn(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M2 2h12v12H2V2zm2 2v2h2V4H4zm0 3v5h2V7H4zm3 0v5h2V9h2v3h2V8h-1V7H9v1H7V7z"
      />
    </BasePixelSvg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M1 3h14v10H1V3zm2 2v1h2v1h2v1h2V7h2V6h2V5H3zm0 3v3h10V8h-2v1H9v1H7V9H5V8H3z"
      />
    </BasePixelSvg>
  );
}

export function IconFileSpec(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M3 1h7v1h1v1h1v1h1v11H3V1zm2 2v10h6V6H9V3H5zm1 4h4v1H6V7zm0 2h4v1H6V9zm0 2h3v1H6v-1z"
      />
    </BasePixelSvg>
  );
}

export function IconExternal(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M9 2h5v5h-2V5h-2v2H8V5h2V4H9V2zM6 7h2v2H6V7zM2 4h5v2H4v6h6v-3h2v5H2V4z"
      />
    </BasePixelSvg>
  );
}

export function IconSun(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M7 1h2v2H7V1zm0 12h2v2H7v-2zM1 7h2v2H1V7zm12 0h2v2h-2V7zM3 3h2v2H3V3zm8 0h2v2h-2V3zM3 11h2v2H3v-2zm8 0h2v2h-2v-2zM5 5h6v6H5V5zm2 2v2h2V7H7z"
      />
    </BasePixelSvg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M6 2h4v2H8v2H7v4h2v1h3v2H6v-1H4v-2H3V6h1V4h2V2zm5 1h2v2h-2V3z"
      />
    </BasePixelSvg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path fill="currentColor" d="M2 3h12v2H2V3zm0 4h12v2H2V7zm0 4h12v2H2v-2z" />
    </BasePixelSvg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M3 3h2v2H3V3zm8 0h2v2h-2V3zM5 5h2v2H5V5zm4 0h2v2H9V5zM7 7h2v2H7V7zM5 9h2v2H5V9zm4 0h2v2H9V9zm-6 2h2v2H3v-2zm8 0h2v2h-2v-2z"
      />
    </BasePixelSvg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M12 3h2v2h-2V3zm-2 2h2v2h-2V5zM8 7h2v2H8V7zM6 9h2v2H6V9zM4 7h2v2H4V7zM2 5h2v2H2V5zm4 6h2v2H6v-2z"
      />
    </BasePixelSvg>
  );
}

export function IconWarning(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M7 2h2v2h2v3h2v3h2v4H1v-4h2V7h2V4h2V2zm0 4v4h2V6H7zm0 5v2h2v-2H7z"
      />
    </BasePixelSvg>
  );
}

export function IconNodeMesh(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M1 1h4v4H1V1zm10 0h4v4h-4V1zM6 6h4v4H6V6zM1 11h4v4H1v-4zm10 0h4v4h-4v-4zM5 3h6v1H5V3zM3 5h1v6H3V5zm9 0h1v6h-1V5zM5 5h1v1H5V5zm5 0h1v1h-1V5zM5 10h1v1H5v-1zm5 0h1v1h-1v-1z"
      />
    </BasePixelSvg>
  );
}

export function IconServerStack(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M2 2h12v4H2V2zm2 1v2h2V3H4zm4 1h4v1H8V4zM2 7h12v4H2V7zm2 1v2h2V8H4zm4 1h4v1H8V9zm-6 3h12v2H2v-2z"
      />
    </BasePixelSvg>
  );
}

export function IconLocationPin(props: IconProps) {
  return (
    <BasePixelSvg {...props}>
      <path
        fill="currentColor"
        d="M5 1h6v2h2v5h-2v3H9v2H7v-2H5V8H3V3h2V1zm2 3v3h2V4H7z"
      />
    </BasePixelSvg>
  );
}
