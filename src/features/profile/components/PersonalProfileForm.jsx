import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useUpdateMyProfileMutation } from "../hooks/useProfile";
import { personalProfileSchema } from "../schemas/profile.schema";

export default function PersonalProfileForm({ profile }) {
  const toast = useToast();
  const updateMutation = useUpdateMyProfileMutation();
  const [serverError, setServerError] = useState("");

  const supportsHistoryConsent =
    typeof profile?.consent_save_history === "boolean";
  const supportsOfficerConsent =
    typeof profile?.consent_share_with_officers === "boolean";

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(personalProfileSchema),
    defaultValues: {
      full_name: profile?.full_name ?? "",
      consent_save_history: Boolean(profile?.consent_save_history),
      consent_share_with_officers: Boolean(profile?.consent_share_with_officers),
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name ?? "",
        consent_save_history: Boolean(profile.consent_save_history),
        consent_share_with_officers: Boolean(
          profile.consent_share_with_officers,
        ),
      });
    }
  }, [profile, reset]);

  async function onSubmit(values) {
    setServerError("");

    const payload = {
      full_name: values.full_name.trim(),
    };

    if (supportsHistoryConsent) {
      payload.consent_save_history = values.consent_save_history;
    }

    if (supportsOfficerConsent) {
      payload.consent_share_with_officers = values.consent_share_with_officers;
    }

    try {
      await updateMutation.mutateAsync(payload);
      toast.success(
        "Profile updated",
        "Your personal profile and privacy preferences have been saved.",
      );
    } catch (error) {
      const message = applyServerValidationErrors(error, setError, [
        "full_name",
        "consent_save_history",
        "consent_share_with_officers",
      ]);
      setServerError(message);
    }
  }

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Personal details & privacy settings
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Update your display name and choose how your data is stored or shared.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6" noValidate>
        <FormField
          id="full_name"
          label="Full name"
          required
          helperText="1 to 100 characters. Displayed across your TalentIQ workspace."
          error={errors.full_name?.message}
        >
          <input
            id="full_name"
            type="text"
            maxLength={100}
            {...register("full_name")}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </FormField>

        {(supportsHistoryConsent || supportsOfficerConsent) && (
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">
                Data & consent controls
              </h3>
            </div>

            {supportsHistoryConsent && (
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5">
                <input
                  type="checkbox"
                  {...register("consent_save_history")}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="text-sm">
                  <span className="font-medium text-slate-900">
                    Save prediction & career history
                  </span>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">
                    When enabled, TalentIQ saves your placement prediction runs
                    and inputs so you can track readiness changes over time.
                  </p>
                </div>
              </label>
            )}

            {supportsOfficerConsent && (
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5">
                <input
                  type="checkbox"
                  {...register("consent_share_with_officers")}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="text-sm">
                  <span className="font-medium text-slate-900">
                    Share profile with placement officers
                  </span>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">
                    When enabled, authorized university placement officers can
                    view your profile and placement readiness records to assist
                    with campus placement opportunities.
                  </p>
                </div>
              </label>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          <Button
            type="button"
            variant="secondary"
            disabled={!isDirty || updateMutation.isPending}
            onClick={() => {
              setServerError("");
              reset();
            }}
          >
            Reset
          </Button>
          <Button
            type="submit"
            isLoading={updateMutation.isPending}
            disabled={!isDirty}
          >
            {updateMutation.isPending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
