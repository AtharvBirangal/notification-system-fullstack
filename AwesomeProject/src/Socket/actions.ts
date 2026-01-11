import { InAppMessagePayload } from './socketService';

export function handleInAppMessage(payload: InAppMessagePayload) {
  // Dummy handler for in-app messages.
  // TODO: Replace with your real action: e.g., update redux / context, show toast, or navigate to a screen.
  // Example: store.dispatch(addNotification(payload)) or show an in-app banner.
  console.log('handleInAppMessage called with:', payload);
}
