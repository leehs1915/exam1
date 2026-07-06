export function requireFields(body: Record<string, unknown>, fields: string[]): string | null {
  for (const field of fields) {
    if (body[field] === undefined || body[field] === null || body[field] === '') {
      return `${field} 필드가 필요합니다.`;
    }
  }
  return null;
}

export function isValidPhone(phone: string): boolean {
  return /^01[0-9]-?\d{3,4}-?\d{4}$/.test(phone.replace(/\s/g, ''));
}

export function isValidZipCode(zip: string): boolean {
  return /^\d{5}$/.test(zip.trim());
}

export function generateOrderNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `ORD-${date}-${rand}`;
}
