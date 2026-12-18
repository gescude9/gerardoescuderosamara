export const CYCLE = ['#ff3131', '#ffc23d', '#36e7ff', '#ff7a1a'];
export const cyc = (i: number) => CYCLE[i % CYCLE.length];
export const KIND_C = { Company: '#ff3131', Empresa: '#ff3131', Award: '#ffc23d', Premio: '#ffc23d', Program: '#36e7ff', Programa: '#36e7ff', Honor: '#ff7a1a', Universum: '#ff3131' } as Record<string, string>;
