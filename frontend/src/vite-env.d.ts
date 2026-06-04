/// <reference types="vite/client" />

interface OverlayApi {
  backendUrl: string;
  minimizeWindow: () => Promise<void>;
}

interface Window {
  overlayApi?: OverlayApi;
}
