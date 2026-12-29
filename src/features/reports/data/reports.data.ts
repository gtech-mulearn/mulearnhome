import type { AnnualReport, FinancialYear } from "../types";

export const annualReports: AnnualReport[] = [];

export const financialYears: FinancialYear[] = [
  {
    year: "2025-26",
    income: 1589993,
    expenses: 1104140,
    surplus: 315363,
    files: [
      {
        label: "Financial statements",
        href: "/reports/2025-26/audited-financial-statements.pdf",
        size: "4.6 MB",
      },
      {
        label: "Auditor's report",
        href: "/reports/2025-26/auditors-report.pdf",
        size: "6.6 MB",
      },
    ],
  },
  {
    year: "2024-25",
    income: 603564,
    expenses: 570150,
    surplus: 12244,
    files: [
      {
        label: "Financial statements",
        href: "/reports/2024-25/audited-financial-statements.pdf",
        size: "2.5 MB",
      },
    ],
  },
  {
    year: "2023-24",
    income: 1563058,
    expenses: 1436714,
    surplus: 112981,
    files: [
      {
        label: "Financial statements",
        href: "/reports/2023-24/audited-financial-statements.pdf",
        size: "4.1 MB",
      },
    ],
  },
];
