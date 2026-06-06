/// <reference types="vite/client" />

declare module '*.excalidrawlib' {
  interface ExcalidrawLibElement {
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    strokeColor: string;
    backgroundColor: string;
    fillStyle: string;
    strokeWidth: number;
    opacity: number;
    angle: number;
    points?: [number, number][];
    roundness?: { type: number; value?: number } | null;
  }
  const value: {
    type: string;
    version: number;
    libraryItems: Array<{
      status: string;
      name: string;
      elements: ExcalidrawLibElement[];
    }>;
  };
  export default value;
}
