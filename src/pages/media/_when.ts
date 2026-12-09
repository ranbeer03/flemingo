// Old-site datelines ("Thursday November 1st 2018") as dates, for sorting and for "1 November 2018".
export const when = (s: string) => new Date(Date.parse(s.replace(/^\w+day /, '').replace(/(\d+)(st|nd|rd|th)/, '$1') + ' UTC'));
export const day = (s: string) => when(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const iso = (s: string) => when(s).toISOString().slice(0, 10);
export const place = (p: string) => (p === 'Srilanka' ? 'Sri Lanka' : p);
export const newestFirst = <T extends { date: string }>(xs: T[]) => [...xs].sort((a, b) => +when(b.date) - +when(a.date));
