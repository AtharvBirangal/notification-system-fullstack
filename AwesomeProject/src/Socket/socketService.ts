/**
 * Lightweight WebSocket service for the app.
 * - Provides connect/send/disconnect helpers
 * - Supports subscribing to events: 'connected' | 'disconnected' | 'message' | 'inAppMessage' | 'error'
 * - Includes a `simulateInAppMessage` helper for local testing
 */

export type InAppMessagePayload = {
  id: string;
  type: string;
  title: string;
  body?: string;
  timestamp?: number;
  [key: string]: any;
};

type Listener = (payload?: any) => void;

class SocketService {
  private ws: WebSocket | null = null;
  private listeners: Record<string, Set<Listener>> = {};

  connect(url: string) {
    this.disconnect();
    this.ws = new WebSocket(url);

    this.ws.onopen = () => this.emit('connected');
    this.ws.onmessage = (ev) => {
      let data: any = ev.data;
      try {
        data = JSON.parse(ev.data);
      } catch (e) {
        // leave data as raw
      }

      this.emit('message', data);

      // convention: { type: 'inApp', payload: {...} }
      if (data && data.type === 'inApp' && data.payload) {
        this.emit('inAppMessage', data.payload);
      }
    };

    this.ws.onerror = (err) => this.emit('error', err);
    this.ws.onclose = () => this.emit('disconnected');
  }

  disconnect() {
    if (this.ws) {
      try {
        this.ws.close();
      } catch (e) {
        /* ignore */
      }
      this.ws = null;
    }
  }

  send(obj: any) {
    if (!this.ws) throw new Error('WebSocket not connected');
    const data = typeof obj === 'string' ? obj : JSON.stringify(obj);
    this.ws.send(data);
  }

  on(event: string, cb: Listener) {
    this.listeners[event] = this.listeners[event] || new Set();
    this.listeners[event].add(cb);
  }

  off(event: string, cb: Listener) {
    this.listeners[event]?.delete(cb);
  }

  private emit(event: string, payload?: any) {
    this.listeners[event]?.forEach((cb) => {
      try {
        cb(payload);
      } catch (e) {
        // swallow listener errors
        // console.warn('Socket listener error', e);
      }
    });
  }

  // Dev helper: simulate a received in-app message
  simulateInAppMessage(payload?: Partial<InAppMessagePayload>) {
    const msg: InAppMessagePayload = {
      id: `live_${Date.now()}`,
      type: payload?.type ?? 'marketing',
      title: payload?.title ?? 'Live: Special offer just for you',
      body: payload?.body ?? 'Tap to view the offer',
      timestamp: payload?.timestamp ?? Date.now(),
      ...payload,
    };

    // The same event that real server message would trigger
    this.emit('inAppMessage', msg);
    // and generic message event
    this.emit('message', { type: 'inApp', payload: msg });
  }
}

const socketService = new SocketService();
export default socketService;