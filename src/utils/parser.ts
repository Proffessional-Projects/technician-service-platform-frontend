/* eslint-disable @typescript-eslint/no-explicit-any */
export function getNestedProperty<T, K extends keyof T>(obj: T, key: K): T[K];
export function getNestedProperty<T>(obj: T, path: string): any;
export function getNestedProperty<T>(obj: T, path: string | keyof T): any {
  if (typeof path === 'string' && path.includes('.')) {
    return path.split('.').reduce((acc: any, part: string) => {
      if (acc && typeof acc === 'object') {
        return acc[part];
      }
      return undefined;
    }, obj);
  }
  return obj[path as keyof T];
}
