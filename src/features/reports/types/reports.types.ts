export interface ReportFile {
  href: string;
}

export interface ReportYear {
  year: string;
  financialStatements?: ReportFile;
  auditorsReport?: ReportFile;
  annualReport?: ReportFile;
}
