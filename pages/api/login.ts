import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { email, password } = req.body;

    // const response = await fetch("https://fakeapi.platzi.com/en/rest/auth-jwt/", {
    const response = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      //   body: JSON.stringify({ email, password }),
      body: new URLSearchParams({
        email: email,
        password: password,
      }),
    });

    const data = await response.json();
    // console.log(data);

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
    // res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong api" });
  }
}
