import { useState } from "react";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { normalizeApiError } from "../../../lib/api/errors";
import { formatDateTime, formatRoleLabel } from "../../../lib/utils/formatters";
import { useUpdateUserRoleMutation } from "../hooks/useAdmin";
import {
  ASSIGNABLE_USER_ROLES,
  roleUpdateSchema,
} from "../schemas/admin.schema";

export default function UsersManagementTable({ users = [], currentUserId = "" }) {
  const toast = useToast();
  const updateRoleMutation = useUpdateUserRoleMutation();

  const [draftRoles, setDraftRoles] = useState({});
  const [pendingChange, setPendingChange] = useState(null);

  function getSelectedRole(userRow) {
    if (draftRoles[userRow.id]) return draftRoles[userRow.id];
    if (ASSIGNABLE_USER_ROLES.includes(userRow.role)) return userRow.role;
    return "";
  }

  function requestRoleChange(userRow) {
    const nextRole = getSelectedRole(userRow);
    const parsed = roleUpdateSchema.safeParse({ role: nextRole });
    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message || "Select a supported assignable role.",
      );
      return;
    }

    setPendingChange({
      userId: userRow.id,
      fullName: userRow.full_name || userRow.id,
      currentRole: userRow.role,
      newRole: parsed.data.role,
    });
  }

  async function handleConfirmChange() {
    if (!pendingChange) return;

    try {
      await updateRoleMutation.mutateAsync({
        userId: pendingChange.userId,
        payload: { role: pendingChange.newRole },
      });
      toast.success(
        `Updated role for ${pendingChange.fullName} to ${formatRoleLabel(pendingChange.newRole)}.`,
      );
      setPendingChange(null);
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to update user role.",
      );
    }
  }

  return (
    <>
      <div className="space-y-4">
        {/* Mobile cards */}
        <div className="space-y-3 md:hidden">
          {users.map((u) => {
            const isSelf = u.id === currentUserId;
            const selectedRole = getSelectedRole(u);
            const changed = Boolean(selectedRole) && selectedRole !== u.role;

            return (
              <Card key={u.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {u.full_name || "Unnamed User"}
                    </h3>
                    <p className="font-mono text-[11px] text-slate-500">{u.id}</p>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {formatRoleLabel(u.role)}
                  </span>
                </div>

                {u.created_at && (
                  <p className="text-xs text-slate-400">
                    Joined {formatDateTime(u.created_at)}
                  </p>
                )}

                {isSelf ? (
                  <p className="text-xs text-slate-500">
                    Current signed-in admin (self-role change blocked by backend).
                  </p>
                ) : (
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Select role for ${u.full_name || u.id}`}
                      value={selectedRole}
                      onChange={(event) =>
                        setDraftRoles((prev) => ({
                          ...prev,
                          [u.id]: event.target.value,
                        }))
                      }
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                    >
                      {!ASSIGNABLE_USER_ROLES.includes(u.role) && (
                        <option value="" disabled>
                          Current: {formatRoleLabel(u.role)}
                        </option>
                      )}
                      {ASSIGNABLE_USER_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {formatRoleLabel(r)}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      size="sm"
                      disabled={!changed || updateRoleMutation.isPending}
                      onClick={() => requestRoleChange(u)}
                    >
                      Update
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Desktop table */}
        <Card className="hidden overflow-hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">User</th>
                  <th className="px-5 py-3">Current Role</th>
                  <th className="px-5 py-3">Created</th>
                  <th className="px-5 py-3">Change Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {users.map((u) => {
                  const isSelf = u.id === currentUserId;
                  const selectedRole = getSelectedRole(u);
                  const changed = Boolean(selectedRole) && selectedRole !== u.role;

                  return (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">
                          {u.full_name || "Unnamed User"}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {u.id}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {formatRoleLabel(u.role)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-600">
                        {u.created_at ? formatDateTime(u.created_at) : "—"}
                      </td>
                      <td className="px-5 py-3.5">
                        {isSelf ? (
                          <span className="text-xs text-slate-400">
                            Your account (protected)
                          </span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Select role for ${u.full_name || u.id}`}
                              value={selectedRole}
                              onChange={(event) =>
                                setDraftRoles((prev) => ({
                                  ...prev,
                                  [u.id]: event.target.value,
                                }))
                              }
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                            >
                              {!ASSIGNABLE_USER_ROLES.includes(u.role) && (
                                <option value="" disabled>
                                  Select role ({formatRoleLabel(u.role)})
                                </option>
                              )}
                              {ASSIGNABLE_USER_ROLES.map((r) => (
                                <option key={r} value={r}>
                                  {formatRoleLabel(r)}
                                </option>
                              ))}
                            </select>
                            <Button
                              type="button"
                              size="sm"
                              disabled={!changed || updateRoleMutation.isPending}
                              onClick={() => requestRoleChange(u)}
                            >
                              Save
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        isOpen={Boolean(pendingChange)}
        title="Confirm Role Change"
        description={
          pendingChange
            ? `Change role for "${pendingChange.fullName}" from ${formatRoleLabel(pendingChange.currentRole)} to ${formatRoleLabel(pendingChange.newRole)}?`
            : ""
        }
        confirmLabel="Confirm Role Change"
        isLoading={updateRoleMutation.isPending}
        onConfirm={handleConfirmChange}
        onCancel={() => setPendingChange(null)}
      />
    </>
  );
}
