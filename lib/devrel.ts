import { DevrelItem } from "@/types/devrel";
import { THUMB_WIDTHS, thumbSrc as src, thumbSrcSet as srcSet } from "@/lib/thumbs";

export function thumbSrc(item: DevrelItem, width: (typeof THUMB_WIDTHS)[number] = 960) {
  return src("devrel", item.thumbnail, width);
}

export function thumbSrcSet(item: DevrelItem) {
  return srcSet("devrel", item.thumbnail);
}
