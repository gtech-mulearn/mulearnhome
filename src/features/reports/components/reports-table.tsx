"use client";

import { FileText } from "lucide-react";
import { useState } from "react";
import { MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaginationControls } from "@/shared";
import { reportYears } from "../data";

const YEARS_PER_PAGE = 6;

const documents = [
  { key: "financialStatements", label: "Financial statements" },
  { key: "auditorsReport", label: "Auditor's report" },
  { key: "annualReport", label: "Annual report" },
] as const;

export function ReportsTable() {
  const [page, setPage] = useState(1);
  const visibleYears = reportYears.slice((page - 1) * YEARS_PER_PAGE, page * YEARS_PER_PAGE);

  return (
    <>
      <Card className="overflow-hidden rounded-2xl border-brand-blue/10 shadow-sm">
        <Table className="block md:table md:table-fixed">
          <TableHeader className="hidden bg-brand-blue/5 md:table-header-group">
            <TableRow>
              <TableHead scope="col">Financial year</TableHead>
              {documents.map(({ key, label }) => (
                <TableHead key={key} scope="col">
                  {label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="block md:table-row-group">
            {visibleYears.map((report) => (
              <TableRow key={report.year} className="block py-3 md:table-row">
                <TableHead
                  scope="row"
                  className="block py-2 text-xl font-bold text-brand-blue md:table-cell md:py-4"
                >
                  {report.year}
                </TableHead>
                {documents.map(({ key, label }) => {
                  const file = report[key];
                  return (
                    <TableCell
                      key={key}
                      className="flex min-h-14 items-center justify-between gap-4 py-1.5 md:table-cell md:py-4"
                    >
                      <span className="md:hidden">{label}</span>
                      {file ? (
                        <Button
                          asChild
                          variant="secondary"
                          className="h-11 border-transparent bg-brand-blue/8 px-5 font-semibold text-brand-blue hover:bg-brand-blue hover:text-primary-foreground"
                        >
                          <MuLink
                            href={file.href}
                            newTab
                            prefetch={false}
                            aria-label={`View PDF, ${label} ${report.year}`}
                          >
                            <FileText aria-hidden="true" />
                            View PDF
                          </MuLink>
                        </Button>
                      ) : (
                        <span className="px-5 text-muted-foreground">
                          <span aria-hidden="true">–</span>
                          <span className="sr-only">Not available</span>
                        </span>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <PaginationControls
        page={page}
        setPage={setPage}
        total={reportYears.length}
        perPage={YEARS_PER_PAGE}
        itemLabel="years"
      />
    </>
  );
}
