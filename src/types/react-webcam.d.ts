declare module 'react-webcam' {
  import { Component } from 'react';

  interface WebcamProps {
    audio?: boolean;
    audioConstraints?: MediaStreamConstraints | boolean;
    forceScreenshot?: boolean;
    imageSettings?: ImageSettings;
    mirrored?: boolean;
    onLoadedMetadata?: (e: Event) => void;
    onUserMedia?: (e: Event) => void;
    onUserMediaError?: (e: Error) => void;
    peerjs?: boolean;
    playsinline?: boolean;
    screenshotFormat?: 'image/webp' | 'image/png' | 'image/jpeg';
    screenshotQuality?: number;
    style?: React.CSSProperties;
    videoConstraints?: MediaTrackConstraints | boolean;
    width?: number | string;
    height?: number | string;
    className?: string;
  }

  interface ImageSettings {
    width?: number;
    height?: number;
    quality?: number;
  }

  export default class Webcam extends Component<WebcamProps> {
    getScreenshot(): string | null;
    getCanvas(): HTMLCanvasElement | null;
    stream: MediaStream | null;
  }
}