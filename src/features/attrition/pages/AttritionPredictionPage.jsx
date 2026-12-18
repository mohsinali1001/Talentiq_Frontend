import { useState } from "react";
import { Link } from "react-router-dom";
import { History } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import PredictionOutcomeCard from "../../../components/shared/PredictionOutcomeCard";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import AttritionDisclaimer from "../components/AttritionDisclaimer";
import AttritionPredictionForm from "../components/AttritionPredictionForm";
import { useAttritionSchemaQuery } from "../hooks/useAttrition";
import { ATTRITION_DISCLAIMER_TEXT } from "../schemas/attrition.schema";

export default function AttritionPredictionPage() {
  const schemaQuery = useAttritionSchemaQuery();
  const [result, setResult] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attrition Model Demonstration"
        description="Explore the educational HR attrition classification model using schema-validated inputs."
        actions={
          <Link to="/app/predictions/history">
            <Button variant="secondary">
              <History className="h-4 w-4" aria-hidden="true" />
              Prediction History
            </Button>
          </Link>
        }
      />

      <AttritionDisclaimer />

      {schemaQuery.isLoading ? (
        <div className="space-y-6">
          <FormCardSkeleton rows={4} />
          <FormCardSkeleton rows={6} />
        </div>
      ) : schemaQuery.isError ? (
        <ErrorState
          error={schemaQuery.error}
          title="Unable to load attrition demonstration schema"
          onRetry={schemaQuery.refetch}
        />
      ) : (
        <div className="space-y-6">
          <AttritionPredictionForm
            schema={schemaQuery.data}
            onResult={setResult}
          />

          <PredictionOutcomeCard
            result={result}
            title="Demonstration Output"
            positiveValue="Yes"
            fallbackDisclaimer={ATTRITION_DISCLAIMER_TEXT}
          />
        </div>
      )}
    </div>
  );
}
