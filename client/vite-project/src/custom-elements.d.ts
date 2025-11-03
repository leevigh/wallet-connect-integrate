import type React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'appkit-wallet-button': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        wallet?: string;
        [key: string]: any;
      };
    }
  }
}

export {};


