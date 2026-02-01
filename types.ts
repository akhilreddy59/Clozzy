export enum AuthMode {
  SIGN_IN = 'SIGN_IN',
  SIGN_UP = 'SIGN_UP',
}

export enum StylePreference {
  MINIMALIST = 'Minimalist',
  STREETWEAR = 'Streetwear',
  FORMAL = 'Formal',
  AVANT_GARDE = 'Avant-Garde',
  VINTAGE = 'Vintage',
}

export interface UserData {
  email: string;
  password: string;
  fullName?: string;
  stylePreference?: StylePreference;
}

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}
