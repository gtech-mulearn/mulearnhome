export interface ReportFile {
  label: string;
  href: string;
  size: string;
}

export interface FinancialYear {
  year: string;
  income: number;
  expenses: number;
  surplus: number;
  files: ReportFile[];
}

export interface AnnualReport {
  year: string;
  file: ReportFile;
}
