import OpenGraphImage, { alt, size, contentType } from "./opengraph-image";

// X/Twitter looks for its own image file; reuse the same picture.
export { alt, size, contentType };
export default OpenGraphImage;
