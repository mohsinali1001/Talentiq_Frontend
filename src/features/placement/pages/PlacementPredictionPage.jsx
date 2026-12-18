import { useState } from "react";
import { Link } from "react-router-dom";
import { History } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import PredictionOutcomeCard from "../../../components/shared/PredictionOutcomeCard";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import PlacementDisclaimer from "../components/PlacementDisclaimer";
import PlacementPredictionForm from "../components/PlacementPredictionForm";
import { usePlacementSchemaQuery } from "../hooks/usePlacement";
import { PLACEMENT_DISCLAIMER_TEXT } from "../schemas/placement.schema";

export default function PlacementPredictionPage() {
  const schemaQuery = usePlacementSchemaQuery();
  const [result, setResult] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Placement Prediction"
        description="Estimate placement likelihood from academic and career-readiness metrics using the backend ML model."
        actions={
          <Link to="/app/predictions/history">
            <Button variant="secondary">
              <History className="h-4 w-4" aria-hidden="true" />
              Prediction History
            </Button>
          </Link>
        }
      />

      <PlacementDisclaimer />

      {schemaQuery.isLoading ? (
        <div className="space-y-6">
          <FormCardSkeleton rows={3} />
          <FormCardSkeleton rows={4} />
        </div>
      ) : schemaQuery.isError ? (
        <ErrorState
          error={schemaQuery.error}
          title="Unable to load placement schema"
          onRetry={schemaQuery.refetch}
        />
      ) : (
        <div className="space-y-6">
          <PlacementPredictionForm
            schema={schemaQuery.data}
            onResult={setResult}
          />

          <PredictionOutcomeCard
            result={result}
            title="Placement Estimate"
            positiveValue="Placed"
            fallbackDisclaimer={PLACEMENT_DISCLAIMER_TEXT}
          />
        </div>
      )}
    </div>
  );
}
