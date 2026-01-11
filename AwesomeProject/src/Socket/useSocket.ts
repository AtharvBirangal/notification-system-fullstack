import { useEffect } from 'react';
import socketService, { InAppMessagePayload } from './socketService';

type Options = {
  url?: string;
  autoConnect?: boolean;
  onInAppMessage?: (payload: InAppMessagePayload) => void;
};

export default function useSocket({ url, autoConnect = false, onInAppMessage }: Options) {
  useEffect(() => {
    if (autoConnect && url) {
      socketService.connect(url);
    }

    const handler = (p: InAppMessagePayload) => {
      onInAppMessage?.(p);
    };

    if (onInAppMessage) socketService.on('inAppMessage', handler);

    return () => {
      if (onInAppMessage) socketService.off('inAppMessage', handler);
      if (autoConnect && url) socketService.disconnect();
    };
  }, [url, autoConnect, onInAppMessage]);

  return socketService;
}
