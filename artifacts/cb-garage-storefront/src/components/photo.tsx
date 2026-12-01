import Image, { type ImageProps } from "next/image";

/** next/image that also accepts any external https image URL entered in the admin. */
export default function Photo(props: ImageProps) {
  const external = typeof props.src === "string" && /^https?:\/\//i.test(props.src);
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} unoptimized={external || props.unoptimized} />;
}
