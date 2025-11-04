export interface FrameworkStep {
  id: number;
  letter: 'F' | 'C' | 'T';
  title: string;
  subtitle: string;
  coreQuestion: string;
  description: string;
  actions: string[];
}
