// 

const API_URL = import.meta.env.VITE_API_URL;

export interface CreatePaymentResponse {
  success: boolean;
  message: string;
  data: {
    payment_id: number;
    user_id: number;
    profile_id: number;
    plan_id: number | null;
    amount: number | string;
    meal_type: 'BREAKFAST' | 'LUNCH' | 'DINNER' | null;
    default_response: 'YES' | 'NO';
    utr: string;
    proof_url: string | null;
    status: 'PENDING' | 'VERIFIED' | 'REJECTED';
    verified_by: number | null;
    verified_at: string | null;
    rejection_reason: string | null;
    created_at: string;
    updated_at: string;
  };
}
type PaymentCommon = {
  profileId: number;
  defaultResponse: 'YES' | 'NO';
  utr: string;
  proofUrl?: string | null;
};

type PlanPayment = PaymentCommon & {
  planId: number;
  amount?: never;
  mealType?: never;
};

type MealPayment = PaymentCommon & {
  amount: number;
  mealType: 'BREAKFAST' | 'LUNCH' | 'DINNER';
  planId?: never;
};

type CreatePaymentData = PlanPayment | MealPayment;

export const createPayment = async (
  token: string,
  data: CreatePaymentData
): Promise<CreatePaymentResponse> => {
  const response = await fetch(
    `${API_URL}/api/v1/user/payment/create`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || 'Failed to create payment'
    );
  }

  return result;
};
