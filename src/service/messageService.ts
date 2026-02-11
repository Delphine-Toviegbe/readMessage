import { messages } from '../data/messages';

export const findMessage = (app: string | null, contact: string | null) => {
  return messages.find(
    (msg) =>
      (!app || msg.app === app) &&
      (!contact || msg.contact === contact)
  );
};
