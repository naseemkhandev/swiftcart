export function publicMetadata(path, title, description, index = true) {
  const url = "https://swiftcart.naseemkhan.dev" + path;
  const images = ["https://naseemkhan.dev/images/projects/swiftcart/1.webp"];
  return {
    title: { absolute: title },
    description,
    robots: { index, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
