import type { MotionOptions, MotionController } from "./motion-runtime";

export type GlassArt =
  | string
  | {
      style?: "streak" | "marble";
      colors: string[];
      scale?: number;
      warp?: number;
      angle?: number;
      gloss?: number;
      veins?: number;
    };

export type GlassFolderFile = { name: string; meta?: string; art?: GlassArt };
export type GlassFolderItem = {
  label: string;
  tone?: "light" | "dark";
  art?: GlassArt;
  seed?: number;
  action?: "add" | "more";
  href?: string;
  target?: string;
  files?: GlassFolderFile[];
};

/** 站点适配：单文件夹实例 + 点击文件后的跳转回调 */
export type GlassFolderOptions = MotionOptions & {
  folder?: GlassFolderItem;
  onSelect?: (folder: GlassFolderItem) => void;
};

export function mountGlassFolder(target: HTMLElement, options?: GlassFolderOptions): MotionController;
