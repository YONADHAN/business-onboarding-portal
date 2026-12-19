import {
  assertTransition,
  canTransition,
  getStatusesAllowedToMoveTo,
} from '../../src/domain/policies/application_status_policy.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';
import { CustomError } from '../../src/shared/error/customErrorHandler.js';

describe('application status policy', () => {
  it.each([
    [ApplicationStatus.DRAFT, ApplicationStatus.SUBMITTED],
    [ApplicationStatus.SUBMITTED, ApplicationStatus.AI_REVIEW_IN_PROGRESS],
    [ApplicationStatus.AI_REVIEW_IN_PROGRESS, ApplicationStatus.AI_REVIEWED],
    [ApplicationStatus.AI_REVIEW_IN_PROGRESS, ApplicationStatus.AI_FAILED],
    [ApplicationStatus.AI_REVIEWED, ApplicationStatus.APPROVED],
    [ApplicationStatus.AI_REVIEWED, ApplicationStatus.REJECTED],
    [ApplicationStatus.AI_FAILED, ApplicationStatus.AI_REVIEW_IN_PROGRESS],
    [ApplicationStatus.AI_FAILED, ApplicationStatus.AI_REVIEWED],
    [ApplicationStatus.AI_FAILED, ApplicationStatus.APPROVED],
    [ApplicationStatus.AI_FAILED, ApplicationStatus.REJECTED],
  ])('allows %s -> %s', (from, to) => {
    expect(canTransition(from, to)).toBe(true);
    expect(() => assertTransition(from, to)).not.toThrow();
  });

  it.each([
    [ApplicationStatus.SUBMITTED, ApplicationStatus.APPROVED],
    [ApplicationStatus.SUBMITTED, ApplicationStatus.REJECTED],
    [ApplicationStatus.SUBMITTED, ApplicationStatus.AI_REVIEWED],
    [ApplicationStatus.AI_REVIEW_IN_PROGRESS, ApplicationStatus.APPROVED],
    [ApplicationStatus.DRAFT, ApplicationStatus.APPROVED],
    [ApplicationStatus.SUBMITTED, ApplicationStatus.DRAFT],
    [ApplicationStatus.APPROVED, ApplicationStatus.REJECTED],
    [ApplicationStatus.REJECTED, ApplicationStatus.DRAFT],
  ])('rejects %s -> %s with 409', (from, to) => {
    expect(canTransition(from, to)).toBe(false);
    expect(() => assertTransition(from, to)).toThrow(CustomError);
    try {
      assertTransition(from, to);
    } catch (error) {
      expect((error as CustomError).statusCode).toBe(409);
    }
  });

  it('lists the statuses that can be claimed for an AI review', () => {
    expect(getStatusesAllowedToMoveTo(ApplicationStatus.AI_REVIEW_IN_PROGRESS).sort()).toEqual(
      [ApplicationStatus.SUBMITTED, ApplicationStatus.AI_FAILED].sort(),
    );
  });

  it.each([ApplicationStatus.APPROVED, ApplicationStatus.REJECTED])('treats %s as final', (from) => {
    Object.values(ApplicationStatus).forEach((to) => {
      expect(canTransition(from, to)).toBe(false);
    });
  });
});
