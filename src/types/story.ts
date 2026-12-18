export interface ProductStoryShot {
  src: string;
  alt: string;
  note: string;
  sample?: boolean;
  film?: boolean;
}

export interface ProductStoryFeature {
  title: string;
  text: string;
  shot?: ProductStoryShot;
}

export interface ProductStoryStep {
  title: string;
  text: string;
}

export interface ProductStoryDaily {
  who: string;
  text: string;
}

export interface ProductStorySaving {
  title: string;
  text: string;
}

export interface ProductStoryData {
  headline?: string;
  about?: string[];
  madeFor?: string[];
  heroShot?: ProductStoryShot;
  features?: ProductStoryFeature[];
  daily?: ProductStoryDaily[];
  savings?: ProductStorySaving[];
  steps?: ProductStoryStep[];
  worksWith?: string[];
  demoVideoUrl?: string;
  showVideo?: boolean;
  showSlides?: boolean;
}
