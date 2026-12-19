import { APPLICATION_STEPS } from '@/utils/business_application.utils';

interface ApplicationProgressProps {
  currentStep: number;
}

const getCircleClasses = (index: number, currentStep: number): string => {
  if (index === currentStep) {
    return 'border-navy-900 bg-navy-900 text-white';
  }
  if (index < currentStep) {
    return 'border-navy-700 bg-navy-50 text-navy-700';
  }
  return 'border-border bg-surface text-ink-muted';
};

export const ApplicationProgress = ({ currentStep }: ApplicationProgressProps) => (
  <ol aria-label="Application progress" className="mb-6 flex items-center">
    {APPLICATION_STEPS.map((step, index) => (
      <li
        key={step}
        aria-current={index === currentStep ? 'step' : undefined}
        className={`flex items-center ${index < APPLICATION_STEPS.length - 1 ? 'flex-1' : ''}`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${getCircleClasses(index, currentStep)}`}
          >
            {index + 1}
          </span>
          <span
            className={`hidden text-sm sm:inline ${
              index === currentStep ? 'font-semibold text-navy-900' : index < currentStep ? 'text-ink' : 'text-ink-muted'
            }`}
          >
            {step}
          </span>
        </div>
        {index < APPLICATION_STEPS.length - 1 && (
          <span className={`mx-3 h-px flex-1 ${index < currentStep ? 'bg-navy-700' : 'bg-border'}`} />
        )}
      </li>
    ))}
  </ol>
);
