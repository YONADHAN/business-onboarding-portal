import type { AxiosInstance } from 'axios';
import { axiosClient } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type {
  BusinessApplicationFields,
  CreateBusinessApplicationRequest,
  UpdateBusinessApplicationRequest,
} from '@/contracts/business_application/business_application.request';
import type {
  BusinessApplicationResponse,
  MyBusinessApplicationResponse,
} from '@/contracts/business_application/business_application.response';

const DOCUMENT_FIELD_NAME = 'document';

const toFormData = (fields: Partial<BusinessApplicationFields>, document: File | null): FormData => {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined) {
      formData.append(key, value);
    }
  });
  if (document) {
    formData.append(DOCUMENT_FIELD_NAME, document);
  }
  return formData;
};

export interface IBusinessApplicationService {
  create(payload: CreateBusinessApplicationRequest): Promise<BusinessApplicationResponse>;
  update(payload: UpdateBusinessApplicationRequest): Promise<BusinessApplicationResponse>;
  getMine(): Promise<MyBusinessApplicationResponse>;
  getById(id: string): Promise<BusinessApplicationResponse>;
  submit(id: string): Promise<BusinessApplicationResponse>;
}

class BusinessApplicationService implements IBusinessApplicationService {
  private readonly http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async create({ fields, document }: CreateBusinessApplicationRequest): Promise<BusinessApplicationResponse> {
    const response = await this.http.post<BusinessApplicationResponse>(
      ENDPOINTS.BUSINESS_APPLICATION.BASE,
      toFormData(fields, document),
    );
    return response.data;
  }

  async update({ id, fields, document }: UpdateBusinessApplicationRequest): Promise<BusinessApplicationResponse> {
    const response = await this.http.patch<BusinessApplicationResponse>(
      ENDPOINTS.BUSINESS_APPLICATION.BY_ID(id),
      toFormData(fields, document),
    );
    return response.data;
  }

  async getMine(): Promise<MyBusinessApplicationResponse> {
    const response = await this.http.get<MyBusinessApplicationResponse>(ENDPOINTS.BUSINESS_APPLICATION.ME);
    return response.data;
  }

  async getById(id: string): Promise<BusinessApplicationResponse> {
    const response = await this.http.get<BusinessApplicationResponse>(ENDPOINTS.BUSINESS_APPLICATION.BY_ID(id));
    return response.data;
  }

  async submit(id: string): Promise<BusinessApplicationResponse> {
    const response = await this.http.post<BusinessApplicationResponse>(ENDPOINTS.BUSINESS_APPLICATION.SUBMIT(id));
    return response.data;
  }
}

export const businessApplicationService: IBusinessApplicationService = new BusinessApplicationService(axiosClient);
