import { Building2, ExternalLink, MapPin, Users } from "lucide-react";
import Card from "../../../components/ui/Card";
import { formatDate } from "../../../lib/utils/formatters";
import { getSafeExternalUrl } from "../schemas/company.schema";

export default function CompanyCard({ company }) {
  if (!company) return null;

  const safeWebsite = getSafeExternalUrl(company.website);

  return (
    <Card className="flex h-full flex-col justify-between p-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {company.company_name}
              </h2>
              {company.industry && (
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {company.industry}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          {company.headquarters && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {company.headquarters}
            </span>
          )}
          {company.company_size && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {company.company_size}
            </span>
          )}
        </div>

        {company.description && (
          <p className="line-clamp-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">
            {company.description}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
        <span>
          {company.created_at ? `Listed ${formatDate(company.created_at)}` : ""}
        </span>

        {safeWebsite ? (
          <a
            href={safeWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-700"
          >
            <span>Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : company.website ? (
          <span className="font-mono text-slate-500">{company.website}</span>
        ) : null}
      </div>
    </Card>
  );
}
