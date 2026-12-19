import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Textarea } from '@/components/common/Textarea';
import { ApplicationDecision } from '@/contracts/business_application/business_application.response';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import { decisionSchema, type DecisionFormValues } from '@/schemas/reviewer/decision.schema';

const DECISION_FIELDS = ['note'] as const;

const CONFIRM_COPY: Record<ApplicationDecision, { title: string; action: string; loading: string }> = {
  [ApplicationDecision.APPROVED]: {
    title: 'Approve this application? This decision cannot be changed.',
    action: 'Confirm approval',
    loading: 'Approving…',
  },
  [ApplicationDecision.REJECTED]: {
    title: 'Reject this application? This decision cannot be changed.',
    action: 'Confirm rejection',
    loading: 'Rejecting…',
  },
};

interface DecisionPanelProps {
  isPending: boolean;
  serverError?: Error | null;
  onDecide: (values: DecisionFormValues) => void;
}

export const DecisionPanel = ({ isPending, serverError, onDecide }: DecisionPanelProps) => {
  const [pendingDecision, setPendingDecision] = useState<ApplicationDecision | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    trigger,
    formState: { errors },
  } = useForm<DecisionFormValues>({
    resolver: zodResolver(decisionSchema),
    defaultValues: { decision: ApplicationDecision.APPROVED, note: '' },
  });

  useServerFieldErrors(serverError, setError, DECISION_FIELDS);

  const requestDecision = async (decision: ApplicationDecision) => {
    setValue('decision', decision);
    setPendingDecision((await trigger()) ? decision : null);
  };

  const confirmCopy = pendingDecision ? CONFIRM_COPY[pendingDecision] : null;

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onDecide)} noValidate>
      <Textarea
        label="Reviewer note"
        placeholder="Explain the reason for your decision"
        helperText="Optional for approval. Required for rejection."
        error={errors.note?.message}
        disabled={isPending}
        {...register('note', { onChange: () => setPendingDecision(null) })}
      />

      {pendingDecision && confirmCopy ? (
        <div className="flex flex-col gap-3 rounded-control border border-border bg-page p-4">
          <p className="text-sm font-medium text-ink">{confirmCopy.title}</p>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" disabled={isPending} onClick={() => setPendingDecision(null)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant={pendingDecision === ApplicationDecision.APPROVED ? 'primary' : 'danger'}
              isLoading={isPending}
              loadingText={confirmCopy.loading}
            >
              {confirmCopy.action}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex justify-end gap-3">
          <Button variant="danger" disabled={isPending} onClick={() => requestDecision(ApplicationDecision.REJECTED)}>
            Reject
          </Button>
          <Button disabled={isPending} onClick={() => requestDecision(ApplicationDecision.APPROVED)}>
            Approve
          </Button>
        </div>
      )}
    </form>
  );
};
