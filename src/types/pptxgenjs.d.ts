// Type definitions for pptxgenjs
declare module 'pptxgenjs' {
  class PptxGenJS {
    author?: string;
    company?: string;
    title?: string;
    addSlide(): Slide;
    writeFile(fileName?: string): Promise<void>;
    write(outputType?: 'blob' | 'base64' | 'binarystring' | 'uint8array'): Promise<Blob | string | ArrayBuffer | Uint8Array>;
  }

  interface Slide {
    addText(text: string, options?: TextOptions): Slide;
    addChart(type: string, data: unknown[], options?: ChartOptions): Slide;
    addImage(options: ImageOptions): Slide;
    addShape(shape: string, options?: ShapeOptions): Slide;
  }

  interface TextOptions {
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    fontSize?: number;
    fontFace?: string;
    color?: string;
    bold?: boolean;
    italic?: boolean;
    align?: 'left' | 'center' | 'right';
    valign?: 'top' | 'middle' | 'bottom';
  }

  interface ChartOptions {
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    title?: string;
    showTitle?: boolean;
    showLegend?: boolean;
    legendPos?: 'b' | 't' | 'l' | 'r';
    [key: string]: unknown;
  }

  interface ImageOptions {
    path: string;
    x?: number;
    y?: number;
    w?: number;
    h?: number;
  }

  interface ShapeOptions {
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    fill?: string;
    line?: string;
  }

  const pptxgen: PptxGenJS;
  export = pptxgen;
}