/* eslint-disable @typescript-eslint/no-var-requires */ 
import { POST } from "@/app/api/auth/login/route";

// 🔥 MOCK DEPENDENCY
jest.mock("@/lib/db", () => ({
  db: {
    query: jest.fn(),
  },
}));

jest.mock("bcrypt", () => ({
  compare: jest.fn(),
}));

jest.mock("@/lib/jwt", () => ({
  signToken: jest.fn(() => "mocked_token"),
}));

jest.mock("@/lib/rate-limit", () => ({
  checkRateLimit: jest.fn(() => ({
    allowed: true,
    remainingTime: 0,
  })),
}));

const { db } = require("@/lib/db");
const bcrypt = require("bcrypt");

describe("Login API", () => {

  // ✅ TEST 1: VALIDASI KOSONG
  it("should return 400 if email kosong", async () => {
    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: "", password: "" }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.message).toBe("Email dan password wajib diisi");
  });

  // ✅ TEST 2: USER TIDAK DITEMUKAN
  it("should return 401 if user tidak ditemukan", async () => {
    db.query.mockResolvedValue([[]]); // kosong

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "123456",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(401);
    expect(data.message).toBe("User tidak ditemukan");
  });

  // ✅ TEST 3: PASSWORD SALAH
  it("should return 401 if password salah", async () => {
    db.query.mockResolvedValue([
      [{ email: "test@gmail.com", password: "hashed" }],
    ]);

    bcrypt.compare.mockResolvedValue(false);

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "wrong",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(401);
    expect(data.message).toBe("Password salah");
  });

  // ✅ TEST 4: LOGIN SUKSES
  it("should login successfully", async () => {
    db.query.mockResolvedValue([
      [{ id: 1, email: "test@gmail.com", password: "hashed" }],
    ]);

    bcrypt.compare.mockResolvedValue(true);

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "123456",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.message).toBe("Login berhasil");
  });

});