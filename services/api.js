const BASE_URL = "https://dummyjson.com";

export const getProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
      throw new Error("Gagal mengambil data produk.");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (username, password) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    if (!response.ok) {
      throw new Error("Login gagal");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};