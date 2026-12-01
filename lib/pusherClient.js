import PusherClient from "pusher-js";

export const getPusherClient = () => {
  if (!process.env.NEXT_PUBLIC_PUSHER_KEY || !process.env.NEXT_PUBLIC_PUSHER_CLUSTER) {
    console.warn("Pusher environment variables are missing");
    return null;
  }
  
  // Singleton pattern to avoid multiple connections in development
  if (!window.pusherClient) {
    window.pusherClient = new PusherClient(process.env.NEXT_PUBLIC_PUSHER_KEY, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
    });
  }
  return window.pusherClient;
};
