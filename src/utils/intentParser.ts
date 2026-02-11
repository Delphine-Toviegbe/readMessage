export type Intent = {
  action: 'READ_MESSAGE' | null;
  app: 'SMS' | 'WHATSAPP' | null;
  contact: string | null;
};

export const parseIntent = (text: string): Intent => {
  let intent: Intent = {
    action: null,
    app: null,
    contact: null,
  };

  if (text.includes('lis') || text.includes('lire')) {
    intent.action = 'READ_MESSAGE';
  }

  if (text.includes('whatsapp')) {
    intent.app = 'WHATSAPP';
  }

  if (text.includes('sms')) {
    intent.app = 'SMS';
  }

  // contacts simples (mock)
  const contacts = ['maman', 'papa', 'John'];
  contacts.forEach((name) => {
    if (text.includes(name)) {
      intent.contact = name;
    }
  });

  return intent;
};
