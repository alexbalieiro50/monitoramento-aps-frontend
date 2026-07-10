import { CreateIndicatorRequest } from './create-indicator.request';

export interface UpdateIndicatorRequest
  extends CreateIndicatorRequest {
  id: string;
}