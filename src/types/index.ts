// Global types for the Polls App

export interface GlobalConfig {
  allowedSegments: string[];
  endpoint: string;
  steps: any[]; // Using any for now, would be properly typed in a real app
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface UUID {
  uuid: string;
}