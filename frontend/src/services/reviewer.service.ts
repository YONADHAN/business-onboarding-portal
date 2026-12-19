import type { AxiosInstance } from 'axios';
import { axiosClient } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type {
  DecideApplicationRequest,
  ListReviewerApplicationsRequest,
} from '@/contracts/reviewer/reviewer.request';
import type {
  DecideApplicationResponse,
  RetryAiReviewResponse,
  ReviewerApplicationDetailResponse,
  ReviewerApplicationsResponse,
} from '@/contracts/reviewer/reviewer.response';

export interface IReviewerService {
  listApplications(params: ListReviewerApplicationsRequest): Promise<ReviewerApplicationsResponse>;
  getApplication(id: string): Promise<ReviewerApplicationDetailResponse>;
  retryAiReview(id: string): Promise<RetryAiReviewResponse>;
  decide(id: string, payload: DecideApplicationRequest): Promise<DecideApplicationResponse>;
}

class ReviewerService implements IReviewerService {
  private readonly http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async listApplications(params: ListReviewerApplicationsRequest): Promise<ReviewerApplicationsResponse> {
    const response = await this.http.get<ReviewerApplicationsResponse>(ENDPOINTS.REVIEWER.APPLICATIONS, { params });
    return response.data;
  }

  async getApplication(id: string): Promise<ReviewerApplicationDetailResponse> {
    const response = await this.http.get<ReviewerApplicationDetailResponse>(ENDPOINTS.REVIEWER.APPLICATION_BY_ID(id));
    return response.data;
  }

  async retryAiReview(id: string): Promise<RetryAiReviewResponse> {
    const response = await this.http.post<RetryAiReviewResponse>(ENDPOINTS.REVIEWER.RETRY_AI_REVIEW(id));
    return response.data;
  }

  async decide(id: string, payload: DecideApplicationRequest): Promise<DecideApplicationResponse> {
    const response = await this.http.patch<DecideApplicationResponse>(ENDPOINTS.REVIEWER.DECISION(id), payload);
    return response.data;
  }
}

export const reviewerService: IReviewerService = new ReviewerService(axiosClient);
