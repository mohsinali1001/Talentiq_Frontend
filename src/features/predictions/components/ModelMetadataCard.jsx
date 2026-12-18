import { Cpu } from "lucide-react";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { Skeleton } from "../../../components/ui/Skeleton";
import { formatDate } from "../../../lib/utils/formatters";
import { useModelsQuery } from "../hooks/usePredictions";

export default function ModelMetadataCard() {
  const modelsQuery = useModelsQuery();

  if (modelsQuery.isLoading) {
    return (
      <Card className="p-6">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="mt-3 h-24 w-full" />
      </Card>
    );
  }

  if (modelsQuery.isError) {
    return (
      <ErrorState
        error={modelsQuery.error}
        title="Unable to load model registry"
        onRetry={modelsQuery.refetch}
      />
    );
  }

  const models = Array.isArray(modelsQuery.data) ? modelsQuery.data : [];

  if (models.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Active model registry
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          No active model metadata records were returned by the backend.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Active model metadata
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Registered ML model artifacts and documented limitations from the
          backend registry.
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {models.map((model) => (
          <div
            key={model.id || `${model.model_key}-${model.version}`}
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {model.model_key}
                </p>
                <p className="mt-0.5 text-base font-semibold text-slate-900">
                  {model.algorithm}
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700">
                v{model.version}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
              {model.trained_at && (
                <div>
                  <dt className="text-slate-500">Trained</dt>
                  <dd className="font-medium text-slate-800">
                    {formatDate(model.trained_at)}
                  </dd>
                </div>
              )}
              {typeof model.dataset_rows === "number" && (
                <div>
                  <dt className="text-slate-500">Dataset rows</dt>
                  <dd className="font-medium text-slate-800">
                    {model.dataset_rows}
                  </dd>
                </div>
              )}
              {typeof model.metrics?.accuracy === "number" && (
                <div>
                  <dt className="text-slate-500">Reported accuracy</dt>
                  <dd className="font-medium text-slate-800">
                    {(model.metrics.accuracy * 100).toFixed(2)}%
                  </dd>
                </div>
              )}
              {typeof model.metrics?.f1 === "number" && (
                <div>
                  <dt className="text-slate-500">Reported F1</dt>
                  <dd className="font-medium text-slate-800">
                    {model.metrics.f1}
                  </dd>
                </div>
              )}
            </dl>

            {model.dataset_name && (
              <p className="mt-3 text-xs text-slate-500">
                Dataset: {model.dataset_name}
              </p>
            )}

            {model.limitations && (
              <p className="mt-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-5 text-slate-600">
                {model.limitations}
              </p>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
