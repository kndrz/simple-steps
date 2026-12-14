/**
 * Made-up people for sign-up and login screens (capture/test-data.yaml): never real data, never a
 * real account. A language without its own person gets the "en" one.
 */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

export interface Person {
  firstName: string;
  lastName: string;
  birthDay: number;
  birthYear: number;
  /** An address at example.org: a domain kept for examples, where no mailbox exists. */
  email: string;
  /** Typed into a sign-up form for the picture only (it shows as dots) and never sent. */
  password: string;
}

export function testPerson(lang: string): Person {
  const data = parse(readFileSync('capture/test-data.yaml', 'utf8')) as Record<string, Person>;
  const person = data[lang] ?? data.en;
  if (!person) throw new Error(`capture/test-data.yaml has no made-up person for "${lang}" or "en"`);
  return person;
}

/** "Ona Pavyzdienė" → "ona.pavyzdiene": the 26 plain letters an email address can have. */
export function addressName(person: Person): string {
  const plain = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  return `${plain(person.firstName)}.${plain(person.lastName)}`;
}
