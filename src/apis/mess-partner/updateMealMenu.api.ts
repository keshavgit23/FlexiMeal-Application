const API_URL = import.meta.env.VITE_API_URL;

export interface UpdateMealMenuResponse {
  success: boolean;
  message?: string;
  data?: {
    mealId: number;
    menuItems: string[];
  };
}

export const updateMealMenu = async (
  token: string,
  mealId: number,
  menuItems: string[]
): Promise<UpdateMealMenuResponse> => {
  const response = await fetch(
    `${API_URL}/api/v1/mess-partner/meals/${mealId}/menu`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ menuItems }),
    }
  );

  const responseText = await response.text();
  let result: UpdateMealMenuResponse;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error("Invalid response from server");
  }

  if (!response.ok) {
    throw new Error(result.message || "Failed to update menu");
  }

  return result;
};
